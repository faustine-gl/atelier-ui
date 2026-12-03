# Calendrier de séances

Section pour afficher les séances d'une semaine. Le jour est déjà rédigé par le projet (« lundi »). Le composant ne calcule pas de date.

## À quoi il sert

Montrer les séances d'une semaine, avec le jour et le titre fournis par le projet. Une séance peut partager son jour avec une autre. Un jour peut rester sans séance.

## Quand l'utiliser

Sur un écran Sport, pour le planning de la semaine, quand les séances existent déjà (jour rédigé, titre).

## Quand ne pas l'utiliser

Pour choisir une date, créer une séance, parcourir un mois, ou poser un rendez-vous qui traverse plusieurs jours. Ces usages demandent un calendrier de dates, qui n'est pas cette réécriture.

## Variantes

- `grid` : grille de la semaine. Un jour par case. C'est la variante par défaut. À 360 px les cases s'empilent. À 768 px elles se rangent par deux. À 1280 px les sept jours tiennent sur une ligne.
- `list` : la même semaine en liste. Le jour passe au-dessus de ses séances quand la largeur est étroite, et à côté quand elle le permet.

Le titre de section est un `h2`. Chaque jour est un `h3`.

Props des séances : `id` (stable, unique dans la semaine), `day` (texte déjà rédigé), `title`. `days` donne l'ordre des jours, y compris ceux sans séance. Un jour présent seulement dans `sessions` est ajouté à la fin, pour ne pas masquer une séance. `markedDay` reprend un jour déjà rédigé : le composant ne déduit pas « aujourd'hui ».

## Accessibilité

La section est nommée par son titre. Les jours forment une liste, les séances une liste dans le jour. Le jour marqué porte le texte « Jour marqué », en plus de la pastille d'accent. Le focus n'est pas déplacé : rien ne se choisit dans cette section. Le contenu est dans la page dès l'affichage, sans animation.

## Responsive

La page ne s'élargit pas. Les titres longs reviennent à la ligne dans leur case. À 360 px, la grille et la liste se lisent en une colonne.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@clevision/components/shadcn-studio-event-calendar-01
- Auteur : Clevision
- Licence : MIT, indiquée sur la page
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT. Le lien de la source est dans le fichier (`data-source`) et dans cette fiche.

## Choix notés

Le message demandait une section. Le niveau retenu est la section.

Ce qui est gardé : les événements posés dans les cases d'une semaine, plusieurs événements le même jour, un jour marqué, et deux façons de lire la semaine (la page d'origine alterne des vues ; ici, liste et grille).

Ce qui est laissé de côté : le mois, les numéros de jour, le bouton du jour courant calculé par l'horloge, la création d'un événement, le menu de vues, les pastilles de couleur par catégorie, les événements qui traversent plusieurs jours, `date-fns`, `lucide-react` et `@base-ui/react`. Aucune dépendance n'a été ajoutée.

Le jour et le titre sont les textes fournis par le projet. La démo n'affiche pas de nombre.

Le club n'est pas nommé dans le message. Aucune couleur de marque n'a été inventée. L'aperçu utilise le thème neutre. Sport et Artistes s'appliquent si le sélecteur de thème est changé, parce que le composant n'utilise que les jetons.

`registry.json` et `INVENTAIRE.md` n'ont pas été modifiés : ce message les laisse de côté. L'entrée shadcn n'est donc pas encore branchée.

## Règles anti-IA

Pas de flèche, pas de surtitre, pas de mot coloré dans le titre de section, pas de carte dans une carte, pas de point animé, pas de lueur, pas de bordure gauche colorée. La pastille d'accent est le nom du jour marqué, pas une pastille au-dessus du titre. Le texte de démonstration décrit les séances du club.

## Projets

Prévu pour Sport, planning de la semaine. Pas encore installé.
