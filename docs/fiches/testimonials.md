# Témoignages

Section de citations. Le projet n'est pas fixé : le texte, le nom et le rôle viennent des props. La couleur vient du thème.

## À quoi elle sert

Montrer des citations les unes après les autres, ou toutes ensemble. Chaque citation a un texte, un nom et un rôle.

## Quand l'utiliser

Sur une page qui a des citations fournies par le projet, avec le consentement des personnes nommées.

## Quand ne pas l'utiliser

Pour inventer des avis, afficher une photo de personne, ou faire défiler le texte tout seul. Pour une liste d'œuvres, un autre bloc existe déjà.

## Variantes

- `rail` : bandeau horizontal. Une citation occupe la largeur sous 768 px, la moitié à partir de 768 px. Deux boutons et les flèches du clavier changent de citation. Début et Fin vont aux bouts.
- `stack` : pile verticale. Toutes les citations sont visibles, séparées par un filet. Pas de bandeau, pas de boutons.

Le titre est un `h2`. Le texte d'introduction, s'il y en a un, passe par `children`.

## Accessibilité

La section est nommée par son titre. Chaque citation est un `blockquote`, avec le nom et le rôle dans le `footer`. Le bandeau est une région, parcourue au clavier. Le focus est visible. La citation affichée est reprise dans un texte mis à jour pour la lecture d'écran.

Le contraste du thème neutre est blanc sur `#171717`, et `#171717` sur blanc. Sport et Artistes ont leurs couleurs. Decode et Loyal-e sont encore vides : l'aperçu reste le thème neutre, et le contraste sera à revérifier quand ces thèmes seront remplis.

Le texte est dans le HTML. Le défilement du bandeau utilise un mouvement doux, coupé quand `prefers-reduced-motion` est demandé. Les jetons coupent déjà les animations. Sans JavaScript, les citations restent dans la page et le bandeau se parcourt au doigt.

## Responsive

Une colonne sous 768 px. À partir de 768 px, deux citations tiennent dans le bandeau. La pile reste une colonne. Pas de défilement horizontal de la page : seul le bandeau défile dans son cadre.

## Source et licence

Dérivé, pas une copie.

- Source : https://21st.dev/@tommyjepsen/components/testimonials
- Auteur : Tommy Jepsen
- Licence : MIT, indiquée sur la page (« MIT License », champ `license` : `mit`)
- Vérifié le 3 décembre 2026

Les aperçus, images et textes de 21st.dev ne sont pas repris. Le dépôt atelier-ui est aussi sous MIT. Le lien de la source est dans le fichier (`data-source`) et dans cette fiche.

## Choix notés

Le niveau retenu est la section. Le message ne fixait pas de projet : aucun nom de marque dans le composant.

Ce qui est gardé : un titre, puis des citations qui se parcourent en bandeau, chacune avec son texte et la personne qui parle.

Ce qui est laissé de côté : le défilement automatique, l'icône de personne, la photo d'avatar, la dépendance `lucide-react`, le carrousel tiers, les textes anglais de la démo et le chiffre « des milliers ». Les citations de démonstration sont marquées fictives. Aucune taille de police en dur : le texte de citation utilise le jeton `text-atelier-lg`.

`registry.json` et `INVENTAIRE.md` n'ont pas été modifiés : ils étaient hors du périmètre de cette branche. La section n'est donc pas encore installable par `npx shadcn@latest add`.

## Règles anti-IA

Pas de flèche, pas de surtitre, pas de mot coloré dans le titre, pas de carte dans une carte, pas de pastille, pas de point animé, pas de lueur, pas de bordure gauche colorée, pas de chiffre. Le bandeau repose sur un second plan, la pile sur des filets. Le texte de démonstration décrit une visite d'atelier, et il est marqué fictif.

## Projets

Aucun projet nommé. Prête à servir une page dès que l'entrée de registre sera ajoutée.
