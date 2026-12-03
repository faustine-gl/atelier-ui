# Liste d'œuvres

Ouverture d'une page d'artistes : les titres sont alignés, un visuel à la fois suit le choix.

## À quoi elle sert

Poser l'accueil d'un site d'artistes quand on veut parcourir des œuvres plutôt que les empiler toutes en grand. Le projet transmet le titre de page, le texte d'introduction, et les œuvres (titre, précision, visuel).

## Quand l'utiliser

En haut d'une page d'accueil du site Artistes, une fois, quand la personne doit pouvoir passer d'une œuvre à l'autre sans quitter l'ouverture.

## Quand ne pas l'utiliser

Pour une grille où toutes les toiles sont visibles ensemble : c'est le couloir d'images. Pour trois colonnes qui défilent par groupe : c'est le slider en colonnes. Pour une chemise que l'on ouvre : c'est la chemise de portfolio.

## Variantes

- `cote` : la liste et le visuel sont côte à côte à partir de 768 px. En dessous, la liste vient d'abord, le visuel ensuite. C'est la variante par défaut.
- `pile` : le visuel reste au-dessus de la liste, quelle que soit la largeur.

`media` est fourni par le projet, œuvre par œuvre. Le composant n'importe pas d'image. Sans visuel, le cadre reste vide et le titre demeure dans la liste et sous le cadre.

Le titre de page est un `h1`. Une page n'en porte qu'un.

## Accessibilité

La section est nommée par son titre. Chaque œuvre est un bouton dont le nom est son titre, déjà écrit dans le HTML au premier rendu, avec sa précision quand elle existe. La liste est un groupe de boutons radio : un seul est retenu, il expose `aria-checked`, et un seul est dans l'ordre de tabulation. Les flèches passent à l'œuvre suivante ou précédente, Début et Fin vont aux extrémités. Le focus clavier est visible.

Le cadre du visuel est nommé par le bouton retenu. Le titre et la précision de l'œuvre retenue sont aussi écrits sous le cadre.

Le changement de visuel est immédiat. Un bref rideau ne joue que si la personne accepte le mouvement. Les jetons coupent déjà les animations et les transitions quand `prefers-reduced-motion` est actif. Il n'y a pas de lecture automatique.

## Responsive

À 360 px, une colonne, sans défilement horizontal. À 768 px, la variante `cote` passe sur deux colonnes et le visuel reste visible pendant le défilement de la liste. À 1280 px, la même grille tient dans la page.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@kedhareswer/components/index-list-carousel
- Auteur : Kedhareswer Naidu
- Licence : MIT, indiquée sur la page (« MIT License », `license` : `mit`)
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT.

## Choix notés

Le niveau retenu est la section. Le message fixe l'usage : ouverture d'un site d'artistes.

Ce qui est gardé : une liste de titres, un seul visuel à la fois, le choix au survol, au clic et au clavier, l'empilement sur petit écran, la couleur du thème.

Ce qui est laissé de côté : les numéros décoratifs devant les titres, la lecture automatique, les images et les textes de la démo, toute dépendance de mouvement. Le rideau d'apparition est réécrit en CSS, et il ne part que si le mouvement est accepté.

`registry.json` et `INVENTAIRE.md` n'ont pas été modifiés : ils étaient hors du périmètre de cette branche. La section n'est donc pas encore installable par `npx shadcn@latest add`.

## Règles anti-IA

Pas de flèche dessinée, pas de surtitre, pas de mot coloré dans le titre, pas de carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée, pas de chiffre décoratif. Le texte de démonstration décrit des œuvres d'atelier, il ne reprend pas un slogan.

## Projets

Prévue pour l'ouverture du site Artistes. Pas encore installée dans un projet : l'entrée de registre reste à ajouter.
