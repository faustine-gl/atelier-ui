import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  TiltedGallery,
  type TiltedGalleryWork,
} from "../registry/atelier/sections/tilted-gallery/tilted-gallery"

function Toile({ motif }: { motif: "cime" | "table" | "dos" | "champ" }) {
  return (
    <svg viewBox="0 0 3 4" aria-hidden="true" className="bg-surface text-accent">
      {motif === "cime" ? (
        <>
          <rect width="3" height="4" fill="currentColor" opacity="0.16" />
          <polygon points="0,4 1.5,1.15 3,4" fill="currentColor" opacity="0.74" />
        </>
      ) : null}
      {motif === "table" ? (
        <>
          <rect width="3" height="4" fill="currentColor" opacity="0.08" />
          <rect y="2.25" width="3" height="1.75" fill="currentColor" opacity="0.66" />
        </>
      ) : null}
      {motif === "dos" ? (
        <>
          <rect width="3" height="4" fill="currentColor" opacity="0.12" />
          <polygon points="0.4,4 3,0.9 3,4" fill="currentColor" opacity="0.7" />
        </>
      ) : null}
      {motif === "champ" ? (
        <>
          <rect width="3" height="4" fill="currentColor" opacity="0.1" />
          <rect y="2.45" width="3" height="0.55" fill="currentColor" opacity="0.56" />
          <rect y="3.15" width="3" height="0.85" fill="currentColor" opacity="0.76" />
        </>
      ) : null}
    </svg>
  )
}

const works: TiltedGalleryWork[] = [
  { title: "Cime après l'averse", detail: "Huile sur toile", media: <Toile motif="cime" /> },
  { title: "Table près de la fenêtre", detail: "Huile sur toile", media: <Toile motif="table" /> },
  { title: "Portrait de dos", detail: "Huile sur toile", media: <Toile motif="dos" /> },
  { title: "Champ sous un ciel bas", detail: "Huile sur toile", media: <Toile motif="champ" /> },
]

const meta = {
  title: "Sections/Galerie penchée",
  component: TiltedGallery,
  args: {
    title: "La galerie avance",
    children: "Les œuvres défilent, inclinées. Leurs titres restent dans la liste.",
    works,
    variant: "flux",
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof TiltedGallery>

export default meta

type Story = StoryObj<typeof meta>

export const EnMouvement: Story = {}

export const Posee: Story = {
  name: "Posée",
  args: { variant: "posee" },
}
