import type { Meta, StoryObj } from "@storybook/react-vite"

import { EditorialOpening } from "../registry/atelier/sections/editorial-opening/editorial-opening"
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
    title: "Figure debout",
    detail: "Huile sur toile",
    alt: "Photo d'emplacement pour la figure debout",
  },
  {
    id: "cime",
    title: "Cime après l'averse",
    detail: "Huile sur toile",
    alt: "Photo d'emplacement pour la cime",
  },
  {
    id: "table",
    title: "Table près de la fenêtre",
    detail: "Huile sur toile",
    alt: "Photo d'emplacement pour la table",
  },
  {
    id: "dos",
    title: "Portrait de dos",
    detail: "Huile sur toile",
    alt: "Photo d'emplacement pour le portrait de dos",
  },
  {
    id: "champ",
    title: "Champ sous un ciel bas",
    detail: "Huile sur toile",
    alt: "Photo d'emplacement pour le champ",
  },
  {
    id: "fenetre",
    title: "Croquis de la fenêtre",
    detail: "Huile sur toile",
    alt: "Photo d'emplacement pour la fenêtre",
  },
] as const

const ruban = [
  "min-h-svh",
  "[&_h1]:!max-w-[7ch]",
  "[&_h1]:!text-[clamp(4.5rem,13vw,8.5rem)]",
  "[&_h1]:!leading-[0.8]",
  "[&_ul]:!items-end",
  "[&_ul]:!border-b-0",
  "[&_li]:!w-64",
  "md:[&_li]:!w-80",
].join(" ")

const couloir = [
  "bg-[#3c3c3c]",
  "[--color-surface:#3c3c3c]",
  "[--color-surface-muted:#2a2a2a]",
  "[--color-text:#f4f0ec]",
  "[--color-text-muted:#c9c3bb]",
  "[--color-border:#5a5a5a]",
  "[--color-accent:#f4f0ec]",
  "[--color-accent-text:#141414]",
  "[--radius-control:0.35rem]",
].join(" ")

const nom = [
  "[&_h1]:!max-w-none",
  "[&_h1]:!text-[clamp(4.25rem,12vw,8rem)]",
  "[&_h1]:!leading-[0.78]",
  "[&_h1]:!text-[#fc482c]",
  "[&_.bg-accent]:!bg-transparent",
].join(" ")

function Vitrine() {
  return (
    <div data-theme="artistes" className="bg-[#f4f0ec] text-[#141414]">
      <RibbonOpening
        className={ruban}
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

      <div className={couloir}>
        <ImageCorridor
          className="[&_header]:!max-w-none [&_h2]:!text-[clamp(3rem,8vw,5.5rem)] [&_h2]:!leading-[0.85]"
          title="Les toiles avancent"
          variant="scroll"
          pauseLabel="Pause du couloir"
          works={toiles.map((toile) => ({
            title: toile.title,
            detail: toile.detail,
            media: photo(`${toile.id}-couloir`, toile.alt, "toile"),
          }))}
        >
          Le couloir défile. La liste en dessous reste en place.
        </ImageCorridor>
      </div>

      <EditorialOpening
        className={nom}
        title="Atelier du jeudi"
        variant="column"
        media={photo("portrait", "Photo d'emplacement à côté du nom", "toile")}
        entries={[
          { title: "Série en cours", detail: "Six toiles au mur" },
          { title: "Visite", detail: "Jeudi, l'après-midi" },
          { title: "Sur rendez-vous", detail: "Le nom reste lisible dès l'arrivée" },
        ]}
      >
        Le nom occupe la page. Le texte reste à côté du visuel.
      </EditorialOpening>

      <div className="bg-[#181818]">
        <FolderLookbook
          className="!bg-transparent"
          title="Travaux sur papier"
          variant="eventail"
          defaultOpen
          works={[
            {
              title: "Cendre sur papier vergé",
              media: photo("cendre", "Photo d'emplacement pour la feuille de cendre", "feuille"),
            },
            {
              title: "Trait du matin",
              media: photo("trait", "Photo d'emplacement pour la feuille de trait", "feuille"),
            },
            {
              title: "Encre le long des quais",
              media: photo("encre", "Photo d'emplacement pour la feuille d'encre", "feuille"),
            },
          ]}
        />
      </div>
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
