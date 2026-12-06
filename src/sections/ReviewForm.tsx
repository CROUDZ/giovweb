'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { StarIcon } from '@/components/icons';
import {
  LINK_MAX,
  NAME_MAX,
  RATING_MAX,
  ROLE_MAX,
  TEXT_MAX,
  validateReview,
  type ReviewErrors,
} from '@/lib/reviews/validate';
import { getTurnstileToken, loadTurnstile } from '@/lib/turnstile-widget';
import { useFormDraft } from '@/lib/form-draft';

// Le formulaire de dépôt d'un avis. Ce qui part d'ici est publié tel quel :
// il n'y a aucune étape de relecture derrière (voir src/app/api/avis/route.ts).

const EMPTY = {
  name: '',
  role: '',
  link: '',
  email: '',
  rating: 0,
  text: '',
};

const ReviewForm = () => {
  const router = useRouter();
  // Le brouillon est relu au montage : un avis en cours d'écriture survit à
  // une actualisation de la page. Le piège à robots reste en dehors, ce n'est
  // pas le visiteur qui le remplit.
  const [formData, setFormData] = useFormDraft('avis', EMPTY);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<ReviewErrors>({});
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const widgetRef = useRef<HTMLDivElement>(null);

  // Précharge le script anti-robot quand le formulaire approche de l'écran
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ReviewErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Même validation que le serveur : les messages d'aide arrivent avant
    // l'aller-retour
    const checked = validateReview(formData);
    if (checked.errors) {
      setErrors(checked.errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const turnstileToken = await getTurnstileToken(widgetRef.current);
      const res = await fetch('/api/avis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...checked.data,
          website: honeypot,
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

      setFormData(EMPTY);
      setHoneypot('');
      setSent(true);
      // L'avis est en ligne : la liste de la page le montre après rechargement
      router.refresh();
    } catch (error) {
      const reason = error instanceof Error ? error.message : '';
      setErrors({
        text: reason.startsWith('Turnstile')
          ? 'La vérification anti-robot a échoué. Rechargez la page puis renvoyez votre avis.'
          : reason === 'trop'
            ? 'Vous avez déjà envoyé plusieurs avis. Réessayez dans une heure.'
            : 'Votre avis n’a pas pu être envoyé. Réessayez dans quelques minutes.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses = (hasError: boolean) =>
    cn(
      'w-full rounded-xl bg-white/80 px-4 py-3 text-ink placeholder:text-muted',
      'border transition-colors focus:outline-none focus:border-violette',
      hasError ? 'border-[#b4231a]' : 'border-line hover:border-ink/40'
    );

  const fieldError = (id: string, message?: string) =>
    message ? (
      <p id={`${id}-error`} className="mt-2 text-base text-[#8a1a12]">
        {message}
      </p>
    ) : null;

  if (sent) {
    return (
      <div className="rounded-2xl border-2 border-violette bg-white/70 p-6 sm:p-8">
        <h3 className="heading text-2xl text-violette">Merci.</h3>
        <p className="mt-3 leading-relaxed">
          Votre avis est en ligne sur cette page, dans le texte que vous avez
          écrit. Je le découvre en même temps que les visiteurs&nbsp;: je n’y
          toucherai pas.
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onFocus={loadTurnstile}
      noValidate
      className="space-y-6"
    >
      {/* Honeypot anti-spam : invisible pour les humains, vérifié par le serveur */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="avis-website">Site web</label>
        <input
          type="text"
          id="avis-website"
          name="website"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <fieldset>
        <legend className="mb-2 font-medium">Votre note</legend>
        <div className="flex gap-1">
          {Array.from({ length: RATING_MAX }, (_, index) => {
            const value = index + 1;
            return (
              <label key={value} className="cursor-pointer p-1">
                <input
                  type="radio"
                  name="rating"
                  value={value}
                  checked={formData.rating === value}
                  onChange={() => {
                    setFormData((prev) => ({ ...prev, rating: value }));
                    setErrors((prev) => ({ ...prev, rating: undefined }));
                  }}
                  className="peer sr-only"
                />
                <StarIcon
                  aria-hidden="true"
                  className={cn(
                    'size-9 rounded transition-colors',
                    'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-violette',
                    value <= formData.rating ? 'text-violette' : 'text-ink/20'
                  )}
                />
                <span className="sr-only">
                  {value} sur {RATING_MAX}
                </span>
              </label>
            );
          })}
        </div>
        {fieldError('rating', errors.rating)}
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="avis-name" className="mb-2 block font-medium">
            Votre nom
          </label>
          <input
            type="text"
            id="avis-name"
            name="name"
            autoComplete="name"
            maxLength={NAME_MAX}
            value={formData.name}
            onChange={handleChange}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'avis-name-error' : undefined}
            className={inputClasses(!!errors.name)}
          />
          {fieldError('avis-name', errors.name)}
        </div>

        <div>
          <label htmlFor="avis-role" className="mb-2 block font-medium">
            Votre activité{' '}
            <span className="font-normal text-muted">(facultatif)</span>
          </label>
          <input
            type="text"
            id="avis-role"
            name="role"
            maxLength={ROLE_MAX}
            value={formData.role}
            onChange={handleChange}
            placeholder="Boulangerie à Toulouse, association…"
            aria-invalid={!!errors.role}
            aria-describedby={errors.role ? 'avis-role-error' : undefined}
            className={inputClasses(!!errors.role)}
          />
          {fieldError('avis-role', errors.role)}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="avis-link" className="mb-2 block font-medium">
            Le site ou le projet{' '}
            <span className="font-normal text-muted">(facultatif)</span>
          </label>
          <input
            type="url"
            inputMode="url"
            id="avis-link"
            name="link"
            maxLength={LINK_MAX}
            value={formData.link}
            onChange={handleChange}
            placeholder="exemple.fr"
            aria-invalid={!!errors.link}
            aria-describedby={
              errors.link ? 'avis-link-error' : 'avis-link-aide'
            }
            className={inputClasses(!!errors.link)}
          />
          {errors.link ? (
            fieldError('avis-link', errors.link)
          ) : (
            <p id="avis-link-aide" className="mt-2 text-sm text-muted">
              Celui que j’ai réalisé pour vous. Il sera affiché avec votre avis.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="avis-email" className="mb-2 block font-medium">
            Votre e-mail{' '}
            <span className="font-normal text-muted">
              (facultatif, jamais publié)
            </span>
          </label>
          <input
            type="email"
            id="avis-email"
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'avis-email-error' : undefined}
            className={inputClasses(!!errors.email)}
          />
          {fieldError('avis-email', errors.email)}
        </div>
      </div>

      <div>
        <label htmlFor="avis-text" className="mb-2 block font-medium">
          Votre avis
        </label>
        <textarea
          id="avis-text"
          name="text"
          rows={6}
          maxLength={TEXT_MAX}
          value={formData.text}
          onChange={handleChange}
          placeholder="Ce qui s’est bien passé, ce qui s’est moins bien passé, le résultat…"
          aria-invalid={!!errors.text}
          aria-describedby={errors.text ? 'avis-text-error' : undefined}
          className={cn(inputClasses(!!errors.text), 'resize-y')}
        />
        {fieldError('avis-text', errors.text)}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-ink w-full sm:w-auto disabled:opacity-60"
        >
          {isSubmitting ? 'Envoi en cours…' : 'Publier mon avis'}
        </button>
        <div ref={widgetRef} className="empty:hidden" />
      </div>

      <p className="text-sm text-muted">
        Votre avis paraît aussitôt sur cette page, avec votre nom, votre
        activité, votre note et le lien que vous laissez. Votre e-mail ne sert
        qu’à vous recontacter et n’est jamais affiché.
      </p>
    </form>
  );
};

export default ReviewForm;
