import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "../registry/atelier/ui/button/button"
import { StatusMark } from "../registry/atelier/ui/status-mark/status-mark"

const meta = {
  title: "Primitives/Marque de statut",
  component: StatusMark,
  args: {
    status: "idle",
    label: "En attente d'une action",
  },
} satisfies Meta<typeof StatusMark>

export default meta

type Story = StoryObj<typeof meta>

export const AuRepos: Story = {}

export const LectureEnCours: Story = {
  args: {
    status: "busy",
    label: "Lecture du catalogue en cours",
  },
}

export const CatalogueEnregistre: Story = {
  args: {
    status: "done",
    label: "Catalogue enregistré",
  },
}

export const BasculeAuClic: Story = {
  args: {
    label: "En attente d'une action",
  },
  render: function Bascule() {
    const [status, setStatus] = useState<"idle" | "busy" | "done">("idle")
    const label =
      status === "busy"
        ? "Lecture du catalogue en cours"
        : status === "done"
          ? "Catalogue enregistré"
          : "En attente d'une action"

    return (
      <div className="flex flex-col items-start gap-atelier-4">
        <StatusMark status={status} label={label} />
        <div className="flex flex-wrap gap-atelier-3">
          <Button variant="secondary" onClick={() => setStatus("idle")}>
            Revenir à l'attente
          </Button>
          <Button onClick={() => setStatus("busy")}>Lancer la lecture</Button>
          <Button variant="ghost" onClick={() => setStatus("done")}>
            Marquer comme enregistré
          </Button>
        </div>
      </div>
    )
  },
}
