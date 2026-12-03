# Formulaire de contact

Section pour laisser un nom et un message. L'envoi reste dans la page : en cours, envoyé, ou erreur. Rien ne quitte le navigateur.

## À quoi il sert

Donner un endroit pour écrire à l'atelier, avec un titre, un court texte, deux champs et un bouton. Le projet fournit les libellés. Le composant ne contacte personne.

## Quand l'utiliser

En bas d'une page d'atelier, de galerie ou de visite, quand un message peut attendre une lecture humaine plus tard, hors de ce composant.

## Quand ne pas l'utiliser

Pour une lettre qui doit partir, un paiement, une inscription, ou une adresse affichée. Ces usages ne font pas partie de cette réécriture.

## Variantes

- `columns` : le titre et le texte d'un côté, le formulaire de l'autre à partir de 768 px. C'est la variante par défaut. En dessous, les deux blocs se suivent.
- `stacked` : le titre, puis le formulaire, séparés par un filet.

Le titre est un `h2`. Les champs ont un label visible : Nom, Message. Le bouton envoie le formulaire.

Props utiles : `status` (`idle`, `pending`, `sent`, `error`) pour piloter l'état, `onStatusChange`, `onSubmit` (valeurs déjà validées, aucun envoi), `localResult` (`sent` ou `error`) quand l'état n'est pas piloté, `errors` pour lier un message à chaque champ.

## Accessibilité

La section est nommée par son titre. Chaque champ a un `label` relié par `htmlFor`. Si le champ est incomplet, `aria-invalid` est vrai et `aria-describedby` pointe vers le message d'erreur, sous le champ. Le focus va au premier champ incomplet.

L'état en cours ou envoyé est un `status`. L'erreur d'envoi est une `alert`. Le bouton a `aria-busy` pendant l'envoi en cours, et il est inactif quand le message est noté. Les champs restent lisibles (lecture seule), pas retirés de la page.

Le focus est visible. Aucune animation ne révèle le texte. `prefers-reduced-motion` n'a rien à couper ici : il n'y a pas d'animation propre au composant. Les jetons coupent déjà les transitions du thème.

## Responsive

À 360 px, titre et formulaire se suivent, les champs prennent toute la largeur, la page ne s'élargit pas. À 768 px et à 1280 px, la variante `columns` place le texte et le formulaire côte à côte, avec un filet entre les deux. La variante `stacked` reste en une colonne.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@kevingirelli/components/contact-form
- Auteur : kevingirelli
- Licence : MIT, indiquée sur la page
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT. Le lien de la source est dans le fichier (`data-source`) et dans cette fiche.

## Choix notés

Le message demandait une réécriture. Le niveau retenu est la section.

Ce qui est gardé : les deux colonnes, le titre à côté du formulaire, la validation du nom et du message, le bouton, et les trois états d'envoi (en cours, envoyé, erreur).

Ce qui est laissé de côté : le champ courriel, les coordonnées affichées, la carte autour du formulaire, les icônes, et toute requête. Aucune dépendance n'a été ajoutée. Le code source de la page n'a pas été collé.

L'état peut venir d'une prop ou de l'état local. Sans prop `status`, un envoi valide note le message sur la page, ou affiche l'erreur si `localResult` vaut `error`. Il n'y a pas d'attente simulée.

Aucun projet n'est nommé dans le message. Aucune couleur de marque n'a été inventée. L'aperçu utilise le thème neutre. Les autres thèmes s'appliquent par les jetons.

`registry.json` et `INVENTAIRE.md` n'ont pas été modifiés : ce message les laisse de côté. L'entrée shadcn n'est donc pas encore branchée.

## Règles anti-IA

Pas de flèche sur le bouton, pas de surtitre, pas de mot coloré dans le titre, pas de carte dans une carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée. Le texte de démonstration parle de la visite du jeudi. Aucun chiffre rond n'est affiché.

## Projets

Prévu pour une page d'atelier, projet encore non nommé. Pas encore installé.

## Prochaines étapes

Aucune pour Faustine. L'agent qui assemble peut ajouter la ligne d'inventaire et l'entrée du registre. Grok Bot n'a rien à faire.
