import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  StatsBand,
  type StatsBandMark,
} from "../registry/atelier/sections/stats-band/stats-band"

const titre = "Repères de la séance du matin"

const texte =
  "La bande reprend la durée, l'allure, la distance et le dénivelé tels que le tableau de bord les a déjà rédigés. Rien n'est recalculé ici."

const reperes: StatsBandMark[] = [
  {
    id: "duree",
    label: "Durée de la séance",
    value: "42 min, fictif",
  },
  {
    id: "allure",
    label: "Allure moyenne",
    value: "5 min 12 s au kilomètre, fictif",
  },
  {
    id: "distance",
    label: "Distance parcourue",
    value: "8,4 km, fictif",
  },
  {
    id: "denivele",
    label: "Dénivelé positif",
    value: "186 m, fictif",
  },
]

const reperesPrecises: StatsBandMark[] = [
  {
    id: "duree",
    label: "Durée de la séance",
    value: "42 min, fictif",
    note: "Du départ à l'arrivée, sans pause retirée",
  },
  {
    id: "allure",
    label: "Allure moyenne",
    value: "5 min 12 s au kilomètre, fictif",
    note: "Allure lue sur l'ensemble de la séance",
  },
  {
    id: "distance",
    label: "Distance parcourue",
    value: "8,4 km, fictif",
    note: "Trace du parcours du matin",
  },
  {
    id: "denivele",
    label: "Dénivelé positif",
    value: "186 m, fictif",
    note: "Montée cumulée de la séance",
  },
]

const meta = {
  title: "Sections/Bande de repères",
  component: StatsBand,
  args: {
    title: titre,
    children: texte,
    marks: reperes,
    layout: "plain",
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof StatsBand>

export default meta

type Story = StoryObj<typeof meta>

export const EnLigne: Story = {}

export const EnGrille: Story = {
  args: {
    layout: "grid",
    children:
      "Les mêmes repères de la séance, posés dans une grille à filets. L'allure, la durée, la distance et le dénivelé restent des textes fournis par le tableau de bord.",
  },
}

export const AvecPrecision: Story = {
  args: {
    marks: reperesPrecises,
    children:
      "Chaque repère garde sa précision sous la valeur. La phrase est dans la page, sans attendre un survol.",
  },
}

export const DeuxReperes: Story = {
  args: {
    marks: [reperes[0], reperes[1]],
    children:
      "La séance n'affiche que la durée et l'allure. Les deux textes restent lisibles quand la bande se replie.",
  },
}

export const BandeVide: Story = {
  args: {
    marks: [],
    children: "Le tableau de bord n'a pas encore de repère à poser pour cette séance.",
  },
}
