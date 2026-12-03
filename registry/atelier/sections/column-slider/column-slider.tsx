/**
 * Slider en colonnes : trois œuvres côte à côte, on passe à la suite.
 *
 * Dérivé d'un Pen public, licence MIT.
 * Source : https://codepen.io/theseventh/pen/LYVqMYb
 * Auteur : A M
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : trois colonnes, boutons et flèches verticales.
 * Le titre reste lisible. La page n'est pas verrouillée.
 * Pas de GSAP, pas de curseur masqué. Les images de la démo ne sont pas reprises.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const sourceUrl = "https://codepen.io/theseventh/pen/LYVqMYb"

const columnSliderVariants = cva("bg-surface font-body text-text", {
  variants: {
    variant: {
      salle: "",
    },
  },
  defaultVariants: {
    variant: "salle",
  },
})

type ColumnSliderWork = {
  title: string
  detail?: string
  media: React.ReactNode
}

function ColumnSlider({
  title,
  works,
  variant = "salle",
  previousLabel = "Groupe précédent",
  nextLabel = "Groupe suivant",
  className,
  children,
}: React.ComponentProps<"section"> &
  VariantProps<typeof columnSliderVariants> & {
    title: string
    works: readonly ColumnSliderWork[]
    previousLabel?: string
    nextLabel?: string
  }) {
  const headingId = React.useId()
  const [index, setIndex] = React.useState(0)
  const resolved = variant ?? "salle"
  const count = works.length
  const start = count === 0 ? 0 : ((index % count) + count) % count
  const visible = Array.from({ length: Math.min(3, count) }, (_, offset) => works[(start + offset) % count])
  const lead = visible[0]

  function go(delta: number) {
    if (count < 2) return
    setIndex((value) => value + delta)
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      go(1)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      go(-1)
    }
  }

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(columnSliderVariants({ variant: resolved }), className)}
    >
      <header className="flex max-w-prose flex-col gap-atelier-3 px-atelier-4 pt-atelier-6 md:px-atelier-6">
        <h2 id={headingId} className="font-display text-atelier-lg text-balance">
          {title}
        </h2>
        {children ? <div className="text-text-muted">{children}</div> : null}
      </header>

      {count === 0 || !lead ? (
        <p className="px-atelier-4 py-atelier-6 text-text-muted md:px-atelier-6">
          Aucune œuvre n'est posée dans les colonnes.
        </p>
      ) : (
        <div className="px-atelier-4 py-atelier-6 md:px-atelier-6" onKeyDown={onKeyDown}>
          <div className="grid min-h-[72vh] grid-cols-1 gap-atelier-2 sm:grid-cols-3">
            {visible.map((work, offset) => (
              <figure key={`${work.title}-${start + offset}`} className="relative min-h-64">
                <div className="absolute inset-0 overflow-hidden rounded-none bg-surface-muted [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_svg]:h-full [&_svg]:w-full">
                  {work.media}
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-text/65 px-atelier-3 py-atelier-2 text-surface">
                  <p className="font-display text-atelier-sm text-balance">{work.title}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-atelier-4 flex items-center justify-end gap-atelier-3">
            <button
              type="button"
              className="rounded-none border border-border px-atelier-4 py-atelier-2 hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              onClick={() => go(-1)}
              disabled={count < 2}
            >
              {previousLabel}
            </button>
            <button
              type="button"
              className="rounded-none border border-border bg-accent px-atelier-4 py-atelier-2 text-accent-text hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              onClick={() => go(1)}
              disabled={count < 2}
            >
              {nextLabel}
            </button>
          </div>
          <p aria-live="polite" className="mt-atelier-3 text-atelier-sm text-text-muted">
            {lead.title}
            {lead.detail ? `. ${lead.detail}` : ""}
          </p>
        </div>
      )}
    </section>
  )
}

export { ColumnSlider, columnSliderVariants }
export type { ColumnSliderWork }
