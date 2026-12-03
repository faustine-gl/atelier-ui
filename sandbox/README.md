# Bac à sable

Petit projet Vite, hors registre. Il sert à vérifier qu'un item s'installe vraiment avec le CLI shadcn.

Le fichier `src/App.tsx` importe le bouton d'exemple. Ce fichier n'existe dans `src/components` qu'après l'installation. La commande automatique est `npm run test:install` à la racine du dépôt : elle copie ce dossier, installe l'item, puis lance `npm run build`.

Installation manuelle, une fois le code sur la branche par défaut :

```bash
npx shadcn@latest add faustine-gl/atelier-ui/button --yes --overwrite
```

La commande s'exécute dans ce dossier. Elle tire aussi les jetons et `cn`, déclarés comme dépendances du bouton.
