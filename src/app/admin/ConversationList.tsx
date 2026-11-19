'use client';

import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import { cn } from '@/lib/utils';
import { deleteSelectedConversations } from './actions';
import type { Conversation } from './stats';
import { card } from './styles';

const dateTime = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Europe/Paris',
  dateStyle: 'medium',
  timeStyle: 'short',
});

const STATUS_LABELS: Record<string, string> = {
  interrompu: 'Interrompu',
  abandonné: 'Abandonné',
  indisponible: 'Indisponible',
};

function plural(count: number, word: string) {
  return `${count} ${word}${count > 1 ? 's' : ''}`;
}

export default function ConversationList({
  conversations,
}: {
  conversations: Conversation[];
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  // Les conversations déjà supprimées disparaissent de la sélection
  const count = conversations.filter(({ id }) => selected.has(id)).length;
  const allSelected = count === conversations.length;

  function toggle(id: string) {
    setSelected((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  function toggleAll() {
    setSelected(
      allSelected ? new Set() : new Set(conversations.map(({ id }) => id))
    );
  }

  return (
    <form
      action={deleteSelectedConversations}
      onSubmit={(event) => {
        const message = `Supprimer ${plural(count, 'conversation')} ? C’est définitif.`;
        if (!window.confirm(message)) event.preventDefault();
      }}
      className="mt-6"
    >
      <div className="sticky top-0 z-20 -mx-4 flex flex-wrap items-center justify-between gap-3 bg-paper/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <label className="flex cursor-pointer items-center gap-3 text-base">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={toggleAll}
            className="size-5 accent-violette"
          />
          Tout sélectionner
        </label>
        <DeleteButton count={count} />
      </div>

      <ul className="mt-3 flex flex-col gap-3">
        {conversations.map((conversation) => (
          <li key={conversation.id} className="flex items-start gap-3">
            <label className="flex cursor-pointer p-1 pt-6 sm:pt-7">
              <input
                type="checkbox"
                name="id"
                value={conversation.id}
                checked={selected.has(conversation.id)}
                onChange={() => toggle(conversation.id)}
                aria-label={`Sélectionner la conversation du ${dateTime.format(new Date(conversation.start))}`}
                className="size-5 accent-violette"
              />
            </label>
            <ConversationCard
              conversation={conversation}
              selected={selected.has(conversation.id)}
            />
          </li>
        ))}
      </ul>
    </form>
  );
}

function DeleteButton({ count }: { count: number }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={count === 0 || pending}
      className="btn btn-ink py-2! px-4! disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-ink"
    >
      {pending
        ? 'Suppression…'
        : count > 0
          ? `Supprimer (${count})`
          : 'Supprimer'}
    </button>
  );
}

function ConversationCard({
  conversation,
  selected,
}: {
  conversation: Conversation;
  selected: boolean;
}) {
  const [first] = conversation.turns;
  const problems = conversation.turns.filter((turn) => turn.status !== 'ok');

  return (
    <details
      className={cn(
        card,
        'group min-w-0 flex-1 p-0! transition-colors',
        selected && 'border-violette'
      )}
    >
      <summary className="flex cursor-pointer list-none flex-col gap-1 p-5 sm:p-6">
        <span className="text-sm text-muted">
          {dateTime.format(new Date(conversation.start))} ·{' '}
          {plural(conversation.turns.length, 'échange')}
          {problems.length > 0 && (
            <span className="ml-2 rounded-full bg-brique/50 px-2 py-0.5 text-xs font-semibold text-ink">
              {STATUS_LABELS[problems[0].status]}
            </span>
          )}
        </span>
        <span className="font-semibold line-clamp-2 group-open:line-clamp-none">
          {first.question}
        </span>
      </summary>
      <ol className="flex flex-col gap-6 border-t border-line p-5 sm:p-6">
        {conversation.turns.map((turn) => (
          <li key={`${turn.turn}-${turn.time}`}>
            <p className="font-semibold">{turn.question}</p>
            <p className="mt-2 whitespace-pre-wrap text-base text-ink-soft">
              {turn.reply || '—'}
            </p>
            <p className="mt-2 text-xs text-muted">
              {[
                STATUS_LABELS[turn.status],
                turn.provider,
                turn.model,
                `${(turn.durationMs / 1000).toFixed(1)} s`,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </li>
        ))}
      </ol>
    </details>
  );
}
