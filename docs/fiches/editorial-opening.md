# Ouverture éditoriale

Section d'accueil, large et calme. Le projet n'est pas fixé : la structure se réutilise, la couleur vient du thème.

## À quoi elle sert

Poser le titre sur toute la largeur, le texte à côté d'un visuel, puis une liste d'entrées si la page en a. L'accent du thème marque soit le bandeau du titre, soit la colonne du visuel.

## Quand l'utiliser

En haut d'une page d'accueil, une fois, quand le titre, un texte et un visuel suffisent à ouvrir la page.

## Quand ne pas l'utiliser

Pour une vitrine en deux colonnes égales : c'est le rôle de `hero`. Pour une lettre qui s'écrit au défilement, un splash, un mot du titre d'une autre couleur, ou un défilé animé.

## Variantes

- `band` : le titre est dans un bandeau d'accent. Le visuel, s'il est fourni, repose sur le second plan. Sans visuel, pas de bloc vide.
- `column` : le titre reste sur le fond de page. La colonne prend l'accent, avec ou sans visuel.
- `media` : visuel fourni par le projet, via la prop `media`. Le composant n'importe pas d'image.
- `entries` : liste facultative, en lignes. Chaque entrée a un titre, un détail facultatif, et parfois un lien.
- `action` : un lien ou un bouton passé par le projet. Le composant n'ajoute pas de flèche.

Le titre est un `h1`. Une page n'en porte qu'un.

## Accessibilité

La section est nommée par son titre. Le visuel de démonstration a un nom. Les liens de démonstration sont des liens HTML. Le focus clavier est visible. Le contraste du thème neutre est blanc sur `#171717`, et `#171717` sur blanc. Sport et Artistes ont leurs couleurs. Decode et Loyal-e sont encore vides : l'aperçu reste le thème neutre, et le contraste sera à revérifier quand ces thèmes seront remplis.

Le texte est dans le HTML. Il n'y a pas d'animation, donc `prefers-reduced-motion` n'a rien à interrompre. Les jetons coupent déjà les animations ailleurs dans la page.

## Responsive

Une colonne sous 768 px. À partir de 768 px, le texte et le visuel sont côte à côte. Les entrées passent le détail à droite du titre. Pas de défilement horizontal.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@clevision/components/elias-author-hero
- Auteur : Clevision
- Licence : MIT, indiquée sur la page
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT.

## Choix notés

Le niveau retenu est la section. L'inventaire le notait déjà, au statut repéré. Le message ne fixait pas de projet : aucun nom de marque dans le composant.

Ce qui est gardé : un titre sur toute la largeur, une place pour le visuel, une liste calme en dessous, la couleur d'accent du thème.

Ce qui est laissé de côté : le nom en contour, le portrait détouré, le défilé de livres, la lettre qui s'écrit, le splash, le curseur encre, les dépendances motion et lucide. Aucune taille de police en dur : le titre utilise le jeton `text-atelier-lg`, le plus grand du thème. La largeur vient du bandeau, pas d'une taille inventée.

`registry.json` et `INVENTAIRE.md` n'ont pas été modifiés : ils étaient hors du périmètre de cette branche. La section n'est donc pas encore installable par `npx shadcn@latest add`.

## Règles anti-IA

Pas de flèche, pas de surtitre, pas de mot coloré dans le titre, pas de carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée, pas de chiffre. Le texte de démonstration décrit la page, il ne reprend pas un slogan.

## Projets

Aucun projet nommé. Prête à servir une page d'accueil dès que l'entrée de registre sera ajoutée.
