# Ruban d'ouverture — synthèse

## Fait

Section `ribbon-opening` ajoutée pour un site d'artiste.

Licence MIT, auteur Kedhareswer Naidu, lue le 3 décembre 2026. Lien : https://21st.dev/@kedhareswer/components/helix-ribbon-hero

Le champ coloré, le nom et le ruban d'œuvres sont gardés. La couleur vient de `--color-accent`. Le rouge en dur, le portrait, le texte lettre par lettre, l'hélice et le défilement automatique ne sont pas repris.

## Écarts

`registry.json` et `INVENTAIRE.md` ne sont pas mis à jour : le message limite les fichiers autorisés. La section n'est donc pas encore installable par la commande shadcn.

## Vérification

`typecheck`, `lint:copy`, `lint:style` et `build-storybook` passent. Dans le navigateur, le ruban avance au clavier et au bouton, sans défilement horizontal de la page. Avec `prefers-reduced-motion`, le saut est immédiat.

## Blocages

Aucun.

### Prochaines étapes

- Faustine : aucune, tant que le registre peut attendre.
- Agent Cursor : si un message suivant l'autorise, ajouter la ligne d'inventaire et l'entrée `registry.json`.
- Grok Bot : aucune.
