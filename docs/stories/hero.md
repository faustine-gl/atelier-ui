# Story hero — Ouverture de page

## Objectif

Une section d'ouverture, installable, pour le site vitrine Decode. Elle reprend l'idée d'un grand panneau coloré, réécrite avec les jetons.

## Décisions verrouillées

- Licence MIT de Kedhareswer Naidu, lue le 3 décembre 2026 sur la page 21st.dev. Lien gardé dans le fichier et dans la fiche.
- Niveau : section. Le message ne le précisait pas.
- Pas de boutique, pas de loupe, pas d'animation. L'usage est une vitrine.
- Pas de couleur Decode inventée. Le panneau utilise l'accent du thème.

## Critères d'acceptation

- Storybook montre les variantes, sans défilement horizontal à 360, 768 et 1280 px.
- L'installation locale dépose `src/components/sections/hero.tsx` avec le lien de la source.
- `lint:copy` et `lint:style` passent.

## À ne pas toucher

Les autres dépôts. Le fichier `decode.css`, qui reste un brouillon vide.

## Tâches

1. Écrire la section, la story, la fiche, l'inventaire et l'entrée du registre.
2. Vérifier les contrôles et l'installation.

## Vérification

Voir `docs/stories/hero.summary.md`.
