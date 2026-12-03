import { useRef, useState, type ReactNode } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { CookieConsent } from "../registry/atelier/sections/cookie-consent/cookie-consent"

function MemoireVide({
  storageKey,
  children,
}: {
  storageKey: string
  children: ReactNode
}) {
  const pret = useRef(false)
  if (!pret.current && typeof window !== "undefined") {
    window.localStorage.removeItem(storageKey)
    pret.current = true
  }
  return children
}

const categories = [
  {
    id: "necessaires",
    name: "Nécessaires",
    description: "Connexion, sécurité, et mémoire de ce choix.",
    required: true,
  },
  {
    id: "mesure",
    name: "Mesure d'audience",
    description: "Pages consultées et usage des fonctions, regroupés.",
  },
  {
    id: "campagnes",
    name: "Campagnes",
    description: "Savoir quelle annonce a mené jusqu'à la page.",
  },
] as const

const meta = {
  title: "Sections/Consentement cookies",
  component: CookieConsent,
  args: {
    variant: "carte",
    title: "Ce site dépose des cookies",
    description:
      "Les cookies utiles au fonctionnement restent en place. La mesure de visite et les campagnes attendent votre choix.",
    policy: { href: "#note-cookies", label: "Lire la note sur les cookies" },
    categories,
    storageKey: "atelier-consentement-carte",
    open: true,
  },
  parameters: { layout: "padded" },
  decorators: [
    (Story, context) => (
      <MemoireVide storageKey={String(context.args.storageKey)}>
        <Story />
      </MemoireVide>
    ),
  ],
} satisfies Meta<typeof CookieConsent>

export default meta

type Story = StoryObj<typeof meta>

export const Carte: Story = {
  name: "Carte",
}

export const Bande: Story = {
  name: "Bande",
  args: {
    variant: "bande",
    storageKey: "atelier-consentement-bande",
  },
  parameters: { layout: "fullscreen" },
}

export const RevoirLeChoix: Story = {
  name: "Revoir le choix",
  args: {
    storageKey: "atelier-consentement-revoir",
  },
  render: function Revoir(args) {
    const [open, setOpen] = useState(true)
    const [resume, setResume] = useState("Aucun choix enregistré pour l'instant.")

    return (
      <div className="flex min-w-0 flex-col gap-atelier-4">
        <p className="font-body text-atelier-sm text-text">{resume}</p>
        <button
          type="button"
          className="inline-flex w-full items-center justify-center border border-border bg-surface px-atelier-4 py-atelier-2 font-body text-atelier-sm font-normal text-text rounded-control hover:bg-surface-muted sm:w-auto"
          onClick={() => setOpen(true)}
        >
          Revoir le choix sur les cookies
        </button>
        <CookieConsent
          {...args}
          open={open}
          onOpenChange={setOpen}
          onChoice={(choices) => {
            const mesure = choices.mesure ? "mesure acceptée" : "mesure refusée"
            const campagnes = choices.campagnes ? "campagnes acceptées" : "campagnes refusées"
            setResume(`Choix enregistré. ${mesure}, ${campagnes}.`)
          }}
        />
      </div>
    )
  },
}
