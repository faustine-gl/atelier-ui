# Bouton (exemple)

**Statut : exemple de pipeline. Pas un composant retenu pour un projet.**

## À quoi il sert

Prouver que le registre s'installe et que Storybook affiche un composant branché sur les jetons. Rien d'autre.

## Quand l'utiliser

Dans le bac à sable, ou pour vérifier une installation. Pas dans un site.

## Quand ne pas l'utiliser

Dès qu'un projet a besoin d'un bouton. À ce moment-là, intégrer le bouton choisi selon `docs/integrer-un-composant.md`, et décider si cet exemple reste ou part.

## Variantes

- `variant` : `primary`, `secondary`, `ghost`
- `size` : `sm`, `md`, `lg`
- `asChild` : rend le style sur l'élément enfant (`<a>`, par exemple), via `Slot` de Radix

Pas de flèche. Pas de texte de marque. Le type par défaut est `button`, pour ne pas soumettre un formulaire par accident.

## Accessibilité

Bouton natif, ou élément enfant quand `asChild` est vrai. Focus visible (anneau `--color-focus`). État désactivé : `disabled`. Les transitions passent par `motion-safe`, et les jetons coupent les animations si `prefers-reduced-motion` est demandé.

Contraste du thème neutre : texte blanc sur accent `#171717`, texte `#171717` sur fond blanc ou `#f4f4f5`.

## Source et licence

Écrit dans ce dépôt. Auteur : faustine-gl. Licence MIT (fichier `LICENSE`). Pas de reprise externe.

## Règles anti-IA

Pas de flèche, pas de séparateur, pas de surtitre, pas de fond crème, pas de mot coloré dans un titre, pas d'étincelle, pas de carte, pas de numéro décoratif, pas de point animé, pas de lueur, pas de bordure gauche colorée, pas de pastille, pas de chiffre. Les textes de story sont des libellés d'action (« Enregistrer le brouillon », « Voir le détail du projet »).

## Projets où il est installé

Aucun.
