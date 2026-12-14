// Informations manquantes : jamais remplacées par un fait inventé. En
// développement, elles s'affichent telles quelles, bien visibles ; en ligne,
// elles disparaissent, pour qu'un client ne tombe pas sur un chantier.
// Pour les retrouver toutes : grep -rn "TODO(Croudz)" src

export const TODO_PREFIX = 'TODO(Croudz)';

export const todo = (question: string) => `${TODO_PREFIX} : ${question}`;

export const isTodo = (text: string) => text.startsWith(TODO_PREFIX);

export const showTodos = process.env.NODE_ENV !== 'production';
