/**
 * Slider en profondeur : l'œuvre retenue est devant, les voisines tournent sur les côtés.
 *
 * Dérivé d'un Pen public, licence MIT.
 * Source : https://codepen.io/dev_loop/pen/MWKbJmO
 * Auteur : Sikriti Dakua
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : trois places, boutons et flèches, titre toujours lisible.
 * Pas de suivi de la souris. Les images et textes de la démo ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const sourceUrl = "https://codepen.io/dev_loop/pen/MWKbJmO"

const depthSliderVariants = cva("overflow-x-clip bg-surface font-body text-text", {
  variants: {
    variant: {
      salle: "",
    },
  },
  defaultVariants: {
    variant: "salle",
  },
})

type DepthSliderWork = {
  title: string
  detail?: string
  media: React.ReactNode
}

const placeClass = {
  previous: "-translate-x-[42%] -rotate-y-[32deg] scale-90 opacity-80",
  current: "z-10 scale-105",
  next: "translate-x-[42%] rotate-y-[32deg] scale-90 opacity-80",
} as const

function DepthSlider({
  title,
  works,
  variant = "salle",
  previousLabel = "Œuvre précédente",
  nextLabel = "Œuvre suivante",
  className,
  children,
}: React.ComponentProps<"section"> &
  VariantProps<typeof depthSliderVariants> & {
    title: string
    works: readonly DepthSliderWork[]
    previousLabel?: string
    nextLabel?: string
  }) {
  const headingId = React.useId()
  const liveId = React.useId()
  const [index, setIndex] = React.useState(0)
  const resolved = variant ?? "salle"
  const count = works.length
  const current = count === 0 ? 0 : ((index % count) + count) % count
  const previous = count === 0 ? 0 : (current - 1 + count) % count
  const next = count === 0 ? 0 : (current + 1) % count
  const active = works[current]

  function go(delta: number) {
    if (count < 2) return
    setIndex((value) => value + delta)
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      go(1)
    } else if (event.key === "ArrowLeft") {
      event.preventDefault()
      go(-1)
    }
  }

  const slots =
    count === 0
      ? []
      : count === 1
        ? [{ place: "current" as const, work: works[0], key: 0 }]
        : [
            { place: "previous" as const, work: works[previous], key: previous },
            { place: "current" as const, work: works[current], key: current },
            { place: "next" as const, work: works[next], key: next },
          ]

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(depthSliderVariants({ variant: resolved }), className)}
    >
      <header className="flex max-w-prose flex-col gap-atelier-3 px-atelier-4 pt-atelier-6 md:px-atelier-6">
        <h2 id={headingId} className="font-display text-atelier-lg text-balance">
          {title}
        </h2>
        {children ? <div className="text-text-muted">{children}</div> : null}
      </header>

      {count === 0 || !active ? (
        <p className="px-atelier-4 py-atelier-6 text-text-muted md:px-atelier-6">
          Aucune œuvre n'est posée dans le slider.
        </p>
      ) : (
        <div
          className="flex items-center gap-atelier-3 px-atelier-4 py-atelier-6 md:px-atelier-6"
          onKeyDown={onKeyDown}
        >
          <button
            type="button"
            className="inline-flex size-atelier-6 shrink-0 items-center justify-center rounded-none border border-border bg-surface text-text hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            aria-label={previousLabel}
            onClick={() => go(-1)}
            disabled={count < 2}
          >
            <span aria-hidden="true">‹</span>
          </button>

          <div className="relative grid min-h-72 min-w-0 flex-1 place-items-center [perspective:875px]">
            {slots.map((slot) => (
              <figure
                key={`${slot.place}-${slot.key}`}
                className={cn(
                  "col-start-1 row-start-1 w-[46%] max-w-sm motion-safe:transition-transform",
                  placeClass[slot.place],
                )}
                aria-hidden={slot.place === "current" ? undefined : true}
              >
                <div className="aspect-3/4 overflow-hidden rounded-none bg-surface-muted shadow-2 [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_svg]:h-full [&_svg]:w-full">
                  {slot.work.media}
                </div>
              </figure>
            ))}
          </div>

          <button
            type="button"
            className="inline-flex size-atelier-6 shrink-0 items-center justify-center rounded-none border border-border bg-surface text-text hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            aria-label={nextLabel}
            onClick={() => go(1)}
            disabled={count < 2}
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      )}

      {active ? (
        <p id={liveId} aria-live="polite" className="px-atelier-4 pb-atelier-6 text-center md:px-atelier-6">
          <span className="font-display text-atelier-md">{active.title}</span>
          {active.detail ? <span className="mt-atelier-1 block text-atelier-sm text-text-muted">{active.detail}</span> : null}
        </p>
      ) : null}
    </section>
  )
}

export { DepthSlider, depthSliderVariants }
export type { DepthSliderWork }
