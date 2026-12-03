/**
 * Grille d'équipe : nom, rôle, et un média fourni par le projet.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@shaban/components/team-2
 * Auteur : Shaban
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : les personnes sont des props. Le média est
 * un nœud React facultatif. Sans média, les initiales tiennent la place.
 * Pas de photo d'origine, pas d'icône de réseau social imposée.
 * Les aperçus, images et textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@shaban/components/team-2"

const teamGridVariants = cva(
  "mx-auto min-w-0 max-w-full border border-border bg-surface font-body text-text",
  {
    variants: {
      variant: {
        compact: "",
        stacked: "",
      },
    },
    defaultVariants: {
      variant: "compact",
    },
  },
)

const rosterVariants = cva("grid min-w-0 gap-px border-t border-border bg-border", {
  variants: {
    variant: {
      compact: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
      stacked: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    },
  },
  defaultVariants: {
    variant: "compact",
  },
})

const personVariants = cva("flex min-w-0 bg-surface", {
  variants: {
    variant: {
      compact: "flex-row items-center gap-atelier-3 p-atelier-4 md:p-atelier-5",
      stacked: "flex-col gap-atelier-3 p-atelier-4",
    },
  },
  defaultVariants: {
    variant: "compact",
  },
})

const frameVariants = cva(
  "flex shrink-0 items-center justify-center overflow-hidden rounded-control bg-surface-muted font-display text-atelier-sm text-text shadow-1 [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_svg]:h-full [&_svg]:w-full",
  {
    variants: {
      variant: {
        compact: "h-12 w-12",
        stacked: "aspect-square w-full",
      },
    },
    defaultVariants: {
      variant: "compact",
    },
  },
)

const nameVariants = cva("font-display text-atelier-md text-text", {
  variants: {
    variant: {
      compact: "truncate",
      stacked: "text-balance",
    },
  },
  defaultVariants: {
    variant: "compact",
  },
})

const roleVariants = cva("text-atelier-sm text-text-muted", {
  variants: {
    variant: {
      compact: "truncate",
      stacked: "text-balance",
    },
  },
  defaultVariants: {
    variant: "compact",
  },
})

type TeamGridPerson = {
  name: string
  role: string
  media?: React.ReactNode
}

function initials(name: string) {
  const letters = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => Array.from(part)[0] ?? "")
    .join("")
  return letters.slice(0, 2).toLocaleUpperCase("fr")
}

function TeamGrid({
  title,
  children,
  people,
  notice,
  action,
  variant = "compact",
  className,
  ...props
}: React.ComponentProps<"section"> &
  VariantProps<typeof teamGridVariants> & {
    title: string
    people: readonly TeamGridPerson[]
    notice?: string
    action?: React.ReactNode
  }) {
  const headingId = React.useId()
  const resolved = variant ?? "compact"
  const showBand = Boolean(notice || action)

  return (
    <section
      {...props}
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(teamGridVariants({ variant: resolved }), className)}
    >
      <div className="flex flex-col gap-atelier-2 px-atelier-4 py-atelier-5 md:px-atelier-6 md:py-atelier-6">
        <h2 id={headingId} className="font-display text-atelier-lg text-balance">
          {title}
        </h2>
        {children ? <div className="max-w-prose text-text-muted">{children}</div> : null}
      </div>

      {people.length > 0 ? (
        <ul className={rosterVariants({ variant: resolved })}>
          {people.map((person, index) => (
            <li key={`${person.name}-${index}`} className={personVariants({ variant: resolved })}>
              <div className={frameVariants({ variant: resolved })}>
                {person.media ?? (
                  <span aria-hidden="true">{initials(person.name)}</span>
                )}
              </div>
              <div className="min-w-0">
                <h3 className={nameVariants({ variant: resolved })}>{person.name}</h3>
                <p className={roleVariants({ variant: resolved })}>{person.role}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="border-t border-border px-atelier-4 py-atelier-5 text-text-muted md:px-atelier-6">
          Aucune personne n'est indiquée pour cette grille.
        </p>
      )}

      {showBand ? (
        <div className="flex flex-col items-start justify-between gap-atelier-4 border-t border-border px-atelier-4 py-atelier-5 md:flex-row md:items-center md:px-atelier-6">
          {notice ? <p className="max-w-prose">{notice}</p> : null}
          {action ? (
            <div className="shrink-0 [&_a]:inline-flex [&_a]:rounded-control [&_a]:border [&_a]:border-border [&_a]:bg-surface-muted [&_a]:px-atelier-4 [&_a]:py-atelier-2 [&_a]:text-text [&_a]:focus-visible:outline-none [&_a]:focus-visible:ring-2 [&_a]:focus-visible:ring-focus [&_a]:focus-visible:ring-offset-2 [&_a]:focus-visible:ring-offset-surface [&_button]:inline-flex [&_button]:rounded-control [&_button]:border [&_button]:border-border [&_button]:bg-surface-muted [&_button]:px-atelier-4 [&_button]:py-atelier-2 [&_button]:font-body [&_button]:text-text [&_button]:focus-visible:outline-none [&_button]:focus-visible:ring-2 [&_button]:focus-visible:ring-focus [&_button]:focus-visible:ring-offset-2 [&_button]:focus-visible:ring-offset-surface">
              {action}
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

export { TeamGrid, teamGridVariants }
export type { TeamGridPerson }
