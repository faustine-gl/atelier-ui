import type { Meta, StoryObj } from "@storybook/react-vite"

import { IndexList } from "../registry/atelier/sections/index-list/index-list"

function Toile({ motif }: { motif: "baie" | "verriere" | "mains" | "rue" | "nappe" }) {
  return (
    <svg viewBox="0 0 3 4" aria-hidden="true" className="bg-surface text-accent">
      <rect width="3" height="4" fill="currentColor" opacity="0.12" />
      {motif === "baie" ? <path d="M0 2.4 H3 V4 H0 Z" fill="currentColor" opacity="0.55" /> : null}
      {motif === "verriere" ? (
        <path d="M0.4 4 V1.2 H2.6 V4 M1.5 1.2 V4 M0.4 2.4 H2.6" fill="none" stroke="currentColor" strokeWidth="0.08" />
      ) : null}
      {motif === "mains" ? <ellipse cx="1.5" cy="2.3" rx="0.9" ry="0.55" fill="currentColor" opacity="0.7" /> : null}
      {motif === "rue" ? <path d="M0 4 L1.2 1.4 H1.8 L3 4 Z" fill="currentColor" opacity="0.62" /> : null}
      {motif === "nappe" ? <rect x="0.35" y="1.6" width="2.3" height="1.5" fill="currentColor" opacity="0.66" /> : null}
    </svg>
  )
}

const oeuvres = [
  {
    title: "Baie à marée basse",
    detail: "Tempera sur papier, atelier du quai",
    media: <Toile motif="baie" />,
  },
  {
    title: "Atelier sous la verrière",
    detail: "Huile sur toile, lumière de fin de journée",
    media: <Toile motif="verriere" />,
  },
  {
    title: "Mains au repos",
    detail: "Fusain sur feuille grainée",
    media: <Toile motif="mains" />,
  },
  {
    title: "Rue après la fermeture",
    detail: "Encre et lavis",
    media: <Toile motif="rue" />,
  },
  {
    title: "Nappe et citrons",
    detail: "Huile sur toile, nature posée",
    media: <Toile motif="nappe" />,
  },
]

const meta = {
  title: "Sections/Liste d'œuvres",
  component: IndexList,
  args: {
    title: "Les œuvres de l'atelier, à parcourir une à une",
    children:
      "Chaque titre est déjà dans la page. Le pointeur, le clic ou les flèches du clavier changent le visuel affiché à côté de la liste.",
    works: oeuvres,
    variant: "cote",
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof IndexList>

export default meta

type Story = StoryObj<typeof meta>

export const VarianteCote: Story = {}

export const VariantePile: Story = {
  args: {
    variant: "pile",
    children:
      "Le visuel se place au-dessus de la liste. Les titres restent lisibles en dessous, dès le chargement.",
  },
}

export const SansVisuel: Story = {
  args: {
    works: oeuvres.map(({ title, detail }) => ({ title, detail })),
    children: "Le projet peut fournir le visuel plus tard. Les titres et les précisions restent en place.",
  },
}

export const UneOeuvre: Story = {
  args: {
    works: oeuvres.slice(0, 1),
    children: "Avec une seule œuvre, les flèches restent sur cette ligne.",
  },
}

export const ListeVide: Story = {
  args: {
    works: [],
    children: "Tant que l'atelier n'a rien inscrit, la liste le dit en toutes lettres.",
  },
}
