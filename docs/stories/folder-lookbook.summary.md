# Chemise de portfolio — synthèse

## Fait

Section `folder-lookbook` pour le portfolio Artistes.

Licence MIT, auteur Kedhareswer Naidu, lue le 3 décembre 2026. Lien : https://21st.dev/@kedhareswer/components/frosted-folder-lookbook

La chemise, la pince et les feuilles sont gardées. Le plastique translucide, la lueur et le suivi du pointeur ne sont pas repris. Les œuvres arrivent par les props `title` et `media`. Les titres restent lisibles chemise fermée.

## Écarts

Le message ne donnait pas le niveau. Choix : section.

`registry.json` et `INVENTAIRE.md` ne sont pas mis à jour dans cette branche.

## Blocages

Aucun.

## Vérification

Dans ce worktree, le 3 décembre 2026 :

- `npm install --no-audit --no-fund` : réussi
- `npm run typecheck` : réussi
- `npm run lint:copy` : rien à signaler
- `npm run lint:style` : rien à signaler
- `npm run build-storybook` : réussi

Storybook servi en local. À 360, 768 et 1280 px : pas de défilement horizontal. Chemise fermée, les quatre titres sont visibles avant le clic. Le bouton est un `button`, le focus est visible, Entrée et Espace changent l'état. Ouverte, la pince se lève et les visuels apparaissent. L'éventail passe à deux colonnes à partir de 768 px. Avec `prefers-reduced-motion`, l'état change aussi. Le thème Artistes colore le bouton avec l'accent du thème.

### Prochaines étapes

- Faustine : aucune. Pas de git.
- Agent Cursor : inscrire la section dans le registre et l'inventaire lors de l'assemblage. Ne pas fusionner tant que la relecture n'est pas faite.
- Grok Bot : aucune.
