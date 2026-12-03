# Chemise de portfolio

Section pour montrer des œuvres dans une chemise que l'on ouvre. Le premier usage prévu est le portfolio du projet Artistes.

## À quoi elle sert

Ranger des œuvres dans une chemise : un onglet, une pince, un dos, des feuilles. Fermée, la chemise donne les titres. Ouverte, chaque titre reste et le visuel de l'œuvre apparaît.

## Quand l'utiliser

Sur une page portfolio, quand les œuvres forment une liasse et que la personne choisit de l'ouvrir.

## Quand ne pas l'utiliser

Pour une seule image d'accueil, une boutique, ou une liste sans titres. Le titre de chaque œuvre est obligatoire.

## Variantes

- `empilee` : à l'ouverture, les feuilles restent les unes sous les autres.
- `eventail` : à l'ouverture, les feuilles se posent côte à côte à partir de 768 px. En dessous, elles restent en colonne.

Le titre de section est un `h2`. Les titres d'œuvres sont des `h3`.

## Accessibilité

Le bouton est un vrai `button`. Il prend le focus, il s'ouvre et se ferme avec Entrée et Espace, et il expose `aria-expanded`. L'anneau de focus utilise `--color-focus`.

Les titres sont dans la page dès le premier rendu, chemise fermée ou ouverte. Le visuel est masqué aux lecteurs d'écran tant que la chemise est fermée. L'ouverture change tout de suite d'état. La transition ne joue que si la personne accepte le mouvement.

## Responsive

À 360 px, une colonne. L'éventail passe à deux colonnes à partir de 768 px. Les images et les SVG transmis prennent la largeur de leur feuille, sans défilement horizontal.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@kedhareswer/components/frosted-folder-lookbook
- Auteur : Kedhareswer Naidu
- Licence : MIT, indiquée sur la page
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT.

## Choix notés

Le niveau retenu est la section. Le message ne le précisait pas.

Ce qui est gardé : l'idée d'ouvrir une chemise, la pince qui se retire, le dos, les feuilles qui se découvrent.

Ce qui est laissé de côté : le plastique translucide, le flou coloré, la lueur, le suivi du pointeur. Aucune dépendance n'a été ajoutée. Aucune couleur de marque n'a été inventée : la chemise suit les jetons du thème.

## Règles anti-IA

Pas de flèche, pas de surtitre, pas de mot coloré dans le titre, pas de carte dans la chemise, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée, pas de chiffre. Les titres de démonstration nomment des feuilles, ils ne font pas un slogan.

## Projets

Prévu pour Artistes. Pas encore installé sur le site. L'entrée du registre n'est pas dans cette branche : le fichier `registry.json` est tenu à part.
