// Informations manquantes : affichées telles quelles sur le site, bien
// visibles, pour ne jamais les remplacer par un fait inventé.
// Pour les retrouver toutes : grep -rn "TODO(Croudz)" src

export const TODO_PREFIX = 'TODO(Croudz)';

export const todo = (question: string) => `${TODO_PREFIX} : ${question}`;

export const isTodo = (text: string) => text.startsWith(TODO_PREFIX);
