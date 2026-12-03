/**
 * Récapitulatif de panier pour une boutique.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@infiniterraetincelle/components/checkout-cart
 * Auteur : terra vidhal
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : les lignes sont des props (nom, prix déjà rédigé,
 * quantité). Le total est un texte fourni, jamais calculé ici. Chaque ligne
 * peut être retirée. Pas de paiement, pas d'animation de montant, pas de
 * dépendance ajoutée. Les aperçus, images et textes de la page d'origine
 * ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@infiniterraetincelle/components/checkout-cart"

const cartSummaryVariants = cva("min-w-0 max-w-full bg-surface font-body text-text", {
  variants: {
    variant: {
      lines: "",
      summary: "",
    },
  },
  defaultVariants: {
    variant: "lines",
  },
})

const lineVariants = cva(
  "flex min-w-0 flex-col gap-atelier-3 border-b border-border py-atelier-4 last:border-b-0 md:flex-row md:items-center md:justify-between md:gap-atelier-5",
  {
    variants: {
      variant: {
        lines: "",
        summary: "",
      },
    },
    defaultVariants: {
      variant: "lines",
    },
  },
)

const actionVariants = cva(
  "inline-flex items-center justify-center rounded-control border font-body text-atelier-sm motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      intent: {
        quantity: "border-border bg-surface px-atelier-3 py-atelier-2 text-text hover:bg-surface-muted",
        remove: "border-border bg-surface-muted px-atelier-3 py-atelier-2 text-text hover:bg-surface",
      },
    },
    defaultVariants: {
      intent: "quantity",
    },
  },
)

const totalVariants = cva(
  "flex min-w-0 flex-col gap-atelier-2 border-t border-border pt-atelier-4 md:flex-row md:items-baseline md:justify-between",
  {
    variants: {
      variant: {
        lines: "",
        summary: "bg-surface-muted px-atelier-4 py-atelier-4",
      },
    },
    defaultVariants: {
      variant: "lines",
    },
  },
)

type CartSummaryLine = {
  id: string
  name: string
  /** Prix déjà rédigé par le projet. Le composant ne le multiplie pas. */
  price?: string
  quantity: number
}

function CartSummary({
  title,
  children,
  lines,
  total,
  variant = "lines",
  onRemove,
  onQuantityChange,
  className,
}: React.ComponentProps<"section"> &
  VariantProps<typeof cartSummaryVariants> & {
    title: string
    lines: readonly CartSummaryLine[]
    /** Total déjà rédigé. Absent : l'emplacement n'est pas affiché. */
    total?: string
    onRemove?: (id: string) => void
    onQuantityChange?: (id: string, quantity: number) => void
  }) {
  const headingId = React.useId()
  const totalId = React.useId()
  const resolved = variant ?? "lines"
  const editable = resolved === "lines" && onQuantityChange !== undefined
  const totalText = total?.trim() ? total : undefined

  const changeQuantity = (line: CartSummaryLine, delta: number) => {
    if (!onQuantityChange) return
    const next = line.quantity + delta
    if (next < 1) return
    onQuantityChange(line.id, next)
  }

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(cartSummaryVariants({ variant: resolved }), className)}
    >
      <div className="flex min-w-0 flex-col gap-atelier-5 p-atelier-4 md:p-atelier-6">
        <div className="flex max-w-prose flex-col gap-atelier-3">
          <h2 id={headingId} className="font-display text-atelier-lg text-balance">
            {title}
          </h2>
          {children ? <div className="text-text-muted">{children}</div> : null}
        </div>

        {lines.length === 0 ? (
          <p className="text-atelier-md text-text-muted">Le panier ne contient aucune pièce.</p>
        ) : (
          <ul aria-labelledby={headingId} className="min-w-0">
            {lines.map((line) => (
              <li key={line.id} className={lineVariants({ variant: resolved })}>
                <div className="flex min-w-0 flex-1 flex-col gap-atelier-1">
                  <h3 className="font-display text-atelier-md text-balance wrap-break-word">
                    {line.name}
                  </h3>
                  {line.price ? (
                    <p className="text-atelier-sm text-text-muted wrap-break-word">{line.price}</p>
                  ) : null}
                </div>

                <div className="flex min-w-0 flex-wrap items-center gap-atelier-3">
                  {editable ? (
                    <div
                      role="group"
                      aria-label={`Quantité de ${line.name}`}
                      className="flex items-center gap-atelier-2"
                    >
                      <button
                        type="button"
                        className={actionVariants({ intent: "quantity" })}
                        aria-label={`Diminuer la quantité de ${line.name}`}
                        disabled={line.quantity <= 1}
                        onClick={() => changeQuantity(line, -1)}
                      >
                        Moins
                      </button>
                      <span className="min-w-8 text-center text-atelier-md tabular-nums" aria-live="polite">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        className={actionVariants({ intent: "quantity" })}
                        aria-label={`Augmenter la quantité de ${line.name}`}
                        onClick={() => changeQuantity(line, 1)}
                      >
                        Plus
                      </button>
                    </div>
                  ) : (
                    <p className="text-atelier-md">
                      Quantité : <span className="tabular-nums">{line.quantity}</span>
                    </p>
                  )}

                  <button
                    type="button"
                    className={actionVariants({ intent: "remove" })}
                    onClick={() => onRemove?.(line.id)}
                  >
                    Retirer {line.name}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {totalText ? (
          <div className={totalVariants({ variant: resolved })}>
            <p id={totalId} className="text-atelier-sm text-text-muted">
              Total fourni par la boutique
            </p>
            <p aria-labelledby={totalId} className="font-display text-atelier-lg text-balance wrap-break-word">
              {totalText}
            </p>
          </div>
        ) : null}
      </div>
    </section>
  )
}

export { CartSummary, cartSummaryVariants }
export type { CartSummaryLine }
