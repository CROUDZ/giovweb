import { describe, expect, it } from 'vitest';
import {
  escapeHtml,
  isValidEmail,
  isValidPhone,
  validateContact,
} from './contact';

const valid = {
  name: 'Camille',
  email: 'camille@exemple.fr',
  message: 'Je voudrais un site pour mon association.',
};

describe('validateContact', () => {
  it('accepte un message valide et retire les espaces superflus', () => {
    const result = validateContact({ ...valid, name: '  Camille  ' });
    expect(result.data).toEqual({ ...valid, phone: '' });
  });

  it('accepte un téléphone facultatif, et refuse un numéro qui n’en est pas un', () => {
    expect(
      validateContact({ ...valid, phone: ' 06 12 34 56 78 ' }).data?.phone
    ).toBe('06 12 34 56 78');
    expect(validateContact({ ...valid, phone: '' }).data?.phone).toBe('');
    expect(
      validateContact({ ...valid, phone: 'appelez-moi' }).errors?.phone
    ).toBeDefined();
    expect(
      validateContact({ ...valid, phone: 612 }).errors?.phone
    ).toBeDefined();
  });

  it('accepte un message sans nom', () => {
    expect(validateContact({ ...valid, name: '' }).data?.name).toBe('');
    expect(validateContact({ ...valid, name: '   ' }).data?.name).toBe('');
    expect(
      validateContact({ email: valid.email, message: valid.message }).data?.name
    ).toBe('');
  });

  it('refuse un nom trop court quand il est indiqué', () => {
    expect(validateContact({ ...valid, name: 'C' }).errors?.name).toBeDefined();
  });

  it('refuse un corps absent ou mal typé', () => {
    expect(validateContact(null).errors).toBeDefined();
    expect(
      validateContact({ name: 42, email: [], message: {} }).errors
    ).toEqual(
      expect.objectContaining({
        name: expect.any(String),
        email: expect.any(String),
        message: expect.any(String),
      })
    );
  });

  it('refuse un retour à la ligne dans le nom (injection d’en-tête e-mail)', () => {
    const result = validateContact({ ...valid, name: 'Camille\r\nBcc: x@y.z' });
    expect(result.errors?.name).toBeDefined();
  });

  it('refuse un message trop court ou trop long', () => {
    expect(
      validateContact({ ...valid, message: 'court' }).errors?.message
    ).toBeDefined();
    expect(
      validateContact({ ...valid, message: 'a'.repeat(1001) }).errors?.message
    ).toBeDefined();
  });
});

describe('isValidEmail', () => {
  it.each(['a@b.fr', 'prenom.nom+tag@domaine.co.uk'])('accepte %s', (email) => {
    expect(isValidEmail(email)).toBe(true);
  });

  it.each([
    '',
    'a@b',
    'a b@c.fr',
    'a@b.fr\nBcc: x@y.z',
    `${'a'.repeat(250)}@b.fr`,
  ])('refuse %j', (email) => {
    expect(isValidEmail(email)).toBe(false);
  });
});

describe('escapeHtml', () => {
  it('neutralise le HTML avant de l’insérer dans l’e-mail', () => {
    expect(escapeHtml('<img src=x onerror="alert(1)">&\'')).toBe(
      '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;&amp;&#039;'
    );
  });
});

describe('isValidPhone', () => {
  it('accepte les formats français et internationaux courants', () => {
    expect(isValidPhone('0612345678')).toBe(true);
    expect(isValidPhone('06.12.34.56.78')).toBe(true);
    expect(isValidPhone('+33 6 12 34 56 78')).toBe(true);
    expect(isValidPhone('(05) 61-00-00-00')).toBe(true);
  });

  it('refuse les lettres, les numéros trop courts ou trop longs', () => {
    expect(isValidPhone('06 12 AB')).toBe(false);
    expect(isValidPhone('12345')).toBe(false);
    expect(isValidPhone('+1234567890123456')).toBe(false);
    expect(isValidPhone('06\r\n12345678')).toBe(false);
  });
});
