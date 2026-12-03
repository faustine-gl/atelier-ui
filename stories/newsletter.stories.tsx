import type { Meta, StoryObj } from "@storybook/react-vite"

import { Newsletter } from "../registry/atelier/sections/newsletter/newsletter"

const titre = "Recevoir les dates des prochaines salles"
const texte =
  "Indiquez une adresse pour suivre les accrochages. Le formulaire garde l'adresse dans la page et n'envoie rien."

const meta = {
  title: "Sections/Inscription courriel",
  component: Newsletter,
  args: {
    title: titre,
    description: texte,
    variant: "band",
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Newsletter>

export default meta

type Story = StoryObj<typeof meta>

export const VarianteBande: Story = {}

export const VarianteEncadree: Story = {
  args: {
    variant: "framed",
    title: "Suivre les parutions de l'atelier",
    description:
      "Une adresse suffit pour être prévenu des parutions. L'inscription se note ici, sans départ de message.",
  },
}

export const SansMention: Story = {
  args: {
    note: null,
    description:
      "Le titre et le champ tiennent seuls. La mention sous le bouton est absente de cette variante.",
  },
}
