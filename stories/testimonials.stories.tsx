import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Testimonials,
  type TestimonialQuote,
} from "../registry/atelier/sections/testimonials/testimonials"

const titre = "Ce que disent les personnes passées à l'atelier"

const texte =
  "Citations fictives, rédigées pour la démonstration. Le bandeau les fait défiler une à une. Au clavier, les flèches horizontales changent de citation. Début et Fin vont aux bouts du bandeau."

const textePile =
  "Citations fictives, rédigées pour la démonstration. La pile les montre toutes, les unes sous les autres, sans bandeau horizontal."

const citations: TestimonialQuote[] = [
  {
    text: "Le papier bouffant tient l'encre au dos de la gravure. Je repars avec la planche sèche, prête à encadrer.",
    name: "Léa Morel",
    role: "Graveuse invitée à l'atelier",
  },
  {
    text: "Le contre-jour de la salle du fond rend les photos lisibles, sans reflet sur le verre. J'ai comparé les deux tirages côte à côte.",
    name: "Marc Elbaz",
    role: "Visiteur de l'exposition",
  },
  {
    text: "La reliure reste souple après plusieurs lectures. Le cahier de notes d'atelier tient dans le sac sans se corner.",
    name: "Inès Khelifi",
    role: "Éditrice du cahier",
  },
  {
    text: "L'accrochage laisse de l'air entre les cadres. On suit la série sans se coller au mur d'en face.",
    name: "Pauline Renaud",
    role: "Responsable de la salle",
  },
]

const meta = {
  title: "Sections/Témoignages",
  component: Testimonials,
  args: {
    title: titre,
    children: texte,
    quotes: citations,
    variant: "rail",
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Testimonials>

export default meta

type Story = StoryObj<typeof meta>

export const VarianteBandeau: Story = {}

export const VariantePile: Story = {
  args: {
    variant: "stack",
    children: textePile,
  },
}

export const BandeauSansCitation: Story = {
  args: {
    quotes: [],
    children: "Le bandeau attend les citations du projet. Tant qu'il n'y en a pas, la page le dit.",
  },
}
