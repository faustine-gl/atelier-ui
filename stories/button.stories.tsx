import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "../registry/atelier/ui/button/button"

const meta = {
  title: "Exemples/Bouton",
  component: Button,
  args: {
    children: "Enregistrer le brouillon",
  },
  parameters: {
    docs: {
      description: {
        component:
          "Exemple de pipeline. Ce bouton n'est pas retenu pour un projet. Il n'affiche pas de flèche.",
      },
    },
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const VariantePrincipale: Story = {
  args: { variant: "primary", size: "md" },
}

export const VarianteSecondaire: Story = {
  args: { variant: "secondary", size: "md", children: "Annuler la modification" },
}

export const VarianteDiscrete: Story = {
  args: { variant: "ghost", size: "md", children: "Revenir à la liste" },
}

export const TailleCompacte: Story = {
  args: { size: "sm", children: "Fermer le panneau" },
}

export const TailleLarge: Story = {
  args: { size: "lg", children: "Enregistrer le brouillon" },
}

export const EtatDesactive: Story = {
  args: { disabled: true, children: "Enregistrement indisponible" },
}

export const RenduCommeUnLien: Story = {
  render: () => (
    <div className="flex flex-col gap-atelier-4">
      <Button asChild variant="secondary">
        <a href="#detail-du-projet">Voir le détail du projet</a>
      </Button>
      <p id="detail-du-projet" className="text-text-muted">
        Détail du projet, lisible sans animation.
      </p>
    </div>
  ),
}
