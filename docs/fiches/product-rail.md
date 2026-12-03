# Rail de produits

Section de boutique. Les pièces sont suspendues à un rail que l'on parcourt. La pièce retenue peut s'afficher en grand, pour s'y projeter.

## À quoi elle sert

Présenter une suite de pièces (nom, prix en texte, média) et permettre de s'arrêter sur l'une d'elles. Le média et le prix viennent du projet. Le composant ne calcule pas un montant.

## Quand l'utiliser

Sur une page boutique, quand on veut parcourir des pièces et en regarder une de plus près, sans quitter la page.

## Quand ne pas l'utiliser

Pour un panier, un stock, un choix de taille, ou une fiche qui doit masquer le reste de la page. Ces pièces ne font pas partie de cette réécriture.

## Variantes

- `fitting` : la pièce retenue est affichée en grand au-dessus du rail. C'est la variante par défaut.
- `browse` : le rail seul. Le nom de la pièce retenue est répété en texte sous le rail.

Le titre est un `h2`. En `fitting`, le nom de la pièce retenue est un `h3`.

Props des pièces : `id` (stable, unique dans le rail), `name`, `price` (texte facultatif), `media` (facultatif). `activeId` et `onActiveChange` permettent au projet de suivre la pièce retenue.

## Accessibilité

La section est nommée par son titre. Le rail est une liste (`listbox`) horizontale. Une seule pièce est dans l'ordre de tabulation. Les flèches gauche et droite passent à la voisine. Début et Fin vont aux extrémités. La pièce retenue a `aria-selected`, un crochet d'accent, un soulignement, et une phrase « Pièce retenue ».

En `fitting`, le média du rail est masqué aux lecteurs d'écran : le même média est dans le panneau. Le nom reste lu.

Le focus est visible. Le défilement du rail est adouci, sauf si `prefers-reduced-motion` est demandé : le déplacement est alors immédiat. Les jetons coupent déjà les transitions dans ce cas. Rien n'est révélé par une animation : noms, prix et médias sont dans la page dès l'affichage.

## Responsive

Le rail défile dans son cadre. La page ne s'élargit pas. À 360 px, deux pièces tiennent dans le cadre, la suivante dépasse. À 768 px, trois. À 1280 px, cinq pièces tiennent ensemble ; un rail plus long continue de défiler dans son cadre. Le panneau d'essayage place le média à côté du nom à partir de 768 px.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@dhxwhy/components/product-rail-gallery
- Auteur : DHxWhy
- Licence : MIT, indiquée sur la page
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT. Le lien de la source est dans le fichier (`data-source`) et dans cette fiche.

## Choix notés

Le message demandait une section. Le niveau retenu est la section.

Ce qui est gardé : le rail que l'on parcourt, et le fait de s'arrêter sur une pièce pour s'y projeter. Le clavier et `prefers-reduced-motion` aussi.

Ce qui est laissé de côté : les cintres, la physique, la rotation, la fenêtre modale, la lecture automatique, les photos et les textes d'origine. Aucune dépendance n'a été ajoutée.

Le prix est le texte fourni par le projet. La démo l'écrit en toutes lettres et le marque « fictif », ou l'omet. Le composant ne formate pas un nombre.

Un seul média par pièce. Pas de vue de dos séparée.

La boutique n'est pas nommée dans le message. Aucune couleur de marque n'a été inventée. L'aperçu utilise le thème neutre. Sport et Artistes s'appliquent si le sélecteur de thème est changé, parce que le composant n'utilise que les jetons.

`registry.json` et `INVENTAIRE.md` n'ont pas été modifiés : ce message les laisse de côté. L'entrée shadcn n'est donc pas encore branchée. La ligne « Rail de produits » existe déjà dans l'inventaire, au statut repéré.

## Règles anti-IA

Pas de flèche sur les pièces, pas de surtitre, pas de mot coloré dans le titre, pas de carte dans une carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée. Le texte de démonstration décrit la boutique. Les prix affichés sont marqués fictifs.

## Projets

Prévu pour une boutique, projet encore non nommé. Pas encore installé.
