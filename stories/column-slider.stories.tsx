import type { Meta, StoryObj } from "@storybook/react-vite"

import { ColumnSlider } from "../registry/atelier/sections/column-slider/column-slider"

function Toile({ motif }: { motif: "cime" | "table" | "dos" }) {
  return (
    <svg viewBox="0 0 3 4" aria-hidden="true" className="bg-surface text-accent">
      <rect width="3" height="4" fill="currentColor" opacity="0.12" />
      {motif === "cime" ? <polygon points="0,4 1.5,1 3,4" fill="currentColor" opacity="0.72" /> : null}
      {motif === "table" ? <rect y="2.2" width="3" height="1.8" fill="currentColor" opacity="0.66" /> : null}
      {motif === "dos" ? <polygon points="0.5,4 3,1 3,4" fill="currentColor" opacity="0.7" /> : null}
    </svg>
  )
}

const meta = {
  title: "Sections/Slider en colonnes",
  component: ColumnSlider,
  args: {
    title: "Trois toiles à la fois",
    children: "Les flèches verticales passent au groupe suivant. Le titre reste lisible.",
    works: [
      { title: "Cime après l'averse", detail: "Huile sur toile", media: <Toile motif="cime" /> },
      { title: "Table près de la fenêtre", detail: "Huile sur toile", media: <Toile motif="table" /> },
      { title: "Portrait de dos", detail: "Huile sur toile", media: <Toile motif="dos" /> },
      { title: "Champ sous un ciel bas", detail: "Huile sur toile", media: <Toile motif="cime" /> },
    ],
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ColumnSlider>

export default meta

type Story = StoryObj<typeof meta>

export const Salle: Story = {}
