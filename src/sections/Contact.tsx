'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import {
  PREFILL_CONTACT_EVENT,
  takeContactPrefill,
} from '@/lib/contact-prefill';
import {
  tiers,
  tierMessage,
  SELECT_TIER_EVENT,
  TIER_PARAM,
} from '@/lib/showcase';
import {
  MESSAGE_MIN,
  NAME_MAX,
  NAME_MIN,
  isValidEmail,
  type ContactErrors,
} from '@/lib/contact';
import { CheckIcon, GithubIcon, MailIcon } from '@/components/icons';
import { profile } from '@/lib/profile';
import { Text } from '@/components/Todo';
import { todo } from '@/lib/todo';

type Turnstile = {
  render: (
    element: string | HTMLElement,
    options: {
      sitekey?: string;
      callback: (token: string) => void;
      'error-callback': () => void;
    }
  ) => string;
  remove: (widgetId: string) => void;
};

type TurnstileWindow = Window & { turnstile?: Turnstile };

const TURNSTILE_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

// Le script anti-robot n'est chargé qu'à l'approche du formulaire : les
// visiteurs qui ne l'utilisent pas ne le téléchargent jamais.
function loadTurnstile() {
  if (document.querySelector(`script[src="${TURNSTILE_SRC}"]`)) return;
  const script = document.createElement('script');
  script.src = TURNSTILE_SRC;
  script.async = true;
  document.head.appendChild(script);
}

function waitForTurnstile(timeoutMs = 10000): Promise<Turnstile> {
  loadTurnstile();
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const check = () => {
      const turnstile = (window as TurnstileWindow).turnstile;
      if (turnstile) return resolve(turnstile);
      if (Date.now() - started > timeoutMs) {
        return reject(new Error('Turnstile non chargé'));
      }
      window.setTimeout(check, 100);
    };
    check();
  });
}

const socialLinks = [
  { name: 'GitHub', icon: GithubIcon, url: 'https://github.com/CROUDZ' },
];

const MAX_MESSAGE = 850;

