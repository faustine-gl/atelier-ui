# Grille d'équipe

Section pour présenter des personnes : nom, rôle, et un média facultatif fourni par le projet.

## À quoi elle sert

Montrer qui tient un lieu ou un travail, dans une grille qui se resserre sur un petit écran et s'ouvre en colonnes quand la place augmente. Le média vient du projet. Sans média, les initiales occupent le cadre.

## Quand l'utiliser

Sur une page d'atelier, de galerie ou de boutique, quand les noms et les rôles doivent être lus tout de suite.

## Quand ne pas l'utiliser

Pour un trombinoscope de photographies imposées, un annuaire avec comptes sociaux, ou un formulaire de recrutement. Ces pièces ne font pas partie de cette réécriture.

## Variantes

- `compact` : le média (ou les initiales) est à côté du nom. Une colonne sur un écran étroit, deux colonnes dès que la largeur le permet, trois colonnes sur un grand écran. C'est la variante par défaut.
- `stacked` : le média passe au-dessus du nom. Une colonne sur un écran étroit, deux à partir de l'écran moyen, trois sur un grand écran.

Le titre est un `h2`. Chaque nom est un `h3`. Le rôle est un paragraphe.

Props des personnes : `name`, `role`, `media` (nœud React facultatif). `notice` et `action` sont facultatifs : ils forment la bande du bas, pour un appel rédigé par le projet.

## Accessibilité

La section est nommée par son titre. Les personnes sont une liste. Les initiales de repli sont masquées aux lecteurs d'écran, parce que le nom est déjà dans le titre de la personne. Le média fourni par le projet garde son propre nom accessible.

Le lien ou le bouton placé dans `action` reçoit un focus visible. Rien n'est animé. Le texte est dans la page dès l'affichage.

## Responsive

La page ne s'élargit pas. La grille change de nombre de colonnes selon la largeur, sans défilement horizontal.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@shaban/components/team-2
- Auteur : Shaban
- Licence : MIT, indiquée sur la page du composant
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT. Le lien de la source est dans le fichier (`data-source`) et dans cette fiche.

## Choix notés

Le message demandait une section. Le niveau retenu est la section.

Ce qui est gardé : la grille bordée, le nom à côté du rôle, le cadre pour le visage ou son remplacement, et la bande du bas pour un appel. Les séparateurs entre les cases aussi.

Ce qui est laissé de côté : les photographies de la démo, les noms et les phrases d'origine, les icônes de réseaux sociaux, le bouton et l'avatar séparés, les filets qui dépassent du cadre, et la hauteur forcée à l'écran. Aucune dépendance n'a été ajoutée.

Le média est le nœud fourni par le projet. La démo dessine des marques, elle n'affiche pas de photo.

L'atelier de la démo n'est pas une marque du message. Aucune couleur de marque n'a été inventée. L'aperçu utilise le thème neutre. Les autres thèmes s'appliquent si le sélecteur change, parce que le composant n'utilise que les jetons.

`registry.json` et `INVENTAIRE.md` n'ont pas été modifiés : ce message les laisse de côté. L'entrée shadcn n'est donc pas encore branchée.

## Règles anti-IA

Pas de flèche sur le lien, pas de surtitre, pas de mot coloré dans le titre, pas de carte dans une carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée. Le texte de démonstration décrit l'atelier du jeudi.

## Projets

Prévu comme section réutilisable. Le message ne nommait pas de projet. Pas encore installé.
