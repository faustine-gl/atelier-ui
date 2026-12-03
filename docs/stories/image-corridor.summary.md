# Couloir d'images — synthèse

## Fait

Section `image-corridor` ajoutée pour présenter des peintures sur le site Artistes.

Licence MIT, auteur Weblisy, lue le 3 décembre 2026. Lien : https://21st.dev/@helloweblisy/components/endless

Le mouvement continu est gardé, en CSS, dans la variante `scroll`. GSAP, les deux murs en perspective et les images qui avancent vers la caméra ne sont pas repris. La variante par défaut est une grille immobile. Dans le défilement, la liste sous la bande reprend chaque œuvre. La case « Pause du défilement » et le survol arrêtent la bande. `prefers-reduced-motion` et l'impression masquent la bande.

Aucune couleur de marque n'a été inventée. Les fonds suivent les jetons. Le thème Artistes était déjà en place.

## Écarts

`registry.json` et `INVENTAIRE.md` ne sont pas mis à jour dans cette branche : ce sont des fichiers partagés, laissés à l'agent qui assemble. La ligne d'inventaire existe déjà au statut repéré. L'entrée de registre à ajouter reprend la forme de `hero` : item `image-corridor`, type `registry:block`, fichier `registry/atelier/sections/image-corridor/image-corridor.tsx`, cible `@components/sections/image-corridor.tsx`, dépendances `class-variance-authority`, `clsx`, `tailwind-merge`, et dépendances de registre `tokens` et `utils`.

La variante par défaut est la grille, pas le défilement. Le mouvement se demande avec `variant="scroll"`.

## Blocages

Aucun.

## Vérification

Dans le worktree du couloir :

- `npm install --no-audit --no-fund` : réussi
- `npm run typecheck` : réussi
- `npm run lint:copy` : rien à signaler
- `npm run lint:style` : rien à signaler
- `npm run build-storybook` : réussi

Lecture des stories dans le navigateur : la page ne défile pas horizontalement à 360, 768 et 1280 px. La case « Pause du défilement » arrête l'animation. Avec `prefers-reduced-motion`, la bande disparaît et la liste des œuvres reste.

### Prochaines étapes

- Faustine : aucune, pour ce composant. Pas de git. Si le rythme de la bande ou la place de la liste ne convient pas, le dire.
- Agent Cursor : ajouter l'entrée du registre et passer l'inventaire à intégré, au moment d'assembler. Ne pas fusionner cette branche depuis ici.
- Grok Bot : aucune.
