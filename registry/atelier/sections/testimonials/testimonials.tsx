/**
 * Citations pour une page.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@tommyjepsen/components/testimonials
 * Auteur : Tommy Jepsen
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : les citations arrivent en props (texte, nom,
 * rôle). Le bandeau se parcourt au clavier et reste lisible sans
 * animation. Pas de photo, pas d'avatar, pas de défilement tout seul.
 * Les aperçus, images et textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@tommyjepsen/components/testimonials"

const testimonialsVariants = cva("min-w-0 max-w-full bg-surface font-body text-text", {
  variants: {
    variant: {
      rail: "",
      stack: "",
    },
  },
  defaultVariants: {
    variant: "rail",
  },
})

const quoteVariants = cva("flex min-w-0 flex-col gap-atelier-4", {
  variants: {
    variant: {
      rail: "w-full shrink-0 snap-start justify-between bg-surface-muted p-atelier-4 md:w-1/2 md:p-atelier-6",
      stack: "border-t border-border py-atelier-4 first:border-t-0",
    },
  },
  defaultVariants: {
    variant: "rail",
  },
})

const controlVariants = cva(
  "rounded-control border border-border bg-surface px-atelier-3 py-atelier-2 font-body text-atelier-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:text-text-muted",
)

type TestimonialQuote = {
  text: string
  name: string
  role: string
}

function prefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function scrollQuoteIntoRail(rail: HTMLElement, quote: HTMLElement) {
  const railBox = rail.getBoundingClientRect()
  const quoteBox = quote.getBoundingClientRect()
  const delta = quoteBox.left - railBox.left
  if (Math.abs(delta) < 1) return
  rail.scrollTo({
    left: rail.scrollLeft + delta,
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  })
}

function Testimonials({
  title,
  children,
  quotes,
  variant = "rail",
  className,
}: React.ComponentProps<"section"> &
  VariantProps<typeof testimonialsVariants> & {
    title: string
    quotes: readonly TestimonialQuote[]
  }) {
  const headingId = React.useId()
  const resolved = variant ?? "rail"
  const railRef = React.useRef<HTMLDivElement>(null)
  const quoteRefs = React.useRef<Array<HTMLElement | null>>([])
  const [index, setIndex] = React.useState(0)
  const lastIndex = Math.max(0, quotes.length - 1)
  const current = Math.min(index, lastIndex)

  const moveTo = (next: number) => {
    const bounded = Math.max(0, Math.min(lastIndex, next))
    const rail = railRef.current
    const quote = quoteRefs.current[bounded]
    setIndex(bounded)
    if (rail && quote) scrollQuoteIntoRail(rail, quote)
  }

  const onRailScroll = () => {
    const rail = railRef.current
    if (!rail) return
    const railLeft = rail.getBoundingClientRect().left
    let best = 0
    let bestDistance = Number.POSITIVE_INFINITY
    quoteRefs.current.forEach((quote, quoteIndex) => {
      if (!quote) return
      const distance = Math.abs(quote.getBoundingClientRect().left - railLeft)
      if (distance < bestDistance) {
        best = quoteIndex
        bestDistance = distance
      }
    })
    setIndex((previous) => (previous === best ? previous : best))
  }

  const onRailKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (quotes.length === 0) return
    if (event.key === "ArrowRight") moveTo(current + 1)
    else if (event.key === "ArrowLeft") moveTo(current - 1)
    else if (event.key === "Home") moveTo(0)
    else if (event.key === "End") moveTo(lastIndex)
    else return
    event.preventDefault()
  }

  const shown = quotes[current]

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(testimonialsVariants({ variant: resolved }), className)}
    >
      <div className="flex min-w-0 flex-col gap-atelier-5 p-atelier-4 md:p-atelier-6">
        <div className="flex max-w-prose flex-col gap-atelier-3">
          <h2 id={headingId} className="font-display text-atelier-lg text-balance">
            {title}
          </h2>
          {children ? <div className="text-text-muted">{children}</div> : null}
        </div>

        {quotes.length === 0 ? (
          <p className="text-atelier-md text-text-muted">Aucune citation n'est fournie.</p>
        ) : resolved === "stack" ? (
          <div className="min-w-0">
            {quotes.map((quote) => (
              <Quote key={`${quote.name}-${quote.role}`} quote={quote} variant="stack" />
            ))}
          </div>
        ) : (
          <>
            <div className="flex flex-wrap gap-atelier-2">
              <button
                type="button"
                className={controlVariants()}
                onClick={() => moveTo(current - 1)}
                disabled={current === 0}
              >
                Citation précédente
              </button>
              <button
                type="button"
                className={controlVariants()}
                onClick={() => moveTo(current + 1)}
                disabled={current === lastIndex}
              >
                Citation suivante
              </button>
            </div>
            <div
              ref={railRef}
              tabIndex={0}
              role="region"
              aria-roledescription="carrousel"
              aria-labelledby={headingId}
              onKeyDown={onRailKeyDown}
              onScroll={onRailScroll}
              className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-control pb-atelier-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              {quotes.map((quote, quoteIndex) => (
                <Quote
                  key={`${quote.name}-${quote.role}`}
                  quote={quote}
                  variant="rail"
                  current={quoteIndex === current}
                  quoteRef={(node) => {
                    quoteRefs.current[quoteIndex] = node
                  }}
                />
              ))}
            </div>
            {shown ? (
              <p className="text-atelier-sm text-text-muted" aria-live="polite">
                Citation affichée : {shown.name}, {shown.role}.
              </p>
            ) : null}
          </>
        )}
      </div>
    </section>
  )
}

function Quote({
  quote,
  variant,
  current = false,
  quoteRef,
}: {
  quote: TestimonialQuote
  variant: "rail" | "stack"
  current?: boolean
  quoteRef?: (node: HTMLElement | null) => void
}) {
  return (
    <blockquote
      ref={quoteRef}
      aria-current={variant === "rail" && current ? "true" : undefined}
      className={quoteVariants({ variant })}
    >
      <p className="font-display text-atelier-lg text-balance break-words">{quote.text}</p>
      <footer className="flex min-w-0 flex-col gap-atelier-1 text-atelier-sm">
        <span className="break-words text-text">{quote.name}</span>
        <span className="break-words text-text-muted">{quote.role}</span>
      </footer>
    </blockquote>
  )
}

export { Testimonials, testimonialsVariants }
export type { TestimonialQuote }
