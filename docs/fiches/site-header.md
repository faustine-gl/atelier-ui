# En-tête de site

Barre de navigation pour le haut d'une page. Le nom, les liens, un choix de langue et un lien d'action. Sur un écran étroit, les liens passent dans un menu ouvert par un bouton.

## À quoi il sert

Poser le repère de navigation d'un site vitrine : galerie, atelier, page de saison. Le thème fournit les couleurs, la police et l'ombre.

Le message ne fixait pas le projet. Choix retenu : section d'en-tête, réutilisable.

## Quand l'utiliser

En haut d'une page, une fois par page, quand le visiteur doit rejoindre les salles, les horaires ou un rendez-vous.

## Quand ne pas l'utiliser

Pour un pied de page, un choix de filtre dans une liste, ou un menu qui n'a pas de destination. Le composant ne porte pas le contenu de la page.

## Variantes

- `bande` : barre pleine largeur, filet en bas, fond de surface.
- `flottant` : carte en retrait, filet, coins du thème, ombre neutre.

La page courante se marque avec `aria-current="page"` et un fond `surface-muted`. Le lien d'action reprend l'accent du thème. Il n'a pas de flèche.

## Accessibilité

Le nom est un lien vers l'accueil du site. Les liens de page sont dans une navigation nommée « Pages du site ».

Le menu mobile s'ouvre avec un bouton. Ce bouton porte `aria-expanded` et `aria-controls`. Échap ferme le menu et rend le focus au bouton. Le choix de langue est un bouton avec `aria-expanded` et une liste `listbox`. Les flèches du clavier parcourent les langues. Échap ferme la liste sans fermer le menu mobile. Le focus reste visible.

Le contenu des liens est dans le HTML. Rien n'attend une animation pour être lu.

## Responsive

À partir de la largeur `md`, les liens et l'action sont dans la barre. En dessous, ils sont dans le menu. Sur un écran étroit, le nom se tronque si la langue et le bouton prennent la place. Pas de défilement horizontal.

## Source et licence

Dérivé, pas une copie. Source MIT : https://21st.dev/@mohitsapat/components/navbar. Auteur Mohit Sapat. Licence MIT, lue sur la page du composant. Vérifié le 3 décembre 2026.

Ce qui est gardé : la barre pleine largeur, la variante flottante, les liens, la page courante, le choix de langue, le lien d'action, le menu mobile ouvert par un bouton.

Ce qui est laissé : l'animation de surbrillance, le dépliage du panneau, les barres qui deviennent une croix, le lien GitHub et son raccourci, la flèche du bouton, la base de drapeaux, la détection d'écriture de droite à gauche, le flou d'arrière-plan, les icônes de la démo. Les aperçus et textes de 21st.dev ne sont pas repris.

## Règles anti-IA

Pas de flèche, pas de surtitre, pas de mot coloré dans un titre, pas de carte dans une carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée, pas de chiffre. Le texte de démonstration décrit la galerie du quai.

## Projets

Pas encore installé. Le registre n'est pas mis à jour dans ce passage : l'entrée viendra avec l'inventaire.
