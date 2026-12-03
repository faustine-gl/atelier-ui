# Fondation — synthèse

## Fait

La base du dépôt est en place, sans les dix composants du brief de lancement.

- React 19, TypeScript 5.9, Tailwind 4.3, Storybook 10.6, `cva`, CLI shadcn 4.24.
- Jetons en variables CSS, thème neutre blanc et gris, brouillons vides pour Decode, Artistes et Loyal-e.
- Sélecteur de thème dans Storybook (`data-theme`).
- Trois niveaux de dossiers. Un seul item d'exemple : `button`, marqué comme exemple.
- `registry.json` à la racine. `shadcn build` écrit `public/r` (non versionné).
- `INVENTAIRE.md`, `docs/integrer-un-composant.md` et le modèle de demande `docs/modele-demande-composant.md` (un message, un composant).
- `lint:copy` et `lint:style` dans la CI, avec une liste de contrôle dans le modèle de pull request.
- `AGENTS.md` et `.cursor/rules/atelier-ui.mdc`.

Vérifié en local : types, les deux lints, validation du registre, build Storybook, installation dans une copie du bac à sable puis build Vite. Le bouton d'exemple s'affiche en blanc sur l'accent `#171717`, sans flèche, aux largeurs 360, 768 et 1280.

La commande publique, une fois le code sur la branche par défaut :

```bash
npx shadcn@latest add faustine-gl/atelier-ui/button
```

## Écarts

- Les thèmes Decode, Artistes et Loyal-e n'ont pas de couleurs. Ils sont des brouillons, pour ne pas inventer la marque.
- Pas de catalogue en ligne.
- Pas de tag de version.
- TypeScript reste en 5.9.3. La version 7.0.2 est publiée, Storybook 10 accepte les deux, on reste sur la ligne 5.
- Le module Vitest de Storybook n'est pas branché. L'accessibilité est dans le catalogue, pas dans un test navigateur automatique.

## Blocages

Aucun.

### Prochaines étapes

- Faustine : aucune, tant qu'elle ne choisit pas un composant (lien, projet, besoin). Pas de git.
- Agent Cursor : fusionner cette base, puis confirmer la commande d'installation depuis GitHub.
- Grok Bot : aucune.
