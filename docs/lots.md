# Lots

## Lot 0. Base

Poser l'outillage, les jetons, le catalogue, le registre, les règles et l'inventaire. Un seul exemple (`button`) pour prouver la chaîne.

Statut : livré avec la première fusion sur `main`. Synthèse : `docs/stories/fondation.summary.md`.

## Lot 1. Composants, un par un

Statut au 4 décembre 2026 : le lot des 17 pièces essentielles est sur `main`. Les pages assemblées ne commencent pas : aucune maquette n'est validée.

Pas de liste imposée. Faustine désigne un composant (lien, projet, besoin). L'agent le fait entrer par `docs/integrer-un-composant.md`.

Chaque composant est une story : fiche, stories, entrée de registre, essai d'installation, fusion.

Le brief de lancement citait dix composants (Button, Link, Field, Tag, Header, Footer, ContactForm, Hero, Gallery, Testimonial). Cette liste n'est pas un engagement. Elle peut servir de piste, pas de commande. Rien de tout cela n'est à construire tant qu'une ligne d'inventaire n'est pas validée. L'exemple `button` ne compte pas comme le Button de cette liste.

## Lot 2. Version figée

Quand un premier composant de projet est intégré, ou quand Faustine le demande : tag, et commande d'installation avec `#<tag>`. Les dépendances internes du tag sont épinglées sur le même tag.

Le catalogue est en ligne. Le registre statique du plan B n'est pas branché. Voir `docs/architecture.md`.

## Lot 3. Thèmes et variantes

Statut : pas commencé. Il attend la fin du lot 2.

But : rendre la boîte à outils capable de rendus stylés et différents d'un site à l'autre.

- Un thème par projet, quand la marque est connue : couleurs, typos, espacements, rayons, mouvement.
- Des variantes par composant : mise en page, style, animation. Une story par variante.
- Une fiche mix par site, écrite au cadrage avec les maquettes, avant le code de la page. Format : `docs/architecture.md`.

Decode et Loyal-e n'ont pas de couleurs à poser. On ne les invente pas. Aucune page de site ne se code dans ce lot tant que sa maquette n'est pas validée.
