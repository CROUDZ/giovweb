import { beforeEach, describe, expect, it, vi } from 'vitest';
import { isUntouched, mergeDraft, readDraft, writeDraft } from './form-draft';

const EMPTY = { name: '', rating: 0, text: '' };

const content = new Map<string, string>();

const fakeStorage = {
  getItem: (key: string) => content.get(key) ?? null,
  setItem: (key: string, value: string) => {
    content.set(key, value);
  },
  removeItem: (key: string) => {
    content.delete(key);
  },
};

beforeEach(() => {
  content.clear();
  vi.stubGlobal('sessionStorage', fakeStorage);
});

describe('mergeDraft', () => {
  it('reprend les champs enregistrés', () => {
    expect(
      mergeDraft(EMPTY, { name: 'Camille', rating: 5, text: 'Très bien' })
    ).toEqual({ name: 'Camille', rating: 5, text: 'Très bien' });
  });

  it('garde la valeur de départ pour un champ absent ou mal typé', () => {
    expect(mergeDraft(EMPTY, { name: 'Camille', rating: 'cinq' })).toEqual({
      name: 'Camille',
      rating: 0,
      text: '',
    });
  });

  it('ignore les champs inconnus', () => {
    expect(mergeDraft(EMPTY, { name: 'Camille', website: 'robot.fr' })).toEqual(
      { name: 'Camille', rating: 0, text: '' }
    );
  });

  it('accepte un brouillon fait d’un seul champ', () => {
    expect(mergeDraft('', 'ma question')).toBe('ma question');
    expect(mergeDraft('', 42)).toBe('');
  });

  it('refuse un brouillon qui n’est pas un objet de champs', () => {
    expect(mergeDraft(EMPTY, null)).toBe(EMPTY);
    expect(mergeDraft(EMPTY, 'brouillon')).toBe(EMPTY);
    expect(mergeDraft(EMPTY, ['Camille'])).toBe(EMPTY);
  });
});

describe('isUntouched', () => {
  it('reconnaît un formulaire resté vide', () => {
    expect(isUntouched({ ...EMPTY }, EMPTY)).toBe(true);
    expect(isUntouched({ ...EMPTY, rating: 4 }, EMPTY)).toBe(false);
    expect(isUntouched('', '')).toBe(true);
    expect(isUntouched('a', '')).toBe(false);
  });
});

describe('readDraft et writeDraft', () => {
  it('relit ce qui a été écrit', () => {
    writeDraft('avis', { ...EMPTY, name: 'Camille' }, EMPTY);
    expect(readDraft('avis', EMPTY)).toEqual({ ...EMPTY, name: 'Camille' });
  });

  it('n’écrit rien pour un formulaire resté vide', () => {
    writeDraft('avis', { ...EMPTY }, EMPTY);
    expect(content.size).toBe(0);
  });

  it('efface le brouillon quand le formulaire est vidé, après un envoi', () => {
    writeDraft('avis', { ...EMPTY, text: 'Très bien' }, EMPTY);
    writeDraft('avis', { ...EMPTY }, EMPTY);
    expect(readDraft('avis', EMPTY)).toBe(EMPTY);
  });

  it('range chaque formulaire sous sa propre clé', () => {
    writeDraft('contact', { ...EMPTY, name: 'Camille' }, EMPTY);
    expect(readDraft('avis', EMPTY)).toBe(EMPTY);
  });

  it('rend le formulaire vide si le brouillon est illisible', () => {
    content.set('brouillon:avis', '{oups');
    expect(readDraft('avis', EMPTY)).toBe(EMPTY);
  });

  it('laisse le formulaire marcher quand le stockage est refusé', () => {
    vi.stubGlobal('sessionStorage', {
      getItem: () => {
        throw new Error('refusé');
      },
      setItem: () => {
        throw new Error('refusé');
      },
      removeItem: () => {
        throw new Error('refusé');
      },
    });
    expect(readDraft('avis', EMPTY)).toBe(EMPTY);
    expect(() =>
      writeDraft('avis', { ...EMPTY, name: 'C' }, EMPTY)
    ).not.toThrow();
  });
});
