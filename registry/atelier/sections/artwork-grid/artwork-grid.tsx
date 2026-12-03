/**
 * Grille d'œuvres : une mosaïque dont les titres restent lisibles,
 * et une vue agrandie ouverte au clic ou au clavier.
 *
 * Dérivé d'un composant publié sous licence MIT-0.
 * Source : https://21st.dev/@olewandowski1/components/gallery-4
 * Auteur : 7Ovr - Oliver
 * Licence : MIT-0
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : les œuvres viennent des props (titre, média).
 * Le titre et l'action « Agrandir » sont dans la page, pas au survol.
 * Pas de dépendance ajoutée. Les aperçus, images et textes de la
 * page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@olewandowski1/components/gallery-4"

const artworkGridVariants = cva("min-w-0 max-w-full overflow-x-clip bg-surface font-body text-text", {
  variants: {
    variant: {
      mosaique: "",
      reguliere: "",
    },
  },
  defaultVariants: {
    variant: "mosaique",
  },
})

const gridVariants = cva("m-0 grid list-none grid-cols-2 gap-atelier-2 p-0", {
  variants: {
    variant: {
      mosaique: "md:grid-cols-4",
      reguliere: "sm:grid-cols-3 md:grid-cols-4",
    },
  },
  defaultVariants: {
    variant: "mosaique",
  },
})

const cellVariants = cva("min-w-0", {
  variants: {
    span: {
      vedette: "col-span-2 row-span-2",
      cellule: "",
    },
  },
  defaultVariants: {
    span: "cellule",
  },
})

const tileVariants = cva(
  "flex h-full w-full min-w-0 flex-col gap-atelier-2 rounded-control border border-border bg-surface p-atelier-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
  {
    variants: {
      teinte: {
        encre:
          "[&_img]:grayscale [&_svg]:grayscale hover:[&_img]:grayscale-0 hover:[&_svg]:grayscale-0 focus-visible:[&_img]:grayscale-0 focus-visible:[&_svg]:grayscale-0",
        claire: "",
      },
    },
    defaultVariants: {
      teinte: "claire",
    },
  },
)

type ArtworkGridWork = {
  title: string
  media: React.ReactNode
}

function ArtworkGrid({
  title,
  works,
  variant = "mosaique",
  enlargeLabel = "Agrandir",
  closeLabel = "Fermer",
  className,
  children,
}: React.ComponentProps<"section"> &
  VariantProps<typeof artworkGridVariants> & {
    title: string
    works: readonly ArtworkGridWork[]
    enlargeLabel?: string
    closeLabel?: string
  }) {
  const headingId = React.useId()
  const dialogTitleId = React.useId()
  const dialogRef = React.useRef<HTMLDialogElement>(null)
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const resolved = variant ?? "mosaique"
  const active = activeIndex != null ? works[activeIndex] : undefined
  const featureFirst = resolved === "mosaique" && works.length > 2

  React.useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (active && !dialog.open) dialog.showModal()
    if (!active && dialog.open) dialog.close()
  }, [active])

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(artworkGridVariants({ variant: resolved }), className)}
    >
      <header className="flex max-w-prose flex-col gap-atelier-3 px-atelier-4 py-atelier-6 md:px-atelier-6">
        <h2 id={headingId} className="font-display text-atelier-lg text-balance">
          {title}
        </h2>
        {children ? <div className="text-text-muted">{children}</div> : null}
      </header>

      <div className="px-atelier-4 pb-atelier-6 md:px-atelier-6">
        <ul className={gridVariants({ variant: resolved })}>
          {works.map((work, index) => {
            const span = featureFirst && index === 0 ? "vedette" : "cellule"
            return (
              <li key={`${work.title}-${index}`} className={cellVariants({ span })}>
                <button
                  type="button"
                  className={tileVariants({
                    teinte: resolved === "mosaique" ? "encre" : "claire",
                  })}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="block aspect-square overflow-hidden bg-surface-muted [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_svg]:h-full [&_svg]:w-full">
                    {work.media}
                  </span>
                  <span className="font-display text-atelier-sm text-balance">{work.title}</span>
                  <span className="text-atelier-sm text-text-muted">{enlargeLabel}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={active ? dialogTitleId : undefined}
        className="m-auto max-h-dvh w-full max-w-3xl overflow-y-auto border border-border bg-surface p-atelier-4 text-text shadow-2 backdrop:bg-text/45"
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        {active ? (
          <div className="flex flex-col gap-atelier-3">
            <div className="flex items-start justify-between gap-atelier-3">
              <h2 id={dialogTitleId} className="font-display text-atelier-md text-balance">
                {active.title}
              </h2>
              <button
                type="button"
                className="shrink-0 rounded-control border border-border bg-surface-muted px-atelier-3 py-atelier-2 text-atelier-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                onClick={() => dialogRef.current?.close()}
              >
                {closeLabel}
              </button>
            </div>
            <div className="overflow-hidden bg-surface-muted [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_svg]:h-auto [&_svg]:w-full">
              {active.media}
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  )
}

export { ArtworkGrid, artworkGridVariants }
export type { ArtworkGridWork }
