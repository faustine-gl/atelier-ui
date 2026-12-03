import type { Meta, StoryObj } from "@storybook/react-vite"

import { NotFound } from "../registry/atelier/sections/not-found/not-found"
import { Button } from "../registry/atelier/ui/button/button"

const titre = "Cette adresse ne mène à aucune page"
const phrase =
  "Le chemin demandé n'ouvre rien dans l'atelier. Il a pu changer depuis le dernier passage."

const meta = {
  title: "Sections/Page introuvable",
  component: NotFound,
  args: {
    title: titre,
    children: phrase,
    variant: "colonne",
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof NotFound>

export default meta

type Story = StoryObj<typeof meta>

export const Colonne: Story = {
  name: "Colonne",
}

export const Centree: Story = {
  name: "Centrée",
  args: {
    variant: "centree",
  },
}

export const AvecLeRetour: Story = {
  name: "Avec le retour",
  args: {
    action: (
      <Button asChild>
        <a href="#accueil">Revenir à l'accueil de l'atelier</a>
      </Button>
    ),
  },
  render: (args) => (
    <div>
      <NotFound {...args} />
      <p id="accueil" className="p-atelier-4 text-text-muted">
        Accueil de l'atelier, atteint par le lien de la page.
      </p>
    </div>
  ),
}
