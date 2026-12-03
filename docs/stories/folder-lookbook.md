# Story folder-lookbook — Chemise de portfolio

## Objectif

Une section de portfolio, installable, pour le projet Artistes. Elle reprend l'idée d'une chemise que l'on ouvre, réécrite avec les jetons.

## Décisions verrouillées

- Licence MIT de Kedhareswer Naidu, lue le 3 décembre 2026 sur la page 21st.dev. Lien gardé dans le fichier et dans la fiche.
- Niveau : section. Le message ne le précisait pas.
- Pas de verre dépoli, pas de lueur, pas de suivi du pointeur, pas de dépendance en plus.
- Les titres d'œuvres sont lisibles chemise fermée, sans attendre un script.
- L'ouverture est un état, au clic ou au clavier, avec `prefers-reduced-motion`.
- Le bouton qui ouvre est un `button`, sans flèche.
- `registry.json` et `INVENTAIRE.md` ne sont pas modifiés ici.

## Critères d'acceptation

- Storybook montre les deux variantes, fermée et ouverte, sans défilement horizontal à 360, 768 et 1280 px.
- Les titres sont dans le HTML avant le clic.
- `lint:copy` et `lint:style` passent.
- Les types et le build Storybook passent.

## À ne pas toucher

Les autres dépôts. `registry.json`, `INVENTAIRE.md`, les jetons, le héros, le bouton, la marque de statut.

## Tâches

1. Écrire la section et la story Storybook.
2. Écrire la fiche et le compte rendu.
3. Vérifier types, textes, styles et build.

## Vérification

Voir `docs/stories/folder-lookbook.summary.md`.

### Prochaines étapes

- Faustine : aucune, pour cette story.
- Agent Cursor : ajouter l'item au registre et à l'inventaire au moment d'assembler, sans fusionner tant que ce n'est pas relu.
- Grok Bot : aucune.
