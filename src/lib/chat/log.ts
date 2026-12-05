import {
  appendLine,
  parseJsonLines,
  readLines,
  withLock,
  writeLines,
} from '@/lib/store';

// Journal des conversations avec l'assistant : une ligne JSON par échange
// (question du visiteur + réponse), regroupées par conversationId.
// Écrit dans le stockage du site (voir src/lib/store.ts) et dans les logs du
// serveur, qui restent consultables même si le stockage est indisponible.

export type ChatLogEntry = {
  conversationId: string;
  turn: number;
  question: string;
  reply: string;
  // ok : réponse complète ; interrompu : coupure côté fournisseur ;
  // abandonné : le visiteur a quitté la page ; indisponible : aucun fournisseur
  status: 'ok' | 'interrompu' | 'abandonné' | 'indisponible';
  provider: string | null;
  model: string | null;
  durationMs: number;
};

export const CHAT_LOG_KEY = 'chat/log.jsonl';

export async function logChat(entry: ChatLogEntry) {
  const line = JSON.stringify({ time: new Date().toISOString(), ...entry });
  console.info(`[chat] ${line}`);

  try {
    await appendLine(CHAT_LOG_KEY, line);
  } catch (error) {
    console.error('Chat : écriture du journal impossible :', error);
  }
}

export async function readChatLog<T extends ChatLogEntry>() {
  return parseJsonLines<T>(await readLines(CHAT_LOG_KEY));
}

// Retire du journal tous les échanges des conversations données
export function deleteConversations(ids: string[]) {
  const toDelete = new Set(ids);

  return withLock(async () => {
    const lines = await readLines(CHAT_LOG_KEY);
    if (!lines.length) return;

    const kept = lines.filter((line) => {
      try {
        return !toDelete.has(JSON.parse(line).conversationId);
      } catch {
        return true;
      }
    });

    if (kept.length !== lines.length) await writeLines(CHAT_LOG_KEY, kept);
  });
}
