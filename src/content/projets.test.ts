import { describe, expect, it } from 'vitest';
import { tiers } from '@/lib/showcase';
import { projects } from './projets';

describe('études de cas', () => {
  it('ont des slugs uniques et utilisables dans une adresse', () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
  });

  it('renvoient chacune vers un niveau de prix existant', () => {
    const ids = new Set(tiers.map((tier) => tier.id));
    for (const project of projects) expect(ids).toContain(project.tierId);
  });

  it('n’ont que des liens HTTPS (ou vides en attendant)', () => {
    for (const project of projects) {
      for (const link of project.links) {
        expect(link.url === '' || link.url.startsWith('https://')).toBe(true);
      }
    }
  });

  it('ne contiennent aucune formule bannie du positionnement', () => {
    const text = JSON.stringify(projects).toLowerCase();
    for (const banned of ['10x', 'l’ia fait tout', 'seront remplacés']) {
      expect(text).not.toContain(banned);
    }
  });
});
