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
      <ol className="grid gap-3 lg:grid-cols-6 lg:gap-0">
        {workflowSteps.map((step, index) => {
          const isAi = step.who === 'L’IA';
          const last = index === workflowSteps.length - 1;
          return (
            <li key={step.name} className="relative flex lg:flex-col">
              <div
                className={cn(
                  'flex-1 rounded-2xl border-2 p-4 lg:mr-6',
                  isAi
                    ? 'border-dashed border-violette bg-paper'
                    : 'border-ink bg-white'
                )}
              >
                <p className="text-sm font-semibold text-muted tabular-nums">
                  Étape {index + 1}
                </p>
                <p className="heading text-xl mt-1">{step.name}</p>
                <p
                  className={cn(
                    'mt-2 inline-block rounded-full px-2.5 py-0.5 text-sm font-semibold',
                    isAi ? 'bg-violette text-paper' : 'bg-ink text-paper'
                  )}
                >
                  {step.who}
                </p>
                <p className="mt-3 text-base leading-relaxed">{step.text}</p>
              </div>
              {!last && (
                <span
                  aria-hidden="true"
                  className="absolute left-8 -bottom-3 text-violette lg:left-auto lg:bottom-auto lg:right-0 lg:top-1/2 lg:-translate-y-1/2"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-5 rotate-90 lg:rotate-0"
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
      <figcaption className="mt-5 max-w-[70ch] text-base text-muted">
        Si une relecture, un test ou l’audit révèle un problème, la tâche repart
        à l’étape de spécification ou de génération. Rien n’est mis en ligne
        tant que toutes les étapes ne sont pas passées.
      </figcaption>
    </figure>
  );
}
