import type { Meta, StoryObj } from "@storybook/react-vite"

import { HorizontalGallery } from "../registry/atelier/sections/horizontal-gallery/horizontal-gallery"

function Toile({ motif }: { motif: "cime" | "table" | "dos" }) {
  return (
    <svg viewBox="0 0 4 5" aria-hidden="true" className="bg-surface text-accent">
      <rect width="4" height="5" fill="currentColor" opacity="0.12" />
      {motif === "cime" ? <polygon points="0,5 2,1 4,5" fill="currentColor" opacity="0.7" /> : null}
      {motif === "table" ? <rect y="3" width="4" height="2" fill="currentColor" opacity="0.66" /> : null}
      {motif === "dos" ? <polygon points="0.4,5 4,1 4,5" fill="currentColor" opacity="0.7" /> : null}
    </svg>
  )
}

const meta = {
  title: "Sections/Galerie horizontale",
  component: HorizontalGallery,
  args: {
    title: "Cadres de la salle",
    children: "On fait défiler la rangée. Chaque cadre reste carré, avec son titre.",
    works: [
      { title: "Cime après l'averse", detail: "Huile sur toile", format: "portrait", media: <Toile motif="cime" /> },
      { title: "Table près de la fenêtre", detail: "Huile sur toile", format: "paysage", media: <Toile motif="table" /> },
      { title: "Portrait de dos", detail: "Huile sur toile", format: "grand", media: <Toile motif="dos" /> },
      { title: "Champ sous un ciel bas", detail: "Huile sur toile", format: "portrait", media: <Toile motif="cime" /> },
    ],
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof HorizontalGallery>

export default meta

type Story = StoryObj<typeof meta>

export const Bande: Story = {}
