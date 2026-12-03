import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "../registry/atelier/ui/button/button"
import { EditorialOpening } from "../registry/atelier/sections/editorial-opening/editorial-opening"

const titre = "Ouverture éditoriale de la page d'accueil"
const texte =
  "Le bandeau suit la couleur d'accent du thème. Le titre traverse la largeur, le visuel se place à côté du texte, et la page reste lisible sans animation."
const texteColonne =
  "La colonne suit la couleur d'accent du thème. Le titre reste sur le fond de la page, et le visuel se place dans cette colonne."

const entrees = [
  {
    title: "Texte placé en ouverture",
    detail: "À lire avant le reste de la page",
  },
  {
    title: "Série en cours de maquette",
    detail: "Ordre des planches fixé",
  },
  {
    title: "Aller à la suite de la page",
    detail: "Le lien reste dans la même page",
    href: "#suite-de-la-page",
  },
]

function Visuel() {
  return (
    <svg
      viewBox="0 0 4 5"
      role="img"
      aria-label="Emplacement du visuel transmis par le projet"
      className="bg-surface text-accent"
    >
      <rect width="4" height="5" fill="currentColor" opacity="0.15" />
      <rect x="0.35" y="0.35" width="3.3" height="4.3" fill="none" stroke="currentColor" strokeWidth="0.06" />
    </svg>
  )
}

function Suite() {
  return (
    <p id="suite-de-la-page" className="p-atelier-4 text-text-muted">
      Suite de la page, visible sans animation.
    </p>
  )
}

const meta = {
  title: "Sections/Ouverture éditoriale",
  component: EditorialOpening,
  args: {
    title: titre,
    children: texte,
    variant: "band",
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof EditorialOpening>

export default meta

type Story = StoryObj<typeof meta>

export const VarianteBandeau: Story = {}

export const VarianteColonne: Story = {
  args: {
    variant: "column",
    children: texteColonne,
  },
}

export const BandeauAvecVisuel: Story = {
  args: {
    media: <Visuel />,
  },
}

export const ColonneAvecVisuel: Story = {
  args: {
    variant: "column",
    children: texteColonne,
    media: <Visuel />,
  },
}

export const AvecDesEntrees: Story = {
  args: {
    media: <Visuel />,
    entries: entrees,
  },
  render: (args) => (
    <div>
      <EditorialOpening {...args} />
      <Suite />
    </div>
  ),
}

export const AvecUnLien: Story = {
  args: {
    media: <Visuel />,
    action: (
      <Button asChild variant="secondary">
        <a href="#suite-de-la-page">Lire la suite de la page</a>
      </Button>
    ),
  },
  render: (args) => (
    <div>
      <EditorialOpening {...args} />
      <Suite />
    </div>
  ),
}
