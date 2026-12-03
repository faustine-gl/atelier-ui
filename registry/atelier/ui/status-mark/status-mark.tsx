/**
 * Marque de statut, pour un chargement ou une attente.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@nrmk13/components/morph-orb
 * Auteur : Nazar
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : le statut est un texte, la forme suit l'accent
 * du thème, sans WebGL ni lueur. Les aperçus et textes de la page
 * d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const statusSourceUrl = "https://21st.dev/@nrmk13/components/morph-orb"

const statusMarkVariants = cva(
  "inline-flex min-w-0 items-center gap-atelier-3 font-body text-text",
  {
    variants: {
      status: {
        idle: "",
        busy: "",
        done: "",
      },
    },
    defaultVariants: {
      status: "idle",
    },
  },
)

const shapeVariants = cva(
  "inline-block h-atelier-6 w-atelier-6 shrink-0 border-2 motion-safe:transition-[border-radius,background-color,border-color]",
  {
    variants: {
      status: {
        idle: "rounded-control border-transparent bg-accent",
        busy: "rounded-full border-transparent bg-accent",
        done: "rounded-control border-accent bg-transparent",
      },
    },
    defaultVariants: {
      status: "idle",
    },
  },
)

function StatusMark({
  label,
  status = "idle",
  className,
}: React.ComponentProps<"div"> &
  VariantProps<typeof statusMarkVariants> & {
    label: string
  }) {
  const resolved = status ?? "idle"

  return (
    <div
      role="status"
      data-source={statusSourceUrl}
      className={cn(statusMarkVariants({ status: resolved }), className)}
    >
      <span aria-hidden="true" className={shapeVariants({ status: resolved })} />
      <span className="min-w-0 text-atelier-md">{label}</span>
    </div>
  )
}

export { StatusMark, statusMarkVariants }
