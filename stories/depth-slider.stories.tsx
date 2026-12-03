import type { Meta, StoryObj } from "@storybook/react-vite"

import { DepthSlider } from "../registry/atelier/sections/depth-slider/depth-slider"

function Toile() {
  return (
    <svg viewBox="0 0 3 4" aria-hidden="true" className="bg-surface text-accent">
      <rect width="3" height="4" fill="currentColor" opacity="0.14" />
      <polygon points="0,4 1.5,1.2 3,4" fill="currentColor" opacity="0.72" />
    </svg>
  )
}

const meta = {
  title: "Sections/Slider en profondeur",
  component: DepthSlider,
  args: {
    title: "Entrer dans la série",
    children: "L'œuvre retenue est devant. Les flèches du clavier changent de place.",
    works: [
      { title: "Cime après l'averse", detail: "Huile sur toile", media: <Toile /> },
      { title: "Table près de la fenêtre", detail: "Huile sur toile", media: <Toile /> },
      { title: "Portrait de dos", detail: "Huile sur toile", media: <Toile /> },
    ],
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof DepthSlider>

export default meta

type Story = StoryObj<typeof meta>

export const Salle: Story = {}