// Niveau choisi depuis la vitrine ou la page des tarifs : il devient la
// première phrase du message, que le visiteur complète
const messageForTier = (id: string) => {
  const tier = tiers.find((t) => t.id === id);
  return tier ? tierMessage(tier) : '';
};

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [successMessage, setSuccessMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const widgetRef = useRef<HTMLDivElement>(null);
  const copyTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  // Arrivée depuis une autre page : niveau choisi (?niveau=…) ou questions
  // posées à l'assistant
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get(TIER_PARAM);
    const message = takeContactPrefill() ?? messageForTier(fromUrl ?? '');
    // Lecture unique au montage : l'URL et le stockage n'existent pas côté serveur
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (message) setFormData((prev) => ({ ...prev, message }));
  }, []);

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const message = (e as CustomEvent<string>).detail;
      setFormData((prev) => ({ ...prev, message }));
      setSuccessMessage('');
      document.getElementById('email')?.focus({ preventScroll: true });
    };
    const onSelectTier = (e: Event) => {
      const message = messageForTier((e as CustomEvent<string>).detail);
      if (!message) return;
      setFormData((prev) => ({ ...prev, message }));
      setErrors((prev) => ({ ...prev, message: undefined }));
      setSuccessMessage('');
      document.getElementById('email')?.focus({ preventScroll: true });
    };
    window.addEventListener(PREFILL_CONTACT_EVENT, onPrefill);
    window.addEventListener(SELECT_TIER_EVENT, onSelectTier);
    return () => {
      window.removeEventListener(PREFILL_CONTACT_EVENT, onPrefill);
      window.removeEventListener(SELECT_TIER_EVENT, onSelectTier);
    };
  }, []);

  // Précharge Turnstile quand le formulaire approche de l'écran
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        loadTurnstile();
        observer.disconnect();
      },
      { rootMargin: '600px' }
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email).then(
      () => {
        setCopied(true);
        window.clearTimeout(copyTimer.current);
        copyTimer.current = window.setTimeout(() => setCopied(false), 2400);
      },
      // Presse-papier refusé : l'adresse reste lisible sur la pastille
      () => {}
    );
  };

  const validateForm = (): boolean => {
    const newErrors: ContactErrors = {};
    const name = formData.name.trim();

    if (name && (name.length < NAME_MIN || name.length > NAME_MAX)) {
      newErrors.name = `Indiquez un nom de ${NAME_MIN} à ${NAME_MAX} caractères.`;
    }
    if (!isValidEmail(formData.email.trim())) {
      newErrors.email =
        'Indiquez une adresse e-mail valide, par exemple nom@domaine.fr.';
    }
    if (formData.message.trim().length < MESSAGE_MIN) {
      newErrors.message = `Décrivez votre projet en au moins ${MESSAGE_MIN} caractères.`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (successMessage) setSuccessMessage('');
  };

  const getTurnstileToken = async (): Promise<string> => {
    const turnstile = await waitForTurnstile();
    const container = widgetRef.current;
    if (!container) throw new Error('Turnstile sans conteneur');
    container.replaceChildren();

    return new Promise((resolve, reject) => {
      turnstile.render(container, {
        sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITEKEY,
        callback: resolve,
        'error-callback': () => reject(new Error('Turnstile en erreur')),
      });
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !validateForm()) return;

    setIsSubmitting(true);
    try {
      const turnstileToken = await getTurnstileToken();
      const message = formData.message.trim();

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message,
          website: formData.website,
          turnstileToken,
        }),
      });

      if (res.status === 400) {
        const data = await res.json().catch(() => ({}));
        if (data.fields) {
          setErrors(data.fields);
          return;
        }
      }
      if (!res.ok) throw new Error(res.status === 429 ? 'trop' : 'envoi');

      setFormData({ name: '', email: '', message: '', website: '' });
      setSuccessMessage(
        'Message envoyé. Je vous réponds dans la journée, par e-mail.'
      );
    } catch (error) {
      const reason = error instanceof Error ? error.message : '';
      setErrors({
        message: reason.startsWith('Turnstile')
          ? 'La vérification anti-robot a échoué. Rechargez la page puis renvoyez le message.'
          : reason === 'trop'
            ? 'Vous avez déjà envoyé plusieurs messages. Réessayez dans une heure.'
            : 'Le message n’a pas pu être envoyé. Réessayez dans quelques minutes.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses = (hasError: boolean) =>
    cn(
      'w-full rounded-xl bg-ink-soft px-4 py-3 text-paper placeholder:text-paper/60',
      'border transition-colors focus:outline-none focus:border-brique',
      hasError ? 'border-[#ff9a8a]' : 'border-white/25 hover:border-white/45'
    );

  const fieldError = (id: string, message?: string) =>
    message ? (
      <p id={`${id}-error`} className="mt-2 text-base text-[#ffc2b8]">
        {message}
      </p>
    ) : null;

  return (
    <section
      id="contact"
      className="on-dark bg-violette text-paper"
      aria-labelledby="contact-title"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-28 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-10">
        <div className="lg:col-start-1 lg:row-start-1">
          <h2
            id="contact-title"
            className="display text-[clamp(2.75rem,7vw,5.5rem)] text-brique max-w-[10ch]"
          >
            Parlons de votre projet
          </h2>
          <p className="mt-8 max-w-[40ch] leading-relaxed text-paper/90">
            Deux lignes sur votre projet et votre e-mail suffisent. Réponse dans
            la journée.
          </p>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          onFocus={loadTurnstile}
          noValidate
          className="space-y-6 lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          {/* Honeypot anti-spam : invisible pour les humains, vérifié par le serveur */}
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label htmlFor="website">Site web</label>
            <input
              type="text"
              id="website"
              name="website"
              value={formData.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className="block mb-2 font-medium">
                E-mail
              </label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={inputClasses(!!errors.email)}
              />
              {fieldError('email', errors.email)}
            </div>

            <div>
              <label htmlFor="name" className="block mb-2 font-medium">
                Nom{' '}
                <span className="font-normal text-paper/80">(facultatif)</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                maxLength={NAME_MAX}
                value={formData.name}
                onChange={handleChange}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={inputClasses(!!errors.name)}
              />
              {fieldError('name', errors.name)}
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block mb-2 font-medium">
              Votre projet
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              maxLength={MAX_MESSAGE}
              value={formData.message}
              onChange={handleChange}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error' : undefined}
              placeholder="Type de site, objectifs, délais, budget si vous l’avez…"
              className={cn(inputClasses(!!errors.message), 'resize-y')}
            />
            {fieldError('message', errors.message)}
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-brique w-full sm:w-auto disabled:opacity-60"
              >
                {isSubmitting
                  ? 'Envoi en cours…'
                  : 'Recevoir mon devis gratuit'}
              </button>
              <p className="mt-2 text-base text-paper/85 text-center sm:text-left">
                Réponse dans la journée, par e-mail.
              </p>
            </div>
            <div ref={widgetRef} className="empty:hidden" />
          </div>

          <p
            role="status"
            className="text-brique font-medium empty:mb-0 empty:-mt-3"
          >
            {successMessage}
          </p>

          <p className="text-sm text-paper/85">
            Votre message m’est transmis par e-mail et n’est pas conservé sur le
            site.{' '}
            <a
              href="/mentions-legales#confidentialite"
              className="underline underline-offset-4 hover:text-brique"
            >
              Confidentialité
            </a>
          </p>
        </form>

        <div className="lg:col-start-1 lg:row-start-2">
          <Text className="max-w-[40ch]">
            {todo('avis client court à afficher ici, avec l’accord du client.')}
          </Text>

          <ul className="mt-10 flex flex-wrap gap-3">
            <li>
              <a
                href={`mailto:${profile.email}`}
                onClick={copyEmail}
                className={cn(
                  'copy-pill inline-flex items-center gap-2 rounded-full border px-4 py-2 text-base transition-colors',
                  copied
                    ? 'is-copied border-brique bg-brique text-ink'
                    : 'border-white/30 hover:border-brique hover:text-brique'
                )}
              >
                {copied ? (
                  <CheckIcon
                    className="copy-pill-check size-4"
                    aria-hidden="true"
                  />
                ) : (
                  <MailIcon className="size-4" aria-hidden="true" />
                )}
                {profile.email}
                <span role="status" className="sr-only">
                  {copied ? 'Adresse copiée dans le presse-papier' : ''}
                </span>
              </a>
            </li>
            {socialLinks.map((social) => (
              <li key={social.name}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-base hover:border-brique hover:text-brique transition-colors"
                >
                  <social.icon className="size-4" aria-hidden="true" />
                  {social.name}
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Contact;
