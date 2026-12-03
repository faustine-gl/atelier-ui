# Inscription au courriel

Section pour noter une adresse sur la page. Le premier usage prévu est une page qui annonce des parutions ou des salles. Le message ne nommait pas de projet : la section reste générique.

## À quoi elle sert

Poser un titre, un court texte, un champ courriel avec son label, et un bouton. L'état reste local : prêt, en cours, puis inscrit. Aucun message ne part.

## Quand l'utiliser

En bas d'une page, une fois, quand la personne peut laisser une adresse pour les prochaines annonces.

## Quand ne pas l'utiliser

Pour un formulaire de contact, un paiement, ou un envoi qui doit atteindre un service. Cette pièce ne transmet rien.

## Variantes

- `band` : bande séparée par un filet en haut et en bas. C'est la variante par défaut.
- `framed` : le même contenu dans un cadre aux coins du thème, sur le second plan.

Le titre est un `h2`. Une page qui a déjà un `h1` ailleurs peut poser cette section dessous.

## Accessibilité

La section est nommée par son titre. Le label du champ est visible et lié au champ. Le champ est de type courriel, obligatoire, avec `autoComplete="email"`. Le focus est visible. Le bouton et le champ se désactivent pendant l'attente, puis après l'inscription. La phrase d'inscription est dans une région `status`. Le contraste du thème neutre est blanc sur `#171717`, et `#171717` sur blanc.

## Responsive

À 360 px, une colonne : titre, puis label, champ et bouton. À 768 px, le titre et le formulaire se placent côte à côte. Le champ et le bouton se suivent dès 640 px. À 1280 px, la bande reste dans la page, sans défilement horizontal.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@kevingirelli/components/newsletter
- Auteur : Kevin Girelli
- Licence : MIT, indiquée sur la page, et confirmée par le fichier LICENSE de https://github.com/KevinGirelli/corsair-ui (Copyright (c) 2026 Kevin Girelli)
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT. Le lien de la source est dans le fichier (`data-source`) et dans cette fiche.

## Choix notés

Le niveau retenu est la section.

Ce qui est gardé : la bande avec le titre d'un côté et le formulaire de l'autre, le champ courriel, le bouton, l'attente puis la confirmation, et les deux mises en page (bande, cadre).

Ce qui est laissé de côté : le label masqué, l'état d'erreur, l'envoi vers un service, l'action native du formulaire, le composant bouton et le champ du kit d'origine, la directive de client Next, les textes anglais.

`registry.json` et `INVENTAIRE.md` n'ont pas été modifiés : ce message les laisse de côté. L'entrée shadcn n'est donc pas encore branchée.

## Règles anti-IA

Pas de flèche, pas de surtitre, pas de mot coloré dans le titre, pas de carte dans une carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée, pas de chiffre. Le texte de démonstration décrit l'inscription.

## Projets

Aucun projet nommé. Pas encore installé.
