import type { Meta, StoryObj } from "@storybook/react-vite"

import { ImmersiveOpening } from "../registry/atelier/sections/immersive-opening/immersive-opening"

function Toile() {
  return (
    <svg viewBox="0 0 3 4" aria-hidden="true" className="bg-surface text-accent">
      <rect width="3" height="4" fill="currentColor" opacity="0.16" />
      <polygon points="0,4 1.5,1.15 3,4" fill="currentColor" opacity="0.74" />
    </svg>
  )
}

const meta = {
  title: "Sections/Ouverture immersive",
  component: ImmersiveOpening,
  args: {
    title: "La salle s'ouvre",
    detail: "Une toile grandit pendant la descente. Le titre reste lisible.",
    media: <Toile />,
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ImmersiveOpening>

export default meta

type Story = StoryObj<typeof meta>

export const Galerie: Story = {}

export const AvecLaSuite: Story = {
  args: {
    children: (
      <p>
        La suite de la page est déjà dans le document. On y arrive en continuant de descendre, sans que le défilement soit retenu.
      </p>
    ),
  },
}
