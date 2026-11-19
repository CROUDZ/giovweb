import { describe, expect, it } from 'vitest';
import {
  isBot,
  parseBrowser,
  parseDevice,
  parseOs,
  referrerHost,
} from './analytics';

const iphone =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
const windowsEdge =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0';

describe('analyse du navigateur', () => {
  it('reconnaît le navigateur et le système', () => {
    expect(parseBrowser(iphone)).toBe('Safari');
    expect(parseOs(iphone)).toBe('iOS');
    expect(parseBrowser(windowsEdge)).toBe('Edge');
    expect(parseOs(windowsEdge)).toBe('Windows');
  });

  it('préfère la largeur d’écran envoyée pour le type d’appareil', () => {
    expect(parseDevice(windowsEdge, 390)).toBe('mobile');
    expect(parseDevice(iphone, 1440)).toBe('ordinateur');
    expect(parseDevice(iphone, undefined)).toBe('mobile');
  });

  it('écarte les robots et Lighthouse', () => {
    expect(isBot('')).toBe(true);
    expect(isBot('Mozilla/5.0 (compatible; Googlebot/2.1)')).toBe(true);
    expect(isBot('Chrome-Lighthouse')).toBe(true);
    expect(isBot(iphone)).toBe(false);
  });
});

describe('referrerHost', () => {
  it('ne garde que le domaine d’origine', () => {
    expect(
      referrerHost('https://www.google.com/search?q=x', 'giovweb.com')
    ).toBe('google.com');
  });

  it('ignore la navigation interne et les valeurs invalides', () => {
    expect(
      referrerHost('https://giovweb.com/projets', 'www.giovweb.com')
    ).toBeNull();
    expect(referrerHost('pas une url', 'giovweb.com')).toBeNull();
    expect(referrerHost(42, 'giovweb.com')).toBeNull();
  });
});
