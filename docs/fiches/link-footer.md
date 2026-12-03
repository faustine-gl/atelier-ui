# Pied de liens

Pied de page en deux temps : le nom du site et une phrase à gauche, des colonnes de liens à droite, puis une ligne avec l'année et le nom.

## À quoi il sert

Fermer une page en donnant le nom du site et les liens utiles, sans dessin ni image. Le nom, la phrase, l'année, la note et les colonnes viennent du projet.

## Quand l'utiliser

En bas d'une page qui a plusieurs groupes de liens (rayons, visite, mentions). Le thème fournit les couleurs.

Le message ne fixait pas le projet. Choix retenu : section de pied de page, réutilisable, à côté du pied de crêtes déjà présent.

## Quand ne pas l'utiliser

Quand la page doit se fermer par un dessin de crêtes. Ce rôle est celui du pied de crêtes. Ici, la fermeture est une ligne de texte.

## Variantes

- `stacked` : le nom à gauche, les colonnes empilées dans une colonne étroite à droite. C'est la variante par défaut.
- `row` : le nom à gauche, les colonnes côte à côte à partir de 640 px.

Les deux gardent la ligne du bas.

## Accessibilité

Le pied est nommé par le nom du site. Chaque groupe est une navigation avec le titre du groupe comme nom accessible. Les liens sont des liens. Le focus est visible. Rien n'est animé : le texte est lisible sans JavaScript.

Le contraste suit le thème neutre (texte sur fond blanc, texte atténué pour la phrase et la ligne du bas). Sport et Artistes s'appliquent par les jetons.

## Responsive

Une colonne sur un téléphone. En `stacked`, deux zones à partir de la largeur tablette, la liste de liens restant étroite. En `row`, les groupes passent sur deux colonnes dès qu'ils tiennent côte à côte, puis trois sur un grand écran. Les libellés longs restent dans la largeur de la page.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@ln-dev7/components/footer-17
- Auteur : LN (ln-dev7)
- Licence : MIT, indiquée sur la page du composant
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT. Le lien de la source est dans le fichier (`data-source`) et dans cette fiche.

## Choix notés

Le niveau retenu est la section.

Ce qui est gardé : la mise en page en deux zones, le nom du site avec une courte phrase, une liste de liens verticale, et une ligne en bas avec l'année et le nom.

Ce qui est laissé de côté : le signe graphique de marque, les réseaux sociaux, les images de démonstration, et les textes de la page d'origine. Aucune dépendance n'a été ajoutée.

Le pied de crêtes reste distinct : il dessine des crêtes et n'a pas de ligne d'année. Celui-ci n'a pas de crêtes.

`registry.json` et `INVENTAIRE.md` n'ont pas été modifiés : ce message les laisse de côté. L'entrée shadcn n'est donc pas encore branchée.

## Règles anti-IA

Pas de flèche, pas de surtitre, pas de mot coloré dans le titre, pas de carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée. L'année affichée est 2026, l'année de la vérification. Aucun autre chiffre.

## Projets

Aucun projet nommé dans le message. Pas encore installé.
