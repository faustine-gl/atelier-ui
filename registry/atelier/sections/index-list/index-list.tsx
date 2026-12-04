/**
 * Liste d'œuvres pour ouvrir la page d'un site d'artistes.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@kedhareswer/components/index-list-carousel
 * Auteur : Kedhareswer Naidu
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : les œuvres arrivent en props, chaque titre
 * est dans le HTML dès le premier rendu, et le visuel suit le choix
 * au pointeur ou au clavier. Pas de lecture automatique.
 * Les aperçus, images et textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@kedhareswer/components/index-list-carousel"

const arriveCss = `
@media (prefers-reduced-motion: no-preference) {
  .index-list-arrive {
    animation: index-list-arrive 275ms ease;
  }
}
@keyframes index-list-arrive {
  from { clip-path: inset(0 0 99% 0); }
  to { clip-path: inset(0 0 0 0); }
}
`

const indexListVariants = cva(
  "min-w-0 max-w-full overflow-x-clip bg-surface font-body text-text",
  {
    variants: {
      variant: {
        cote: "",
        pile: "",
      },
    },
    defaultVariants: {
      variant: "cote",
    },
  },
)

const stageVariants = cva("grid min-w-0 gap-atelier-6 px-atelier-4 pb-atelier-6 md:px-atelier-6", {
  variants: {
    variant: {
      cote: "md:grid-cols-2 md:items-start",
      pile: "grid-cols-1",
    },
  },
  defaultVariants: {
    variant: "cote",
  },
})

const mediaColumnVariants = cva("min-w-0", {
  variants: {
    variant: {
      cote: "md:sticky md:top-atelier-4",
      pile: "order-first",
    },
  },
  defaultVariants: {
    variant: "cote",
  },
})

const workVariants = cva(
  "flex w-full min-w-0 flex-col gap-atelier-1 rounded-control px-atelier-3 py-atelier-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-safe:transition-colors",
  {
    variants: {
      state: {
        current: "bg-accent text-accent-text",
        rest: "bg-transparent text-text hover:bg-surface-muted",
      },
    },
    defaultVariants: {
      state: "rest",
    },
  },
)

const frameVariants = cva(
  "aspect-3/4 overflow-hidden rounded-control bg-surface-muted [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_svg]:h-full [&_svg]:w-full",
)

type IndexListWork = {
  title: string
  detail?: string
  media?: React.ReactNode
}

function IndexList({
  title,
  works,
  variant = "cote",
  className,
  children,
  emptyLabel = "Aucune œuvre n'est inscrite dans cette liste.",
}: React.ComponentProps<"section"> &
  VariantProps<typeof indexListVariants> & {
    title: string
    works: readonly IndexListWork[]
    emptyLabel?: string
  }) {
  const headingId = React.useId()
  const panelId = React.useId()
  const listRef = React.useRef<HTMLUListElement>(null)
  const buttonRefs = React.useRef<Array<HTMLButtonElement | null>>([])
  const [index, setIndex] = React.useState(0)
  const resolved = variant ?? "cote"
  const count = works.length
  const current = count === 0 ? 0 : Math.min(index, count - 1)
  const work = works[current]

  function focusIfInside(next: number) {
    const list = listRef.current
    const active = document.activeElement
    if (list && active instanceof Node && list.contains(active)) {
      buttonRefs.current[next]?.focus()
    }
  }

  function select(next: number) {
    if (count === 0) return
    const clamped = Math.min(count - 1, Math.max(0, next))
    setIndex(clamped)
    focusIfInside(clamped)
  }

  function onListKeyDown(event: React.KeyboardEvent<HTMLUListElement>) {
    if (count === 0) return
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault()
      select(current + 1)
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault()
      select(current - 1)
    } else if (event.key === "Home") {
      event.preventDefault()
      select(0)
    } else if (event.key === "End") {
      event.preventDefault()
      select(count - 1)
    }
  }

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(indexListVariants({ variant: resolved }), className)}
    >
      <style>{arriveCss}</style>
      <header className="flex max-w-prose flex-col gap-atelier-3 px-atelier-4 pt-atelier-6 md:px-atelier-6">
        <h1 id={headingId} className="font-display text-atelier-lg text-balance break-words">
          {title}
        </h1>
        {children ? <div className="text-text-muted">{children}</div> : null}
      </header>

      {count === 0 || !work ? (
        <p className="px-atelier-4 py-atelier-6 text-text-muted md:px-atelier-6">{emptyLabel}</p>
      ) : (
        <div className={cn(stageVariants({ variant: resolved }), "pt-atelier-6")}>
          <ul
            ref={listRef}
            aria-label="Œuvres à parcourir"
            role="radiogroup"
            className="m-0 flex min-w-0 list-none flex-col gap-atelier-2 p-0"
            onKeyDown={onListKeyDown}
          >
            {works.map((entry, position) => {
              const selected = position === current
              return (
                <li key={`${entry.title}-${position}`} className="min-w-0">
                  <button
                    type="button"
                    role="radio"
                    ref={(node) => {
                      buttonRefs.current[position] = node
                    }}
                    id={`${panelId}-oeuvre-${position}`}
                    aria-checked={selected}
                    aria-controls={panelId}
                    tabIndex={selected ? 0 : -1}
                    className={workVariants({ state: selected ? "current" : "rest" })}
                    onClick={() => select(position)}
                    onMouseEnter={() => select(position)}
                    onFocus={() => select(position)}
                  >
                    <span className="font-display text-atelier-md text-balance break-words">
                      {entry.title}
                    </span>
                    {entry.detail ? (
                      <span className="text-atelier-sm break-words">{entry.detail}</span>
                    ) : null}
                  </button>
                </li>
              )
            })}
          </ul>

          <div className={mediaColumnVariants({ variant: resolved })}>
            <figure id={panelId} aria-labelledby={`${panelId}-oeuvre-${current}`} className="min-w-0">
              <div key={current} className={cn(frameVariants(), "index-list-arrive")}>
                {work.media}
              </div>
              <figcaption className="mt-atelier-3 flex max-w-prose flex-col gap-atelier-1">
                <p className="font-display text-atelier-md text-balance break-words">{work.title}</p>
                {work.detail ? (
                  <p className="text-atelier-sm text-text-muted break-words">{work.detail}</p>
                ) : null}
              </figcaption>
            </figure>
          </div>
        </div>
      )}
    </section>
  )
}

export { IndexList, indexListVariants }
export type { IndexListWork }
