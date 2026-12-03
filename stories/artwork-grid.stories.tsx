import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  ArtworkGrid,
  type ArtworkGridWork,
} from "../registry/atelier/sections/artwork-grid/artwork-grid"

function Toile({ motif }: { motif: "toit" | "cour" | "nuque" | "table" | "chemin" }) {
  return (
    <svg viewBox="0 0 4 4" aria-hidden="true" className="bg-surface text-accent">
      {motif === "toit" ? (
        <>
          <rect width="4" height="4" fill="currentColor" opacity="0.12" />
          <polygon points="0,2.4 2,0.7 4,2.4 4,4 0,4" fill="currentColor" opacity="0.72" />
        </>
      ) : null}
      {motif === "cour" ? (
        <>
          <rect width="4" height="4" fill="currentColor" opacity="0.08" />
          <rect x="1.1" y="0.8" width="1.8" height="2.4" fill="currentColor" opacity="0.55" />
        </>
      ) : null}
      {motif === "nuque" ? (
        <>
          <rect width="4" height="4" fill="currentColor" opacity="0.14" />
          <circle cx="2" cy="1.7" r="0.85" fill="currentColor" opacity="0.7" />
        </>
      ) : null}
      {motif === "table" ? (
        <>
          <rect width="4" height="4" fill="currentColor" opacity="0.1" />
          <rect y="2.35" width="4" height="0.35" fill="currentColor" opacity="0.62" />
          <rect x="0.7" y="2.7" width="0.28" height="1.1" fill="currentColor" opacity="0.62" />
          <rect x="3.02" y="2.7" width="0.28" height="1.1" fill="currentColor" opacity="0.62" />
        </>
      ) : null}
      {motif === "chemin" ? (
        <>
          <rect width="4" height="4" fill="currentColor" opacity="0.16" />
          <polygon points="1.5,0 2.5,0 3.2,4 0.8,4" fill="currentColor" opacity="0.74" />
        </>
      ) : null}
    </svg>
  )
}

const works: ArtworkGridWork[] = [
  { title: "Atelier sous le toit", media: <Toile motif="toit" /> },
  { title: "Fenêtre sur la cour", media: <Toile motif="cour" /> },
  { title: "Nuque et col bleu", media: <Toile motif="nuque" /> },
  { title: "Table après le repas", media: <Toile motif="table" /> },
  { title: "Chemin entre deux murs", media: <Toile motif="chemin" /> },
]

const meta = {
  title: "Sections/Grille d'œuvres",
  component: ArtworkGrid,
  args: {
    title: "Œuvres accrochées dans l'atelier",
    children:
      "Chaque titre reste sous l'image. Le bouton Agrandir ouvre l'œuvre, au clic ou au clavier.",
    works,
    variant: "mosaique",
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ArtworkGrid>

export default meta

type Story = StoryObj<typeof meta>

export const Mosaique: Story = {}

export const Reguliere: Story = {
  name: "Régulière",
  args: { variant: "reguliere" },
}
