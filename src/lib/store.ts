import { get, list, put } from '@vercel/blob';
import {
  appendFile,
  mkdir,
  readFile,
  readdir,
  rename,
  writeFile,
} from 'node:fs/promises';
import path from 'node:path';

// Journaux du site (statistiques de visite, conversations de l'assistant) :
// une ligne JSON par événement, rangées sous une clé du genre
// « analytics/2026-12-05.jsonl ».
//
// Deux stockages derrière la même interface :
// - en développement, un fichier par clé sous LOG_DIR (logs/ par défaut) ;
// - en production, un stockage Blob privé, parce que le disque d'une fonction
//   Vercel est en lecture seule et remis à zéro à chaque déploiement.
//
// Le choix se fait sur NODE_ENV : même avec le jeton Blob récupéré en local
// (vercel env pull), les visites de développement n'atterrissent pas dans les
// statistiques du site en ligne.

const BLOB_OPTIONS = { access: 'private' } as const;

const useBlob =
  process.env.NODE_ENV === 'production' &&
  Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

const LOG_DIR = process.env.LOG_DIR || 'logs';

function filePath(key: string) {
  return path.resolve(
    /*turbopackIgnore: true*/
    process.cwd(),
    LOG_DIR,
    key
  );
}

// Les écritures passent l'une après l'autre : un événement enregistré pendant
// une réécriture ne doit pas être écrasé. La file ne couvre qu'une instance du
// serveur ; sur Blob, deux instances qui écrivent la même seconde peuvent
// perdre un événement, ce qui est acceptable pour des statistiques de visite.
let queue: Promise<unknown> = Promise.resolve();

export function withLock<T>(task: () => Promise<T>) {
  const run = queue.then(task, task);
  queue = run.catch(() => {});
  return run;
}

// Contenu brut d'une clé (chaîne vide si elle n'existe pas encore)
async function readRaw(key: string) {
  if (useBlob) {
    // useCache: false, sinon une lecture juste après une écriture peut
    // renvoyer la version précédente et faire perdre les lignes ajoutées.
    const blob = await get(key, { ...BLOB_OPTIONS, useCache: false });
    if (!blob || blob.statusCode !== 200) return '';
    return new Response(blob.stream).text();
  }

  try {
    return await readFile(filePath(key), 'utf8');
  } catch {
    return '';
  }
}

async function writeRaw(key: string, content: string) {
  if (useBlob) {
    await put(key, content, {
      ...BLOB_OPTIONS,
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/x-ndjson',
    });
    return;
  }

  const file = filePath(key);
  await mkdir(path.dirname(file), { recursive: true });
  // Fichier temporaire puis renommage : jamais de journal à moitié écrit
  const tempFile = `${file}.tmp`;
  await writeFile(tempFile, content);
  await rename(tempFile, file);
}

export function appendLine(key: string, line: string) {
  return withLock(async () => {
    if (useBlob) {
      // Blob ne sait pas ajouter à la fin : on relit la clé et on la réécrit.
      // Les clés sont découpées par jour, donc le contenu reste petit.
      const content = await readRaw(key);
      await writeRaw(key, `${content}${line}\n`);
      return;
    }

    const file = filePath(key);
    await mkdir(path.dirname(file), { recursive: true });
    await appendFile(file, `${line}\n`);
  });
}

export function writeLines(key: string, lines: string[]) {
  return writeRaw(key, lines.map((line) => `${line}\n`).join(''));
}

export async function readLines(key: string) {
  const content = await readRaw(key);
  return content.split('\n').filter((line) => line.trim());
}

// Clés existantes commençant par un préfixe, par exemple « analytics/ »
export async function listKeys(prefix: string) {
  if (useBlob) {
    const keys: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix, cursor });
      keys.push(...page.blobs.map((blob) => blob.pathname));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return keys;
  }

  try {
    const entries = await readdir(filePath(''), {
      recursive: true,
      withFileTypes: true,
    });
    return entries
      .filter((entry) => entry.isFile())
      .map((entry) =>
        path
          .relative(filePath(''), path.join(entry.parentPath, entry.name))
          .split(path.sep)
          .join('/')
      )
      .filter((key) => key.startsWith(prefix) && !key.endsWith('.tmp'));
  } catch {
    return [];
  }
}

// Lit des lignes JSON en ignorant celles qui sont abîmées
export function parseJsonLines<T>(lines: string[]): T[] {
  return lines.flatMap((line) => {
    try {
      return [JSON.parse(line) as T];
    } catch {
      return [];
    }
  });
}
