'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export const PREFILL_CONTACT_EVENT = 'assistant:prefill-contact';

const MAX_USER_MESSAGES = 10;
const MAX_CHARS = 1000;

const suggestions = [
  'Combien coûte un site vitrine ?',
  'En combien de temps mon site peut-il être prêt ?',
  'Quel est le parcours de Giovanni ?',
  'Comment Giovanni utilise-t-il l’IA ?',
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

const Assistant = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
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
          ? 'Vous avez envoyé beaucoup de messages. Réessayez dans quelques minutes, ou écrivez directement à Giovanni.'
          : 'L’assistant ne répond pas pour le moment. Réessayez, ou écrivez directement à Giovanni via le formulaire.'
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

  const continueInForm = () => {
    const questions = userMessages.map((m) => `- ${m.content}`).join('\n');
    const message = `Bonjour Giovanni, j’ai posé ces questions à votre assistant :\n${questions}\n\nMon projet : `;
    window.dispatchEvent(
      new CustomEvent(PREFILL_CONTACT_EVENT, {
        detail: message.slice(0, 850),
      })
    );
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="assistant"
      className="bg-white/60 border-t border-line"
      aria-labelledby="assistant-title"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-28 grid gap-8 md:gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-20">
        <div>
          <h2
            id="assistant-title"
            className="heading text-[clamp(2.25rem,5vw,3.75rem)] max-w-[14ch]"
          >
            Une question&nbsp;? Demandez à mon assistant
          </h2>
          <div className="mt-6 md:mt-8 space-y-4 md:space-y-5 max-w-[45ch] leading-relaxed">
            <p>
              Cette IA connaît mon parcours, mes services, mes prix de départ et
              mes délais. Elle vous répond tout de suite, à toute heure.
            </p>
            <p className="text-muted text-base">
              Elle peut se tromper et ne fait pas de devis&nbsp;: pour un prix
              précis, écrivez-moi, c’est gratuit et je réponds dans la journée.
            </p>
            <p className="text-muted text-base">
              Vos questions et ses réponses sont transmises à un fournisseur
              d’IA et conservées pour que je puisse améliorer l’assistant. N’y
              écrivez pas d’informations personnelles.{' '}
              <a
                href="/mentions-legales#confidentialite"
                className="underline underline-offset-4 hover:text-ink"
              >
                Confidentialité
              </a>
            </p>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-line bg-paper overflow-hidden">
          <div
            ref={logRef}
            role="log"
            aria-live="polite"
            aria-label="Conversation avec l’assistant"
            className="h-[22rem] sm:h-[26rem] md:h-[30rem] overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-4"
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
                className="flex flex-wrap gap-2 pt-2"
                aria-label="Exemples de questions"
              >
                {suggestions.map((suggestion) => (
                  <li key={suggestion}>
                    <button
                      type="button"
                      onClick={() => send(suggestion)}
                      className="rounded-full border border-violette/40 px-4 py-2 text-base text-violette hover:bg-violette hover:text-paper transition-colors"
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
            className="border-t border-line bg-white p-3 sm:p-4"
          >
            {error && (
              <p role="alert" className="mb-3 text-base text-[#a8321f]">
                {error}
              </p>
            )}

            {limitReached ? (
              <p className="text-base text-muted">
                Pour aller plus loin, le mieux est d’écrire directement à
                Giovanni.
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
                  className="min-w-0 flex-1 resize-none rounded-xl border border-line bg-paper px-4 py-3 text-base max-h-32 focus:outline-none focus:border-violette"
                />
                {/* Sur mobile, une icône : le champ garde la largeur */}
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="btn btn-ink size-12 shrink-0 p-0 sm:size-auto sm:px-[1.4rem] sm:py-[0.8rem] disabled:opacity-50"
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
                className="mt-3 text-base font-medium text-violette underline underline-offset-4 hover:text-ink"
              >
                Reprendre mes questions dans le formulaire de contact
              </button>
            )}
          </form>
        </div>
      </div>
    </section>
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
        'max-w-[85%] rounded-2xl px-4 py-3 text-base leading-relaxed whitespace-pre-line',
        role === 'user'
          ? 'bg-ink text-paper rounded-br-md'
          : 'bg-white border border-line rounded-bl-md'
      )}
    >
      <span className="sr-only">
        {role === 'user' ? 'Vous : ' : 'Assistant : '}
      </span>
      {children}
    </p>
  </div>
);

export default Assistant;
