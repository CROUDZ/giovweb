'use client';

// Brouillons de formulaire : ce qu'un visiteur a tapé est rangé dans le
// stockage de session, puis remis dans les champs s'il revient sur la page ou
// s'il l'actualise par erreur. Rien ne part vers le serveur, et tout disparaît
// à la fermeture de l'onglet : un brouillon contient justement ce que le
// visiteur n'a pas encore choisi d'envoyer.

import { useEffect, useRef, useState } from 'react';

const PREFIX = 'brouillon:';

// Un brouillon est soit un champ seul (la question posée à l'assistant), soit
// l'ensemble des champs d'un formulaire
export type Draft = string | Record<string, string | number>;

// Du brouillon enregistré, ne garde que les champs attendus et correctement
// typés : le stockage peut contenir autre chose, par exemple la forme d'une
// version précédente du formulaire ou une valeur bricolée à la main.
export function mergeDraft<T extends Draft>(initial: T, stored: unknown): T {
  if (typeof initial === 'string') {
    return (typeof stored === 'string' ? stored : initial) as T;
  }
  if (!stored || typeof stored !== 'object' || Array.isArray(stored)) {
    return initial;
  }
  const saved = stored as Record<string, unknown>;
  return Object.fromEntries(
    Object.entries(initial).map(([field, value]) => [
      field,
      typeof saved[field] === typeof value ? saved[field] : value,
    ])
  ) as T;
}

// Formulaire resté tel qu'il s'ouvre : il n'y a pas de brouillon à garder
export function isUntouched(value: Draft, initial: Draft) {
  if (typeof initial === 'string' || typeof value === 'string') {
    return value === initial;
  }
  return Object.keys(initial).every((field) => value[field] === initial[field]);
}

export function readDraft<T extends Draft>(key: string, initial: T): T {
  try {
    const saved = sessionStorage.getItem(PREFIX + key);
    return saved ? mergeDraft(initial, JSON.parse(saved)) : initial;
  } catch {
    // Stockage refusé (navigation privée stricte) ou brouillon illisible :
    // le formulaire s'ouvre vide, sans erreur
    return initial;
  }
}

export function writeDraft<T extends Draft>(key: string, value: T, initial: T) {
  try {
    if (isUntouched(value, initial)) {
      sessionStorage.removeItem(PREFIX + key);
      return;
    }
    sessionStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Stockage refusé ou plein : le visiteur garde un formulaire qui marche,
    // simplement sans filet
  }
}

// Remplace useState pour l'état d'un formulaire : même usage, avec le
// brouillon remis en place au montage et tenu à jour à chaque frappe. Le
// formulaire efface son brouillon en revenant à sa valeur de départ, ce que
// fait déjà un envoi réussi.
export function useFormDraft<T extends Draft>(key: string, initial: T) {
  const [value, setValue] = useState(initial);
  // Valeur de départ et lecture du brouillon : fixées au premier rendu
  const empty = useRef(initial);
  const restored = useRef(false);

  useEffect(() => {
    const draft = readDraft(key, empty.current);
    restored.current = true;
    // Lecture au montage : le stockage de session n'existe pas côté serveur,
    // et le premier rendu du navigateur doit redonner le HTML reçu
    if (!isUntouched(draft, empty.current)) setValue(draft);
  }, [key]);

  useEffect(() => {
    // Écrire avant d'avoir lu effacerait le brouillon qu'on vient d'ouvrir
    if (restored.current) writeDraft(key, value, empty.current);
  }, [key, value]);

  return [value, setValue] as const;
}
