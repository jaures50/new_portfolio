# Portfolio de Jaurès Zogba

Portfolio personnel réalisé avec React, TypeScript et Vite. Les rubriques sont des pages séparées : Accueil, À propos, Projets, Parcours, Services et Contact. L’interface est disponible en français (par défaut), en anglais et en espagnol.

## Démarrer en local

```bash
npm install
npm run dev
```

## Vérifications

```bash
npm run build
npm run lint
```

## Contenu

- Les sections et textes sont dans `src/components/`.
- Les traductions sont centralisées dans `src/i18n.ts`.
- Les structures et les chemins de leurs visuels sont définis dans `src/components/Organizations.tsx`.
- Les visuels du portfolio sont dans `public/assets/img/Canva/`.
- Le portrait et les coordonnées sont référencés dans les composants `Hero`, `About` et `Contact`.
- La scène du prisme en verre est montée par `src/components/GlassPrismScene.tsx`; sa silhouette, Three.js et SVGLoader sont servis localement depuis `public/glass/`.
- Les couleurs de la direction artistique sont définies dans `src/premium.css` (`#243a73` et `#f24c4c`).

## Déploiement

Publiez le dossier `dist` après `npm run build`. Le fichier `public/_redirects` configure le repli des routes React Router sur Netlify, afin que les pages comme `/about` ou `/projects` restent accessibles après actualisation. Le fichier `vercel.json` fournit le même comportement sur Vercel.
