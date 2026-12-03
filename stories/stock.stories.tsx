import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "../registry/atelier/ui/button/button"
import { StatusMark } from "../registry/atelier/ui/status-mark/status-mark"
import { Hero } from "../registry/atelier/sections/hero/hero"

type Piece = {
  nom: string
  statut: "intégré" | "repéré"
  licence: string
  href: string
  usage: string
}

const commun: Piece[] = [
  {
    nom: "Bouton",
    statut: "intégré",
    licence: "MIT",
    href: "https://github.com/faustine-gl/atelier-ui",
    usage: "Action, dans tous les projets",
  },
  {
    nom: "Marque de statut",
    statut: "intégré",
    licence: "MIT",
    href: "https://21st.dev/@nrmk13/components/morph-orb",
    usage: "Dire un chargement ou une attente",
  },
  {
    nom: "Ouverture de page",
    statut: "intégré",
    licence: "MIT",
    href: "https://21st.dev/@kedhareswer/components/sneaker-product-hero",
    usage: "Haut de page, le thème change la couleur",
  },
]

const sport: Piece[] = [
  {
    nom: "Tableau de série",
    statut: "repéré",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/table",
    usage: "Noter une séance",
  },
  {
    nom: "Calendrier de la semaine",
    statut: "repéré",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/calendar",
    usage: "Poser les séances",
  },
  {
    nom: "Courbes de progression",
    statut: "repéré",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/chart",
    usage: "Suivre l'allure, le volume ou le poids",
  },
  {
    nom: "Calendrier de saison",
    statut: "repéré",
    licence: "MIT, par composant",
    href: "https://21st.dev/@starc007/components/heat-calendar",
    usage: "Voir l'année d'entraînement",
  },
  {
    nom: "Barre du bas",
    statut: "repéré",
    licence: "MIT, Magic UI, avec attribution",
    href: "https://magicui.design/docs/components/dock",
    usage: "Navigation sur téléphone",
  },
  {
    nom: "Champs de saisie",
    statut: "repéré",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/field",
    usage: "Saisir une séance ou un repas",
  },
  {
    nom: "Jauge du jour",
    statut: "repéré",
    licence: "MIT, Magic UI, avec attribution",
    href: "https://magicui.design/docs/components/animated-circular-progress-bar",
    usage: "Suivi des repas du jour",
  },
  {
    nom: "Navigation ordinateur",
    statut: "repéré",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/sidebar",
    usage: "Passer d'un écran à l'autre",
  },
]

const artistes: Piece[] = [
  {
    nom: "Couloir d'images",
    statut: "intégré",
    licence: "MIT",
    href: "https://21st.dev/@helloweblisy/components/endless",
    usage: "Présenter des peintures",
  },
  {
    nom: "Ouverture éditoriale",
    statut: "intégré",
    licence: "MIT",
    href: "https://21st.dev/@clevision/components/elias-author-hero",
    usage: "Structure de page d'accueil",
  },
  {
    nom: "Chemise de portfolio",
    statut: "intégré",
    licence: "MIT",
    href: "https://21st.dev/@kedhareswer/components/frosted-folder-lookbook",
    usage: "Ouvrir un portfolio",
  },
  {
    nom: "Ruban d'ouverture",
    statut: "intégré",
    licence: "MIT",
    href: "https://21st.dev/@kedhareswer/components/helix-ribbon-hero",
    usage: "Nom et œuvres côte à côte",
  },
  {
    nom: "Visionneuse d'œuvre",
    statut: "repéré",
    licence: "MIT, avec attribution",
    href: "https://photoswipe.com/",
    usage: "Voir une œuvre en grand",
  },
  {
    nom: "Fiche œuvre",
    statut: "repéré",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/dialog",
    usage: "Détail par-dessus une série",
  },
  {
    nom: "Grille de séries",
    statut: "repéré",
    licence: "MIT, par composant",
    href: "https://21st.dev/@my/components/image-gallery",
    usage: "Accueil et séries",
  },
  {
    nom: "Champs de contact",
    statut: "repéré",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/field",
    usage: "Écrire sans afficher d'adresse",
  },
  {
    nom: "Section contact",
    statut: "repéré",
    licence: "MIT, par composant",
    href: "https://21st.dev/@kevingirelli/components/contact-form",
    usage: "Nom, message, état d'envoi",
  },
  {
    nom: "Menu mobile",
    statut: "repéré",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/sheet",
    usage: "Navigation sur téléphone",
  },
  {
    nom: "Défilement de série",
    statut: "repéré",
    licence: "MIT, avec attribution",
    href: "https://www.embla-carousel.com/",
    usage: "Une œuvre après l'autre",
  },
  {
    nom: "Lignes d'atelier",
    statut: "repéré",
    licence: "MIT, shadcn",
    href: "https://ui.shadcn.com/docs/components/separator",
    usage: "Horaires et lieu",
  },
]

