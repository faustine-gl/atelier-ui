import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  ProductRail,
  type ProductRailProduct,
} from "../registry/atelier/sections/product-rail/product-rail"

type Forme = "manteau" | "chemise" | "pantalon" | "pull" | "robe"

function Emplacement({ forme }: { forme: Forme }) {
  return (
    <svg
      viewBox="0 0 4 4"
      aria-hidden="true"
      className="h-auto w-full rounded-control bg-surface text-accent"
    >
      <rect width="4" height="4" fill="currentColor" opacity="0.12" />
      {forme === "manteau" ? (
        <path
          d="M0.5 1.2 L1.4 0.7 H2.6 L3.5 1.2 L3.3 3.5 H0.7 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.08"
        />
      ) : null}
      {forme === "chemise" ? (
        <path
          d="M1.4 0.6 L2 1.1 L2.6 0.6 M1.2 1.2 H2.8 L3 3.5 H1 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.08"
        />
      ) : null}
      {forme === "pantalon" ? (
        <path
          d="M1.2 0.8 H1.9 L2 3.5 H1.3 Z M2.1 0.8 H2.8 L2.7 3.5 H2 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.08"
        />
      ) : null}
      {forme === "pull" ? (
        <path
          d="M0.6 1.3 L1.3 0.8 H2.7 L3.4 1.3 L3 2 H2.7 V3.5 H1.3 V2 H1 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.08"
        />
      ) : null}
      {forme === "robe" ? (
        <path
          d="M1.5 0.7 H2.5 L3.2 3.5 H0.8 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.08"
        />
      ) : null}
    </svg>
  )
}

const titre = "Pièces de la boutique sur le rail"

const texteEssayage =
  "La pièce retenue est affichée en grand, pour s'y projeter. Les autres restent sur le rail, avec leur nom. Au clavier, les flèches horizontales changent de pièce. Début et Fin vont aux bouts du rail."

const texteParcours =
  "Chaque pièce garde son nom lisible pendant le parcours. Au clavier, les flèches horizontales changent de pièce. Début et Fin vont aux bouts du rail."

const pieces: ProductRailProduct[] = [
  {
    id: "manteau-laine",
    name: "Manteau croisé en laine",
    price: "Prix fictif : cent vingt euros",
    media: <Emplacement forme="manteau" />,
  },
  {
    id: "chemise-officier",
    name: "Chemise à col officier",
    price: "Prix fictif : soixante-quatre euros",
    media: <Emplacement forme="chemise" />,
  },
  {
    id: "pantalon-pinces",
    name: "Pantalon à pinces",
    price: "Prix fictif : quatre-vingt-dix euros",
    media: <Emplacement forme="pantalon" />,
  },
  {
    id: "pull-col-rond",
    name: "Pull à col rond",
    price: "Prix fictif : cinquante-huit euros",
    media: <Emplacement forme="pull" />,
  },
  {
    id: "robe-toile",
    name: "Robe droite en toile",
    price: "Prix fictif : cent quarante euros",
    media: <Emplacement forme="robe" />,
  },
]

const piecesSansPrix: ProductRailProduct[] = pieces.map((piece) => ({
  id: piece.id,
  name: piece.name,
  media: piece.media,
}))

const meta = {
  title: "Sections/Rail de produits",
  component: ProductRail,
  args: {
    title: titre,
    children: texteEssayage,
    products: pieces,
    variant: "fitting",
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof ProductRail>

export default meta

type Story = StoryObj<typeof meta>

export const EssayageEnGrand: Story = {}

export const ParcoursDuRail: Story = {
  args: {
    variant: "browse",
    children: texteParcours,
  },
}

export const PrixOmis: Story = {
  args: {
    products: piecesSansPrix,
    children:
      "Le prix est un texte du projet. Ici, la boutique n'en affiche pas. La pièce retenue reste en grand, pour s'y projeter.",
  },
}

export const UneSeulePiece: Story = {
  args: {
    products: [pieces[0]],
    children: "Une seule pièce est posée sur le rail. Son nom reste lisible.",
  },
}

export const RailVide: Story = {
  args: {
    products: [],
    children: "Le rail attend les pièces que la boutique voudra y poser.",
  },
}
