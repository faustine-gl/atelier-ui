/**
 * Page introuvable, pour une adresse qui n'ouvre rien.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@mohammadshehadeh/components/not-found-01
 * Auteur : Mohammad Shehadeh
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : code, titre, phrase et lien de retour
 * fourni par le projet. Pas de surtitre, pas de seconde action
 * écrite ici, pas de liste de chemins, pas d'icône. Les aperçus
 * et textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@mohammadshehadeh/components/not-found-01"

const notFoundVariants = cva(
  "flex min-h-svh items-center bg-surface px-atelier-4 py-atelier-6 font-body text-text",
  {
    variants: {
      variant: {
        colonne: "justify-center text-left",
        centree: "justify-center text-center",
      },
    },
    defaultVariants: {
      variant: "colonne",
    },
  },
)

const stackVariants = cva("flex w-full min-w-0 max-w-prose flex-col gap-atelier-4", {
  variants: {
    variant: {
      colonne: "items-start",
      centree: "items-center",
    },
  },
  defaultVariants: {
    variant: "colonne",
  },
})

function NotFound({
  title,
  code = "404",
  action,
  variant = "colonne",
  className,
  children,
  ...props
}: React.ComponentProps<"section"> &
  VariantProps<typeof notFoundVariants> & {
    title: string
    code?: string
    action?: React.ReactNode
  }) {
  const headingId = React.useId()
  const resolved = variant ?? "colonne"

  return (
    <section
      aria-labelledby={headingId}
      data-slot="not-found"
      data-source={sourceUrl}
      className={cn(notFoundVariants({ variant: resolved }), className)}
      {...props}
    >
      <div className={stackVariants({ variant: resolved })}>
        <h1 id={headingId} className="flex flex-col gap-atelier-3 font-display text-atelier-lg text-balance">
          <span className="text-text-muted">{code}</span>
          <span className="break-words">{title}</span>
        </h1>
        {children ? <div className="max-w-prose text-atelier-md text-text-muted">{children}</div> : null}
        {action ? <div className="flex flex-wrap gap-atelier-3">{action}</div> : null}
      </div>
    </section>
  )
}

export { NotFound, notFoundVariants }
