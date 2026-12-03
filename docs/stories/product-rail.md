# Story product-rail — Rail de produits

## Objectif

Une section de boutique où l'on parcourt un rail de pièces, et où la pièce retenue s'affiche en grand pour s'y projeter.

## Décisions verrouillées

- Licence MIT de DHxWhy, lue le 3 décembre 2026 sur https://21st.dev/@dhxwhy/components/product-rail-gallery. Lien gardé dans le fichier et dans la fiche.
- Niveau : section.
- Pas de physique, pas de dépendance ajoutée. Les pièces sont des props.
- Les prix de la démo sont marqués fictifs, ou absents. Pas de montant présenté comme un tarif.
- Clavier, contenu lisible sans animation, `prefers-reduced-motion`.
- `registry.json` et `INVENTAIRE.md` restent hors de ce changement.

## Critères d'acceptation

- Storybook montre `fitting`, `browse`, un rail sans prix, une seule pièce, et un rail vide.
- Le rail défile dans son cadre, sans élargir la page à 360, 768 et 1280 px.
- `typecheck`, `lint:copy`, `lint:style` et `build-storybook` passent.

## À ne pas toucher

Les autres dépôts. Les jetons, le hero, le bouton, la marque de statut, `registry.json`, `INVENTAIRE.md`.

## Tâches

1. Écrire la section, la story et les documents.

## Vérification

Voir `docs/stories/product-rail.summary.md`.
