import { parseJsonLines, readLines, withLock, writeLines } from '@/lib/store';

// Journal des conversations avec l'assistant : une ligne JSON par échange
// (question du visiteur + réponse), regroupées par conversationId.
// Écrit dans le stockage du site (voir src/lib/store.ts) et dans les logs du
// serveur, qui restent consultables même si le stockage est indisponible.
//
// Le journal ne garde que les CHAT_LOG_DAYS derniers jours, comme annoncé dans
// les mentions légales : les échanges plus anciens sont retirés à chaque
// écriture et à chaque lecture du tableau de bord.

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

// Durée de conservation du journal, en jours
export const CHAT_LOG_DAYS = 30;

const DAY_MS = 24 * 60 * 60 * 1000;

// Ne garde que les lignes écrites dans les CHAT_LOG_DAYS derniers jours.
// Une ligne sans date lisible est retirée : sa durée de conservation ne peut
// pas être garantie, donc elle n'a pas à rester.
export function keepRecent(lines: string[], now = Date.now()) {
  const limit = now - CHAT_LOG_DAYS * DAY_MS;

  return lines.filter((line) => {
    try {
      const time = Date.parse(JSON.parse(line).time);
      return time >= limit;
    } catch {
      return false;
    }
  });
}

export async function logChat(entry: ChatLogEntry) {
  const line = JSON.stringify({ time: new Date().toISOString(), ...entry });
  console.info(`[chat] ${line}`);

  try {
    // Réécriture complète plutôt qu'un simple ajout : c'est l'occasion de
    // retirer les échanges expirés, et le stockage Blob relit de toute façon
    // la clé entière pour y ajouter une ligne.
    await withLock(async () => {
      const lines = await readLines(CHAT_LOG_KEY);
      await writeLines(CHAT_LOG_KEY, [...keepRecent(lines), line]);
    });
  } catch (error) {
    console.error('Chat : écriture du journal impossible :', error);
  }
}

// Retire les échanges expirés et renvoie les lignes qui restent. Si le ménage
// échoue, les lignes encore valables sont quand même renvoyées : le tableau de
// bord reste consultable.
export function pruneChatLog(now = Date.now()) {
  return withLock(async () => {
    const lines = await readLines(CHAT_LOG_KEY);
    const kept = keepRecent(lines, now);

    if (kept.length !== lines.length) {
      try {
        await writeLines(CHAT_LOG_KEY, kept);
      } catch (error) {
        console.error('Chat : ménage du journal impossible :', error);
      }
    }

    return kept;
  });
}

export async function readChatLog<T extends ChatLogEntry>() {
  return parseJsonLines<T>(await pruneChatLog());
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
