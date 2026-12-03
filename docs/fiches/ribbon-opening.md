# Ruban d'ouverture

Section d'accueil pour un site d'artiste. Le premier usage prévu est le thème Artistes.

## À quoi elle sert

Poser le nom à côté d'un ruban d'œuvres. Le fond reprend l'accent du thème. Les œuvres, leurs titres et leurs liens viennent du projet.

## Quand l'utiliser

En haut d'une page d'artiste, une fois par page, quand le nom et une suite d'œuvres suffisent à ouvrir le site.

## Quand ne pas l'utiliser

Pour une fiche produit, un panier, ou une page qui a déjà une ouverture `hero`. Cette section ne remplace pas `hero`.

## Variantes

- `cote` : le nom d'un côté, le ruban de l'autre, à partir de 768 px. En dessous, le nom passe au-dessus du ruban.
- `bande` : le nom au-dessus, le ruban sur toute la largeur.
- `action` : un lien fourni par le projet, sous le nom. La section n'ajoute pas de flèche.
- `render` sur une œuvre : le projet enveloppe le visuel et le titre, par exemple avec son propre lien.

Le nom est un `h1`. Une page n'en porte qu'un.

S'il y a au moins deux œuvres, un seul bouton « Œuvre suivante » fait avancer le ruban, puis revient au début. Il n'y a pas de flèche sur chaque œuvre.

## Accessibilité

La section est nommée par le nom. Le ruban est une liste focusable : flèches gauche et droite, début et fin. Le focus est visible. Chaque titre est dans la page, sans JavaScript. Si le projet fournit un lien, le titre en fait partie.

Le défilement animé n'est demandé que lorsque `prefers-reduced-motion` n'est pas actif. Dans le cas contraire, le ruban saute directement à l'œuvre.

Contraste du texte blanc sur l'accent, mesuré le 3 décembre 2026 : thème neutre 17,9 pour 1, thème Artistes 8,7 pour 1, thème Sport 4,6 pour 1. Le seuil AA pour le texte courant est 4,5 pour 1.

## Responsive

Le ruban défile dans son cadre. La page ne gagne pas de défilement horizontal. À 360 px, une œuvre est visible et la suivante dépasse dans le ruban. À 768 px et 1280 px, la variante `cote` tient sur deux colonnes.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@kedhareswer/components/helix-ribbon-hero
- Auteur : Kedhareswer Naidu
- Licence : MIT, indiquée sur la page
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT.

## Choix notés

Le niveau retenu est la section. Le message décrit une ouverture de page.

Ce qui est gardé : un grand champ coloré, le nom, un ruban d'œuvres, une interaction au clavier, le respect de `prefers-reduced-motion`.

Ce qui est laissé de côté : le rouge en dur, le portrait, le texte qui arrive lettre par lettre, l'hélice en volume, le défilement automatique, la grille qui suit le ruban. La couleur est `--color-accent` et le texte sur ce fond est `--color-accent-text`.

Les œuvres passent par les props `works`. Le lien d'une œuvre passe par `render`, pour éviter un import `next`.

## Règles anti-IA

Pas de flèche sur chaque élément. Un seul bouton pour la suite, sans flèche. Pas de surtitre, pas de mot coloré dans le titre, pas de carte dans une carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée, pas de chiffre inventé. Le texte de démonstration décrit la page.

## Projets

Prévu pour Artistes. Pas encore installé sur le site. L'entrée de registre n'est pas ajoutée dans ce passage : le message limite les fichiers autorisés.
