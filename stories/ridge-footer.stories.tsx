import type { Meta, StoryObj } from "@storybook/react-vite"

import { RidgeFooter } from "../registry/atelier/sections/ridge-footer/ridge-footer"

const meta = {
  title: "Sections/Pied de crêtes",
  component: RidgeFooter,
  args: {
    name: "Atelier du jeudi",
    detail: "Peintures au mur. Visite l'après-midi, sur rendez-vous.",
    columns: [
      {
        title: "Salles",
        links: [
          { label: "Peintures", href: "#peintures" },
          { label: "Travaux sur papier", href: "#papiers" },
        ],
      },
      {
        title: "Visite",
        links: [
          { label: "Horaires", href: "#horaires" },
          { label: "Le jeudi", href: "#jeudi" },
        ],
      },
      {
        title: "Atelier",
        links: [
          { label: "La salle", href: "#salle" },
          { label: "Écrire", href: "#ecrire" },
        ],
      },
    ],
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof RidgeFooter>

export default meta

type Story = StoryObj<typeof meta>

export const Cretes: Story = {
  name: "Crêtes",
}
