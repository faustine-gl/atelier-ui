# Modèle de demande de composant

Faustine envoie **un composant par message**, en remplissant ce modèle. C'est le contrat d'entrée. L'agent le suit tel quel.

## Message

```text
Lien :
Nom proposé :
Ce qui me plaît :
Usage prévu :
Niveau : élément de base / bloc / section / à toi de voir
À garder :
À adapter :
Priorité : maintenant / plus tard
```

`Niveau` : « élément de base » correspond au dossier des primitives (`registry/atelier/ui`). « bloc » et « section » correspondent aux deux autres dossiers. « à toi de voir » : l'agent choisit le niveau et le note dans l'inventaire et dans la pull request.

## Ce que l'agent fait

1. **Licence d'abord.** Lire la licence de la source avant d'écrire du code. Si la reprise n'est pas autorisée (licence illisible, « unknown », Pen privé, kit payant, doute réel), il s'arrête et il le dit. Il ne devine pas une licence. Le détail des sources est dans `docs/integrer-un-composant.md`.
2. **Une demande, un composant.** Le message décrit le composant à traiter. S'il contient d'autres idées, elles vont dans `INVENTAIRE.md` avec le statut **repéré**. On ne les construit pas dans la foulée.
3. **Priorité.** « maintenant » : on intègre ce composant. « plus tard » : une ligne **repéré** dans l'inventaire, et on ne code pas.
4. **Réécriture.** Pas de copier-coller. Jetons à la place des valeurs fixes, variantes, lisible sur mobile, accessible, règles anti-IA (`docs/regles-anti-ia.md`).
5. **Entrée.** Ligne dans `INVENTAIRE.md`, story dans Storybook, fiche, entrée de `registry.json`.
6. **Livraison.** L'agent commit, ouvre la pull request et la fusionne. Faustine ne touche pas à git.
7. **Compte rendu.** Il se termine par **Prochaines étapes** (qui fait quoi, ou « Aucune »).

## Si un champ manque

L'agent fait un choix raisonnable et il l'écrit dans la pull request. Il ne bloque pas pour un champ vide, un niveau flou ou un nom provisoire.

La licence est la seule exception. Si elle n'est pas lisible, on s'arrête et on le dit.
