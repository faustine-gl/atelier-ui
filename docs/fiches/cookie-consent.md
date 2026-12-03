# Consentement cookies

Bandeau pour demander un choix sur les cookies, catégorie par catégorie.

## À quoi il sert

Afficher un titre, un court texte, un lien vers la note, et la liste des catégories. Les catégories facultatives ont un interrupteur, éteint au départ. Trois boutons enregistrent le choix : tout refuser, tout accepter, ou garder les interrupteurs tels qu'ils sont.

## Quand l'utiliser

Sur une page qui dépose des cookies autres que ceux du fonctionnement, quand la personne doit pouvoir refuser aussi clairement qu'accepter.

Le message ne fixait pas le projet. Choix retenu : section, réutilisable.

## Quand ne pas l'utiliser

Pour un mur qui bloque la page tant qu'un bouton n'est pas pressé. Le bandeau ne masque pas le reste. Pour une case unique déjà cochée. Ce composant n'en a pas.

## Variantes

- `carte` : bloc étroit, avec ombre. C'est la variante par défaut.
- `bande` : pleine largeur, sans arrondi.

Le placement (bas de page, coin) revient à la page. Le composant ne se fixe pas tout seul à l'écran.

`Tout refuser`, `Tout accepter` et `Enregistrer le choix` partagent la même classe (`consentActionVariants`) : même largeur dans la grille, même graisse, même bordure, même fond. Aucun n'est un bouton fantôme, aucun n'est un bouton plein.

Les libellés se remplacent. Les catégories viennent des props (`id`, `name`, `description`, `required`). Une catégorie `required` n'a pas d'interrupteur.

`storageKey` nomme l'entrée du navigateur. `open` et `onOpenChange` laissent la page rouvrir le bandeau. `onChoice` reçoit uniquement les catégories facultatives, chacune à `true` ou `false`.

## Accessibilité

`role="dialog"`, `aria-modal="false"`, titre et description reliés. À l'ouverture, le focus entre dans le bandeau, puis revient d'où il venait à la fermeture. Échap ne ferme pas : fermer sans décision enregistrerait un refus implicite.

Chaque interrupteur est un bouton `role="switch"`, nommé par la catégorie, `aria-checked` à faux tant que la personne ne l'allume pas. La catégorie nécessaire est un texte, pas une case.

Le focus est visible. Les transitions passent par `motion-safe`. Les jetons coupent les animations si `prefers-reduced-motion` est demandé. Le texte est dans la page dès l'affichage.

## Responsive

À 360 px, les trois boutons s'empilent, chacun sur toute la largeur, et le texte des catégories revient à la ligne. À partir de 640 px, les trois boutons partagent une grille à trois colonnes égales. Pas de défilement horizontal.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@mohammadshehadeh/components/cookie-consent
- Auteur : Mohammad Shehadeh
- Licence : MIT, indiquée sur la page (JSON-LD `license` et lien « MIT License »)
- Vérifié le 3 décembre 2026

Les aperçus, les images et les textes de 21st.dev ne sont pas repris.

## Choix notés

Gardé : le bandeau, les interrupteurs par catégorie, les actions accepter, refuser et enregistrer, la mémoire dans le navigateur, la catégorie nécessaire hors consentement, le lien vers la note.

Laissé : les sous-composants séparés de la démo (regroupés en un composant à props), l'icône `lucide-react`, le collage fixe à l'écran, un bouton « Manage » distinct (les catégories restent visibles), et tout traitement qui rendrait « Tout accepter » plus fort que « Tout refuser ».

## Règles anti-IA

Pas de flèche, pas de séparateur, pas de surtitre, pas de fond crème, pas de mot coloré dans le titre, pas d'étincelle, pas de carte dans une carte, pas de numéro décoratif, pas de point animé, pas de lueur, pas de bordure gauche colorée, pas de pastille au-dessus du titre, pas de chiffre. Les textes de story parlent de cookies, de mesure d'audience et de campagnes.

## Projets

Aucun projet nommé. Utilisable là où un choix de cookies doit être demandé.
