import type { Meta, StoryObj } from "@storybook/react-vite"

import { RetroGrid } from "../registry/atelier/ui/retro-grid/retro-grid"

const meta = {
  title: "Primitives/Grille rétro",
  component: RetroGrid,
  args: {
    children: (
      <div className="flex min-h-64 flex-col items-center justify-center px-atelier-4 py-atelier-6 text-center">
        <h2 className="font-display text-atelier-lg text-balance">Le sol de la page</h2>
        <p className="mt-atelier-3 max-w-prose text-text-muted">
          La grille passe derrière. Le texte reste lisible.
        </p>
      </div>
    ),
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof RetroGrid>

export default meta

type Story = StoryObj<typeof meta>

export const Fond: Story = {}
