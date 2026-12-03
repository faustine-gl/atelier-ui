import type { Meta, StoryObj } from "@storybook/react-vite"

import { ContactForm } from "../registry/atelier/sections/contact-form/contact-form"

const titre = "Écrire à l'atelier du jeudi"

const intro =
  "Laissez un nom et un message pour la visite de l'après-midi. Le texte reste dans le navigateur, sur cette page."

const nom = "Camille Laurent"

const message = "Je passe jeudi après-midi pour voir les peintures au mur."

const meta = {
  title: "Sections/Formulaire de contact",
  component: ContactForm,
  args: {
    title: titre,
    children: intro,
    variant: "columns",
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof ContactForm>

export default meta

type Story = StoryObj<typeof meta>

export const Colonnes: Story = {
  name: "Colonnes",
}

export const Empile: Story = {
  name: "Empilé",
  args: {
    variant: "stacked",
  },
}

export const EnCours: Story = {
  name: "En cours",
  args: {
    status: "pending",
    defaultName: nom,
    defaultMessage: message,
  },
}

export const Envoye: Story = {
  name: "Envoyé",
  args: {
    status: "sent",
    defaultName: nom,
    defaultMessage: message,
  },
}

export const ErreurEnvoi: Story = {
  name: "Erreur d'envoi",
  args: {
    status: "error",
    defaultName: nom,
    defaultMessage: message,
  },
}

export const ErreurLocale: Story = {
  name: "Erreur locale",
  args: {
    localResult: "error",
    defaultName: nom,
    defaultMessage: message,
  },
}

export const ChampsIncomplets: Story = {
  name: "Champs incomplets",
  args: {
    errors: {
      name: "Indiquez un nom.",
      message: "Écrivez un message.",
    },
  },
}
