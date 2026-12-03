# Story ribbon-opening — Ruban d'ouverture

## Objectif

Une section d'ouverture pour un site d'artiste : le nom à côté d'un ruban d'œuvres, coloré par l'accent du thème.

## Décisions verrouillées

- Licence MIT de Kedhareswer Naidu, lue le 3 décembre 2026 sur la page 21st.dev. Lien gardé dans le fichier et dans la fiche.
- Niveau : section. Le message le décrit comme une ouverture, et `hero` existe déjà.
- Projet visé : Artistes. Aucune couleur de marque inventée. Le champ utilise l'accent du thème.
- Pas de texte révélé lettre par lettre. Pas de dépendance ajoutée. Pas d'import `next`.
- Le ruban se parcourt au clavier. Si `prefers-reduced-motion` est actif, le saut est immédiat.
- `registry.json` et `INVENTAIRE.md` restent hors de ce passage, comme le message le demande.

## Critères d'acceptation

- Storybook montre les deux dispositions, le cas avec liens, et le cas sans œuvre.
- Le texte des œuvres est dans le HTML.
- `typecheck`, `lint:copy`, `lint:style` et `build-storybook` passent.

## À ne pas toucher

`hero`, `button`, `status-mark`, les jetons, `.storybook`, `scripts`, `registry.json`, `INVENTAIRE.md`, `AGENTS.md`, `README`, `package.json`.

## Tâches

1. Écrire la section.
2. Écrire la story et la fiche.
3. Vérifier types, lints et Storybook.

## Vérification

Dans ce worktree, le 3 décembre 2026 :

- `npm install --no-audit --no-fund` : réussi.
- `npm run typecheck` : réussi.
- `npm run lint:copy` : rien à signaler.
- `npm run lint:style` : rien à signaler.
- `npm run build-storybook` : réussi.

Contrôle dans le navigateur, stories Storybook, thèmes Artistes, Sport et neutre, largeurs 360, 768 et 1280 :

- Le nom et les titres des œuvres sont dans la page. Pas de défilement horizontal de la page.
- La flèche droite et le bouton « Œuvre suivante » font avancer le ruban d'une œuvre.
- Avec `prefers-reduced-motion`, le ruban saute tout de suite (`scroll-behavior: auto`).
- Le fond suit l'accent : vert Artistes, et le neutre reste sombre.

## Résumé

Voir `docs/stories/ribbon-opening.summary.md`.

### Prochaines étapes

- Faustine : aucune, sauf si un portrait ou un défilement continu est souhaité.
- Agent Cursor : aucune dans ce passage.
- Grok Bot : aucune.
