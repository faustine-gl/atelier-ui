# Marque de statut

Petite marque à côté d'un texte de statut. Premier usage : indiquer un chargement, dans n'importe quel projet.

## À quoi elle sert

Montrer qu'une action est en attente, en cours, ou terminée. Le texte porte le sens. La forme change avec l'état, dans la couleur d'accent du thème.

## Quand l'utiliser

Quand un projet a un état réel à afficher : une lecture, un envoi, une fin d'enregistrement.

## Quand ne pas l'utiliser

Pour décorer une page, pour dire qu'une fonction est « intelligente », ou comme seul signal sans texte.

## Variantes

- `idle` : carré arrondi plein.
- `busy` : disque plein.
- `done` : carré arrondi, contour seulement.

Le texte (`label`) est obligatoire.

## Accessibilité

`role="status"`. La forme est masquée aux lecteurs d'écran. Le passage d'un état à l'autre respecte `prefers-reduced-motion` : la transition est coupée.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@nrmk13/components/morph-orb
- Auteur : Nazar
- Licence : MIT, indiquée sur la page
- Vérifié le 3 décembre 2026

Les aperçus et les textes de 21st.dev ne sont pas repris.

## Choix notés

Le message demandait les couleurs et le côté interactif, pour un chargement ou d'autres usages encore ouverts. Niveau retenu : primitive. Le composant d'origine est une scène WebGL. Ici, trois états, la couleur du thème, et des boutons dans la story pour changer l'état. Pas de lueur, pas de point qui clignote.

## Règles anti-IA

Le statut est une phrase. Pas de pastille animée, pas de halo coloré, pas de flèche, pas de chiffre.

## Projets

Aucun projet nommé. Utilisable partout où un chargement doit être dit.
