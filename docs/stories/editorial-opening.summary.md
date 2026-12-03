# Ouverture éditoriale — synthèse

## Fait

Section `editorial-opening` ajoutée pour une page d'accueil, sans projet nommé.

Licence MIT, auteur Clevision, lue le 3 décembre 2026. Lien : https://21st.dev/@clevision/components/elias-author-hero

Le titre pleine largeur, la place du visuel et la liste en lignes sont gardés. La lettre animée, le splash, le mot de titre coloré, le défilé et les dépendances motion et lucide ne sont pas repris. La couleur suit `--color-accent`. Le titre utilise `text-atelier-lg`.

## Écarts

`registry.json` et `INVENTAIRE.md` n'ont pas été mis à jour : ces fichiers étaient exclus de la mission. L'inventaire reste au statut repéré. La commande `npx shadcn@latest add` ne trouvera pas encore cet item.

Le projet n'était pas nommé. Le composant ne porte aucune marque.

## Blocages

Aucun pour le code de la section. L'installation par le registre attend une entrée, hors de ce périmètre.

## Vérification

Dans `/home/ubuntu/atelier-ouverture-editoriale`, le 3 décembre 2026 :

- `npm install --no-audit --no-fund` : 427 paquets ajoutés, code 0.
- `npm run typecheck` : code 0.
- `npm run lint:copy` : rien à signaler, code 0.
- `npm run lint:style` : rien à signaler, code 0.
- `npm run build-storybook` : Storybook 10.6.10 construit, code 0.

Le catalogue a été ouvert aux largeurs 360, 768 et 1280. Pas de défilement horizontal. L'accent suit le thème neutre, Sport et Artistes. Un lien de la liste et le bouton mènent à la suite de la page, y compris avec `prefers-reduced-motion`. Le focus clavier est visible. Le bouton n'a pas de flèche.

### Prochaines étapes

- Faustine : dire si cette ouverture doit servir un projet nommé. Pas de git.
- Agent Cursor : ne pas fusionner. Un agent autorisé à toucher `registry.json` et `INVENTAIRE.md` pourra ajouter l'entrée et passer le statut à intégré.
- Grok Bot : aucune.
