# Story image-corridor — Couloir d'images

## Objectif

Une section installable pour présenter des peintures sur le site Artistes. Le mouvement du couloir est une variante. Les œuvres restent lisibles sans lui.

## Décisions verrouillées

- Licence MIT de Weblisy, lue le 3 décembre 2026 sur la page 21st.dev. Lien gardé dans le fichier et dans la fiche.
- Niveau : section.
- Pas de GSAP, pas de clé d'API, pas d'import `next/*`.
- Variante `grid` par défaut. Variante `scroll` : bande animée en CSS, plus une liste immobile des mêmes œuvres.
- La bande est en pause au survol, ou avec une case à cocher qui fonctionne sans JavaScript.
- `prefers-reduced-motion` et l'impression masquent la bande. Les jetons coupent déjà les animations.
- Les images viennent de la prop `media`. Aucun aperçu de 21st.dev n'est repris.
- Pas de couleur d'Artistes inventée. Les fonds suivent les jetons.

## Critères d'acceptation

- Storybook montre la grille, le couloir, et le couloir avec des liens.
- Le titre de chaque peinture est dans le HTML, pas révélé au scroll.
- À 360, 768 et 1280 px, la page ne gagne pas de défilement horizontal.
- `lint:copy` et `lint:style` passent.
- Les fichiers partagés (`registry.json`, `INVENTAIRE.md`) ne sont pas modifiés dans cette branche.

## À ne pas toucher

Les autres dépôts. `registry.json`, `INVENTAIRE.md`, `AGENTS.md`, `README.md`, `package.json`, les jetons, `.storybook`, `scripts`, et les composants déjà présents.

## Tâches

1. Écrire la section, la story et la fiche.
2. Vérifier les types, les contrôles de copie et de style, et le build Storybook.

## Vérification

Voir `docs/stories/image-corridor.summary.md`.
