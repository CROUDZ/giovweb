import { describe, expect, it } from 'vitest';
import {
  LINK_MAX,
  NAME_MAX,
  TEXT_MAX,
  TEXT_MIN,
  validateReview,
} from './validate';
import { toPublicReview, type Review } from './store';

const valid = {
  name: 'Camille',
  role: 'Boulangerie à Toulouse',
  link: 'https://boulangerie-dupont.fr',
  email: 'camille@exemple.fr',
  rating: 5,
  text: 'Site livré en deux jours, exactement ce que j’avais demandé.',
};

describe('validateReview', () => {
  it('accepte un avis valide et retire les espaces superflus', () => {
    const result = validateReview({ ...valid, name: '  Camille  ' });
    expect(result.data).toEqual(valid);
  });

  it('accepte un avis sans activité, sans lien ni e-mail', () => {
    const result = validateReview({ ...valid, role: '', link: '', email: '' });
    expect(result.data).toEqual({ ...valid, role: '', link: '', email: '' });
    expect(
      validateReview({
        name: valid.name,
        rating: valid.rating,
        text: valid.text,
      }).errors
    ).toBeUndefined();
  });

  it('exige un nom', () => {
    expect(validateReview({ ...valid, name: '' }).errors?.name).toBeDefined();
    expect(validateReview({ ...valid, name: 'C' }).errors?.name).toBeDefined();
    expect(
      validateReview({ ...valid, name: 'a'.repeat(NAME_MAX + 1) }).errors?.name
    ).toBeDefined();
  });

  it('refuse un retour à la ligne dans le nom (il part dans un e-mail)', () => {
    expect(
      validateReview({ ...valid, name: 'Camille\r\nBcc: x@y.z' }).errors?.name
    ).toBeDefined();
  });

  it('exige une note entière de 1 à 5', () => {
    for (const rating of [0, 6, 2.5, 'cinq', undefined]) {
      expect(validateReview({ ...valid, rating }).errors?.rating).toBeDefined();
    }
    for (const rating of [1, 3, 5]) {
      expect(validateReview({ ...valid, rating }).errors).toBeUndefined();
    }
  });

  it('refuse un texte trop court ou trop long', () => {
    expect(
      validateReview({ ...valid, text: 'a'.repeat(TEXT_MIN - 1) }).errors?.text
    ).toBeDefined();
    expect(
      validateReview({ ...valid, text: 'a'.repeat(TEXT_MAX + 1) }).errors?.text
    ).toBeDefined();
  });

  it('complète le protocole d’un lien écrit à la main', () => {
    expect(
      validateReview({ ...valid, link: 'boulangerie-dupont.fr' }).data?.link
    ).toBe('https://boulangerie-dupont.fr');
    expect(
      validateReview({ ...valid, link: 'http://exemple.fr/page' }).data?.link
    ).toBe('http://exemple.fr/page');
  });

  it('refuse un lien qui n’est pas une adresse web', () => {
    for (const link of [
      'javascript:alert(1)',
      'data:text/html,<script>',
      'pas une adresse',
      'exemple',
      `exemple.fr/${'a'.repeat(LINK_MAX)}`,
    ]) {
      expect(validateReview({ ...valid, link }).errors?.link).toBeDefined();
    }
  });

  it('refuse une adresse e-mail invalide quand elle est indiquée', () => {
    expect(
      validateReview({ ...valid, email: 'pas-une-adresse' }).errors?.email
    ).toBeDefined();
  });

  it('refuse un corps absent ou mal typé', () => {
    expect(validateReview(null).errors).toBeDefined();
    expect(validateReview({ name: 42, text: {}, rating: [] }).errors).toEqual(
      expect.objectContaining({
        name: expect.any(String),
        rating: expect.any(String),
        text: expect.any(String),
      })
    );
  });
});

describe('toPublicReview', () => {
  it('ne laisse pas sortir l’adresse e-mail de l’auteur', () => {
    const review: Review = {
      id: 'a1',
      time: '2026-12-06T10:00:00.000Z',
      name: valid.name,
      role: valid.role,
      link: valid.link,
      rating: valid.rating,
      text: valid.text,
      email: valid.email,
      featured: true,
    };
    const published = toPublicReview(review);
    expect(Object.keys(published)).not.toContain('email');
    expect(JSON.stringify(published)).not.toContain(valid.email);
  });
});
