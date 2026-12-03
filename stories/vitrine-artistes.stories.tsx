import type { Meta, StoryObj } from "@storybook/react-vite"

import { FolderLookbook } from "../registry/atelier/sections/folder-lookbook/folder-lookbook"
import { ImageCorridor } from "../registry/atelier/sections/image-corridor/image-corridor"
import { RibbonOpening } from "../registry/atelier/sections/ribbon-opening/ribbon-opening"

// Photos d'emplacement, pas les œuvres d'un artiste.
// source = https://picsum.photos
function photo(seed: string, alt: string, shape: "toile" | "feuille") {
  const width = shape === "toile" ? 900 : 1200
  const height = shape === "toile" ? 1200 : 800
  return (
    <img
      alt={alt}
      src={`https://picsum.photos/seed/${seed}/${width}/${height}`}
    />
  )
}

const toiles = [
  {
    id: "mur",
    title: "Figure debout contre le mur d'atelier",
    detail: "Huile sur toile, format vertical",
    alt: "Photo d'emplacement pour la figure debout",
  },
  {
    id: "cime",
    title: "Cime verte après l'averse",
    detail: "Huile sur toile, format paysage",
    alt: "Photo d'emplacement pour la cime",
  },
  {
    id: "table",
    title: "Table près de la fenêtre nord",
    detail: "Huile sur toile, format presque carré",
    alt: "Photo d'emplacement pour la table",
  },
  {
    id: "dos",
    title: "Portrait de dos à la lumière du matin",
    detail: "Huile sur toile, format vertical",
    alt: "Photo d'emplacement pour le portrait de dos",
  },
  {
    id: "champ",
    title: "Champ labouré sous un ciel bas",
    detail: "Huile sur toile, format paysage",
    alt: "Photo d'emplacement pour le champ",
  },
  {
    id: "fenetre",
    title: "Croquis de la fenêtre",
    detail: "Huile sur toile, format vertical",
    alt: "Photo d'emplacement pour la fenêtre",
  },
] as const

function Vitrine() {
  return (
    <div data-theme="artistes" className="min-h-screen bg-surface text-text">
      <RibbonOpening
        name="Atelier du jeudi"
        disposition="cote"
        works={toiles.slice(0, 4).map((toile) => ({
          id: toile.id,
          title: toile.title,
          media: photo(toile.id, toile.alt, "toile"),
        }))}
      >
        Peintures au mur. La visite se fait le jeudi, sur rendez-vous.
      </RibbonOpening>
      <ImageCorridor
        title="Peintures accrochées"
        variant="grid"
        works={toiles.map((toile) => ({
          title: toile.title,
          detail: toile.detail,
          media: photo(toile.id, toile.alt, "toile"),
        }))}
      >
        Chaque toile reste en place, avec son titre juste en dessous.
      </ImageCorridor>
      <FolderLookbook
        title="Travaux sur papier"
        variant="eventail"
        defaultOpen
        works={[
          {
            title: "Cendre déposée sur papier vergé",
            media: photo("cendre", "Photo d'emplacement pour la feuille de cendre", "feuille"),
          },
          {
            title: "Trait du matin dans l'atelier nord",
            media: photo("trait", "Photo d'emplacement pour la feuille de trait", "feuille"),
          },
          {
            title: "Encre diluée le long des quais",
            media: photo("encre", "Photo d'emplacement pour la feuille d'encre", "feuille"),
          },
        ]}
      />
      <footer className="border-t border-border px-atelier-4 py-atelier-6 text-text-muted md:px-atelier-6">
        Atelier du jeudi. Visite l'après-midi, sur rendez-vous.
      </footer>
    </div>
  )
}

const meta = {
  title: "Stock/Site vitrine",
  component: Vitrine,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Vitrine>

export default meta

type Story = StoryObj<typeof meta>

export const Page: Story = {
  name: "Artistes",
}
