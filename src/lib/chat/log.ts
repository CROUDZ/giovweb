import {
  appendFile,
  mkdir,
  readFile,
  rename,
  writeFile,
} from 'node:fs/promises';
import path from 'node:path';

// Journal des conversations avec l'assistant : une ligne JSON par échange
// (question du visiteur + réponse), regroupées par conversationId.
// Écrit dans un fichier (CHAT_LOG_FILE, par défaut logs/chat.jsonl) et dans
// les logs du serveur, pour les hébergeurs dont le disque n'est pas conservé.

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

export const CHAT_LOG_FILE = path.resolve(
  /*turbopackIgnore: true*/
  process.cwd(),
  process.env.CHAT_LOG_FILE || 'logs/chat.jsonl'
);

// Les écritures passent l'une après l'autre : un échange enregistré pendant
// une suppression ne doit pas être écrasé par la réécriture du fichier.
let queue: Promise<unknown> = Promise.resolve();

function withLock<T>(task: () => Promise<T>) {
  const run = queue.then(task, task);
  queue = run.catch(() => {});
  return run;
}

export async function logChat(entry: ChatLogEntry) {
  const line = JSON.stringify({ time: new Date().toISOString(), ...entry });
  console.info(`[chat] ${line}`);

  try {
    await withLock(async () => {
      await mkdir(path.dirname(CHAT_LOG_FILE), { recursive: true });
      await appendFile(CHAT_LOG_FILE, `${line}\n`);
    });
  } catch (error) {
    console.error('Chat : écriture du journal impossible :', error);
  }
}

// Retire du journal tous les échanges des conversations données
export function deleteConversations(ids: string[]) {
  const toDelete = new Set(ids);

  return withLock(async () => {
    let content: string;
    try {
      content = await readFile(CHAT_LOG_FILE, 'utf8');
    } catch {
      return;
    }

    const kept = content.split('\n').filter((line) => {
      if (!line.trim()) return false;
      try {
        return !toDelete.has(JSON.parse(line).conversationId);
      } catch {
        return true;
      }
    });

    // Fichier temporaire puis renommage : jamais de journal à moitié écrit
    const tempFile = `${CHAT_LOG_FILE}.tmp`;
    await writeFile(tempFile, kept.map((line) => `${line}\n`).join(''));
    await rename(tempFile, CHAT_LOG_FILE);
  });
}
