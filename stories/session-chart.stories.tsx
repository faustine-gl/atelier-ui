import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  SessionChart,
  type SessionPoint,
} from "../registry/atelier/sections/session-chart/session-chart"

const titre = "Durée des séances de la semaine"
const texte =
  "Chaque séance a un libellé et une durée. La courbe et le tableau disent la même chose."

const seances: SessionPoint[] = [
  { label: "Lundi", value: 38 }, // fictif
  { label: "Mardi", value: 46 }, // fictif
  { label: "Mercredi", value: 51 }, // fictif
  { label: "Jeudi", value: 44 }, // fictif
  { label: "Vendredi", value: 63 }, // fictif
  { label: "Samedi", value: 29 }, // fictif
]

const meta = {
  title: "Sections/Courbe de séances",
  component: SessionChart,
  args: {
    title: titre,
    description: texte,
    points: seances,
    unit: "minutes",
    valueHeading: "Durée",
    tableCaption: "Durées fictives, séance par séance",
    layout: "stacked",
    markers: "plain",
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof SessionChart>

export default meta

type Story = StoryObj<typeof meta>

export const Empilee: Story = {}

export const CoteACote: Story = {
  args: {
    layout: "split",
  },
}

export const AvecReperes: Story = {
  args: {
    markers: "marked",
  },
}

export const UneSeance: Story = {
  args: {
    title: "Séance isolée au carnet",
    description: "Une seule durée ne trace pas de courbe. Le tableau la garde.",
    points: [{ label: "Dimanche", value: 17 }], // fictif
    tableCaption: "Durée fictive de la séance isolée",
  },
}

export const SansSeance: Story = {
  args: {
    title: "Semaine sans séance notée",
    description: "Le tableau indique qu'il n'y a rien à lire.",
    points: [],
    tableCaption: "Durées fictives encore vides",
  },
}
