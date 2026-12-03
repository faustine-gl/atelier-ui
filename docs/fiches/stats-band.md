# Bande de repères

Section de tableau de bord sport. Une suite de repères (libellé et valeur déjà rédigés) se lit en ligne, ou dans une grille à filets.

## À quoi elle sert

Montrer, sur une séance, des repères que le projet a déjà rédigés : durée, allure, distance, dénivelé. Le composant ne calcule rien et ne formate aucun nombre.

## Quand l'utiliser

Sur un tableau de bord sport, quand quelques repères d'une séance doivent se lire d'un coup, sans graphique.

## Quand ne pas l'utiliser

Pour une courbe, un classement, un compte à rebours, ou un historique jour par jour. Ces pièces ne font pas partie de cette réécriture.

## Variantes

- `plain` : les repères s'alignent et passent à la ligne. C'est la variante par défaut.
- `grid` : les mêmes repères dans une grille à filets.

Le titre est un `h2`. Chaque repère est une paire libellé / valeur (`dt` / `dd`).

Props des repères : `id` (stable, unique dans la bande), `label`, `value` (texte déjà rédigé), `note` (précision facultative, toujours visible).

## Accessibilité

La section est nommée par son titre. La liste est une liste de définitions : le libellé et la valeur sont lus ensemble. La précision, quand elle existe, est dans la page. Elle n'attend ni survol ni script.

Le texte est présent dès l'affichage. Il n'y a pas d'animation. `prefers-reduced-motion` n'a donc rien à couper ici.

## Responsive

La page ne s'élargit pas. À 360 px, les repères sont les uns sous les autres. À 768 px, la ligne en met deux de front et la grille aussi. À 1280 px, quatre repères tiennent sur une ligne. Une valeur longue revient à la ligne dans sa case.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@kuratlielia/components/stats-band
- Auteur : kuratlielia
- Licence : MIT, indiquée sur la page
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT. Le lien de la source est dans le fichier (`data-source`) et dans cette fiche.

## Choix notés

Le message demandait une section. Le niveau retenu est la section.

Ce qui est gardé : la bande de repères, la lecture en ligne, et la grille à filets. La précision sous la valeur aussi, toujours visible.

Ce qui est laissé de côté : le compteur animé, la dépendance `motion`, les mini-graphiques (courbe, barres, histogramme, carte en points), et la précision révélée seulement au survol. Aucune dépendance n'a été ajoutée.

La valeur est le texte fourni par le projet. La démo écrit chaque chiffre avec le mot « fictif » à côté. Le composant ne formate pas un nombre.

Le tableau de bord n'est pas nommé dans le message. Aucune couleur de marque n'a été inventée. L'aperçu utilise le thème neutre. Sport s'applique si le sélecteur de thème est changé, parce que le composant n'utilise que les jetons.

`registry.json` et `INVENTAIRE.md` n'ont pas été modifiés : ce message les laisse de côté. L'entrée shadcn n'est donc pas encore branchée.

## Règles anti-IA

Pas de flèche, pas de surtitre, pas de mot coloré dans le titre, pas de carte dans une carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée. Le texte de démonstration décrit une séance et son allure. Les chiffres affichés sont marqués fictifs.

## Projets

Prévu pour un tableau de bord sport, projet encore non nommé. Pas encore installé.
