import type { Meta, StoryObj } from "@storybook/react-vite"

import { ArtworkViewer } from "../registry/atelier/sections/artwork-viewer/artwork-viewer"

const titre = "Fenêtre ouverte sur la cour"
const legende =
  "Huile sur toile peinte dans l'atelier nord, lumière de fin d'après-midi."

function Toile() {
  return (
    <svg
      viewBox="0 0 4 5"
      role="img"
      aria-label="Fenêtre ouverte sur la cour, cadre et cour en aplat"
      className="bg-surface-muted text-accent"
    >
      <rect width="4" height="5" fill="currentColor" opacity="0.1" />
      <rect x="0.4" y="0.35" width="3.2" height="2.15" fill="currentColor" opacity="0.28" />
      <rect x="1.9" y="0.35" width="0.14" height="2.15" fill="currentColor" opacity="0.72" />
      <rect x="0.4" y="2.7" width="3.2" height="1.9" fill="currentColor" opacity="0.62" />
    </svg>
  )
}

const meta = {
  title: "Sections/Visionneuse d'œuvre",
  component: ArtworkViewer,
  args: {
    title: titre,
    caption: legende,
    media: <Toile />,
    variant: "stacked",
  },
  argTypes: {
    media: { control: false },
    className: { control: false },
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof ArtworkViewer>

export default meta

type Story = StoryObj<typeof meta>

export const OeuvreEmpilee: Story = {
  name: "Œuvre empilée",
}

export const LegendeACote: Story = {
  name: "Légende à côté",
  args: {
    variant: "beside",
  },
}

export const OeuvreAgrandie: Story = {
  name: "Œuvre agrandie",
  args: {
    defaultOpen: true,
  },
}
