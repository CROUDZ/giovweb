'use client';

import React, { useState, useRef } from 'react';
import { m, useInView } from 'framer-motion';
import {
  Send,
  MapPin,
  AlertCircle,
  CheckCircle,
  ArrowUpRight,
} from 'lucide-react';
import { StaggerContainer, staggerItem } from '@/components/AnimatedElements';
import { cn } from '@/lib/utils';

import GithubSvg from '@/assets/github.svg';
import DiscordSvg from '@/assets/discord.svg';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type TurnstileWindow = Window & {
  turnstile?: {
    render: (
      element: string,
      options: {
        sitekey?: string;
        callback: (token: string) => void;
        'error-callback': () => void;
      }
    ) => void;
  };
};

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [lastSubmitTime, setLastSubmitTime] = useState(0);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (formData.name.trim().length < 2) {
      newErrors.name = 'Le nom doit contenir au moins 2 caractères';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Veuillez entrer une adresse email valide';
    }

    if (formData.message.trim().length < 10) {
      newErrors.message = 'Le message doit contenir au moins 10 caractères';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (successMessage) setSuccessMessage('');
  };

  const waitForTurnstile = async (): Promise<NonNullable<TurnstileWindow['turnstile']>> => {
    const timeout = 2000;
    const delay = 100;
    let elapsed = 0;

    return new Promise((resolve, reject) => {
      const check = () => {
        const turnstile = (window as TurnstileWindow).turnstile;
        if (turnstile) {
          resolve(turnstile);
          return;
        }

        elapsed += delay;
        if (elapsed >= timeout) {
          reject('Turnstile not loaded');
          return;
        }

        window.setTimeout(check, delay);
      };

      check();
    });
  };

  const getTurnstileToken = async (): Promise<string> => {
    const turnstile = await waitForTurnstile();

    return new Promise((resolve, reject) => {
      turnstile.render('#turnstile-widget', {
        sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITEKEY,
        callback: (token: string) => {
          resolve(token);
        },
        'error-callback': () => reject('Turnstile error'),
      });
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.website) {
      setSuccessMessage('Message envoyé avec succès !');
      setFormData({ name: '', email: '', message: '', website: '' });
      return;
    }

    const now = Date.now();
    if (now - lastSubmitTime < 30000) {
      setErrors({
        message: 'Veuillez patienter avant de renvoyer un message.',
      });
      return;
    }

    if (!validateForm()) return;

    setIsSubmitting(true);
    setLastSubmitTime(now);

    try {
      const token = await getTurnstileToken();

      const res = await fetch('/.netlify/functions/sendEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          turnstileToken: token,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Erreur lors de l'envoi");
      }

      setFormData({ name: '', email: '', message: '', website: '' });
      setSuccessMessage('Message envoyé avec succès !');
    } catch (error) {
      console.error('Contact submit error:', error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : typeof error === 'string'
          ? error
          : 'Une erreur s\'est produite. Réessayez plus tard.';

      setErrors({
        message: errorMessage.includes('Turnstile')
          ? "Une erreur de vérification Turnstile s'est produite. Réessayez plus tard."
          : 'Une erreur s\'est produite. Réessayez plus tard.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { name: 'GitHub', icon: GithubSvg, url: 'https://github.com/CROUDZ' },
    { name: 'Discord', icon: DiscordSvg, url: 'https://discord.gg/gD5gDDmP4r' },
  ];

  const getInputClasses = (fieldName: string, hasError: boolean) =>
    cn(
      'w-full px-5 py-4 rounded-xl bg-bg-tertiary border transition-all duration-300',
      'text-text-primary placeholder-text-muted focus:outline-none',
      hasError
        ? 'border-red-500/50'
        : focusedField === fieldName
          ? 'border-accent-primary shadow-accent'
          : 'border-border-subtle hover:border-border-medium'
    );

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-24 lg:py-32 relative overflow-hidden"
    >
      <div className="container-narrow">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge mb-6">Contact</span>

          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-text-primary">
            Travaillons{' '}
            <span className="relative inline-block">
              <span className="text-accent-primary">ensemble</span>
              <m.span
                className="absolute -bottom-2 left-0 h-1 rounded-full bg-accent-primary"
                initial={{ width: 0 }}
                animate={isInView ? { width: '100%' } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </span>
          </h2>

          <p className="text-lg max-w-2xl mx-auto text-text-secondary">
            Vous avez un projet en tête ? Discutons de vos idées.
          </p>
        </m.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <StaggerContainer
            className="lg:col-span-2 space-y-5"
            staggerDelay={0.1}
          >
            <m.div
              variants={staggerItem}
              className="group p-5 rounded-2xl transition-all duration-300 hover:translate-x-2 bg-bg-secondary border border-border-subtle"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-accent-muted">
                  <MapPin className="w-5 h-5 text-accent-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-1 text-text-primary">
                    Localisation
                  </h3>
                  <p className="text-sm text-text-secondary">
                    France, Toulouse
                  </p>
                </div>
              </div>
            </m.div>

            <m.div
              variants={staggerItem}
              className="p-5 rounded-2xl bg-bg-secondary border border-border-subtle"
            >
              <h3 className="font-medium mb-4 text-text-primary">Réseaux</h3>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <m.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 bg-bg-tertiary border border-border-subtle hover:border-accent-primary"
                    whileHover={{ scale: 1.05 }}
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5 text-text-muted" />
                  </m.a>
                ))}
              </div>
            </m.div>
          </StaggerContainer>

          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl space-y-6 bg-bg-secondary border border-border-subtle"
            >
              {/* Honeypot anti-spam */}
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="website">Website</label>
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

              {successMessage && (
                <m.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-accent-muted border border-border-accent"
                >
                  <CheckCircle className="w-5 h-5 text-accent-primary" />
                  <span className="text-accent-primary">{successMessage}</span>
                </m.div>
              )}

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2 text-text-secondary"
                >
                  Nom
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className={getInputClasses('name', !!errors.name)}
                  placeholder="Votre nom"
                />
                {errors.name && (
                  <m.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-2 text-sm text-red-400 flex items-center gap-1"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.name}
                  </m.p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2 text-text-secondary"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className={getInputClasses('email', !!errors.email)}
                  placeholder="votre@email.com"
                />
                {errors.email && (
                  <m.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-2 text-sm text-red-400 flex items-center gap-1"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.email}
                  </m.p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2 text-text-secondary"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  rows={5}
                  className={cn(
                    getInputClasses('message', !!errors.message),
                    'resize-none'
                  )}
                  placeholder="Décrivez votre projet..."
                />
                {errors.message && (
                  <m.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-2 text-sm text-red-400 flex items-center gap-1"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {errors.message}
                  </m.p>
                )}
              </div>

              <m.button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full justify-center cursor-pointer disabled:opacity-50 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Envoyer le message
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </>
                )}
              </m.button>
              <div className="flex justify-center">
                <div
                  id="turnstile-widget"
                  className="cf-turnstile"
                />
              </div>
            </form>
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
