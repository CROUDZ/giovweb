'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { prefillContact } from '@/lib/contact-prefill';
import { useFormDraft } from '@/lib/form-draft';
import { ChatIcon, CloseIcon } from '@/components/icons';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const MAX_USER_MESSAGES = 10;
const MAX_CHARS = 1000;

const suggestions = [
  'Combien coûte un site vitrine ?',
  'En combien de temps mon site peut-il être prêt ?',
  'Quel est le parcours de Giovanni ?',
  'Comment Giovanni utilise-t-il l’IA ?',
];

const greeting =
  'Bonjour, je suis l’assistant de Giovanni. Posez-moi vos questions sur ses services, ses prix de départ, ses délais ou son parcours.';

// Rend les liens cliquables dans les réponses en texte brut
const linkify = (text: string) =>
  text.split(/(https?:\/\/[^\s)]+)/g).map((part, index) =>
    /^https?:\/\//.test(part) ? (
      <a
        key={index}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 break-all"
      >
        {part.replace(/^https?:\/\//, '')}
      </a>
    ) : (
      part
    )
  );

// L'assistant n'a plus de page : il vit dans la bande « Parlons de votre
// projet » de l'accueil, sous la forme d'un bouton qui ouvre la conversation
// par-dessus la page. Le formulaire reste juste derrière : les questions
// posées ici peuvent y repartir en un clic.
const Assistant = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const close = () => dialogRef.current?.close();

  return (
    <div className="border-t border-white/20 pt-8">
      <h3 className="heading text-2xl text-brique">
        Une question tout de suite&nbsp;?
      </h3>
      <p className="mt-3 text-base leading-relaxed text-paper/90 max-w-[42ch]">
        Mon assistant connaît mes services, mes prix de départ, mes délais et
        mon parcours. Il répond à toute heure, sans attendre ma réponse.
      </p>
      <button
        type="button"
        onClick={() => {
          dialogRef.current?.showModal();
          setOpen(true);
        }}
        className="btn btn-ghost-light mt-6 w-full sm:w-auto"
        data-track="assistant"
      >
        <ChatIcon className="size-5" aria-hidden="true" />
        Discuter avec l’assistant
      </button>

      {/* La conversation n'est montée qu'une fois la boîte ouverte : tant
          qu'on n'a pas cliqué, rien ne tourne. Fermeture par le bouton, par la
          touche Échap ou par un clic sur le fond. */}
      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-label="Conversation avec l’assistant de Giovanni"
        /* Pas de classe d'affichage ici : elle écraserait le « display: none »
           que le navigateur applique à une boîte fermée. */
        className={cn(
          'on-dark m-auto w-[min(34rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl',
          'h-[min(40rem,calc(100dvh-1.5rem))] max-h-none max-w-none border border-white/15',
          'bg-ink p-0 text-paper backdrop:bg-ink/80'
        )}
      >
        {open && <Conversation onClose={close} />}
      </dialog>
    </div>
  );
};

