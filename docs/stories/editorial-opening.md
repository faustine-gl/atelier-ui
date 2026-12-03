# Story editorial-opening — Ouverture éditoriale

## Objectif

Une section d'accueil, large et calme, réutilisable. Le titre traverse la largeur, le visuel vient du projet, la liste reste en lignes, et la couleur suit l'accent du thème.

## Décisions verrouillées

- Licence MIT de Clevision, lue le 3 décembre 2026 sur la page 21st.dev. Lien gardé dans le fichier et dans la fiche.
- Niveau : section. Déjà indiqué dans l'inventaire.
- Pas de lettre animée, pas de splash, pas de mot de titre coloré, pas de dépendance motion ni lucide.
- La couleur vient de l'accent du thème. Pas de couleur en dur.
- Le fichier `hero` n'est pas modifié. Cette section est un autre composant.
- `registry.json` et `INVENTAIRE.md` restent inchangés : ils étaient hors du périmètre.

## Critères d'acceptation

- Storybook montre les deux variantes, le visuel, la liste et le lien, sans défilement horizontal à 360, 768 et 1280 px.
- Le texte est dans le HTML, sans animation.
- `lint:copy` et `lint:style` passent.
- Le typecheck et le build Storybook passent.

## À ne pas toucher

`hero`, `button`, `status-mark`, les jetons, le registre, l'inventaire, les autres dépôts.

## Tâches

1. Écrire la section.
2. Écrire la story Storybook.
3. Écrire la fiche et les documents de story.
4. Vérifier types, lints et build Storybook.

## Vérification

Dans ce worktree, le 3 décembre 2026 :

- `npm install --no-audit --no-fund` : 427 paquets, code 0.
- `npm run typecheck` : code 0.
- `npm run lint:copy` : rien à signaler, code 0.
- `npm run lint:style` : rien à signaler, code 0.
- `npm run build-storybook` : catalogue construit, code 0.

Contrôle visuel du catalogue aux largeurs 360, 768 et 1280 : pas de défilement horizontal. Le bandeau et la colonne prennent l'accent du thème neutre, de Sport et d'Artistes. Le lien amène à la suite de la page. Le focus clavier dessine un anneau. Pas de flèche.

## Résumé

Section écrite, hors registre. Voir la synthèse.

### Prochaines étapes

- Faustine : dire si cette ouverture doit servir un projet nommé. Pas de git.
- Agent Cursor : ne pas fusionner cette pull request. Ajouter l'entrée de registre et passer l'inventaire à intégré seulement depuis un agent autorisé à modifier ces fichiers.
- Grok Bot : aucune.
