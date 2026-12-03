import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  RibbonOpening,
  type RibbonWork,
} from "../registry/atelier/sections/ribbon-opening/ribbon-opening"

const texte =
  "Le ruban place les œuvres à côté du nom. Chaque titre est écrit dans la page, avant toute interaction."

function Visuel({ seed }: { seed: number }) {
  const shift = seed * 0.15
  return (
    <svg viewBox="0 0 4 5" preserveAspectRatio="none" aria-hidden="true" className="text-accent">
      <rect width="4" height="5" fill="currentColor" opacity="0.18" />
      <rect
        x={0.4 + shift}
        y={0.45 + shift}
        width={2.4 - shift}
        height={3.4 - shift}
        fill="none"
        stroke="currentColor"
        strokeWidth="0.08"
      />
    </svg>
  )
}

const oeuvres: RibbonWork[] = [
  { id: "fusain", title: "Étude au fusain", media: <Visuel seed={1} /> },
  { id: "mur", title: "Grand format posé au mur", media: <Visuel seed={2} /> },
  { id: "carnet", title: "Carnet ouvert sur la table", media: <Visuel seed={3} /> },
  { id: "encre", title: "Encre sur papier vergé", media: <Visuel seed={4} /> },
  { id: "fenetre", title: "Croquis de la fenêtre", media: <Visuel seed={5} /> },
  { id: "sol", title: "Trace au sol de l'atelier", media: <Visuel seed={6} /> },
]

const meta = {
  title: "Sections/Ruban d'ouverture",
  component: RibbonOpening,
  args: {
    name: "Atelier des peintres",
    children: texte,
    works: oeuvres,
    disposition: "cote",
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof RibbonOpening>

export default meta

type Story = StoryObj<typeof meta>

export const DispositionCote: Story = {}

export const DispositionBande: Story = {
  args: {
    disposition: "bande",
  },
}

export const AvecDesLiens: Story = {
  args: {
    action: (
      <a href="#catalogue-de-l-atelier" className="underline underline-offset-4">
        Voir le catalogue de l'atelier
      </a>
    ),
    works: oeuvres.map((work) => ({
      ...work,
      render: (content) => (
        <a href={`#${work.id}`} className="block rounded-control">
          {content}
        </a>
      ),
    })),
  },
  render: (args) => (
    <div>
      <RibbonOpening {...args} />
      <div id="catalogue-de-l-atelier" className="flex flex-col gap-atelier-3 p-atelier-4 text-text">
        <p>Catalogue de l'atelier, atteint par le lien.</p>
        <ul className="flex flex-col gap-atelier-2">
          {args.works.map((work) => (
            <li key={work.id} id={work.id}>
              {work.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  ),
}

export const SansOeuvre: Story = {
  args: {
    works: [],
    children: "Le nom reste en place tant que le site n'a pas transmis d'œuvre.",
  },
}
