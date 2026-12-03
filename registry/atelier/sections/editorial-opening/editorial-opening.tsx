/**
 * Ouverture éditoriale pour une page d'accueil.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@clevision/components/elias-author-hero
 * Auteur : Clevision
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : titre sur toute la largeur, visuel transmis
 * par le projet, liste en lignes, couleur d'accent du thème. Pas de
 * lettre animée, pas de splash, pas de mot de titre coloré. Les
 * aperçus, images et textes de la page d'origine ne sont pas repris.
 * Aucune animation : le texte est dans le HTML, et
 * prefers-reduced-motion n'a rien à couper.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@clevision/components/elias-author-hero"

const editorialOpeningVariants = cva("bg-surface font-body text-text", {
  variants: {
    variant: {
      band: "",
      column: "",
    },
  },
  defaultVariants: {
    variant: "band",
  },
})

const titleBandVariants = cva("px-atelier-4 py-atelier-6 md:px-atelier-6", {
  variants: {
    variant: {
      band: "bg-accent text-accent-text",
      column: "border-b border-border bg-surface text-text",
    },
  },
  defaultVariants: {
    variant: "band",
  },
})

const mediaWellVariants = cva("min-w-0", {
  variants: {
    variant: {
      band: "bg-surface-muted text-text",
      column: "bg-accent text-accent-text",
    },
  },
  defaultVariants: {
    variant: "band",
  },
})

type EditorialOpeningEntry = {
  title: string
  detail?: string
  href?: string
}

const entryRowClass =
  "flex min-w-0 flex-col gap-atelier-2 px-atelier-4 py-atelier-4 md:flex-row md:items-baseline md:justify-between md:gap-atelier-6 md:px-atelier-6"

function EntryLine({ entry }: { entry: EditorialOpeningEntry }) {
  const body = (
    <>
      <span className="min-w-0 font-display text-atelier-md text-text break-words">
        {entry.title}
      </span>
      {entry.detail ? (
        <span className="min-w-0 text-atelier-sm text-text-muted break-words md:max-w-prose md:text-right">
          {entry.detail}
        </span>
      ) : null}
    </>
  )
  const accessibleName = entry.detail ? `${entry.title}. ${entry.detail}` : undefined

  if (entry.href) {
    return (
      <a
        href={entry.href}
        aria-label={accessibleName}
        className={cn(
          entryRowClass,
          "rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
        )}
      >
        {body}
      </a>
    )
  }

  return <div className={entryRowClass}>{body}</div>
}

function EditorialOpening({
  title,
  children,
  action,
  media,
  entries,
  variant = "band",
  className,
}: React.ComponentProps<"section"> &
  VariantProps<typeof editorialOpeningVariants> & {
    title: string
    action?: React.ReactNode
    media?: React.ReactNode
    entries?: readonly EditorialOpeningEntry[]
  }) {
  const headingId = React.useId()
  const resolved = variant ?? "band"
  const entryList = entries ?? []
  const showMediaColumn = Boolean(media) || resolved === "column"

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      className={cn(editorialOpeningVariants({ variant: resolved }), className)}
    >
      <div className={titleBandVariants({ variant: resolved })}>
        <h1 id={headingId} className="max-w-prose font-display text-atelier-lg text-balance">
          {title}
        </h1>
      </div>
      <div
        className={cn(
          "grid min-w-0 grid-cols-1",
          showMediaColumn ? "md:grid-cols-2" : undefined,
        )}
      >
        <div className="flex min-w-0 flex-col justify-center gap-atelier-4 px-atelier-4 py-atelier-6 md:px-atelier-6">
          {children ? (
            <div className="max-w-prose text-text-muted">{children}</div>
          ) : null}
          {action ? <div className="flex flex-wrap gap-atelier-3">{action}</div> : null}
        </div>
        {showMediaColumn ? (
          <div
            className={cn(
              mediaWellVariants({ variant: resolved }),
              media ? "p-atelier-4 md:p-atelier-6" : "aspect-square",
            )}
          >
            {media ? (
              <div className="min-w-0 overflow-hidden rounded-control [&_img]:h-auto [&_img]:w-full [&_svg]:h-auto [&_svg]:w-full">
                {media}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      {entryList.length > 0 ? (
        <ul className="min-w-0 border-t border-border">
          {entryList.map((entry, index) => (
            <li key={`${entry.title}-${index}`} className="min-w-0 border-t border-border first:border-t-0">
              <EntryLine entry={entry} />
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}

export { EditorialOpening, editorialOpeningVariants }
export type { EditorialOpeningEntry }
