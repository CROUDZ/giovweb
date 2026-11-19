import { cn } from '@/lib/utils';

// Le chemin d'une fonctionnalité, de l'idée à la mise en ligne. Une liste
// ordonnée : les lecteurs d'écran l'annoncent comme une suite d'étapes.
export const workflowSteps = [
  {
    name: 'Spécification',
    who: 'Moi',
    text: 'Je décide de ce qu’il faut construire et je le décris à l’IA.',
  },
  {
    name: 'Génération',
    who: 'L’IA',
    text: 'Claude Code ou Copilot écrit le code demandé.',
  },
  {
    name: 'Relecture',
    who: 'Moi',
    text: 'Je relis ce qui a été produit avant de l’accepter.',
  },
  {
    name: 'Tests',
    who: 'Moi et la CI',
    text: 'Je teste dans le vrai site ; les tests automatiques vérifient les parties sensibles.',
  },
  {
    name: 'Audit sécurité',
    who: 'Moi, outillé',
    text: 'Avant la mise en ligne : points sensibles revus, dépendances et en-têtes contrôlés.',
  },
  {
    name: 'Déploiement',
    who: 'Moi',
    text: 'Je décide de la mise en production.',
  },
];

export default function WorkflowDiagram() {
  return (
    <figure>
      {/* Mobile : une frise verticale compacte. Grand écran : six cartes reliées par des flèches. */}
      <ol className="grid lg:grid-cols-6">
        {workflowSteps.map((step, index) => {
          const isAi = step.who === 'L’IA';
          const last = index === workflowSteps.length - 1;
          return (
            <li
              key={step.name}
              className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 pb-7 last:pb-0 lg:flex lg:flex-col lg:pb-0"
            >
              {/* Pastille numérotée et trait de la frise (mobile) */}
              <span
                aria-hidden="true"
                className={cn(
                  'relative z-10 grid size-10 place-items-center rounded-full border-2 font-semibold tabular-nums lg:hidden',
                  isAi
                    ? 'border-dashed border-violette bg-paper text-violette'
                    : 'border-ink bg-ink text-paper'
                )}
              >
                {index + 1}
              </span>
              {!last && (
                <span
                  aria-hidden="true"
                  className="absolute left-[1.2rem] top-10 bottom-0 w-0.5 bg-line lg:hidden"
                />
              )}

              <div
                className={cn(
                  'pt-1.5 lg:flex-1 lg:rounded-2xl lg:border-2 lg:p-4 lg:mr-6',
                  isAi
                    ? 'lg:border-dashed lg:border-violette lg:bg-paper'
                    : 'lg:border-ink lg:bg-white'
                )}
              >
                <p className="hidden text-sm font-semibold text-muted tabular-nums lg:block">
                  Étape {index + 1}
                </p>
                <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 lg:block">
                  <span className="heading text-xl lg:mt-1 lg:block">
                    {step.name}
                  </span>
                  <span
                    className={cn(
                      'inline-block rounded-full px-2.5 py-0.5 text-sm font-semibold lg:mt-2',
                      isAi ? 'bg-violette text-paper' : 'bg-ink text-paper'
                    )}
                  >
                    {step.who}
                  </span>
                </p>
                <p className="mt-1.5 text-base leading-relaxed lg:mt-3">
                  {step.text}
                </p>
              </div>
              {!last && (
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-1/2 hidden -translate-y-1/2 text-violette lg:block"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <figcaption className="mt-6 max-w-[70ch] text-base text-muted">
        Si une relecture, un test ou l’audit révèle un problème, la tâche repart
        à l’étape de spécification ou de génération. Rien n’est mis en ligne
        tant que toutes les étapes ne sont pas passées.
      </figcaption>
    </figure>
  );
}
