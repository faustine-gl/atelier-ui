# Story fondation — Base du dépôt

## Objectif

Le dépôt peut recevoir des composants un par un : outillage, jetons, catalogue, registre, règles, inventaire, et un seul exemple pour prouver la chaîne.

## Décisions verrouillées

- Pas les dix composants du brief de lancement. Faustine n'en a pas encore choisi.
- Le bouton est un exemple, marqué comme tel.
- Thème neutre blanc et gris. Decode, Artistes et Loyal-e restent des brouillons vides. On n'invente pas leurs couleurs.
- Registre GitHub public. `shadcn build` fonctionne, son résultat n'est pas versionné.
- Storybook 10.6.10, Tailwind 4.3.5, le plugin Vite enregistré une seule fois.
- TypeScript 5.9.3 (dernière 5.x), pas TypeScript 7.
- Les agents fusionnent eux-mêmes. Faustine ne touche pas à git.
- Textes du dépôt en français.

## Critères d'acceptation

- `npm run typecheck`, `lint:copy`, `lint:style`, `registry:validate`, `build-storybook` passent.
- `shadcn build` produit les JSON du registre.
- L'exemple s'installe dans le bac à sable et ce bac à sable compile.
- Après fusion, `npx shadcn@latest add faustine-gl/atelier-ui/button` fonctionne depuis GitHub, ou l'écart est expliqué.
- La CI est verte sur `main`.

## À ne pas toucher

Les autres dépôts. Les couleurs de marque. La liste des dix composants, qui n'est pas une commande.

## Tâches

1. Outillage : React, TypeScript, Tailwind 4, Storybook 10, CLI shadcn.
2. Jetons, thème neutre, brouillons, sélecteur Storybook.
3. Exemple bouton, `registry.json`, bac à sable.
4. Lints, CI, documentation, règles pour les agents.

## Vérification

À remplir dans `fondation.summary.md` une fois les commandes lancées.

## Résumé

Voir `docs/stories/fondation.summary.md`.
