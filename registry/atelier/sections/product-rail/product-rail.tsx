/**
 * Rail de produits pour une boutique.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@dhxwhy/components/product-rail-gallery
 * Auteur : DHxWhy
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : les pièces sont des props, le rail se parcourt
 * au clavier, la pièce retenue s'affiche en grand pour s'y projeter.
 * Pas de physique, pas de dépendance ajoutée. Les aperçus, images et
 * textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@dhxwhy/components/product-rail-gallery"

const productRailVariants = cva("min-w-0 max-w-full bg-surface font-body text-text", {
  variants: {
    variant: {
      browse: "",
      fitting: "",
    },
  },
  defaultVariants: {
    variant: "fitting",
  },
})

const projectionVariants = cva(
  "flex min-w-0 flex-col gap-atelier-4 rounded-control bg-accent p-atelier-4 text-accent-text md:p-atelier-6",
  {
    variants: {
      media: {
        present: "md:flex-row md:items-center",
        absent: "",
      },
    },
    defaultVariants: {
      media: "absent",
    },
  },
)

const pieceVariants = cva(
  "flex w-2/5 min-w-0 shrink-0 snap-start flex-col items-center gap-atelier-2 bg-transparent px-atelier-2 pb-atelier-2 text-center font-body text-text focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-safe:transition-colors sm:w-1/4 lg:w-1/6",
)

const hookVariants = cva("-mt-px h-atelier-5 w-px", {
  variants: {
    state: {
      current: "bg-accent",
      rest: "bg-border",
    },
  },
  defaultVariants: {
    state: "rest",
  },
})

type ProductRailProduct = {
  id: string
  name: string
  /** Prix déjà rédigé par le projet. Le composant n'invente pas de montant. */
  price?: string
  media?: React.ReactNode
}

function placeMedia(media: React.ReactNode) {
  if (React.isValidElement(media)) return React.cloneElement(media)
  return media
}

function prefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function scrollPieceIntoRail(rail: HTMLElement, piece: HTMLElement) {
  const railBox = rail.getBoundingClientRect()
  const pieceBox = piece.getBoundingClientRect()
  const style = window.getComputedStyle(rail)
  const padLeft = Number.parseFloat(style.paddingLeft) || 0
  const padRight = Number.parseFloat(style.paddingRight) || 0
  const leftGap = pieceBox.left - (railBox.left + padLeft)
  const rightGap = pieceBox.right - (railBox.right - padRight)
  if (leftGap >= 0 && rightGap <= 0) return
  const delta = leftGap < 0 ? leftGap : rightGap
  rail.scrollTo({
    left: rail.scrollLeft + delta,
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  })
}

