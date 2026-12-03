import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "../registry/atelier/ui/button/button"
import { Hero } from "../registry/atelier/sections/hero/hero"

const titre = "Ouverture du site vitrine"
const texte =
  "Le panneau reprend la couleur d'accent du thème. Le texte de la page reste lisible sans animation."

function Visuel() {
  return (
    <svg viewBox="0 0 4 3" role="img" aria-label="Emplacement du visuel du projet" className="bg-surface text-accent">
      <rect width="4" height="3" fill="currentColor" opacity="0.15" />
      <rect x="0.4" y="0.4" width="3.2" height="2.2" fill="none" stroke="currentColor" strokeWidth="0.08" />
    </svg>
  )
}

const meta = {
  title: "Sections/Ouverture",
  component: Hero,
  args: {
    title: titre,
    children: texte,
    variant: "editorial",
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Hero>

export default meta

type Story = StoryObj<typeof meta>

export const VarianteEditoriale: Story = {}

export const VarianteAvecVisuel: Story = {
  args: {
    variant: "media",
    media: <Visuel />,
  },
}

export const AvecUnLien: Story = {
  args: {
    variant: "media",
    media: <Visuel />,
    action: (
      <Button asChild variant="secondary">
        <a href="#projets-du-studio">Voir les projets du studio</a>
      </Button>
    ),
  },
  render: (args) => (
    <div>
      <Hero {...args} />
      <p id="projets-du-studio" className="p-atelier-4 text-text-muted">
        Liste des projets, visible sans défilement animé.
      </p>
    </div>
  ),
}
