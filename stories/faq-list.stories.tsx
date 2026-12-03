import type { Meta, StoryObj } from "@storybook/react-vite"

import { FaqList, type FaqEntry } from "../registry/atelier/sections/faq-list/faq-list"

const questions: FaqEntry[] = [
  {
    id: "retrait",
    question: "Comment retirer une œuvre après la visite du 14 mars ?",
    answer:
      "Le retrait se fait au comptoir du rez-de-chaussée, avec le reçu, du mardi au samedi.",
  },
  {
    id: "scolaires",
    question: "La salle du premier étage accueille-t-elle les groupes scolaires le jeudi ?",
    answer:
      "Les groupes du jeudi entrent à 9 h 15, après un mot écrit à l'accueil de la galerie.",
  },
  {
    id: "estampes",
    question: "Où déposer un carton d'estampes avant l'accrochage ?",
    answer:
      "Les estampes attendent dans la réserve du sous-sol, à côté de l'ascenseur de service.",
  },
  {
    id: "vestiaire",
    question: "Le vestiaire ferme-t-il pendant le vernissage du 7 juin ?",
    answer: "Le vestiaire reste ouvert pendant le vernissage, jusqu'à la fermeture des salles.",
  },
]

const meta = {
  title: "Sections/Liste de questions",
  component: FaqList,
  args: {
    title: "Questions avant la visite de la galerie",
    children:
      "L'accueil répond ici sur le retrait des œuvres, les groupes du jeudi et le vestiaire du vernissage.",
    items: questions,
    disposition: "liste",
    ouverture: "une",
  },
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof FaqList>

export default meta

type Story = StoryObj<typeof meta>

export const Liste: Story = {}

export const Bande: Story = {
  args: {
    disposition: "bande",
  },
}

export const UneDejaOuverte: Story = {
  args: {
    items: questions.map((item) => (item.id === "retrait" ? { ...item, open: true } : item)),
  },
}

export const PlusieursOuvertes: Story = {
  args: {
    ouverture: "plusieurs",
    items: questions.map((item) =>
      item.id === "retrait" || item.id === "vestiaire" ? { ...item, open: true } : item,
    ),
  },
}

export const AvecUnLien: Story = {
  args: {
    items: questions.map((item) =>
      item.id === "estampes"
        ? {
            ...item,
            open: true,
            answer: (
              <>
                Les estampes attendent dans la réserve du sous-sol, à côté de l'ascenseur de
                service. <a href="#reserve-du-sous-sol">Voir l'accès à la réserve</a>
              </>
            ),
          }
        : item,
    ),
  },
  render: (args) => (
    <div>
      <FaqList {...args} />
      <p id="reserve-du-sous-sol" className="px-atelier-4 py-atelier-4 text-text md:px-atelier-6">
        Accès à la réserve : porte du sous-sol, après l'ascenseur de service.
      </p>
    </div>
  ),
}

export const SansQuestion: Story = {
  args: {
    items: [],
    children: "La galerie n'a pas encore publié de question pour la salle des estampes.",
  },
}
