# Règles anti-IA

La bibliothèque fournit des briques, pas un look. L'identité vient du thème et du contenu du projet. Chaque composant et chaque texte de démonstration évite les vingt signes ci-dessous.

| # | Signe à éviter | Règle |
| --- | --- | --- |
| 1 | Flèche sur chaque bouton | `Button` n'a pas de flèche par défaut. Une flèche n'apparaît que sur un seul lien « aller plus loin » par écran. |
| 2 | Petits points entre les mots | Pas de `·` ni de `•` pour séparer des mots. Une liste est une liste, ou une phrase. |
| 3 | Surtitres partout | Un surtitre est optionnel, absent par défaut, et au maximum un par page. |
| 4 | Fonds crème partout | Pas de crème par défaut. Le thème neutre est blanc et gris. Le fond d'un projet vient de sa marque. |
| 5 | Un seul mot en italique, d'une autre couleur | Les titres n'ont pas de prop « mot accentué ». Ne pas colorer un mot d'un titre. |
| 6 | Icônes étincelles | Pas d'icône étincelle ni de baguette magique. Une fonction d'IA se dit avec des mots. |
| 7 | Tout dans des cartes | La carte est optionnelle. Par défaut : des lignes et des séparateurs. Jamais de carte dans une carte. |
| 8 | Le mot « simple » | Interdit dans les textes de démo, ainsi que « simples ». En anglais : « simple », « seamless », « effortless ». |
| 9 | Sections numérotées 01, 02, 03 | Numéroter seulement une vraie suite d'étapes, jamais pour décorer. |
| 10 | Rond vert qui clignote | Pas d'indicateur « en direct », pas de point animé. Un statut s'écrit, et seulement s'il est réel. |
| 11 | Halo flou coloré | Trois ombres neutres dans les jetons (`--shadow-1`, `--shadow-2`, `--shadow-3`). Pas de lueur colorée. |
| 12 | Police Instrument Serif | La police est un jeton de thème, choisie par projet. Cette police n'est pas proposée par défaut. |
| 13 | Bordure colorée à gauche | Pas de `border-l-*` coloré pour encadrer une info. Un message utilise un autre repère. |
| 14 | Trois blocs avec icônes de couleur | Pas de variante « trois tuiles à icône ». Contenu réel, mise en page variée, icônes facultatives. |
| 15 | Pastille au-dessus du titre | Une pastille ne se place pas au-dessus d'un titre de page ou de section. |
| 16 | Le mot « vrai » | Interdit, ainsi que « vraie », « vrais », « vraies ». En anglais : « real ». |
| 17 | Chiffres inventés | Un chiffre affiché a une `source` et une date, ou il est marqué « fictif ». |
| 18 | Phrases de deux mots | Les titres disent quelque chose de précis. Pas de paire du type « X. Y. ». |
| 19 | Texte qui apparaît au scroll | Le contenu est lisible sans JavaScript. Toute animation respecte `prefers-reduced-motion`. |
| 20 | Effet pixel | Pas de logo ni d'animation en gros pixels par défaut. |

## Contrôles automatiques

`npm run lint:copy` lit les fichiers `.ts`, `.tsx`, `.js`, `.jsx` et `.mdx` de `stories/`, `registry/` et `sandbox/`. Il signale :

- les mots interdits (règles 8 et 16, et leurs équivalents anglais) ;
- les séparateurs `·` et `•` ;
- les symboles ✦ et ✨ ;
- un nombre rond (10 ou plus, terminé par 0, hors années 1900 à 2099) qui n'a ni `source=` ni le mot « fictif » dans les lignes voisines.

`npm run lint:style` lit le code et le CSS de `registry/`, `src/`, `stories/` et `sandbox/`. Il signale :

- `border-l-` coloré (la largeur `border-l`, `border-l-0`, `border-l-2`, `border-l-4`, `border-l-8`, `border-l-px` reste admise) ;
- une ombre colorée (utilitaire de couleur, `box-shadow` ou ombre arbitraire dont les canaux ne sont pas neutres) ;
- `animate-pulse` sur un point (`rounded-full` ou pastille verte de petite taille) ;
- la police Instrument Serif.

Les deux commandes tournent dans la CI et bloquent la fusion. Elles se testent elles-mêmes sur `scripts/fixtures/`.

Elles ne lisent pas `docs/`. Les règles 3, 5, 7, 14, 15 et 18 se vérifient dans la liste de contrôle du modèle de pull request. L'agent coche cette liste.

## Principe

Un composant qui ne sert à aucun projet réel n'entre pas. L'exemple `button` est l'exception : il prouve le pipeline, il est marqué comme exemple, et il ne porte pas de contenu de marque.
