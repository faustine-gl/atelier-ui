# Thèmes

Un thème est un fichier CSS qui redéfinit les jetons sous `[data-theme="nom"]`. Le thème neutre est déjà défini sur `:root` dans `registry/atelier/tokens/tokens.css`. Il est blanc et gris. Il s'applique tant qu'aucun thème de projet ne reprend la main.

## Jetons à redéfinir

| Jeton | Rôle |
| --- | --- |
| `--color-surface` | Fond de page |
| `--color-surface-muted` | Second plan |
| `--color-text` | Texte |
| `--color-text-muted` | Texte secondaire |
| `--color-border` | Filet |
| `--color-accent` | Action principale |
| `--color-accent-text` | Texte sur l'accent |
| `--color-accent-hover` | Accent au survol |
| `--color-focus` | Anneau de focus |
| `--radius-control` | Arrondi des contrôles |
| `--font-display` | Police des titres |
| `--font-body` | Police du texte |
| `--font-size-sm`, `--font-size-md`, `--font-size-lg` | Tailles de texte |
| `--space-1` à `--space-6` | Espacements |
| `--shadow-1`, `--shadow-2`, `--shadow-3` | Ombres neutres, sans lueur colorée |

Les utilitaires Tailwind (`bg-surface`, `text-text`, `rounded-control`, `font-body`, `px-atelier-4`, `shadow-1`, …) pointent vers ces variables. Changer le thème ne demande pas de recompiler les classes.

Importer `tokens.css` au premier niveau de la feuille, pas à l'intérieur d'un `@layer`. Tailwind redéclare les mêmes noms dans sa couche `theme`. La déclaration hors couche doit gagner, sinon la variable se référence elle-même.

## Un thème par projet

1. Partir de `registry/atelier/tokens/themes/_modele.css`.
2. Le copier sous le nom du projet, par exemple `decode.css`.
3. Mettre le bon sélecteur : `[data-theme="decode"]`.
4. Redéfinir seulement les jetons qui viennent de la marque. Ne pas inventer une valeur manquante : laisser le jeton absent, le neutre continue de s'appliquer, et le signaler dans la fiche ou la pull request.
5. Importer ce fichier après `tokens.css` dans la feuille du projet.

```css
@import "tailwindcss";
@import "./styles/atelier/tokens.css";
@import "./styles/atelier/themes/decode.css";
```

Un projet n'importe que son thème. Le catalogue Storybook, lui, importe les trois brouillons pour pouvoir les sélectionner.

## Brouillons déjà présents

| Projet | Fichier | Attribut | État |
| --- | --- | --- | --- |
| Neutre | `tokens.css` | `neutre` (et `:root`) | Défaut, blanc et gris |
| Decode | `themes/decode.css` | `decode` | Brouillon vide |
| Artistes | `themes/artistes.css` | `artistes` | Brouillon vide |
| Loyal-e | `themes/loyal-e.css` | `loyal-e` | Brouillon vide |

Les trois fichiers de projet sont vides volontairement. Les couleurs et les polices réelles n'ont pas été recopiées depuis d'autres dépôts, pour ne pas deviner. Quand Faustine fournit une valeur (ou désigne le fichier qui fait foi), on remplit le brouillon. Pas avant.

## Storybook

La barre d'outils a un sélecteur : Neutre, Decode, Artistes, Loyal-e. Il pose `data-theme` sur la page. Les brouillons vides ressemblent au neutre. C'est attendu.

Pour ajouter un thème au sélecteur, compléter `themes` dans `.storybook/preview.tsx` et importer le fichier CSS dans `src/atelier.css`.

## Installation

```bash
npx shadcn@latest add faustine-gl/atelier-ui/tokens
```

Les fichiers arrivent dans `src/styles/atelier/`. Si le projet n'a pas de dossier `src/`, les déplacer à côté de la feuille Tailwind et corriger les `@import`.
