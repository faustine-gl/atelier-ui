# Intégrer un composant

Marche à suivre quand un composant est trouvé (CodePen, 21st.dev, autre) ou écrit pour un besoin de projet. Rien n'entre dans le registre sans ce passage.

La demande de Faustine suit `docs/modele-demande-composant.md` : un message, un composant. Les autres idées du message sont notées ici à l'étape 1, statut **repéré**, et ne sont pas codées. Un champ flou se tranche et se note, sauf la licence.

Le bouton déjà présent est un exemple de pipeline. Il ne sert pas de modèle de contenu. Il sert de modèle de fichiers : jetons, variantes, story, entrée de `registry.json`.

## 1. Capturer

Ajouter une ligne dans `INVENTAIRE.md`, statut **repéré** : nom, URL, niveau pressenti (primitive, bloc, section), projet visé, besoin concret.

Si la demande dit « plus tard », ou si le message glisse une autre idée, la ligne reste **repéré** et on ne code pas. Un champ vide (nom, niveau, usage) se complète par un choix noté dans la pull request. Sans lien, on ne reprend pas de code externe : on peut écrire un composant original seulement si l'usage prévu est clair. La licence, elle, ne se devine pas.

## 2. Vérifier la licence

Obligatoire, avant toute ligne de code reprise. Noter dans l'inventaire, puis dans la fiche : licence, auteur, lien, date de vérification.

- **CodePen.** Un Pen public est sous licence MIT. Garder le copyright de l'auteur et l'avis MIT dans l'en-tête du fichier et dans la fiche. Un Pen privé n'a pas de licence : refuser. Si le Pen annonce une autre licence, suivre celle-là.
- **21st.dev.** La licence est celle choisie par l'auteur, indiquée sur la page du composant. Si elle indique « unknown » ou si elle n'est pas lisible : refuser, ne pas deviner. Quand un composant est republié, les conditions de 21st demandent un lien visible vers la page d'origine : le mettre dans l'en-tête et dans la fiche. Ne pas reprendre leurs aperçus, leurs images, ni leurs descriptions. La clé d'API reste dans une variable d'environnement, jamais dans le dépôt.
- **Kit payant** (par exemple Tailwind Plus) : refuser.
- **Autre source.** Licence explicite et lisible, sinon refus.

Un doute réel sur la licence est une décision pour Faustine. Ne pas trancher à sa place.

Si la licence est acceptable, passer le statut à **validé**.

## 3. Confirmer le besoin

Le composant sert-il un projet réel (Decode, Artistes, Loyal-e, ou un autre projet nommé) ? Sinon, le sortir de l'inventaire actif et le mettre dans `docs/parking.md`.

## 4. Réécrire

Ne pas coller le code source tel quel, même sous MIT.

- Remplacer les valeurs fixes par les jetons (`docs/themes.md`).
- Variantes `cva`, props génériques, aucun texte de marque.
- Pas d'import `next/*`. Lien ou image via `asChild` (ou une prop `render`).
- Clavier, focus visible, nom accessible.
- Tenir à 360 px, 768 px et 1280 px, sans défilement horizontal involontaire.
- Pas de texte révélé au scroll. Animer seulement si `prefers-reduced-motion` est respecté. Les jetons coupent déjà les animations dans ce cas.
- En-tête du fichier : source, auteur, licence, lien, date de vérification.

Emplacement :

| Niveau | Dossier | Type d'item | Cible à l'installation |
| --- | --- | --- | --- |
| primitive | `registry/atelier/ui/<nom>/<nom>.tsx` | `registry:ui` | `@ui/<nom>.tsx` |
| bloc | `registry/atelier/blocks/<nom>/<nom>.tsx` | `registry:block` | `@components/blocks/<nom>.tsx` |
| section | `registry/atelier/sections/<nom>/<nom>.tsx` | `registry:block` | `@components/sections/<nom>.tsx` |

Une dépendance interne s'écrit `faustine-gl/atelier-ui/<nom>`. Une dépendance shadcn officielle s'écrit par son nom seul. Si l'item doit rester reproductible sur un tag, épingler la dépendance avec le même tag (`faustine-gl/atelier-ui/tokens#v0.1.0`). Un `#ref` sur la commande d'installation n'épinge pas les dépendances.

## 5. Contrôle anti-IA

Relire `docs/regles-anti-ia.md`. Lancer `npm run lint:copy` et `npm run lint:style`. Remplir la liste de la pull request pour les règles qui ne sont pas automatiques.

## 6. Story et fiche

- Une story par variante, dans `stories/<nom>.stories.tsx`. Textes de démo concrets, sans les mots et les motifs interdits.
- Une fiche `docs/fiches/<nom>.md` : à quoi il sert, quand l'utiliser, quand ne pas l'utiliser, variantes, accessibilité, source et licence, règles anti-IA vérifiées, projets où il est installé.

## 7. Registre

Ajouter l'item dans `registry.json`. Puis :

```bash
npm run registry:validate
npm run registry:build
npm run test:install
```

`shadcn build` doit réussir. Il écrit `public/r`, qui n'est pas versionné. L'installation qui compte pour les projets est :

```bash
npx shadcn@latest add faustine-gl/atelier-ui/<nom>
```

Elle lit `registry.json` sur GitHub. Elle ne dépend pas des fichiers de `public/r`.

## 8. Livrer

Pull request, liste de contrôle remplie, fusion par l'agent. Mettre l'inventaire à **intégré**. Écrire `docs/stories/<id>.summary.md`.

Pas de tag de version tant que Faustine n'a pas demandé de figer une version, ou tant que la story ne le prévoit pas. Quand un tag existe, la commande devient :

```bash
npx shadcn@latest add faustine-gl/atelier-ui/<nom>#v0.1.0
```

Pour mettre à jour un projet qui a déjà le fichier : commit du projet, puis la même commande avec `--overwrite`, puis relecture du diff.
