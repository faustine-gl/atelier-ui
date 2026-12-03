# Couloir d'images

Section pour présenter une série d'œuvres, surtout des peintures, sur le site Artistes.

## À quoi elle sert

Montrer les toiles de l'atelier. Deux mises en page : une grille immobile, ou un couloir qui défile avec, juste dessous, la même série à l'arrêt.

## Quand l'utiliser

Sur une page du site Artistes, quand une série de peintures doit être vue d'un coup, ou accompagnée d'un mouvement le long du mur.

## Quand ne pas l'utiliser

Pour une fiche d'œuvre seule, un zoom, ou un filtre de série. Ces pièces sont d'autres composants. Ne pas s'en servir comme ouverture de page : le titre est un `h2`, la page garde son `h1`.

## Variantes

- `grid` : grille immobile. Une colonne sous 640 px, deux à partir de là, trois à partir de 1024 px. C'est la variante par défaut.
- `scroll` : les toiles défilent dans une bande. Une liste en dessous reprend chaque œuvre, image, titre et précision, sans mouvement. La case « Pause du défilement » arrête la bande. Le survol de la bande aussi. Le texte de la case peut être remplacé avec `pauseLabel`.

Le projet fournit les images dans `media`. Le composant n'en importe pas.

## Accessibilité

La section est nommée par son titre. Dans la grille, chaque œuvre est un `h3`. Dans le défilement, la bande est ignorée par les technologies d'assistance (`inert`) et la liste porte les `h3`. Les liens de la bande ne prennent pas le focus clavier.

La case à cocher fonctionne sans JavaScript. Elle est associée à son intitulé. Une phrase masquée visuellement précise que la liste reste en place.

Si `prefers-reduced-motion` est actif, la bande animée disparaît. La liste, ou la grille, reste. Les jetons coupent aussi les animations. À l'impression, la bande est masquée.

Le contraste suit le thème. En neutre : encre `#171717` et gris `#52525b` sur blanc. En Artistes : encre `#1A1C19` et gris `#3C403C` sur le mur `#ECEEEA`. Le focus utilise le jeton `--color-focus`.

## Responsive

La page ne défile pas horizontalement. La bande du couloir est rognée dans son cadre. À 360 px, la grille est une colonne et la liste aligne une petite image à côté du titre. À 768 px, la grille passe à deux colonnes. À 1280 px, elle en a trois.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@helloweblisy/components/endless
- Auteur : Weblisy
- Licence : MIT, indiquée sur la page
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT.

## Choix notés

Le niveau retenu est la section. L'usage est une série de peintures sur le site Artistes.

Ce qui est gardé : un couloir d'images, le mouvement continu, un ton moderne.

Ce qui est laissé : GSAP, les deux murs en perspective, les images qui avancent vers la caméra. Le mouvement est une animation CSS, en variante. La lecture des œuvres ne dépend pas de lui.

La variante par défaut est la grille. Le défilement se demande avec `variant="scroll"`. Aucune couleur d'Artistes n'a été inventée : les fonds suivent `--color-surface` et `--color-surface-muted`.

## Règles anti-IA

Pas de flèche, pas de surtitre, pas de mot coloré dans le titre, pas de carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée, pas de chiffre. Le texte de démonstration nomme des peintures, il ne reprend pas un slogan. La grille suit le nombre d'œuvres fournies. Ce n'est pas une rangée de trois tuiles.

## Projets

Prévu pour Artistes. Pas encore installé sur le site.
