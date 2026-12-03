import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  FolderLookbook,
  type FolderLookbookWork,
} from "../registry/atelier/sections/folder-lookbook/folder-lookbook"

function Apercu({
  label,
  motif,
}: {
  label: string
  motif: "cendre" | "trait" | "encre" | "pli"
}) {
  return (
    <svg viewBox="0 0 8 5" role="img" aria-label={label} className="bg-surface text-accent">
      {motif === "cendre" ? (
        <>
          <rect width="8" height="5" fill="currentColor" opacity="0.08" />
          <circle cx="3.2" cy="2.6" r="1.4" fill="currentColor" opacity="0.35" />
          <circle cx="4.8" cy="2.2" r="1.1" fill="currentColor" opacity="0.55" />
        </>
      ) : null}
      {motif === "trait" ? (
        <>
          <rect width="8" height="5" fill="currentColor" opacity="0.06" />
          <path
            d="M1 3.4 H7 M1.4 1.6 L6.2 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.12"
          />
        </>
      ) : null}
      {motif === "encre" ? (
        <>
          <rect width="8" height="5" fill="currentColor" opacity="0.08" />
          <rect x="1" y="0.8" width="3.2" height="3.4" fill="currentColor" opacity="0.45" />
          <rect x="3.4" y="1.6" width="2.6" height="1.8" fill="currentColor" opacity="0.22" />
        </>
      ) : null}
      {motif === "pli" ? (
        <>
          <rect width="8" height="5" fill="currentColor" opacity="0.08" />
          <path d="M0.8 4.2 L4 0.8 L7.2 4.2 Z" fill="currentColor" opacity="0.28" />
          <path d="M2.2 4.2 L4 2.2 L5.8 4.2 Z" fill="currentColor" opacity="0.55" />
        </>
      ) : null}
    </svg>
  )
}

const titre = "Chemise des travaux sur papier"

const travaux: FolderLookbookWork[] = [
  {
    title: "Cendre déposée sur papier vergé",
    media: <Apercu motif="cendre" label="Aplat de cendre sur la feuille" />,
  },
  {
    title: "Trait du matin dans l'atelier nord",
    media: <Apercu motif="trait" label="Traits posés sur la feuille" />,
  },
  {
    title: "Encre diluée le long des quais",
    media: <Apercu motif="encre" label="Lavis d'encre en deux blocs" />,
  },
  {
    title: "Plis d'un drap posé au sol",
    media: <Apercu motif="pli" label="Deux plis superposés sur la feuille" />,
  },
]

const meta = {
  title: "Sections/Chemise de portfolio",
  component: FolderLookbook,
  args: {
    title: titre,
    works: travaux,
    variant: "empilee",
    defaultOpen: false,
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof FolderLookbook>

export default meta

type Story = StoryObj<typeof meta>

export const EmpileeFermee: Story = {
  name: "Empilée, chemise fermée",
}

export const EmpileeOuverte: Story = {
  name: "Empilée, chemise ouverte",
  args: {
    defaultOpen: true,
  },
}

export const EventailFerme: Story = {
  name: "Éventail, chemise fermée",
  args: {
    variant: "eventail",
  },
}

export const EventailOuvert: Story = {
  name: "Éventail, chemise ouverte",
  args: {
    variant: "eventail",
    defaultOpen: true,
  },
}
