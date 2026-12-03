# Panier

Section de boutique. Les pièces retenues sont listées avec leur nom, leur prix déjà rédigé et leur quantité. On peut en retirer une. Le total, s'il est montré, est un texte fourni par le projet.

## À quoi elle sert

Montrer le contenu d'un panier et permettre de changer une quantité ou de retirer une ligne, sans encaisser. Le prix et le total viennent du projet. Le composant ne calcule pas un montant.

## Quand l'utiliser

Sur une page boutique, quand les pièces choisies doivent rester visibles ensemble, avec un retrait et, si la boutique le rédige, un total en toutes lettres.

## Quand ne pas l'utiliser

Pour encaisser, choisir une livraison, saisir un code, ou afficher un reçu. Ces étapes ne font pas partie de cette réécriture. Pour parcourir un rail de pièces, utiliser le rail de produits.

## Variantes

- `lines` : chaque quantité se change avec Moins et Plus, tant que le projet fournit `onQuantityChange`. C'est la variante par défaut.
- `summary` : les quantités sont en texte. Le total fourni est posé sur le fond atténué.

Le titre est un `h2`. Le nom de chaque ligne est un `h3`.

Props des lignes : `id` (stable, unique dans le panier), `name`, `price` (texte facultatif), `quantity`. `total` est un texte facultatif. `onRemove` et `onQuantityChange` permettent au projet de mettre à jour les lignes.

## Accessibilité

La section est nommée par son titre. Les lignes forment une liste. Moins et Plus sont des boutons dans un groupe nommé par la pièce. Le bouton de retrait nomme la pièce. Le focus est visible. La quantité modifiée est annoncée (`aria-live`). Rien n'est révélé par une animation : noms, prix et quantités sont dans la page dès l'affichage. Les jetons coupent déjà les transitions si `prefers-reduced-motion` est demandé.

## Responsive

Les lignes passent à la ligne dans leur cadre. La page ne s'élargit pas. À 360 px, le nom, le prix, la quantité et le retrait sont empilés. À partir de 768 px, le nom et le prix sont à gauche, la quantité et le retrait à droite. À 1280 px, la même ligne tient dans la largeur de la section.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@infiniterraetincelle/components/checkout-cart
- Auteur : terra vidhal
- Licence : MIT, indiquée sur la page (License: mit) et sur la bibliothèque PrequelUI Animate
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT. Le lien de la source est dans le fichier (`data-source`) et dans cette fiche.

## Choix notés

Le message demandait un panier. Le niveau retenu est la section.

Ce qui est gardé : les lignes du panier, les quantités modifiables, le retrait d'une ligne, et un emplacement de total.

Ce qui est laissé de côté : les totaux animés, l'annulation temporisée, le code promotionnel, les options de livraison, le paiement, l'état de traitement, le reçu, les icônes et la dépendance `motion`. Aucune dépendance n'a été ajoutée.

Le prix et le total sont les textes fournis par le projet. La démo les écrit en toutes lettres et les marque « fictif », ou les omet. Le composant ne formate pas un nombre et ne multiplie pas un prix par une quantité.

La boutique n'est pas nommée dans le message. Aucune couleur de marque n'a été inventée. L'aperçu utilise le thème neutre. Sport et Artistes s'appliquent si le sélecteur de thème est changé, parce que le composant n'utilise que les jetons.

`registry.json` et `INVENTAIRE.md` n'ont pas été modifiés : ce message les laisse de côté. L'entrée shadcn n'est donc pas encore branchée.

## Règles anti-IA

Pas de flèche sur les boutons, pas de surtitre, pas de mot coloré dans le titre, pas de carte dans une carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée. Le texte de démonstration décrit la boutique. Les prix affichés sont marqués fictifs.

## Projets

Prévu pour une boutique, projet encore non nommé. Pas encore installé.
