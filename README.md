# Portfolio de Giovanni - Développeur Full-Stack

Un portfolio moderne et responsive créé avec Next.js, React, TypeScript et Tailwind CSS.

## 🚀 Fonctionnalités

- **Design moderne et responsive** : Interface épurée adaptée à tous les écrans
- **Animations fluides** : Utilisation de Framer Motion pour des transitions élégantes
- **Effet de typing dynamique** : Animation de texte sur le titre principal
- **Navigation smooth** : Défilement fluide entre les sections
- **Formulaire de contact** : Interface utilisateur pour les demandes de contact
- **Accessibilité** : Respect des standards d'accessibilité web

## 🛠️ Technologies utilisées

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icônes**: React Icons
- **Outils**: ESLint, Prettier

## 📁 Structure du projet

```
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx          # Page principale du portfolio
│   │   ├── loading.tsx
│   │   └── error.tsx
│   ├── components/
│   │   ├── PlaceholderImage.tsx   # Composant pour les images placeholder
│   │   └── TypingEffect.tsx       # Effet de typing animé
│   └── styles/
│       └── globals.css            # Styles globaux
├── package.json
├── tailwind.config.ts
├── next.config.ts
└── tsconfig.json
```

## 🎨 Sections du portfolio

### 1. En-tête (Header)

- Navigation fixe avec logo et menu
- Design responsive avec menu hamburger mobile
- Liens de navigation smooth scroll

### 2. Section Accueil

- Titre principal avec effet de typing animé
- Présentation courte et percutante
- Photo de profil avec animation
- Boutons d'appel à l'action

### 3. Section À propos

- Description détaillée du parcours
- Grille des technologies maîtrisées
- Bouton de téléchargement du CV

### 4. Section Projets

- Grille responsive de 3 projets principaux
- Cards avec images, descriptions et technologies
- Liens vers GitHub et démos en ligne

### 5. Section Contact

- Formulaire de contact fonctionnel
- Informations de contact
- Liens vers les réseaux sociaux
- Statut de disponibilité

### 6. Footer

- Informations de contact consolidées
- Navigation rapide
- Copyright et mentions légales

## 🚀 Installation et utilisation

1. **Cloner le repository**

   ```bash
   git clone <url-du-repo>
   cd portfolio
   ```

2. **Installer les dépendances**

   ```bash
   npm install
   ```

3. **Lancer le serveur de développement**

   ```bash
   npm run dev
   ```

4. **Ouvrir dans le navigateur**
   ```
   http://localhost:3000
   ```

## 📝 Scripts disponibles

- `npm run dev` - Lance le serveur de développement
- `npm run build` - Construit l'application pour la production
- `npm run start` - Lance l'application en mode production
- `npm run lint` - Vérifie le code avec ESLint
- `npm run format` - Formate le code avec Prettier

## 🎯 Personnalisation

### Modifier les informations personnelles

1. **Informations de contact** : Modifiez les données dans la section Contact de `page.tsx`
2. **Projets** : Mettez à jour le tableau des projets avec vos propres réalisations
3. **Technologies** : Adaptez la liste des compétences dans la section À propos
4. **Texte de présentation** : Personnalisez le contenu selon votre profil

### Remplacer les images placeholder

1. Ajoutez vos vraies images dans le dossier `public/`
2. Remplacez les composants `PlaceholderImage` par des balises `<img>` avec vos images
3. Assurez-vous d'optimiser les images pour le web

### Configurer le formulaire de contact

Le formulaire est actuellement configuré pour afficher une alerte. Pour l'intégrer avec un service de messagerie :

1. Ajoutez un service comme EmailJS, Formspree ou Netlify Forms
2. Modifiez la fonction `handleSubmit` dans `page.tsx`
3. Ajoutez les clés API nécessaires

## 🌟 Fonctionnalités avancées

- **SEO optimisé** : Métadonnées et structure adaptées au référencement
- **Performance** : Images optimisées et code splitting automatique
- **Accessibilité** : Support des lecteurs d'écran et navigation au clavier
- **Mobile-first** : Design pensé pour les appareils mobiles

## 📱 Responsive Design

Le portfolio est entièrement responsive et testé sur :

- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1280px+)

## 🤝 Contribution

Ce portfolio est un modèle de base. N'hésitez pas à :

- Forker le projet
- Créer une branche pour vos modifications
- Soumettre une pull request

## 📞 Contact

Pour toute question concernant ce portfolio :

- **Email** : giovanni@exemple.com
- **LinkedIn** : [linkedin.com/in/giovanni](https://linkedin.com/in/giovanni)
- **GitHub** : [github.com/giovanni](https://github.com/giovanni)

---

Développé avec ❤️ par Giovanni - Développeur Full-Stack passionné par les technologies web modernes.
