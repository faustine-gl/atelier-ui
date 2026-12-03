# Règles du dépôt atelier-ui

Ce fichier prime. Une session qui ajoute un composant lit celui-ci, `docs/architecture.md`, et le fichier de la story. Elle ne relit pas tout le dépôt.

La documentation et les textes visibles par une personne sont en français. Le code (noms de fichiers, props, variantes) reste en anglais.

## Prochaines étapes

Chaque compte rendu à Faustine (message, description de pull request, synthèse de story) se termine par une section **Prochaines étapes**. Elle dit qui fait quoi : Faustine, agent Cursor, Grok Bot. S'il n'y a rien à faire, elle le dit : « Aucune ».

Écrire en français, avec des mots courants. Vouvoyer Faustine.

## Git

Faustine ne touche pas à git. L'agent commit, pousse, ouvre la pull request, la fusionne, et posera les tags de version le moment venu. Il ne lui demande jamais de lancer une commande git.

Il ne la sollicite que pour :

- un blocage (accès refusé, droit manquant, secret nécessaire) ;
- une décision qui lui appartient (produit, design, argent, licence douteuse).

Le reste, il le décide et il l'écrit dans la pull request.

Deux pull requests ouvertes au maximum. Pas de force-push sur `main`. Pas de secret dans le dépôt (clé d'API, jeton) : variable d'environnement uniquement.

## Méthode

Le cadrage suit BMAD : brief produit, architecture, épics, dans `docs/`. Ces documents existent. On les met à jour quand une décision change. On n'invente pas une règle produit pour faire passer une story.

Chaque story suit une boucle courte, sans outil supplémentaire :

1. **Discuter.** Verrouiller les décisions dans le fichier de la story. Ne poser une question à Faustine que si c'est un vrai blocage ou une vraie décision produit.
2. **Planifier.** Deux à cinq petites tâches.
3. **Exécuter.** Une tâche, un commit, un message clair (`feat(button): …`).
4. **Vérifier.** Types, `lint:copy`, `lint:style`, build Storybook, validation du registre, essai d'installation.
5. **Livrer.** Pull request, fusion par l'agent, puis `docs/stories/<id>.summary.md` (fait, écarts, prochaines étapes).

Le modèle de story est `docs/stories/_modele.md`.

## Ce que ce dépôt est

Une bibliothèque de composants partagée, installée par le registre shadcn :

```bash
npx shadcn@latest add faustine-gl/atelier-ui/<item>
```

Trois niveaux : primitives (`registry/atelier/ui`), blocs (`registry/atelier/blocks`), sections (`registry/atelier/sections`). Les jetons sont dans `registry/atelier/tokens`.

Le bouton présent au départ est un **exemple de pipeline**. Il n'est pas un composant retenu pour un projet. Ne pas le présenter comme tel.

## Demandes de composant

Faustine envoie un composant par message. Elle ne remplit que `docs/modele-demande-composant.md` : le lien, ce qui lui plaît, le projet et l'endroit dans la page. `À changer` est facultatif. Elle n'écrit pas la licence, le niveau, ni la liste de contrôles.

À réception, l'agent fait le reste, sans le lui redemander :

- Vérifier la licence avant toute ligne reprise. Si la reprise n'est pas autorisée, s'arrêter et le dire. Ne pas deviner une licence.
- Choisir le niveau (élément de base, bloc ou section) et le noter.
- Réécrire avec les jetons et des variantes. Tenir sur mobile. Accessibilité. Règles anti-IA.
- Ajouter la ligne dans `INVENTAIRE.md` et une story dans Storybook, puis la fiche et l'entrée du registre.
- Fusionner soi-même. Finir le compte rendu par **Prochaines étapes**.
- Un message qui demande d'ajouter plusieurs composants : un agent par composant, chacun sa branche et sa pull request. Les fichiers communs (`registry.json`, `INVENTAIRE.md`, le sélecteur de thème) restent à l'agent de cette conversation, qui assemble et fusionne. Faustine ne touche pas à git.
- Un message qui liste des idées sans demander de les coder : une ligne **repéré** dans `INVENTAIRE.md`, sans code.
- Si un champ manque ou reste flou, choisir une solution raisonnable et la noter. Ne bloquer que pour la licence.
- Donner un avis à chaque pièce, et rediriger si le geste utile se perd dans le reste : garder ce qui sert le projet, laisser de côté ce qui bloque la page, cache le texte, ou copie la démo.

La marche à suivre détaillée reste `docs/integrer-un-composant.md`.

## Composants

- Pas de valeur fixe (couleur, taille de police, arrondi). Passer par les jetons.
- Variantes avec `cva`. Pas de texte de marque dans le composant.
- Pas d'import `next/*`. Les liens et les images passent par `asChild` ou une prop `render`.
- Clavier, focus visible, nom accessible, contraste AA avec le thème neutre et avec le thème du projet concerné.
- Lisible à 360 px, 768 px et 1280 px. Pas de défilement horizontal involontaire.
- Le contenu est lisible sans JavaScript. Toute animation respecte `prefers-reduced-motion`.
- Une story par variante. Une fiche `docs/fiches/<nom>.md`.
- En-tête du fichier : source, auteur, licence, date de vérification si la source est externe.

Une dépendance vers un autre item de ce dépôt s'écrit `faustine-gl/atelier-ui/<nom>`. Une dépendance vers un composant officiel shadcn s'écrit par son nom seul.

## Thèmes

Le thème `neutre` est blanc et gris. Il est le défaut. Decode, Artistes et Loyal-e sont des brouillons vides : ne pas inventer leurs couleurs ni leurs polices. Un thème par projet, justifié par sa marque. Voir `docs/themes.md`.

## Règles anti-IA

Les appliquer à chaque composant et à chaque texte de démonstration. Le détail est dans `docs/regles-anti-ia.md`.

`npm run lint:copy` et `npm run lint:style` bloquent la fusion. Ils ne relisent pas `docs/` : le règlement a le droit de citer ce qu'il interdit. Le modèle de pull request contient la liste pour les règles qui ne se vérifient pas toutes seules. L'agent la remplit.

## Licence

Pas de composant sans licence lisible. En cas de doute réel, c'est une décision pour Faustine. Pas de kit payant. Pas de clé 21st dans le dépôt. Ne pas reprendre les aperçus, images ou descriptions de 21st.dev.

## Hors limites

- Ne pas modifier les autres dépôts de Faustine.
- Ne rien acheter, ne pas créer de compte payant, ne pas envoyer de message à sa place.
- Ne pas inventer de chiffre, de témoignage, de logo, ni de couleur de marque.
