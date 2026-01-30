import React from 'react';
import {
  User,
  Monitor,
  Server,
  Database,
  Settings,
  Wrench,
  Rocket,
  X,
  HeartHandshake,
} from 'lucide-react';

interface SkillsPopupProps {
  open: boolean;
  onClose: () => void;
}

const SkillsPopup: React.FC<SkillsPopupProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      role="button"
      aria-label="Fermer la popup"
    >
      <div
        className="relative w-[95%] max-w-3xl p-0 overflow-y-auto max-h-[90vh] animate-fade-in scrollbar-hide"
        style={{ borderRadius: '1.25rem' }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="absolute inset-0 rounded-2xl pointer-events-none border border-gray-800 shadow-xl" />
        <div className="relative bg-gray-900/95 dark:bg-zinc-900/95 rounded-2xl shadow-2xl p-8 border border-gray-800">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-blue-500 text-xl font-bold transition-colors cursor-pointer rounded-full w-9 h-9 flex items-center justify-center focus:outline-none"
            aria-label="Fermer la popup"
          >
            <X className="w-5 h-5" />
          </button>

          <h2 className="text-2xl font-semibold mb-6 text-[var(--accent-primary)] tracking-tight">
            Détails complets de mes compétences & mon parcours
          </h2>

          <div className="space-y-8 text-gray-300 text-sm sm:text-base">
            {/* Présentation générale */}
            <section>
              <h3 className="flex items-center gap-2 text-lg font-semibold mb-2 text-[var(--accent-primary)] tracking-tight">
                <User className="w-5 h-5 text-[var(--accent-primary)]" />À propos de moi
              </h3>
              <div className="border-b border-gray-700 mb-3" />
              <p className="leading-relaxed">
                Je suis un développeur full-stack autodidacte et passionné,
                bientôt âgé de 18 ans, qui a relevé le défi d’apprendre seul en
                partant de zéro. Dès 15 ans, je me suis intéressé à
                l’entrepreneuriat, et j’ai créé ma micro-entreprise à 17 ans
                pour concrétiser mes idées et mettre mes compétences au service
                de projets concrets.
                <br />
                En moins d’un an, j’ai conçu et déployé plusieurs applications
                web complètes, intégrant des fonctionnalités d’intelligence
                artificielle, tout en développant mes connaissances en
                cybersécurité, en architecture logicielle et en gestion de bases
                de données. <br />
                <br />
                Mon apprentissage en dehors des cadres classiques m’a permis de
                développer une approche moderne et pragmatique du développement.
                Là où les cursus traditionnels restent parfois figés, mon
                parcours autodidacte m’a offert une compréhension directe et
                opérationnelle des technologies les plus récentes. Cela me
                permet aujourd’hui de maîtriser des outils puissants comme l’IA
                ou les architectures modulaires, encore trop souvent négligés
                dans les formations classiques. <br />
                <br />
                Je suis également à l’aise avec l’environnement Linux (notamment
                Fedora), la configuration de serveurs VPS et GPU, et
                l’optimisation des performances en production. <br />
                <br />
                Mon objectif : allier excellence technique, innovation constante
                et efficacité pour concevoir des solutions à la fois robustes,
                durables et visionnaires.
              </p>
            </section>

            {/* Front-End */}
            <section>
              <h3 className="flex items-center gap-2 text-base font-semibold mb-2 text-[var(--accent-primary)] tracking-tight">
                <Monitor className="w-5 h-5 text-[var(--accent-primary)] " />
                Front-End & UI/UX
              </h3>
              <div className="border-b border-gray-700 mb-3" />
              <p className="leading-relaxed">
                - React.js & Hooks (Projets collaboratifs et optimisation
                approfondie du DOM)
                <br />
                - Next.js 13/14/15 avec app router, export statique, et mise en
                place de CMS headless
                <br />
                - Tailwind CSS pour des interfaces modulaires, responsive et
                thématiques claires
                <br />
                - TypeScript pour assurer la robustesse du code et la
                maintenance à long terme
                <br />- Mise en œuvre de stratégies de performance (code
                splitting, lazy loading)
              </p>
            </section>

            {/* Back-End */}
            <section>
              <h3 className="flex items-center gap-2 text-base font-semibold mb-2 text-[var(--accent-primary)] tracking-tight">
                <Server className="w-5 h-5 text-[var(--accent-primary)]" />
                Back-End & API
              </h3>
              <div className="border-b border-gray-700 mb-3" />
              <p className="leading-relaxed">
                - Node.js (Développement de microservices et optimisation
                asynchrone)
                <br />
                - NestJS pour des architectures modulaires et maintenables
                <br />
                - Prisma ORM avec PostgreSQL pour des schémas relationnels
                complexes
                <br />
                - Express.js et intégration de middlewares personnalisés
                <br />- Intégration d'APIs externes (Discord.js, GroqCloud,
                Cloudinary)
              </p>
            </section>

            {/* Base de données */}
            <section>
              <h3 className="flex items-center gap-2 text-base font-semibold mb-2 text-[var(--accent-primary)] tracking-tight">
                <Database className="w-5 h-5 text-[var(--accent-primary)]" />
                Bases de données & stockage
              </h3>
              <div className="border-b border-gray-700 mb-3" />
              <p className="leading-relaxed">
                - PostgreSQL : gestion d'indices, transactions, réplication
                <br />
                - SQLite pour environnements locaux et tests unitaires
                <br />- Conception de schémas optimisés pour la scalabilité et
                la sécurité
              </p>
            </section>

            {/* DevOps */}
            <section>
              <h3 className="flex items-center gap-2 text-base font-semibold mb-2 text-[var(--accent-primary)] tracking-tight">
                <Settings className="w-5 h-5 text-[var(--accent-primary)]" />
                CI/CD & DevOps
              </h3>
              <div className="border-b border-gray-700 mb-3" />
              <p className="leading-relaxed">
                - Déploiement continu sur Vercel, Netlify et VPS personnels
                <br />
                - Automatisation avec cronjobs et scripts Bash personnalisés
                dans src/cron
                <br />- Gestion d'environnement sur Fedora / Debian,
                optimisation des performances serveur
              </p>
            </section>

            {/* Autres compétences */}
            <section>
              <h3 className="flex items-center gap-2 text-base font-semibold mb-2 text-[var(--accent-primary)] tracking-tight">
                <Wrench className="w-5 h-5 text-[var(--accent-primary)]" />
                Outils & méthodologies
              </h3>
              <div className="border-b border-gray-700 mb-3" />
              <p className="leading-relaxed">
                - Git & GitHub : workflows GitFlow, PR, revue de code
                <br />
                - Gestion de projet agile : issues, milestones, documentation
                claire
                <br />
                - Authentification : JWT, OAuth2, sessions, sécurisation des
                endpoints
                <br />- Validation de schémas : Zod, pour des APIs robustes
              </p>
            </section>

            {/* Soft Skills et curiosité */}
            <section>
              <h3 className="flex items-center gap-2 text-base font-semibold mb-2 text-[var(--accent-primary)] tracking-tight">
                <HeartHandshake className="w-5 h-5 text-[var(--accent-primary)]" />
                Soft Skills & Valeurs
              </h3>
              <div className="border-b border-gray-700 mb-3" />
              <p className="leading-relaxed">
                - Apprentissage rapide et adaptation constante
                <br />
                - Approche analytique et résolution de problèmes complexes
                <br />
                - Gestion de projet et esprit entrepreneurial (lancement de
                startups, business apis)
                <br />
                - Collaboration et communication transparente avec des équipes
                internationales
                <br />- Vision orientée investissement IA & innovation Web3 pour
                l'avenir
              </p>
            </section>

            {/* Projets marquants */}
            <section>
              <h3 className="flex items-center gap-2 text-base font-semibold mb-2 text-[var(--accent-primary)] tracking-tight">
                <Rocket className="w-5 h-5 text-[var(--accent-primary)]" />
                Projets marquants
              </h3>
              <div className="border-b border-gray-700 mb-3" />
              <ul className="list-disc pl-5 space-y-2 leading-relaxed">
                <li>
                  <strong>Zenith</strong> : application communautaire gamifiée
                  intégrant un bot Discord intelligent capable de comprendre le
                  langage naturel, une IA vocale en temps réel (Whisper, GPT-4,
                  ElevenLabs) et un système de progression avec monnaie
                  virtuelle (<em>Zeni</em>), le tout orchestré via un back-end
                  NestJS/Prisma sur PostgreSQL.
                </li>
                <li>
                  <strong>Template Builder</strong> : outil en ligne WYSIWYG
                  pour créer et modifier des sites statiques en temps réel, avec
                  export Next.js statique et téléchargement direct d’un ZIP prêt
                  à l’hébergement.
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsPopup;
