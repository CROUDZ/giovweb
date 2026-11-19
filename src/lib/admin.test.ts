import { describe, expect, it, vi } from 'vitest';

vi.mock('next/headers', () => ({ cookies: vi.fn() }));

const {
  SESSION_MAX_AGE,
  createSessionToken,
  isAdminEnabled,
  isValidKey,
  isValidSessionToken,
} = await import('./admin');

const env = { ADMIN_KEY: 'une-cle-de-test-suffisamment-longue' };
const now = Date.UTC(2026, 10, 19);

describe('clé d’accès', () => {
  it('est désactivée sans ADMIN_KEY', () => {
    expect(isAdminEnabled({})).toBe(false);
    expect(isValidKey('', {})).toBe(false);
  });

  it('n’accepte que la bonne clé', () => {
    expect(isValidKey(env.ADMIN_KEY, env)).toBe(true);
    expect(isValidKey('mauvaise', env)).toBe(false);
  });
});

describe('jeton de session', () => {
  it('est valide juste après la connexion', () => {
    const token = createSessionToken(now, env);
    expect(isValidSessionToken(token, now, env)).toBe(true);
  });

  it('expire après SESSION_MAX_AGE', () => {
    const token = createSessionToken(now, env);
    const later = now + (SESSION_MAX_AGE + 1) * 1000;
    expect(isValidSessionToken(token, later, env)).toBe(false);
  });

  it('refuse un jeton dont la date a été modifiée', () => {
    const [, mac] = createSessionToken(now, env).split('.');
    const forged = `${Math.floor(now / 1000) + 1000}.${mac}`;
    expect(isValidSessionToken(forged, now + 2_000_000, env)).toBe(false);
  });

  it('est invalidé quand ADMIN_KEY change', () => {
    const token = createSessionToken(now, env);
    expect(isValidSessionToken(token, now, { ADMIN_KEY: 'autre-cle' })).toBe(
      false
    );
  });

  it('refuse les formats inattendus', () => {
    for (const token of ['', 'abc', '.', '12.', 'x.y']) {
      expect(isValidSessionToken(token, now, env)).toBe(false);
    }
  });
});