const Conversation = ({ onClose }: { onClose: () => void }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  // Question commencée puis abandonnée : elle revient dans le champ à la
  // réouverture de la boîte, et après une actualisation de la page. Les
  // réponses déjà reçues, elles, ne sont pas gardées.
  const [input, setInput] = useFormDraft<string>('assistant', '');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  // Regroupe les messages d'une même visite dans le journal du serveur
  const conversationId = useRef('');

  const userMessages = messages.filter((m) => m.role === 'user');
  const limitReached = userMessages.length >= MAX_USER_MESSAGES;

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' });
  }, [messages, isLoading]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || isLoading || limitReached) return;

    const history: ChatMessage[] = [...messages, { role: 'user', content }];
    setMessages(history);
    setInput('');
    setError('');
    setIsLoading(true);
    // randomUUID n'existe qu'en HTTPS (ou sur localhost)
    conversationId.current ||=
      crypto.randomUUID?.() ?? Math.random().toString(36).slice(2);

    let reply = '';
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history,
          conversationId: conversationId.current,
        }),
      });

      if (!res.ok || !res.body) {
        throw new Error(res.status === 429 ? 'rate' : 'error');
      }

      // La réponse arrive par morceaux : on l'affiche au fur et à mesure
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setMessages([...history, { role: 'assistant', content: reply }]);
      }

      reply = reply.trim();
      if (!reply) throw new Error('error');
      setMessages([...history, { role: 'assistant', content: reply }]);
    } catch (err) {
      // Coupure en cours de réponse : on garde ce qui est déjà arrivé
      if (reply.trim()) {
        setMessages([...history, { role: 'assistant', content: reply.trim() }]);
        return;
      }
      setMessages(messages);
      setInput(content);
      setError(
        err instanceof Error && err.message === 'rate'
          ? 'Vous avez envoyé beaucoup de messages. Réessayez dans quelques minutes, ou écrivez à Giovanni avec le formulaire.'
          : 'L’assistant ne répond pas pour le moment. Réessayez, ou écrivez à Giovanni avec le formulaire.'
      );
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    send(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  // Les questions deviennent le début du message : la boîte se ferme, le
  // formulaire juste derrière se remplit et prend le focus sur l'e-mail
  const continueInForm = () => {
    const questions = userMessages.map((m) => `- ${m.content}`).join('\n');
    const message = `Bonjour Giovanni, j’ai posé ces questions à votre assistant :\n${questions}\n\nMon projet : `;
    onClose();
    prefillContact(message.slice(0, 850));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-4 border-b border-white/15 px-4 py-3 sm:px-5">
        <p className="heading text-lg">
          L’assistant de Giovanni
          <span className="block text-sm font-normal text-paper/70">
            Réponses immédiates, à toute heure
          </span>
        </p>
        <button
          type="button"
          onClick={onClose}
          className="btn btn-ghost-light shrink-0 px-4 py-2"
        >
          Fermer
          <CloseIcon className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Conversation avec l’assistant"
        className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 sm:p-5"
      >
        <Bubble role="assistant">{greeting}</Bubble>

        {messages.map((message, index) => (
          <Bubble key={index} role={message.role}>
            {message.role === 'assistant'
              ? linkify(message.content)
              : message.content}
          </Bubble>
        ))}

        {isLoading && messages.at(-1)?.role === 'user' && (
          <Bubble role="assistant">
            <span className="sr-only">L’assistant écrit…</span>
            <span className="typing-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </Bubble>
        )}

        {messages.length === 0 && (
          <ul
            className="flex flex-wrap gap-2 pt-1"
            aria-label="Exemples de questions"
          >
            {suggestions.map((suggestion) => (
              <li key={suggestion}>
                <button
                  type="button"
                  onClick={() => send(suggestion)}
                  className="rounded-full border border-white/30 px-4 py-2 text-base transition-colors hover:border-brique hover:text-brique"
                >
                  {suggestion}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="border-t border-white/15 bg-ink-soft/60 p-3 sm:p-4"
      >
        {error && (
          <p role="alert" className="mb-3 text-base text-[#ffc2b8]">
            {error}
          </p>
        )}

        {limitReached ? (
          <p className="text-base text-paper/85">
            Pour aller plus loin, le mieux est d’écrire directement à Giovanni.
          </p>
        ) : (
          <div className="flex items-end gap-2">
            <label htmlFor="assistant-input" className="sr-only">
              Votre question
            </label>
            <textarea
              ref={inputRef}
              id="assistant-input"
              rows={1}
              maxLength={MAX_CHARS}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Posez votre question…"
              className="min-w-0 flex-1 resize-none rounded-xl border border-white/25 bg-ink px-4 py-3 text-base text-paper placeholder:text-paper/60 max-h-32 transition-colors hover:border-white/45 focus:outline-none focus:border-brique"
            />
            {/* Sur mobile, une icône : le champ garde la largeur */}
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="btn btn-brique size-12 shrink-0 p-0 sm:size-auto sm:px-[1.4rem] sm:py-[0.8rem] disabled:opacity-50"
            >
              <svg
                viewBox="0 0 20 20"
                className="size-5 sm:hidden"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
              <span className="sr-only sm:not-sr-only">Envoyer</span>
            </button>
          </div>
        )}

        {userMessages.length > 0 && (
          <button
            type="button"
            onClick={continueInForm}
            className="mt-3 text-base font-medium text-brique underline underline-offset-4 hover:text-paper"
          >
            Reprendre mes questions dans le formulaire
          </button>
        )}

        <p className="mt-3 text-sm text-paper/80">
          L’assistant peut se tromper et ne fait pas de devis&nbsp;: pour un
          prix précis, écrivez à Giovanni. Vos questions sont transmises à un
          fournisseur d’IA et conservées pour améliorer l’assistant&nbsp;; n’y
          écrivez pas d’informations personnelles.{' '}
          <a
            href="/mentions-legales#confidentialite"
            className="underline underline-offset-4 hover:text-brique"
          >
            Confidentialité
          </a>
        </p>
      </form>
    </div>
  );
};

const Bubble = ({
  role,
  children,
}: {
  role: ChatMessage['role'];
  children: React.ReactNode;
}) => (
  <div
    className={cn('flex', role === 'user' ? 'justify-end' : 'justify-start')}
  >
    <p
      className={cn(
        'max-w-[88%] rounded-2xl px-4 py-2.5 text-base leading-relaxed whitespace-pre-line',
        role === 'user'
          ? 'bg-brique text-ink rounded-br-md'
          : 'bg-ink-soft text-paper rounded-bl-md'
      )}
    >
      <span className="sr-only">
        {role === 'user' ? 'Vous : ' : 'Assistant : '}
      </span>
      {children}
    </p>
  </div>
);

export default Assistant;
