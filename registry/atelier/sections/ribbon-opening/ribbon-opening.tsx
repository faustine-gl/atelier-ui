/**
 * Ouverture pour un site d'artiste : le nom à côté d'un ruban d'œuvres.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@kedhareswer/components/helix-ribbon-hero
 * Auteur : Kedhareswer Naidu
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : le champ coloré suit l'accent du thème, les
 * œuvres arrivent en props, le ruban se parcourt au clavier. Le texte
 * est entier dès le chargement. Les aperçus, images et textes de la
 * page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@kedhareswer/components/helix-ribbon-hero"

const ribbonOpeningVariants = cva("bg-accent font-body text-accent-text", {
  variants: {
    disposition: {
      cote: "",
      bande: "",
    },
  },
  defaultVariants: {
    disposition: "cote",
  },
})

const layoutVariants = cva("grid min-w-0", {
  variants: {
    disposition: {
      cote: "grid-cols-1 items-center gap-atelier-5 p-atelier-4 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:p-atelier-6",
      bande: "grid-cols-1 gap-atelier-5 p-atelier-4 md:p-atelier-6",
    },
  },
  defaultVariants: {
    disposition: "cote",
  },
})

const advanceClass =
  "inline-flex items-center justify-center border border-accent-text bg-transparent px-atelier-4 py-atelier-2 font-body text-atelier-sm text-accent-text rounded-control hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-accent"

const lifts = ["pt-0", "pt-atelier-3", "pt-atelier-5", "pt-atelier-2"] as const

type RibbonWork = {
  id: string
  title: string
  media: React.ReactNode
  /**
   * Le projet enveloppe le visuel et le titre, par exemple avec un lien.
   * Pas d'import next dans la section : le lien vient d'ici.
   */
  render?: (content: React.ReactNode) => React.ReactNode
}

function scrollBehavior(): ScrollBehavior {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return "auto"
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
}

function itemOffset(scroller: HTMLElement, item: HTMLElement) {
  const scrollerBox = scroller.getBoundingClientRect()
  const itemBox = item.getBoundingClientRect()
  return itemBox.left - scrollerBox.left + scroller.scrollLeft
}

function neighborOffset(scroller: HTMLElement, direction: 1 | -1) {
  const items = [...scroller.querySelectorAll<HTMLElement>(":scope > li")]
  const current = scroller.scrollLeft
  const offsets = items.map((item) => itemOffset(scroller, item))
  if (direction > 0) {
    return offsets.find((offset) => offset > current + 2)
  }
  return [...offsets].reverse().find((offset) => offset < current - 2)
}

function scrollRibbon(scroller: HTMLElement, left: number) {
  scroller.scrollTo({ left, behavior: scrollBehavior() })
}

function RibbonOpening({
  name,
  works,
  children,
  action,
  disposition = "cote",
  className,
  ...props
}: React.ComponentProps<"section"> &
  VariantProps<typeof ribbonOpeningVariants> & {
    name: string
    works: RibbonWork[]
    action?: React.ReactNode
  }) {
  const headingId = React.useId()
  const ribbonId = React.useId()
  const scrollerRef = React.useRef<HTMLUListElement>(null)
  const resolved = disposition ?? "cote"

  function onRibbonKeyDown(event: React.KeyboardEvent<HTMLUListElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const scroller = event.currentTarget
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault()
      const target = neighborOffset(scroller, event.key === "ArrowRight" ? 1 : -1)
      if (target == null) return
      scrollRibbon(scroller, target)
      return
    }
    if (event.key === "Home") {
      event.preventDefault()
      scrollRibbon(scroller, 0)
      return
    }
    if (event.key === "End") {
      event.preventDefault()
      scrollRibbon(scroller, scroller.scrollWidth)
    }
  }

  function onAdvance() {
    const scroller = scrollerRef.current
    if (!scroller) return
    const target = neighborOffset(scroller, 1)
    scrollRibbon(scroller, target == null ? 0 : target)
  }

  return (
    <section
      {...props}
      aria-labelledby={headingId}
      data-slot="ribbon-opening"
      data-source={sourceUrl}
      className={cn(ribbonOpeningVariants({ disposition: resolved }), className)}
    >
      <div className={layoutVariants({ disposition: resolved })}>
        <div className="flex min-w-0 flex-col gap-atelier-4">
          <h1 id={headingId} className="font-display text-atelier-lg text-balance">
            {name}
          </h1>
          {children ? <div className="max-w-prose">{children}</div> : null}
          {action ? <div className="flex flex-wrap gap-atelier-3">{action}</div> : null}
        </div>
        <div className="flex min-w-0 flex-col gap-atelier-4">
          {works.length > 0 ? (
            <ul
              ref={scrollerRef}
              id={ribbonId}
              tabIndex={0}
              aria-label="Ruban des œuvres"
              aria-keyshortcuts="ArrowLeft ArrowRight Home End"
              onKeyDown={onRibbonKeyDown}
              className="flex min-w-0 items-start gap-atelier-4 overflow-x-auto border-b border-accent-text py-atelier-2 motion-safe:scroll-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-accent"
            >
              {works.map((work, index) => (
                <li
                  key={work.id}
                  className={cn(
                    "w-48 shrink-0 focus-within:rounded-control focus-within:ring-2 focus-within:ring-accent-text focus-within:ring-offset-2 focus-within:ring-offset-accent",
                    lifts[index % lifts.length],
                  )}
                >
                  <WorkFace work={work} />
                </li>
              ))}
            </ul>
          ) : (
            <p>Aucune œuvre n'est transmise pour ce ruban.</p>
          )}
          {works.length > 1 ? (
            <div>
              <button
                type="button"
                className={advanceClass}
                aria-controls={ribbonId}
                onClick={onAdvance}
              >
                Œuvre suivante
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

function WorkFace({ work }: { work: RibbonWork }) {
  const content = (
    <>
      <div className="aspect-[4/5] overflow-hidden rounded-control bg-surface text-text [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_svg]:block [&_svg]:h-full [&_svg]:w-full">
        {work.media}
      </div>
      <p className="mt-atelier-2 text-atelier-sm text-balance">{work.title}</p>
    </>
  )

  if (work.render) {
    return work.render(content)
  }

  return <div>{content}</div>
}

export { RibbonOpening, ribbonOpeningVariants }
export type { RibbonWork }
