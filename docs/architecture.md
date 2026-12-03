# Architecture

## Distribution

`registry.json` est à la racine. C'est un registre source : le CLI shadcn le lit sur GitHub. Il n'a pas besoin des JSON générés pour installer.

```bash
npx shadcn@latest add faustine-gl/atelier-ui/<item>
```

Pour figer un commit, une branche ou un tag :

```bash
npx shadcn@latest add faustine-gl/atelier-ui/<item>#<ref>
```

Le `#ref` ne se propage pas aux dépendances. Une dépendance du même dépôt s'écrit `faustine-gl/atelier-ui/<nom>`, et on lui ajoute `#<ref>` quand on veut la même version. Un nom seul (`button`, `input`) désigne le registre officiel shadcn, pas un item d'ici.

`npm run registry:validate` vérifie le schéma et la présence des fichiers. `npm run registry:build` (commande `shadcn build`) écrit `public/r`. Ce dossier est ignoré par git. Il sert à deux choses : l'essai d'installation en local, et le plan B.

### Plan B, non mis en place

Si le dépôt devait ne plus être lisible publiquement, héberger le contenu de `public/r` (par exemple sur Vercel) et déclarer l'URL dans le `components.json` du projet. Rien de cela n'est branché. Le dépôt est public, l'adresse GitHub suffit.

La documentation shadcn de décembre 2026 indique aussi qu'un dépôt privé github.com peut s'installer avec les identifiants `gh` ou `GH_TOKEN`. On ne s'appuie pas sur ce chemin : la voie prévue reste le dépôt public.

## Pile

Vérifié le 3 décembre 2026, versions épinglées dans `package.json`.

| Outil | Version | Note |
| --- | --- | --- |
| Node.js | 22 | Moteur du dépôt et de la CI |
| React | 19.3.1 | |
| TypeScript | 5.9.3 | Dernière 5.x. TypeScript 7.0.2 est publié ; on reste sur 5.9, pris en charge par Storybook 10 (`typescript >= 4.9`). |
| Tailwind CSS | 4.3.5 | Configuration dans le CSS, `@theme inline` |
| Plugin Vite Tailwind | 4.3.5 | `@tailwindcss/vite`, enregistré une seule fois dans `vite.config.ts`. Storybook reprend cette config. On ne le remet pas dans `.storybook`. |
| Vite | 8.4.1 | Pris en charge par `@storybook/react-vite` 10.6 (Vite 5 à 8) |
| Storybook | 10.6.10 | `@storybook/react-vite`, accessibilité, thèmes |
| cva | 0.7.1 | `class-variance-authority` |
| clsx / tailwind-merge | 2.1.1 / 3.7.3 | Via `cn` |
| radix-ui | 1.8.1 | `Slot.Root` pour `asChild` |
| CLI shadcn | 4.24.0 | Dépendance de développement, commandes `shadcn build` et `shadcn registry validate` |

Les composants n'importent pas `next/*`.

## Dossiers

```
registry.json
registry/atelier/
  ui/            primitives, cible @ui/
  blocks/        blocs, cible @components/blocks/
  sections/      sections, cible @components/sections/
  lib/utils.ts   fonction cn, cible @lib/utils.ts
  tokens/        jetons et thèmes, cible ~/src/styles/atelier/
src/atelier.css  feuille du catalogue, pas distribuée
stories/         une story par variante
sandbox/         projet Vite jetable pour l'essai d'installation
docs/            cadrage, thèmes, intégration, fiches, stories
scripts/         lint:copy, lint:style, essai d'installation
```

`blocks/` et `sections/` ne contiennent qu'un mode d'emploi. Aucun composant n'y est encore choisi.

## Jetons

Détail dans `docs/themes.md`. Le thème neutre vit dans `tokens.css`. Les brouillons Decode, Artistes et Loyal-e sont des sélecteurs vides. Storybook change `data-theme` depuis la barre d'outils.

`@source not "../storybook-static"` est dans `src/atelier.css`, pour que le catalogue compilé ne soit pas rescanné par Tailwind.

## Essai d'installation

`npm run test:install` construit le registre, sert les JSON en local, réécrit les dépendances `faustine-gl/atelier-ui/*` vers ce serveur, installe le bouton dans une copie de `sandbox/`, et lance le build Vite.

La commande GitHub, elle, se vérifie une fois le code sur `main` :

```bash
npx shadcn@latest add faustine-gl/atelier-ui/button
```

`scripts/test-install.mjs --github` fait la même chose dans une copie du bac à sable.

## CI

`.github/workflows/ci.yml` lance les types, les deux lints, la validation du registre, le build Storybook et l'essai d'installation. Un échec bloque la fusion.

Le catalogue n'est pas publié. Le build prouve qu'il se construit.
