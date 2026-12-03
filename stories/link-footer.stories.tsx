import type { Meta, StoryObj } from "@storybook/react-vite"

import { LinkFooter } from "../registry/atelier/sections/link-footer/link-footer"

const meta = {
  title: "Sections/Pied de liens",
  component: LinkFooter,
  args: {
    name: "Librairie des quais",
    detail: "Livres d'art et catalogues d'expositions, rue du port.",
    year: 2026,
    note: "Les horaires du samedi sont affichés en vitrine.",
    columns: [
      {
        title: "Rayons",
        links: [
          { label: "Catalogues", href: "#catalogues" },
          { label: "Essais", href: "#essais" },
          { label: "Revues", href: "#revues" },
        ],
      },
      {
        title: "La maison",
        links: [
          { label: "Adresse", href: "#adresse" },
          { label: "Écrire", href: "#ecrire" },
        ],
      },
      {
        title: "Lectures",
        links: [
          { label: "Le samedi", href: "#samedi" },
          { label: "Le club", href: "#club" },
        ],
      },
    ],
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof LinkFooter>

export default meta

type Story = StoryObj<typeof meta>

export const Colonne: Story = {
  name: "Colonne",
  args: { variant: "stacked" },
}

export const Rangee: Story = {
  name: "Rangée",
  args: { variant: "row" },
}
