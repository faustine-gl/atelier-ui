# Rail de produits — synthèse

## Fait

Section `product-rail` pour une boutique.

Licence MIT, auteur DHxWhy, lue le 3 décembre 2026. Lien : https://21st.dev/@dhxwhy/components/product-rail-gallery

Le rail se parcourt au clavier et au doigt. La variante `fitting` affiche la pièce retenue en grand, pour s'y projeter. La variante `browse` garde le rail seul. Nom, prix (texte du projet) et média sont des props. La démo marque les prix comme fictifs, en toutes lettres, ou les omet.

La physique, les cintres, la fenêtre modale et les visuels d'origine ne sont pas repris.

## Écarts

`registry.json` et `INVENTAIRE.md` n'ont pas été mis à jour : ce message les interdit. L'installation `shadcn add` ne connaît donc pas encore cet item. La ligne d'inventaire « Rail de produits » reste au statut repéré.

La boutique n'a pas de nom de projet. Le thème neutre sert d'aperçu. Aucune couleur n'a été inventée.

## Vérification

Dans ce worktree, le 3 décembre 2026 :

- `npm install --no-audit --no-fund` : réussi
- `npm run typecheck` : réussi
- `npm run lint:copy` : rien à signaler
- `npm run lint:style` : rien à signaler
- `npm run build-storybook` : réussi

Chrome, sur le catalogue construit : pas de défilement horizontal de la page à 360, 768 et 1280 px. Le rail défile dans son cadre quand les pièces dépassent. Flèche droite, Fin, Début et le clic changent la pièce retenue. Le lien `data-source` est celui de DHxWhy. `registry:build` n'a pas été lancé : `registry.json` est hors de ce changement.

## Blocages

Aucun.

### Prochaines étapes

- Faustine : dire, si elle le souhaite, quel projet boutique doit recevoir le rail, et si une seconde vue par pièce serait utile. Pas de git.
- Agent Cursor : brancher `registry.json` et l'inventaire seulement quand un message le permettra. Ne pas fusionner cette pull request tant que ce n'est pas demandé.
- Grok Bot : aucune.
