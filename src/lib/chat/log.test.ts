import { describe, expect, it } from 'vitest';
import { CHAT_LOG_DAYS, keepRecent } from './log';

const DAY_MS = 24 * 60 * 60 * 1000;
const now = Date.parse('2026-12-06T12:00:00.000Z');
const entry = (time: string, conversationId = 'c1') =>
  JSON.stringify({ time, conversationId, question: 'salut', reply: 'bonjour' });

describe('conservation du journal de l’assistant', () => {
  it('garde les échanges des 30 derniers jours', () => {
    const lines = [
      entry(new Date(now - DAY_MS).toISOString()),
      entry(new Date(now - (CHAT_LOG_DAYS - 1) * DAY_MS).toISOString()),
    ];
    expect(keepRecent(lines, now)).toEqual(lines);
  });

  it('retire les échanges plus vieux que 30 jours', () => {
    const vieux = entry(
      new Date(now - (CHAT_LOG_DAYS + 1) * DAY_MS).toISOString()
    );
    const recent = entry(new Date(now - DAY_MS).toISOString());
    expect(keepRecent([vieux, recent], now)).toEqual([recent]);
  });

  it('retire les lignes dont la date est illisible', () => {
    expect(keepRecent(['pas du json', entry('hier'), '{}'], now)).toEqual([]);
  });
});
