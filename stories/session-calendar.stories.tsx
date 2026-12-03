import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  SessionCalendar,
  type SessionCalendarSession,
} from "../registry/atelier/sections/session-calendar/session-calendar"

const titre = "Séances de la semaine au club"

const jours = [
  "lundi",
  "mardi",
  "mercredi",
  "jeudi",
  "vendredi",
  "samedi",
  "dimanche",
] as const

const texteGrille =
  "Les séances de la semaine sont posées sur leur jour. Le jour marqué est nommé, et son nom reprend l'accent. À l'étroit, les jours s'empilent. Au large, ils forment la grille."

const texteListe =
  "La même semaine se lit en liste. Le nom du jour reste à côté de ses séances dès que la largeur le permet, et au-dessus quand l'écran est étroit."

const seances: SessionCalendarSession[] = [
  { id: "canal", day: "lundi", title: "Footing le long du canal" },
  { id: "sol", day: "mardi", title: "Renforcement au sol" },
  { id: "cotes", day: "jeudi", title: "Montées sur la côte du parc" },
  { id: "bassin", day: "vendredi", title: "Nage en bassin couvert" },
  { id: "groupe", day: "samedi", title: "Sortie longue en groupe" },
  { id: "etirements", day: "samedi", title: "Étirements au gymnase" },
  { id: "berge", day: "dimanche", title: "Marche au bord de l'eau" },
]

const meta = {
  title: "Sections/Calendrier de séances",
  component: SessionCalendar,
  args: {
    title: titre,
    children: texteGrille,
    sessions: seances,
    days: [...jours],
    markedDay: "jeudi",
    variant: "grid",
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof SessionCalendar>

export default meta

type Story = StoryObj<typeof meta>

export const GrilleDeLaSemaine: Story = {}

export const ListeDeLaSemaine: Story = {
  args: {
    variant: "list",
    children: texteListe,
  },
}

export const JourSansSeance: Story = {
  args: {
    children:
      "Mercredi ne porte aucune séance. Le jour reste visible, avec la phrase qui le dit, pour que la semaine ne perde pas un créneau.",
  },
}

export const UneSeuleSeance: Story = {
  args: {
    sessions: [seances[0]],
    markedDay: "lundi",
    children: "Une seule séance est inscrite. Les autres jours de la semaine restent affichés.",
  },
}

export const SemaineVide: Story = {
  args: {
    sessions: [],
    markedDay: undefined,
    children: "La semaine est préparée, aucune séance n'y est encore inscrite.",
  },
}

export const SansJourPasse: Story = {
  args: {
    days: [],
    markedDay: undefined,
    sessions: [],
    children: "Sans jour et sans séance, le calendrier le dit en une phrase.",
  },
}
