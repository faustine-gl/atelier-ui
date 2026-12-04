import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  CartSummary,
  type CartSummaryLine,
} from "../registry/atelier/sections/cart-summary/cart-summary"

const titre = "Pièces retenues dans le panier"

const texteLignes =
  "Chaque ligne garde le nom, le prix rédigé par la boutique et la quantité. Moins et Plus changent la quantité. Retirer enlève la ligne. Le total reste le texte fourni."

const texteRecapitulatif =
  "Les quantités sont affichées en texte. Retirer enlève encore une ligne. Le total est le texte que la boutique a rédigé."

const lignes: CartSummaryLine[] = [
  {
    id: "manteau-laine",
    name: "Manteau croisé en laine",
    price: "Prix fictif : cent vingt euros",
    quantity: 1,
  },
  {
    id: "chemise-officier",
    name: "Chemise à col officier",
    price: "Prix fictif : soixante-quatre euros",
    quantity: 2,
  },
  {
    id: "pantalon-pinces",
    name: "Pantalon à pinces",
    price: "Prix fictif : quatre-vingt-dix euros",
    quantity: 1,
  },
]

const lignesSansPrix: CartSummaryLine[] = lignes.map((ligne) => ({
  id: ligne.id,
  name: ligne.name,
  quantity: ligne.quantity,
}))

const totalFictif = "Total fictif : deux cent soixante-quatorze euros"

function PanierPilote({ lines, ...rest }: React.ComponentProps<typeof CartSummary>) {
  const [courantes, setCourantes] = React.useState(lines)
  const signature = lines.map((ligne) => `${ligne.id}:${ligne.quantity}`).join("|")

  React.useEffect(() => {
    setCourantes(lines)
  }, [signature, lines])

  return (
    <CartSummary
      {...rest}
      lines={courantes}
      onRemove={(id) => {
        setCourantes((actuelles) => actuelles.filter((ligne) => ligne.id !== id))
      }}
      onQuantityChange={(id, quantity) => {
        setCourantes((actuelles) =>
          actuelles.map((ligne) => (ligne.id === id ? { ...ligne, quantity } : ligne)),
        )
      }}
    />
  )
}

const meta = {
  title: "Sections/Panier",
  component: CartSummary,
  args: {
    title: titre,
    children: texteLignes,
    lines: lignes,
    total: totalFictif,
    variant: "lines",
  },
  parameters: {
    layout: "fullscreen",
  },
  render: (args) => <PanierPilote {...args} />,
} satisfies Meta<typeof CartSummary>

export default meta

type Story = StoryObj<typeof meta>

export const LignesDuPanier: Story = {}

export const Recapitulatif: Story = {
  args: {
    variant: "summary",
    children: texteRecapitulatif,
  },
}

export const SansTotal: Story = {
  args: {
    total: undefined,
    children:
      "La boutique n'a pas fourni de total. Les lignes restent, avec leur prix rédigé et leur quantité.",
  },
}

export const PrixOmis: Story = {
  args: {
    lines: lignesSansPrix,
    total: undefined,
    children:
      "Le prix est un texte du projet. Ici, la boutique n'en affiche pas. La quantité et le retrait restent.",
  },
}

export const UneSeuleLigne: Story = {
  args: {
    lines: [lignes[0]],
    total: "Total fictif : cent vingt euros",
    children: "Une seule pièce est dans le panier. Son nom et son prix restent lisibles.",
  },
}

export const PanierVide: Story = {
  args: {
    lines: [],
    total: undefined,
    children: "Le panier attend les pièces que la boutique voudra y déposer.",
  },
}
