# atelier-ui

Bibliothèque de composants partagée. Les projets l'installent avec le registre shadcn. L'identité visuelle vient du thème du projet, pas de cette bibliothèque.

Le dépôt est public : [faustine-gl/atelier-ui](https://github.com/faustine-gl/atelier-ui).

Il n'y a pas encore de composant de projet. `button` est un **exemple**, pour vérifier que l'installation et le catalogue fonctionnent. L'inventaire des trouvailles est dans [`INVENTAIRE.md`](INVENTAIRE.md).

## Installer

Dans un projet qui a déjà le CLI shadcn (Tailwind v4, `components.json`) :

```bash
npx shadcn@latest add faustine-gl/atelier-ui/tokens
npx shadcn@latest add faustine-gl/atelier-ui/button
npx shadcn@latest add faustine-gl/atelier-ui/hero
npx shadcn@latest add faustine-gl/atelier-ui/status-mark
```

Le bouton, l'ouverture et la marque de statut installent aussi les jetons et la fonction `cn`. `hero` est l'ouverture de page pour un site vitrine. `status-mark` dit un chargement ou une attente, en texte.

Pour figer une révision (tag, branche ou commit) :

```bash
npx shadcn@latest add faustine-gl/atelier-ui/button#<ref>
```

Aucun tag n'est posé pour l'instant. Sans `#ref`, le CLI lit la branche par défaut.

Après l'installation des jetons, les importer dans la feuille Tailwind du projet :

```css
@import "tailwindcss";
@import "./styles/atelier/tokens.css";
```

Puis un seul thème de projet, s'il est rempli. Voir [docs/themes.md](docs/themes.md).

Mettre à jour un fichier déjà présent : commit du projet, la même commande avec `--overwrite`, puis relecture du diff.

## Ajouter un composant à la bibliothèque

Une demande tient dans un message, sur le modèle [docs/modele-demande-composant.md](docs/modele-demande-composant.md) : le lien, ce qui plaît, le projet et l'endroit dans la page. `À changer` est facultatif. Le reste est le travail de l'agent.

La marche à suivre côté dépôt est [docs/integrer-un-composant.md](docs/integrer-un-composant.md) : licence d'abord, réécriture avec les jetons, story, fiche, entrée du registre. Une idée qui n'est pas à faire tout de suite est notée dans [INVENTAIRE.md](INVENTAIRE.md), statut « repéré », sans être codée.

## Niveaux

| Niveau | Dossier | Où le projet le reçoit |
| --- | --- | --- |
| Primitive | `registry/atelier/ui` | `components/ui` |
| Bloc | `registry/atelier/blocks` | `components/blocks` |
| Section | `registry/atelier/sections` | `components/sections` |

Les deux derniers dossiers sont vides.

## Thèmes

Le défaut est **neutre** (blanc et gris). Decode, Artistes et Loyal-e ont un fichier chacun, volontairement vide. Le sélecteur Storybook les affiche quand même : tant qu'ils sont vides, le neutre reste visible.

## Catalogue

```bash
npm run storybook
npm run build-storybook
```

La première page du catalogue s'appelle « Le stock ». Elle montre Sport et Artistes côte à côte, avec les pièces déjà codées et celles qui sont seulement repérées.

Le catalogue public est sur [https://faustine-gl.github.io/atelier-ui/](https://faustine-gl.github.io/atelier-ui/). La première page est « Le stock ».

La vitrine artistes, avec des photos d'emplacement, est ici : [Site vitrine](https://faustine-gl.github.io/atelier-ui/?path=/story/stock-site-vitrine--page).

L'ouverture immersive : [Ouverture immersive](https://faustine-gl.github.io/atelier-ui/?path=/story/sections-ouverture-immersive--galerie). La galerie penchée : [Galerie penchée](https://faustine-gl.github.io/atelier-ui/?path=/story/sections-galerie-penchée--en-mouvement).

## Vérifier le dépôt

```bash
npm run check
```

Cela lance les types, les contrôles de texte et de style, le registre, le build Storybook et un essai d'installation dans une copie de `sandbox/`.

## Versions

Épinglées le 3 décembre 2026. Le détail et les raisons sont dans [docs/architecture.md](docs/architecture.md).

| Outil | Version |
| --- | --- |
| React | 19.3.1 |
| TypeScript | 5.9.3 |
| Tailwind CSS | 4.3.5 |
| Vite | 8.4.1 |
| Storybook | 10.6.10 |
| CLI shadcn | 4.24.0 |
| class-variance-authority | 0.7.1 |
| radix-ui | 1.8.1 |

## Licence

MIT. Voir [LICENSE](LICENSE).
