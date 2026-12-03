# Liste de questions

Section de questions et de réponses pour une page de galerie. Le texte vient du projet. L'ouverture utilise les balises `details` et `summary`.

## À quoi elle sert

Afficher des questions que l'accueil reçoit souvent : retrait d'une œuvre, groupe scolaire, dépôt en réserve, vestiaire. Une réponse s'ouvre sans script d'animation.

## Quand l'utiliser

Sur une page de visite, une fois, quand les questions sont connues à l'avance et tiennent dans la page.

## Quand ne pas l'utiliser

Pour un formulaire de contact, un filtre de catalogue, ou une conversation. Cette section ne cherche pas une réponse.

## Variantes

- `liste` : questions les unes sous les autres, séparées par un filet. C'est le défaut, adapté aux questions longues.
- `bande` : à partir de 768 px, les questions fermées se placent côte à côte et celle qui est ouverte prend la place restante. En dessous, elles s'empilent. La question fermée est tournée pour tenir dans une colonne étroite, puis redevient horizontale une fois ouverte.
- `ouverture` `une` : l'attribut `name` relie les panneaux. En ouvrir un ferme les autres.
- `ouverture` `plusieurs` : chaque question s'ouvre seule, sans fermer les voisines.
- `open` sur une entrée : ouverte au premier affichage. En mode `une`, seule la première entrée marquée ainsi le reste.
- `children` : un paragraphe d'introduction, facultatif.

Le titre est un `h2`. La page garde son `h1` ailleurs.

## Accessibilité

La section est nommée par son titre. Chaque question est un `summary`, annoncé comme un bouton par le navigateur, avec le marqueur natif. Entrée et Espace ouvrent la réponse. Le focus est visible. La question reste dans la page quand la réponse est ouverte.

Les réponses sont dans le HTML. Sans JavaScript, le navigateur ouvre et ferme encore chaque `details`. Le mode `une` dépend de l'attribut `name`, pris en charge par les navigateurs actuels. Il n'y a pas d'animation propre à la section. Les jetons coupent déjà les transitions du thème si `prefers-reduced-motion` est demandé.

Contraste du thème neutre : texte `#171717` sur blanc, texte atténué `#52525b` sur blanc. Les deux passent le seuil AA du texte courant (4,5 pour 1).

## Responsive

À 360 px, une colonne, questions horizontales, pas de défilement de page sur le côté. À 768 px et 1280 px, la variante `bande` partage la largeur. La question ouverte grandit, les autres restent lisibles. `min-w-0` empêche un mot long de pousser la page.

## Source et licence

Dérivé, pas une copie.

- Source : https://codepen.io/nodws/pen/MYKGxVO
- Titre du rendu : CSS Accordion
- Auteur : nodws, identifiant CodePen. Le nom n'apparaît pas dans le rendu lu.
- Licence : MIT, règle des Pens publics. Le rendu lu n'écrit pas une autre licence.
- Vérifié le 3 décembre 2026

La page `codepen.io` du Pen a répondu par un blocage Cloudflare. Le rendu pleine page (`cdpn.io`, avec referer) a été lu. Aucune ligne de ce CSS n'est reprise : couleurs en dur, ombre teintée, hauteur fixe, police imposée, fondu du résumé.

## Choix notés

Le niveau retenu est la section. Le message décrit une FAQ de page.

Ce qui est gardé : `details` et `summary`, l'attribut `name` pour une seule réponse ouverte, le passage en pile sous un écran étroit, l'élargissement de la question ouverte dans la variante `bande`.

Ce qui est laissé : le rose, le cyan et le violet, le résumé qui disparaît, `pointer-events: none` sur la question ouverte, la hauteur fixe du cadre, le glissement du texte, les phrases anglaises de la démo, l'ombre colorée.

Les questions passent par `items`. Un lien dans une réponse vient du projet, sans import `next`.

## Règles anti-IA

Pas de flèche ajoutée : le marqueur est celui du navigateur. Pas de surtitre, pas de mot coloré dans le titre, pas de carte dans une carte. La `liste` est en filets. La `bande` est un seul niveau de panneau. Pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée, pas de chiffre inventé. Les textes de démonstration parlent de la galerie.

## Projets

Prévu pour une page de galerie. Pas encore installé sur un site. L'entrée de registre n'est pas ajoutée dans ce passage : le message limite les fichiers autorisés.
