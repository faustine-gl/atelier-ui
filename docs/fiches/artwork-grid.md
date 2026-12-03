# Grille d'œuvres

Section pour montrer plusieurs œuvres dans une grille. Le titre de chaque œuvre est écrit sous le média. Un bouton ouvre la même œuvre en grand.

## À quoi elle sert

Une page d'artiste, quand les œuvres doivent être vues ensemble, avec leur nom, sans passer par un survol pour les lire.

## Quand l'utiliser

Quand une série tient dans une grille, et qu'on veut pouvoir s'arrêter sur une œuvre sans quitter la page.

## Quand ne pas l'utiliser

Pour une seule toile d'ouverture. L'ouverture immersive sert à ça. Pour une rangée qui défile, la galerie penchée ou la galerie horizontale servent à ça.

## Variantes

- `mosaique` : la première œuvre occupe deux colonnes et deux rangées dès qu'il y en a plus de deux. Les médias passent en gris, puis en couleur au survol et au focus. Le titre reste lisible dans les deux états.
- `reguliere` : toutes les cases ont la même place. Les médias restent en couleur.

Le titre de section est un `h2`. Dans la vue agrandie, le titre de l'œuvre est un `h2`.

Props d'une œuvre : `title`, `media`. Le média vient du projet.

## Accessibilité

La section est nommée par son titre. Chaque œuvre est un bouton. Le titre et le mot « Agrandir » sont dans le bouton, visibles sans survol. Le focus est visible. La vue agrandie est une boîte de dialogue native : Échap la ferme, le bouton Fermer aussi. Le clic sur le fond ferme aussi.

Rien n'est révélé par une animation. Si le mouvement est réduit, le passage au gris ou à la couleur se fait sans transition.

Le média de démonstration est décoratif (`aria-hidden`), parce que le titre porte le nom. Un projet qui passe une image avec son propre texte alternatif le laisse dans le bouton.

## Responsive

La grille reste dans la largeur de la page. À l'étroit, deux colonnes. La variante régulière passe à trois colonnes un peu plus large, puis à quatre. La mosaïque passe à quatre colonnes au même palier. Pas de défilement horizontal de la page.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@olewandowski1/components/gallery-4
- Auteur : 7Ovr - Oliver (`@olewandowski1` sur la page)
- Licence : MIT-0, écrite sur la page à côté du libellé License, lien https://7ovr.com/license
- Vérifié le 3 décembre 2026

Citation lue sur la page : `License` puis le lien dont le texte est `MIT-0`. Le JSON-LD de la même page porte `"license":"MIT-0"`. La page de licence liée dit que les blocs gratuits utilisent MIT-0.

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le lien de la source est dans le fichier (`data-source`) et dans cette fiche.

## Choix notés

Le message demandait une section. Le niveau retenu est la section.

Ce qui est gardé : la mosaïque (première case plus grande, les autres en cases), le passage du gris à la couleur, et l'ouverture d'une œuvre en grand avec son titre.

Ce qui est laissé de côté : l'icône de zoom qui n'apparaît qu'au survol, le survol comme seul moyen de lire le titre, la pastille au-dessus du titre, le compteur de photos, les images et les textes de la démo, `lucide-react`, la boîte de dialogue shadcn et `@base-ui/react`. Aucune dépendance n'a été ajoutée. Pas de framer-motion, GSAP, three, ni `next`.

`registry.json` et `INVENTAIRE.md` n'ont pas été modifiés : ce message les laisse de côté. L'entrée shadcn n'est donc pas encore branchée.

## Règles anti-IA

Pas de flèche, pas de surtitre, pas de mot coloré dans le titre, pas de carte dans une carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée. Les titres de démonstration nomment des œuvres. Aucun chiffre rond n'est affiché.

## Projets

Prévu pour Artistes. Pas encore installé.
