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
- Les noms provisoires sont dans `src/i18n.ts`; les chemins des logos et avatars sont à renseigner dans `src/components/Organizations.tsx`.
- Les visuels du portfolio sont dans `public/assets/img/Canva/`.
- Le portrait et les coordonnées sont référencés dans les composants `Hero`, `About` et `Contact`.

Le fichier `vercel.json` permet d’ouvrir directement une page comme `/about` ou `/projects` après actualisation.
