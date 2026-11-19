import { describe, expect, it } from 'vitest';
import {
  BodyTooLargeError,
  clientIp,
  createRateLimiter,
  readJsonBody,
} from './request';

describe('clientIp', () => {
  it('prend la dernière valeur de X-Forwarded-For (celle du proxy)', () => {
    const headers = new Headers({
      'x-forwarded-for': '6.6.6.6, 203.0.113.7',
    });
    expect(clientIp(headers, {})).toBe('203.0.113.7');
  });

  it('ignore une IP inventée par le visiteur en tête de liste', () => {
    const forged = new Headers({ 'x-forwarded-for': '1.1.1.1, 203.0.113.7' });
    const other = new Headers({ 'x-forwarded-for': '2.2.2.2, 203.0.113.7' });
    expect(clientIp(forged, {})).toBe(clientIp(other, {}));
  });

  it('utilise x-real-ip sur Vercel', () => {
    const headers = new Headers({
      'x-real-ip': '198.51.100.4',
      'x-forwarded-for': '6.6.6.6',
    });
    expect(clientIp(headers, { VERCEL: '1' })).toBe('198.51.100.4');
  });

  it('respecte CLIENT_IP_HEADER quand il est défini', () => {
    const headers = new Headers({ 'cf-connecting-ip': '192.0.2.1' });
    expect(clientIp(headers, { CLIENT_IP_HEADER: 'CF-Connecting-IP' })).toBe(
      '192.0.2.1'
    );
  });

  it('renvoie « inconnue » sans en-tête', () => {
    expect(clientIp(new Headers(), {})).toBe('inconnue');
  });
});

describe('createRateLimiter', () => {
  it('bloque au-delà du maximum dans la fenêtre', () => {
    const isLimited = createRateLimiter({ max: 2, windowMs: 1000 });
    expect(isLimited('a', 0)).toBe(false);
    expect(isLimited('a', 10)).toBe(false);
    expect(isLimited('a', 20)).toBe(true);
    expect(isLimited('b', 20)).toBe(false);
  });

  it('libère la clé une fois la fenêtre passée', () => {
    const isLimited = createRateLimiter({ max: 1, windowMs: 1000 });
    expect(isLimited('a', 0)).toBe(false);
    expect(isLimited('a', 500)).toBe(true);
    expect(isLimited('a', 2000)).toBe(false);
  });

  it('borne la mémoire en oubliant les clés les plus anciennes', () => {
    const isLimited = createRateLimiter({
      max: 1,
      windowMs: 10_000,
      maxKeys: 2,
    });
    isLimited('a', 0);
    isLimited('b', 1);
    isLimited('c', 2);
    // « a » a été oubliée : elle repart de zéro
    expect(isLimited('a', 3)).toBe(false);
  });
});

describe('readJsonBody', () => {
  const post = (body: string, headers: Record<string, string> = {}) =>
    new Request('http://localhost/api', { method: 'POST', body, headers });

  it('parse un JSON valide', async () => {
    await expect(readJsonBody(post('{"a":1}'), 100)).resolves.toEqual({ a: 1 });
  });

  it('renvoie undefined pour un JSON invalide', async () => {
    await expect(
      readJsonBody(post('{pas du json'), 100)
    ).resolves.toBeUndefined();
  });

  it('refuse un corps trop gros, même sans Content-Length honnête', async () => {
    await expect(
      readJsonBody(post('x'.repeat(200)), 100)
    ).rejects.toBeInstanceOf(BodyTooLargeError);
  });
});
