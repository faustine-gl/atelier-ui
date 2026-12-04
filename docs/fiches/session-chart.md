# Courbe de séances

Section qui trace une suite de séances et répète les mêmes valeurs dans un tableau.

## À quoi elle sert

Montrer comment une mesure évolue d'une séance à l'autre : durée, distance, charge, ou toute autre valeur numérique fournie par le projet. La courbe est un repère visuel. Le tableau porte les chiffres.

## Quand l'utiliser

Sur une page d'entraînement, quand le projet a déjà une liste de séances avec un libellé et une valeur. La couleur de la courbe vient de l'accent du thème, donc du projet Sport comme des autres thèmes.

## Quand ne pas l'utiliser

Pour plusieurs séries superposées, un curseur qui suit la souris, une légende qui masque une série, ou un graphique animé. Ces gestes appartiennent à la page d'origine et ne sont pas repris. Ne pas s'en servir non plus si les chiffres n'ont pas de provenance : chaque démo les marque comme fictifs, un projet met la sienne.

## Variantes

- `layout="stacked"` : courbe au-dessus du tableau. Variante par défaut.
- `layout="split"` : courbe et tableau côte à côte à partir de 768 px. En dessous, ils restent l'un sous l'autre.
- `markers="plain"` : polyline seule. Variante par défaut.
- `markers="marked"` : un disque statique sur chaque point de la polyline.

Le titre est un `h2`. Les points arrivent par `points` : `label` (texte) et `value` (nombre). `unit` et `valueHeading` nomment la colonne de valeurs. `description` et `tableCaption` sont des textes du projet.

## Accessibilité

La section est nommée par son titre. Le dessin SVG est masqué aux lecteurs d'écran : il répète le tableau, il ne le remplace pas. Le tableau a une légende, des en-têtes de colonnes, et chaque libellé de séance est un en-tête de ligne.

Avec moins de deux valeurs numériques, la polyline n'est pas dessinée et une phrase le dit. Une valeur qui n'est pas un nombre fini s'affiche comme « Valeur absente ». Une liste vide affiche « Aucune séance à afficher. »

Rien n'est animé. Le contenu est dans la page dès l'affichage. Le tableau tient dans la largeur : à 360 px, 768 px et 1280 px, la page ne gagne pas de défilement horizontal.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@kuratlielia/components/line-chart
- Auteur : kuratlielia
- Licence : MIT, indiquée sur la page du composant
- Vérifié le 3 décembre 2026

Les aperçus et les textes de 21st.dev ne sont pas repris.

## Choix notés

Niveau retenu : section. Le composant d'origine annonce plusieurs séries, un viseur, des interrupteurs de légende et une déformation des lignes, avec la dépendance `motion`. Ici, une seule série, une polyline en `currentColor`, et le tableau équivalent. Pas de librairie de graphiques.

## Règles anti-IA

Pas de surtitre, pas de pastille au-dessus du titre, pas de flèche, pas de halo, pas de bordure colorée à gauche. Les disques des repères ne clignotent pas. Les durées de la story sont marquées fictives, à côté des chiffres.

## Projets

Pensé pour Sport. Aucune couleur de marque n'est écrite dans le composant : l'accent cobalt vient du thème Sport, le neutre reste gris. Decode et Loyal-e sont encore vides, l'aperçu y ressemble au neutre.