function ProductRail({
  title,
  children,
  products,
  variant = "fitting",
  activeId,
  defaultActiveId,
  onActiveChange,
  className,
}: React.ComponentProps<"section"> &
  VariantProps<typeof productRailVariants> & {
    title: string
    products: readonly ProductRailProduct[]
    activeId?: string
    defaultActiveId?: string
    onActiveChange?: (id: string) => void
  }) {
  const headingId = React.useId()
  const projectionId = React.useId()
  const resolved = variant ?? "fitting"
  const isControlled = activeId !== undefined
  const [uncontrolledId, setUncontrolledId] = React.useState(defaultActiveId ?? "")
  const railRef = React.useRef<HTMLDivElement>(null)
  const pieceRefs = React.useRef<Array<HTMLButtonElement | null>>([])

  const rawId = isControlled ? activeId : uncontrolledId
  const resolvedId = products.some((product) => product.id === rawId)
    ? rawId
    : (products[0]?.id ?? "")
  const active = products.find((product) => product.id === resolvedId)

  const selectAt = (index: number) => {
    const product = products[index]
    const piece = pieceRefs.current[index]
    const rail = railRef.current
    if (!product || !piece) return
    if (product.id !== resolvedId) {
      if (!isControlled) setUncontrolledId(product.id)
      onActiveChange?.(product.id)
    }
    piece.focus({ preventScroll: true })
    if (rail) scrollPieceIntoRail(rail, piece)
  }

  const onRailKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (products.length === 0) return
    const current = Math.max(
      0,
      products.findIndex((product) => product.id === resolvedId),
    )
    let next = current
    if (event.key === "ArrowRight") next = Math.min(products.length - 1, current + 1)
    else if (event.key === "ArrowLeft") next = Math.max(0, current - 1)
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = products.length - 1
    else return
    event.preventDefault()
    selectAt(next)
  }

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(productRailVariants({ variant: resolved }), className)}
    >
      <div className="flex min-w-0 flex-col gap-atelier-5 p-atelier-4 md:p-atelier-6">
        <div className="flex max-w-prose flex-col gap-atelier-3">
          <h2 id={headingId} className="font-display text-atelier-lg text-balance">
            {title}
          </h2>
          {children ? <div className="text-text-muted">{children}</div> : null}
        </div>

        {products.length === 0 || !active ? (
          <p className="text-atelier-md text-text-muted">Aucune pièce n'est posée sur le rail.</p>
        ) : (
          <>
            {resolved === "fitting" ? (
              <div
                id={projectionId}
                className={projectionVariants({ media: active.media ? "present" : "absent" })}
              >
                {active.media ? (
                  <div className="w-full min-w-0 md:w-2/5 [&_img]:h-auto [&_img]:w-full [&_svg]:h-auto [&_svg]:w-full">
                    {placeMedia(active.media)}
                  </div>
                ) : null}
                <div className="flex min-w-0 flex-1 flex-col gap-atelier-2">
                  <h3 className="font-display text-atelier-lg text-balance">{active.name}</h3>
                  {active.price ? <p className="text-atelier-md">{active.price}</p> : null}
                </div>
              </div>
            ) : null}

            <div className="min-w-0">
              <div aria-hidden="true" className="h-px bg-text" />
              <div
                ref={railRef}
                role="listbox"
                aria-labelledby={headingId}
                aria-orientation="horizontal"
                aria-controls={resolved === "fitting" ? projectionId : undefined}
                onKeyDown={onRailKeyDown}
                className="flex snap-x snap-proximity gap-atelier-2 overflow-x-auto overscroll-x-contain px-atelier-2 py-atelier-2"
              >
                {products.map((product, index) => {
                  const state = product.id === resolvedId ? "current" : "rest"
                  return (
                    <button
                      key={product.id}
                      ref={(node) => {
                        pieceRefs.current[index] = node
                      }}
                      type="button"
                      role="option"
                      aria-selected={state === "current"}
                      tabIndex={state === "current" ? 0 : -1}
                      className={pieceVariants()}
                      onClick={() => selectAt(index)}
                    >
                      <span aria-hidden="true" className={hookVariants({ state })} />
                      {product.media ? (
                        <span
                          aria-hidden={resolved === "fitting" ? true : undefined}
                          className="w-full min-w-0 [&_img]:h-auto [&_img]:w-full [&_svg]:h-auto [&_svg]:w-full"
                        >
                          {placeMedia(product.media)}
                        </span>
                      ) : null}
                      <span
                        className={cn(
                          "w-full font-display text-atelier-md text-balance wrap-break-word",
                          state === "current" && "underline underline-offset-4",
                        )}
                      >
                        {product.name}
                      </span>
                      {product.price ? (
                        <span className="w-full text-atelier-sm text-text-muted wrap-break-word">
                          {product.price}
                        </span>
                      ) : null}
                    </button>
                  )
                })}
              </div>
            </div>

            <p className="text-atelier-sm text-text-muted">
              Pièce retenue : {active.name}
              {active.price ? `. ${active.price}` : "."}
            </p>
          </>
        )}
      </div>
    </section>
  )
}

export { ProductRail, productRailVariants }
export type { ProductRailProduct }
