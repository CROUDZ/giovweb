import { describe, expect, it } from 'vitest';
import { botFamily, isBot, parseBot } from './bots';

const iphone =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
const chrome =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36';
const android =
  'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36';

describe('parseBot', () => {
  it('laisse passer les vrais navigateurs', () => {
    for (const ua of [iphone, chrome, android]) {
      expect(parseBot(ua)).toBeNull();
      expect(isBot(ua)).toBe(false);
    }
  });

  it('nomme les robots d’IA', () => {
    expect(
      parseBot(
        'Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)'
      )
    ).toBe('GPTBot (OpenAI)');
    expect(
      parseBot(
        'Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)'
      )
    ).toBe('ClaudeBot (Anthropic)');
    expect(
      parseBot(
        'Mozilla/5.0 ... Chrome/130.0.0.0 Safari/537.36; compatible; ChatGPT-User/1.0'
      )
    ).toBe('ChatGPT');
    expect(parseBot('Mozilla/5.0 (compatible; PerplexityBot/1.0)')).toBe(
      'PerplexityBot'
    );
  });

  it('nomme les moteurs de recherche et les aperçus de lien', () => {
    expect(
      parseBot(
        'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'
      )
    ).toBe('Googlebot');
    expect(parseBot('Mozilla/5.0 (compatible; bingbot/2.0)')).toBe('Bingbot');
    expect(parseBot('facebookexternalhit/1.1')).toBe('Facebook');
    expect(parseBot('WhatsApp/2.23')).toBe('WhatsApp');
  });

  it('reconnaît les outils, et un robot inconnu au pire', () => {
    expect(parseBot('curl/8.5.0')).toBe('Script');
    expect(parseBot('Chrome-Lighthouse')).toBe('Surveillance');
    expect(parseBot('HeadlessChrome/130.0.0.0')).toBe(
      'Navigateur sans fenêtre'
    );
    expect(parseBot('QuelqueChoseBot/1.0')).toBe('Robot inconnu');
    // Aucun navigateur n'envoie un agent vide
    expect(parseBot('')).toBe('Robot inconnu');
  });
});

describe('botFamily', () => {
  it('range les robots par famille', () => {
    expect(botFamily('GPTBot (OpenAI)')).toBe('IA');
    expect(botFamily('Googlebot')).toBe('Recherche');
    expect(botFamily('LinkedIn')).toBe('Réseau social');
    expect(botFamily('Script')).toBe('Outil');
  });
});