const boutique: Piece[] = [
  {
    nom: "Rail de produits",
    statut: "intégré",
    licence: "MIT",
    href: "https://21st.dev/@dhxwhy/components/product-rail-gallery",
    usage: "Parcourir une boutique",
  },
]

function Ligne({ piece }: { piece: Piece }) {
  return (
    <li className="flex min-w-0 flex-col gap-atelier-1 border-b border-border py-atelier-3 last:border-b-0">
      <span className="font-body text-text">{piece.nom}</span>
      <span className="text-text-muted">
        {piece.statut}, {piece.licence}. {piece.usage}.
      </span>
      <a className="text-text underline underline-offset-4" href={piece.href}>
        Voir la source
      </a>
    </li>
  )
}

function Melange({
  theme,
  titre,
  texte,
  action,
  statut,
}: {
  theme: string
  titre: string
  texte: string
  action: string
  statut: string
}) {
  return (
    <div data-theme={theme} className="min-w-0 bg-surface text-text">
      <Hero title={titre} variant="editorial">
        {texte}
      </Hero>
      <div className="flex flex-wrap items-center gap-atelier-3 border-t border-border bg-surface p-atelier-4">
        <Button>{action}</Button>
        <Button variant="secondary">Garder pour plus tard</Button>
        <StatusMark status="busy" label={statut} />
      </div>
    </div>
  )
}

function Stock() {
  return (
    <div className="bg-surface font-body text-text">
      <header className="border-b border-border p-atelier-4 md:p-atelier-6">
        <h1 className="font-display text-atelier-lg">Le stock, thèmes et pièces</h1>
        <p className="mt-atelier-3 max-w-prose text-text-muted">
          Deux projets côte à côte. Les pièces déjà codées sont dessinées dans
          chaque thème. Les pièces repérées restent des lignes, avec leur
          licence, jusqu'à un message pour les intégrer.
        </p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <section className="min-w-0 border-b border-border lg:border-r lg:border-b-0">
          <h2 className="border-b border-border p-atelier-4 font-display text-atelier-md">
            Sport, cobalt et citron
          </h2>
          <Melange
            theme="sport"
            titre="Ouverture du site de sport"
            texte="Le panneau prend le cobalt. Le second plan des boutons secondaires prend le citron."
            action="Enregistrer la séance"
            statut="Lecture de la séance en cours"
          />
          <h3 className="px-atelier-4 pt-atelier-5 font-body text-text">
            Pièces prévues pour le sport
          </h3>
          <ul className="px-atelier-4">
            {sport.map((piece) => (
              <Ligne key={piece.nom} piece={piece} />
            ))}
          </ul>
        </section>
        <section className="min-w-0">
          <h2 className="border-b border-border p-atelier-4 font-display text-atelier-md">
            Artistes, mur d'atelier
          </h2>
          <Melange
            theme="artistes"
            titre="Ouverture du mur d'atelier"
            texte="Le panneau prend le vert d'accord. Le mur et l'encre restent calmes pour laisser les œuvres."
            action="Voir les œuvres"
            statut="Série en cours de lecture"
          />
          <h3 className="px-atelier-4 pt-atelier-5 font-body text-text">
            Pièces prévues pour les artistes
          </h3>
          <ul className="px-atelier-4">
            {artistes.map((piece) => (
              <Ligne key={piece.nom} piece={piece} />
            ))}
          </ul>
        </section>
      </div>
      <section className="border-t border-border p-atelier-4 md:p-atelier-6">
        <h2 className="font-display text-atelier-md">Pièces communes, déjà codées</h2>
        <p className="mt-atelier-2 max-w-prose text-text-muted">
          Elles apparaissent dans les deux colonnes. Seul le thème change.
        </p>
        <ul>
          {commun.map((piece) => (
            <Ligne key={piece.nom} piece={piece} />
          ))}
        </ul>
      </section>
      <section className="border-t border-border p-atelier-4 md:p-atelier-6">
        <h2 className="font-display text-atelier-md">Boutique, thème encore à choisir</h2>
        <ul>
          {boutique.map((piece) => (
            <Ligne key={piece.nom} piece={piece} />
          ))}
        </ul>
      </section>
    </div>
  )
}

const meta = {
  title: "Stock/Le stock",
  component: Stock,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Stock>

export default meta

type Story = StoryObj<typeof meta>

export const ThemesEtPieces: Story = {}
