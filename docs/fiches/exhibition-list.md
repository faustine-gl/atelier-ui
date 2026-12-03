# Liste d'expositions

Section pour annoncer des expositions : titre, lieu, dates. Les dates arrivent déjà rédigées. Le composant ne fabrique pas un calendrier et n'affiche pas un nombre.

## À quoi elle sert

Poser le programme d'une salle ou d'une galerie, ligne par ligne, avec des en-têtes. Le texte vient du projet.

## Quand l'utiliser

Sur une page d'accueil ou une page programme, quand plusieurs expositions doivent se lire d'un coup, avec le lieu et les dates à côté du titre.

## Quand ne pas l'utiliser

Pour un calendrier interactif, un filtre, une billetterie, ou une fiche d'œuvre. Ces pièces ne font pas partie de cette réécriture.

## Variantes

- `filets` : un filet sous chaque ligne, retiré sur la dernière. C'est la variante par défaut.
- `bandes` : une ligne sur deux prend le second plan. Pas de filet.

Le titre de section est un `h2`. Les en-têtes de colonnes sont des `th`. Dans le tableau, le titre de l'exposition est un `th` de ligne.

Props des lignes : `id` (stable, unique dans la liste), `title`, `place`, `dates` (texte). `columns` remplace les en-têtes « Titre », « Lieu », « Dates » si le projet a d'autres mots. `caption` est une légende, en bas. `emptyLabel` est la phrase affichée quand `rows` est vide.

## Accessibilité

La section est nommée par son titre. À partir de 768 px, le programme est un tableau : en-têtes de colonnes, titre de ligne, légende en bas. En dessous, le même programme est une liste. Chaque bloc répète les en-têtes au-dessus du titre, du lieu et des dates. Une seule des deux formes est exposée : l'autre est retirée de l'affichage.

Le contenu est dans la page dès le chargement. Rien n'est révélé au scroll. Le survol change seulement la couleur de fond, et les jetons coupent déjà cette transition si `prefers-reduced-motion` est demandé. Les lignes ne sont pas des boutons.

## Responsive

À 360 px, les colonnes sont des blocs empilés. Le texte passe à la ligne. La page ne défile pas sur le côté. À 768 px et à 1280 px, trois colonnes tiennent dans le tableau, le titre plus large par le retour à la ligne, pas par une largeur fixe.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@originui/components/table
- Auteur : Origin UI
- Licence : MIT, indiquée sur la page (« License: mit »)
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT. Le lien de la source est dans le fichier (`data-source`) et dans cette fiche.

Le dépôt public qui héberge le composant d'origine (cosscom/ui, anciennement Origin UI) est également sous MIT. La licence retenue pour cette réécriture est celle lue sur la page 21st.dev.

## Choix notés

Le message demandait une liste d'expositions, pas un tableau générique. Le niveau retenu est la section.

Ce qui est gardé : le tableau sémantique, les en-têtes, les filets entre les lignes, le survol du second plan, la légende en bas, la dernière ligne sans filet, le texte secondaire des en-têtes.

Ce qui est laissé de côté : les cases à cocher, l'état sélectionné, le pied de totaux, la pagination, le tri, les pastilles de statut, le défilement horizontal comme seule réponse au téléphone, et l'export d'un tableau vide à remplir au hasard. Aucune dépendance n'a été ajoutée.

Les dates sont le texte fourni par le projet. La démo les écrit « mars à juin », « septembre à novembre », « janvier à février », « avril à mai ».

Le projet n'est pas nommé dans le message. Aucune couleur de marque n'a été inventée. L'aperçu utilise le thème neutre. Sport et Artistes s'appliquent si le sélecteur de thème est changé, parce que le composant n'utilise que les jetons.

`registry.json` et `INVENTAIRE.md` n'ont pas été modifiés : ce message les laisse de côté. L'entrée shadcn n'est donc pas encore branchée.

## Règles anti-IA

Pas de flèche, pas de surtitre, pas de mot coloré dans le titre, pas de carte dans une carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée. Le texte de démonstration décrit le programme de l'atelier. Aucun chiffre rond n'est affiché.

## Projets

Prévu pour une salle ou une galerie, projet encore non nommé. Pas encore installé.
