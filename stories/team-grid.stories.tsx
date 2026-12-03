import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  TeamGrid,
  type TeamGridPerson,
} from "../registry/atelier/sections/team-grid/team-grid"

type Motif = "porte" | "cadre" | "cahier" | "caisse" | "arche" | "reserve"

function Marque({ motif }: { motif: Motif }) {
  return (
    <svg
      viewBox="0 0 4 4"
      aria-hidden="true"
      className="h-full w-full bg-surface-muted text-accent"
    >
      <rect width="4" height="4" fill="currentColor" opacity="0.12" />
      {motif === "porte" ? (
        <path
          d="M1.3 0.7 H2.7 V3.4 H1.3 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.08"
        />
      ) : null}
      {motif === "cadre" ? (
        <path
          d="M0.7 0.8 H3.3 V3.2 H0.7 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.08"
        />
      ) : null}
      {motif === "cahier" ? (
        <path
          d="M1 0.8 H3 V3.2 H1 Z M1.4 1.4 H2.6 M1.4 1.9 H2.6 M1.4 2.4 H2.3"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.08"
        />
      ) : null}
      {motif === "caisse" ? (
        <path
          d="M0.8 1.4 H3.2 V3.2 H0.8 Z M0.8 2.2 H3.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.08"
        />
      ) : null}
      {motif === "arche" ? (
        <path
          d="M0.9 3.2 V1.8 Q2 0.6 3.1 1.8 V3.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.08"
        />
      ) : null}
      {motif === "reserve" ? (
        <path
          d="M0.7 1.5 H3.3 L2.9 3.2 H1.1 Z M1.2 1.5 V0.9 H2.8 V1.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.08"
        />
      ) : null}
    </svg>
  )
}

const titre = "Les personnes qui tiennent l'atelier du jeudi"

const texte =
  "Elles préparent la salle, accrochent les pièces et accueillent les visites de l'après-midi."

const personnes: TeamGridPerson[] = [
  {
    name: "Camille Dufour",
    role: "Accueil des visites",
    media: <Marque motif="porte" />,
  },
  {
    name: "Nassim El Yazidi",
    role: "Accrochage des pièces",
    media: <Marque motif="cadre" />,
  },
  {
    name: "Hélène Morel",
    role: "Édition des cartels",
    media: <Marque motif="cahier" />,
  },
  {
    name: "Joachim Berger",
    role: "Réserves du jeudi",
    media: <Marque motif="reserve" />,
  },
  {
    name: "Awa Diop",
    role: "Visites guidées",
    media: <Marque motif="arche" />,
  },
  {
    name: "Inès Keller",
    role: "Comptoir des éditions",
    media: <Marque motif="caisse" />,
  },
]

const personnesSansMedia: TeamGridPerson[] = personnes.map((personne) => ({
  name: personne.name,
  role: personne.role,
}))

const meta = {
  title: "Sections/Grille d'équipe",
  component: TeamGrid,
  args: {
    title: titre,
    children: texte,
    people: personnes,
    variant: "compact",
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof TeamGrid>

export default meta

type Story = StoryObj<typeof meta>

export const GrilleCompacte: Story = {
  name: "Grille compacte",
}

export const MediasAuDessus: Story = {
  name: "Médias au-dessus",
  args: {
    variant: "stacked",
    children:
      "Le média fourni par le projet se place au-dessus du nom. Ici, ce sont des marques dessinées, pas des photographies.",
  },
}

export const SansMedia: Story = {
  name: "Sans média",
  args: {
    people: personnesSansMedia,
    children:
      "Quand le projet n'envoie pas de média, les initiales tiennent la place à côté du nom et du rôle.",
  },
}

export const BandeDuBas: Story = {
  name: "Bande du bas",
  args: {
    notice: "L'atelier cherche une personne pour les réserves du jeudi.",
    action: <a href="#postes">Voir les postes ouverts</a>,
  },
}

export const UnePersonne: Story = {
  name: "Une personne",
  args: {
    people: [personnes[0]],
    children: "Une seule personne est indiquée. Son nom et son rôle restent lisibles.",
  },
}

export const ListeVide: Story = {
  name: "Liste vide",
  args: {
    people: [],
    children: "La grille reste en place quand le projet n'a encore indiqué personne.",
  },
}
