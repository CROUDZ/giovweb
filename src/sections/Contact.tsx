"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  AlertCircle,
  ExternalLink,
  User,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

import GithubSvg from '@/assets/github.svg';
import DiscordSvg from '@/assets/discord.svg';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState('');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (formData.name.trim().length < 2) {
      newErrors.name = 'Le nom doit contenir au moins 2 caractères';
    } else if (formData.name.trim().length > 100) {
      newErrors.name = 'Le nom ne peut pas dépasser 100 caractères';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Veuillez entrer une adresse email valide';
    }

    if (formData.message.trim().length < 10) {
      newErrors.message = 'Le message doit contenir au moins 10 caractères';
    } else if (formData.message.trim().length > 60000) {
      newErrors.message = 'Le message ne peut pas dépasser 60000 caractères';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (errors[name as keyof FormErrors]) {
      setErrors({
        ...errors,
        [name]: undefined,
      });
    }

    if (successMessage) {
      setSuccessMessage('');
    }
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!validateForm()) return;

  setIsSubmitting(true);

  try {
    const res = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || 'Erreur lors de l’envoi de l’email.');
    }

    setIsSubmitting(false);
    setFormData({ name: '', email: '', message: '' });
    setErrors({});
    setSuccessMessage(
      'Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.'
    );
  } catch (err: any) {
    console.error(err);
    setIsSubmitting(false);
    setErrors({
      message: err.message || 'Une erreur est survenue. Veuillez réessayer.',
    });
  }
};


  const contactMethods = [
    /*{
      icon: <SiLinkedin className="w-8 h-8" />,
      title: 'LinkedIn',
      description: 'Connectons-nous professionnellement',
      subtitle: 'Réponse sous 24h',
      href: 'https://www.linkedin.com/in/giovanni-di-via-b2ba08291',
      color: 'from-blue-600 to-blue-800',
      hoverColor: 'hover:from-blue-500 hover:to-blue-700',
      primary: true,
    },*/
    {
      icon: <DiscordSvg className="w-8 h-8" />,
      title: 'Discord',
      description: 'Discussion instantanée disponible',
      subtitle: 'croudz_',
      href: 'https://discord.com/users/585889513935601666',
      color: 'from-indigo-600 to-purple-600',
      hoverColor: 'hover:from-indigo-500 hover:to-purple-500',
      primary: true,
    },
  ];

  const additionalInfo = [
    {
      icon: <GithubSvg className="w-6 h-6" />,
      title: 'GitHub',
      description: 'Découvrez mes projets',
      href: 'https://github.com/CROUDZ',
      color: 'text-gray-400 hover:text-white',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Localisation',
      description: 'France, Toulouse',
      color: 'text-purple-400',
    },
  ];

  return (
    <section id="contact" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ staggerChildren: 0.1 }}
        >
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-blue-900/20 text-blue-400 rounded-full text-sm font-medium mb-4">
              Contact
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Démarrons votre{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                projet ensemble
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Plusieurs moyens de me contacter selon vos préférences. Choisissez
              celui qui vous convient le mieux !
            </p>
          </motion.div>

          {/* Contact rapide */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-2">Contact direct</h3>
              <p className="text-gray-400">
                Pour une réponse rapide et personnalisée
              </p>
            </div>

            <div className="flex flex-row flex-wrap justify-center gap-6 max-w-4xl mx-auto">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={index}
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    'group relative p-8 bg-gradient-to-br rounded-2xl border border-gray-700/50 hover:border-gray-600 transition-all duration-300 overflow-hidden',
                    method.color,
                    method.hoverColor
                  )}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                        {method.icon}
                      </div>
                      <ExternalLink className="w-5 h-5 opacity-60 group-hover:opacity-100 transition-opacity" />
                    </div>

                    <h4 className="text-2xl font-bold mb-2">{method.title}</h4>
                    <p className="text-white/80 mb-3">{method.description}</p>
                    <p className="text-sm text-white/60 font-medium">
                      {method.subtitle}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Séparateur "OU" */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center mb-16"
          >
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gray-600"></div>
            <div className="px-8 py-3 bg-gray-800 border border-gray-700 rounded-full">
              <span className="text-gray-300 font-medium">OU</span>
            </div>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gray-600"></div>
          </motion.div>

          {/* Formulaire et informations */}
          <div className="flex flex-col justify-center gap-8 max-w-7xl mx-auto">
            {/* Formulaire de contact */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="bg-gradient-to-br from-blue-900/10 to-purple-900/10 p-8 lg:p-12 rounded-2xl border border-gray-700/50">
                <div className="flex items-center gap-3 mb-8">
                  <Mail className="w-6 h-6 text-purple-400" />
                  <h3 className="text-2xl font-bold">Formulaire de contact</h3>
                </div>

                {/* Message de succès */}
                {successMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-green-900/20 border border-green-800 rounded-xl flex items-start gap-3"
                  >
                    <div className="p-1 bg-green-900/50 rounded-full">
                      <Mail className="w-4 h-4 text-green-400" />
                    </div>
                    <p className="text-green-200 text-sm">{successMessage}</p>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className={cn(
                          'w-full px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none focus:ring-2 transition-all backdrop-blur-sm',
                          errors.name
                            ? 'border-red-600 focus:ring-red-500'
                            : 'border-gray-600 focus:ring-blue-400 hover:border-gray-500'
                        )}
                        placeholder="Votre nom complet"
                      />
                      {errors.name && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-2 text-sm text-red-400 flex items-center gap-2"
                        >
                          <AlertCircle className="w-4 h-4" />
                          {errors.name}
                        </motion.p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={cn(
                          'w-full px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none focus:ring-2 transition-all backdrop-blur-sm',
                          errors.email
                            ? 'border-red-600 focus:ring-red-500'
                            : 'border-gray-600 focus:ring-blue-400 hover:border-gray-500'
                        )}
                        placeholder="votre@email.com"
                      />
                      {errors.email && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-2 text-sm text-red-400 flex items-center gap-2"
                        >
                          <AlertCircle className="w-4 h-4" />
                          {errors.email}
                        </motion.p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Message *{' '}
                      <span className="text-sm text-gray-500">
                        ({formData.message.length}/60000 caractères)
                      </span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className={cn(
                        'w-full px-4 py-3 bg-gray-800/50 border rounded-xl focus:outline-none focus:ring-2 transition-all backdrop-blur-sm',
                        errors.message
                          ? 'border-red-600 focus:ring-red-500'
                          : 'border-gray-600 focus:ring-blue-400 hover:border-gray-500'
                      )}
                      placeholder="Décrivez votre projet, vos besoins ou posez-moi vos questions..."
                    />
                    {errors.message && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 text-sm text-red-400 flex items-center gap-2"
                      >
                        <AlertCircle className="w-4 h-4" />
                        {errors.message}
                      </motion.p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Envoyer le message
                      </>
                    )}
                  </motion.button>
                </form>
              </div>
            </motion.div>
            {/* Informations supplémentaires */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 p-8 rounded-2xl border border-gray-700/50 h-fit">
                <div className="flex items-center gap-3 mb-6">
                  <User className="w-6 h-6 text-blue-400" />
                  <h3 className="text-xl font-bold">À propos</h3>
                </div>

                <div className="lg:space-x-16 flex lg:flex-row flex-col space-y-6 justify-start">
                  {additionalInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className={cn('p-2 rounded-lg', info.color)}>
                        {info.icon}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-200 mb-1">
                          {info.title}
                        </h4>
                        {info.href ? (
                          <a
                            href={info.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-blue-400 transition-colors text-sm flex items-center gap-1"
                          >
                            {info.description}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <p className="text-gray-400 text-sm">
                            {info.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
