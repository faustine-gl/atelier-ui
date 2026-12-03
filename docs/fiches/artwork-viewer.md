# Visionneuse d'œuvre

Section pour montrer une œuvre sur une page, avec son titre, son image et sa légende, puis l'agrandir si on veut la voir de plus près.

## À quoi elle sert

Poser une œuvre dans la page. Le titre, l'image et la légende sont déjà là. Un bouton ouvre un dialogue plus grand, que l'on referme avec un bouton ou avec Échap. Le focus revient sur le bouton qui a ouvert.

## Quand l'utiliser

Sur une fiche d'œuvre du site Artistes, quand la toile doit rester lisible dans la page et pouvoir occuper davantage l'écran.

## Quand ne pas l'utiliser

Pour une série de toiles, un couloir ou une galerie. Ces pièces sont d'autres composants. Ne pas s'en servir comme seul accès à l'image : sans JavaScript, le dialogue ne s'ouvre pas, et la page doit déjà montrer l'œuvre. Ne pas l'utiliser comme ouverture de page : le titre est un `h2`, la page garde son `h1`.

## Variantes

- `stacked` : titre, image, légende et bouton les uns sous les autres. C'est la variante par défaut.
- `beside` : à partir de 768 px, la légende et le bouton se placent à côté de l'image. En dessous, la pile reste.

Le projet fournit l'image dans `media`. Le composant n'en importe pas. `enlargeLabel` et `closeLabel` remplacent les intitulés des boutons.

## Accessibilité

La section est nommée par son titre. La légende est dans un `figcaption`. Le bouton d'agrandissement a un nom visible, `aria-haspopup="dialog"` et `aria-expanded`.

Le dialogue est natif (`showModal`). Il prend le focus sur le bouton Fermer. Échap le referme, un clic sur le voile aussi. À la fermeture, le focus revient sur le bouton Agrandir. Le reste de la page est inerte tant que le dialogue est ouvert.

Les deux boutons ont un anneau de focus visible. Pas d'animation. Les jetons coupent aussi les transitions si `prefers-reduced-motion` est actif.

Le contraste suit le thème. En neutre : encre `#171717` et gris `#52525b` sur blanc, texte blanc sur l'accent `#171717`. En Artistes : encre `#1A1C19` et gris `#3C403C` sur le papier `#F4F0EC`, texte blanc sur le rouge `#E10600`. Le focus utilise le jeton `--color-focus`.

## Responsive

La page ne défile pas horizontalement. À 360 px, tout est empilé et le dialogue se ferme par le bouton, visible en haut du panneau, qui défile avec le titre. À 768 px, la variante `beside` passe sur deux colonnes. À 1280 px, l'image agrandie reste dans le panneau, sans déborder de l'écran.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@infiniterraetincelle/components/image-zoom
- Auteur : terra vidhal
- Licence : MIT, indiquée sur la page
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT.

## Choix notés

Le niveau retenu est la section. L'usage est une fiche d'œuvre sur le site Artistes.

Ce qui est gardé : voir une image de près, un contrôle pour refermer, le clavier, le focus.

Ce qui est laissé : la dépendance `motion`, le zoom qui suit le pointeur, la molette, le déplacement au clavier dans l'image, la loupe ronde, l'aperçu en incrustation, le comparateur avant et après, les états de chargement et d'erreur de la démo.

La variante par défaut est `stacked`. La légende à côté se demande avec `variant="beside"`. Aucune couleur d'Artistes n'a été inventée : les fonds suivent `--color-surface` et `--color-surface-muted`.

## Règles anti-IA

Pas de flèche, pas de surtitre, pas de mot coloré dans le titre, pas de carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée, pas de chiffre. Le texte de démonstration nomme une toile. Le dialogue n'est pas une tuile décorative : l'œuvre est déjà dans la page.

## Projets

Prévu pour Artistes. Pas encore installé sur le site.
