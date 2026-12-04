import type { Meta, StoryObj } from "@storybook/react-vite"

import { SiteHeader } from "../registry/atelier/sections/site-header/site-header"

const liens = [
  { label: "Salles", href: "#salles" },
  { label: "Horaires", href: "#horaires" },
  { label: "Atelier", href: "#atelier" },
]

const langues = [
  { code: "fr", label: "Français" },
  { code: "en", label: "Anglais" },
]

const meta = {
  title: "Sections/En-tête",
  component: SiteHeader,
  args: {
    name: "Galerie du quai",
    homeHref: "#galerie",
    links: liens,
    activeHref: "#salles",
    action: { label: "Prendre rendez-vous", href: "#rendez-vous" },
    locales: langues,
    defaultLocale: "fr",
  },
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <div className="min-h-screen bg-surface">
      <SiteHeader {...args} />
      <main className="mx-auto max-w-6xl px-atelier-4 py-atelier-6">
        <h1 className="font-display text-atelier-lg text-text">Salle des peintures</h1>
        <p className="mt-atelier-3 max-w-prose font-body text-text">
          Visite l'après-midi, sur rendez-vous. Les toiles de la saison restent au mur.
        </p>
        <p id="salles" className="mt-atelier-4 font-body text-text-muted">
          Trois salles ouvrent sur le quai. La première montre les peintures.
        </p>
        <p id="horaires" className="mt-atelier-3 font-body text-text-muted">
          Ouvert du mardi au samedi, l'après-midi.
        </p>
        <p id="atelier" className="mt-atelier-3 font-body text-text-muted">
          L'atelier se visite après les salles, avec la personne qui tient le lieu.
        </p>
        <p id="rendez-vous" className="mt-atelier-3 font-body text-text-muted">
          Écrire à la galerie pour fixer l'heure de la visite.
        </p>
      </main>
    </div>
  ),
} satisfies Meta<typeof SiteHeader>

export default meta

type Story = StoryObj<typeof meta>

export const Bande: Story = {
  name: "Bande",
}

export const Flottant: Story = {
  name: "Flottant",
  args: {
    variant: "flottant",
    activeHref: "#horaires",
  },
}
