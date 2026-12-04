# Page introuvable

Section pour une adresse qui n'ouvre aucune page. Le projet fournit le titre, la phrase et le lien de retour.

## À quoi elle sert

Dire que le chemin ne correspond à rien, puis proposer de revenir. Le code affiché est 404. La couleur, la police et les espacements viennent des jetons du thème.

## Quand l'utiliser

Comme corps d'une page d'erreur, une fois, quand le visiteur a suivi une adresse absente.

## Quand ne pas l'utiliser

Pour un formulaire vide, un chargement, ou une recherche sans résultat. Ces cas ne sont pas une adresse absente.

## Variantes

- `colonne` : le bloc est au centre de la page, le texte aligné au début de la ligne.
- `centree` : le même bloc, le texte aligné au centre.
- `children` : la phrase, fournie par le projet.
- `action` : le lien de retour, fourni par le projet. Le composant n'écrit pas de lien et n'ajoute pas de flèche.
- `code` : le code affiché. La valeur de départ est 404.

Le titre est un `h1`. Une page n'en porte qu'un.

## Accessibilité

La section est nommée par son titre. Le code est dans le titre, donc il est lu avec lui. Le lien de démonstration est un lien HTML. Le focus visible vient du bouton du projet quand le lien passe par `Button`. Le contraste du thème neutre est `#171717` sur blanc, et blanc sur `#171717`.

Le texte est dans le HTML. Il n'y a pas d'animation.

## Responsive

Le bloc reste dans `max-w-prose`, avec les marges `--space-4` et `--space-6`. À 360 px, le titre peut passer à la ligne. Pas de défilement horizontal.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@mohammadshehadeh/components/not-found-01
- Auteur : Mohammad Shehadeh
- Licence : MIT, lue sur la page (JSON-LD `license` : mit, et la fiche markdown de la même URL)
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT.

## Choix notés

Le niveau retenu est la section. Le message ne nommait pas de projet : aucun nom de marque dans le composant.

Ce qui est gardé : le bloc centré dans la page, le code 404, le titre en police d'affichage, la phrase, et un emplacement pour le lien de retour.

Ce qui est laissé de côté : le petit surtitre mono au-dessus du titre, le second bouton écrit dans le composant, la liste de chemins suggérés, les icônes `lucide-react`, et tout import `next`. Le lien est un nœud React passé par le projet.

`registry.json` et `INVENTAIRE.md` n'ont pas été modifiés : ils étaient hors du périmètre de cette branche. La section n'est donc pas encore installable par `npx shadcn@latest add`.

## Règles anti-IA

Pas de flèche, pas de surtitre séparé, pas de mot coloré dans le titre, pas de carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée. Le code 404 est le statut de la page, dans le titre, à la même taille que lui. Le texte de démonstration décrit l'adresse absente.

## Projets

Aucun projet nommé. Prête à servir une page d'erreur dès que l'entrée de registre sera ajoutée.
