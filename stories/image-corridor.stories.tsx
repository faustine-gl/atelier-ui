import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  ImageCorridor,
  type ImageCorridorWork,
} from "../registry/atelier/sections/image-corridor/image-corridor"

const titre = "Peintures accrochées dans l'atelier"
const texteGrille =
  "Chaque toile reste en place, avec son titre juste en dessous."
const texteCouloir =
  "Chaque toile est nommée dans la liste, avec son format."
const texteLiens = "Le titre de chaque toile mène à sa fiche, plus bas sur la page."

const peintures = [
  {
    id: "figure-debout",
    title: "Figure debout contre le mur d'atelier",
    detail: "Huile sur toile, format vertical",
    motif: "figure",
    fiche: "Figure debout contre le mur d'atelier, huile sur toile au format vertical.",
  },
  {
    id: "cime-verte",
    title: "Cime verte après l'averse",
    detail: "Huile sur toile, format paysage",
    motif: "cime",
    fiche: "Cime verte après l'averse, huile sur toile au format paysage.",
  },
  {
    id: "table-fenetre",
    title: "Table près de la fenêtre nord",
    detail: "Huile sur toile, format presque carré",
    motif: "table",
    fiche: "Table près de la fenêtre nord, huile sur toile au format presque carré.",
  },
  {
    id: "portrait-dos",
    title: "Portrait de dos à la lumière du matin",
    detail: "Huile sur toile, format vertical",
    motif: "dos",
    fiche: "Portrait de dos à la lumière du matin, huile sur toile au format vertical.",
  },
  {
    id: "champ-laboure",
    title: "Champ labouré sous un ciel bas",
    detail: "Huile sur toile, format paysage",
    motif: "champ",
    fiche: "Champ labouré sous un ciel bas, huile sur toile au format paysage.",
  },
] as const

function Toile({ motif }: { motif: (typeof peintures)[number]["motif"] }) {
  return (
    <svg
      viewBox="0 0 3 4"
      aria-hidden="true"
      focusable="false"
      className="block h-full w-full text-accent"
    >
      {motif === "figure" ? (
        <>
          <rect width="3" height="4" fill="currentColor" opacity="0.14" />
          <rect x="0.7" width="0.9" height="4" fill="currentColor" opacity="0.78" />
          <rect x="1.9" width="0.28" height="4" fill="currentColor" opacity="0.42" />
        </>
      ) : null}
      {motif === "cime" ? (
        <>
          <rect width="3" height="4" fill="currentColor" opacity="0.16" />
          <polygon points="0,4 1.5,1.15 3,4" fill="currentColor" opacity="0.74" />
        </>
      ) : null}
      {motif === "table" ? (
        <>
          <rect width="3" height="4" fill="currentColor" opacity="0.08" />
          <rect y="1.35" width="3" height="0.7" fill="currentColor" opacity="0.3" />
          <rect y="2.25" width="3" height="1.75" fill="currentColor" opacity="0.66" />
        </>
      ) : null}
      {motif === "dos" ? (
        <>
          <rect width="3" height="4" fill="currentColor" opacity="0.12" />
          <polygon points="0,0 2.2,0 0,3.1" fill="currentColor" opacity="0.24" />
          <polygon points="0.4,4 3,0.9 3,4" fill="currentColor" opacity="0.7" />
        </>
      ) : null}
      {motif === "champ" ? (
        <>
          <rect width="3" height="4" fill="currentColor" opacity="0.1" />
          <rect y="1.7" width="3" height="0.55" fill="currentColor" opacity="0.34" />
          <rect y="2.45" width="3" height="0.55" fill="currentColor" opacity="0.56" />
          <rect y="3.15" width="3" height="0.85" fill="currentColor" opacity="0.76" />
        </>
      ) : null}
    </svg>
  )
}

function oeuvres(avecLien: boolean): ImageCorridorWork[] {
  return peintures.map((peinture) => ({
    title: peinture.title,
    detail: peinture.detail,
    href: avecLien ? `#${peinture.id}` : undefined,
    media: <Toile motif={peinture.motif} />,
  }))
}

function Fiches() {
  return (
    <div className="flex max-w-prose flex-col gap-atelier-4 px-atelier-4 py-atelier-6 md:px-atelier-6">
      <h2 className="font-display text-atelier-lg text-text">Fiches des peintures</h2>
      <p className="text-text-muted">Chaque lien du couloir arrive ici.</p>
      {peintures.map((peinture) => (
        <p key={peinture.id} id={peinture.id} className="scroll-mt-atelier-6 text-text">
          {peinture.fiche}
        </p>
      ))}
    </div>
  )
}

const meta = {
  title: "Sections/Couloir d'images",
  component: ImageCorridor,
  args: {
    title: titre,
    children: texteCouloir,
    works: oeuvres(false),
    variant: "scroll",
  },
  argTypes: {
    works: { control: false },
    className: { control: false },
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof ImageCorridor>

export default meta

type Story = StoryObj<typeof meta>

export const CouloirEnMouvement: Story = {}

export const GrilleCalme: Story = {
  args: {
    variant: "grid",
    children: texteGrille,
  },
}

export const AvecDesLiens: Story = {
  args: {
    variant: "scroll",
    children: texteLiens,
    works: oeuvres(true),
  },
  render: (args) => (
    <div>
      <ImageCorridor {...args} />
      <Fiches />
    </div>
  ),
}
