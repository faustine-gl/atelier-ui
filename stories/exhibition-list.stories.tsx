import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  ExhibitionList,
  type ExhibitionListRow,
} from "../registry/atelier/sections/exhibition-list/exhibition-list"

const titre = "Expositions annoncées à l'atelier"

const legende =
  "Programme affiché dans le hall. Les dates sont celles rédigées par la salle."

const expositions: ExhibitionListRow[] = [
  {
    id: "peintures-mur",
    title: "Peintures posées au mur",
    place: "Salle du jeudi",
    dates: "mars à juin",
  },
  {
    id: "papiers-verge",
    title: "Travaux sur papier vergé",
    place: "Cabinet du fond",
    dates: "septembre à novembre",
  },
  {
    id: "dessins-modele",
    title: "Dessins d'après le modèle",
    place: "Verrière",
    dates: "janvier à février",
  },
  {
    id: "gravures-reserve",
    title: "Gravures sorties de la réserve",
    place: "Cour couverte",
    dates: "avril à mai",
  },
]

const meta = {
  title: "Sections/Liste d'expositions",
  component: ExhibitionList,
  args: {
    title: titre,
    caption: legende,
    rows: expositions,
    variant: "filets",
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ExhibitionList>

export default meta

type Story = StoryObj<typeof meta>

export const Filets: Story = {}

export const Bandes: Story = {
  args: {
    variant: "bandes",
  },
}

export const LibellesDuProjet: Story = {
  name: "Libellés du projet",
  args: {
    columns: {
      title: "Intitulé",
      place: "Endroit",
      dates: "Période",
    },
  },
}

export const BlocsEtroits: Story = {
  name: "Blocs étroits",
  decorators: [
    (Story) => (
      <div className="max-w-[22.5rem]">
        <Story />
      </div>
    ),
  ],
}

export const UneSeuleExposition: Story = {
  args: {
    rows: [expositions[0]],
    caption: "Une seule exposition est annoncée. Son titre, son lieu et ses dates restent lisibles.",
  },
}

export const ListeVide: Story = {
  args: {
    rows: [],
    caption: "La salle n'a pas encore remis de programme.",
  },
}
