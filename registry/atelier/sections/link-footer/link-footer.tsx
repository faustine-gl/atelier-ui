/**
 * Pied de page de liens, en deux colonnes.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@ln-dev7/components/footer-17
 * Auteur : LN (ln-dev7)
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : le nom du site et les colonnes de liens
 * sont des props. La liste de droite reste lisible dès le chargement.
 * Pas de marque dessinée, pas de réseau social, pas d'image.
 * Les aperçus et textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@ln-dev7/components/footer-17"

const linkFooterVariants = cva("bg-surface font-body text-text", {
  variants: {
    variant: {
      stacked: "",
      row: "",
    },
  },
  defaultVariants: {
    variant: "stacked",
  },
})

const frameVariants = cva("grid min-w-0 gap-atelier-6 px-atelier-4 py-atelier-6 md:px-atelier-6", {
  variants: {
    variant: {
      stacked: "md:grid-cols-[minmax(0,1.4fr)_minmax(0,18rem)] md:items-start",
      row: "md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:items-start",
    },
  },
  defaultVariants: {
    variant: "stacked",
  },
})

const columnsVariants = cva("grid min-w-0 gap-atelier-5", {
  variants: {
    variant: {
      stacked: "grid-cols-1",
      row: "sm:grid-cols-2 lg:grid-cols-3",
    },
  },
  defaultVariants: {
    variant: "stacked",
  },
})

type LinkFooterLink = {
  label: string
  href: string
}

type LinkFooterColumn = {
  title: string
  links: readonly LinkFooterLink[]
}

function LinkFooter({
  name,
  detail,
  columns,
  note,
  year,
  variant = "stacked",
  className,
}: React.ComponentProps<"footer"> &
  VariantProps<typeof linkFooterVariants> & {
    name: string
    detail?: string
    columns: readonly LinkFooterColumn[]
    note?: string
    year?: number
  }) {
  const headingId = React.useId()
  const resolved = variant ?? "stacked"
  const groups = columns.filter((column) => column.links.length > 0)
  const legal = [year !== undefined ? String(year) : null, name].filter(Boolean).join(", ")

  return (
    <footer
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(linkFooterVariants({ variant: resolved }), "border-t border-border", className)}
    >
      <div className={frameVariants({ variant: resolved })}>
        <div className="min-w-0 max-w-prose">
          <p id={headingId} className="font-display text-atelier-lg text-balance">
            {name}
          </p>
          {detail ? <p className="mt-atelier-3 text-text-muted">{detail}</p> : null}
        </div>
        {groups.length > 0 ? (
          <div className={columnsVariants({ variant: resolved })}>
            {groups.map((column) => (
              <nav key={column.title} aria-label={column.title} className="min-w-0">
                <p className="font-display text-atelier-sm">{column.title}</p>
                <ul className="mt-atelier-3 flex flex-col gap-atelier-2">
                  {column.links.map((link) => (
                    <li key={link.href} className="min-w-0">
                      <a
                        href={link.href}
                        className="inline-block max-w-full text-text underline decoration-border underline-offset-4 rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        ) : null}
      </div>
      <div className="border-t border-border px-atelier-4 py-atelier-4 md:px-atelier-6">
        <p className="text-atelier-sm text-text-muted">
          {legal}.{note ? ` ${note}` : null}
        </p>
      </div>
    </footer>
  )
}

export { LinkFooter, linkFooterVariants }
export type { LinkFooterColumn, LinkFooterLink }
