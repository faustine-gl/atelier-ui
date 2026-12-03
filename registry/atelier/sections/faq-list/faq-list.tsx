/**
 * Liste de questions pour une page de galerie.
 *
 * Dérivé d'un Pen public, réécrit. La page codepen.io est restée bloquée
 * par Cloudflare. Le rendu pleine page a été lu : il ne porte pas
 * d'autre licence. Un Pen public est alors MIT.
 * Source : https://codepen.io/nodws/pen/MYKGxVO
 * Auteur : nodws (identifiant CodePen, nom absent du rendu lu)
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : questions et réponses en props, balises
 * details et summary, attribut name pour n'en ouvrir qu'une, jetons
 * du thème. La question reste lisible quand la réponse est ouverte.
 * Le CSS du Pen n'est pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien de la source, gardé dans le code : l'installeur retire le commentaire de tête.
const sourceUrl = "https://codepen.io/nodws/pen/MYKGxVO"

const faqListVariants = cva(
  "min-w-0 bg-surface px-atelier-4 py-atelier-6 font-body text-text md:px-atelier-6",
  {
    variants: {
      disposition: {
        liste: "",
        bande: "",
      },
      ouverture: {
        une: "",
        plusieurs: "",
      },
    },
    defaultVariants: {
      disposition: "liste",
      ouverture: "une",
    },
  },
)

const listVariants = cva("mt-atelier-5 min-w-0", {
  variants: {
    disposition: {
      liste: "flex flex-col border-t border-border",
      bande: "flex flex-col gap-atelier-3 md:flex-row md:items-stretch",
    },
  },
  defaultVariants: {
    disposition: "liste",
  },
})

const itemVariants = cva("min-w-0", {
  variants: {
    disposition: {
      liste: "border-b border-border",
      bande:
        "rounded-control border border-border bg-surface shadow-1 md:flex-none md:has-[details[open]]:flex-1",
    },
  },
  defaultVariants: {
    disposition: "liste",
  },
})

const detailsVariants = cva("group min-w-0 open:bg-surface-muted", {
  variants: {
    disposition: {
      liste: "",
      bande: "h-full",
    },
  },
  defaultVariants: {
    disposition: "liste",
  },
})

const summaryVariants = cva(
  "cursor-pointer break-words px-atelier-4 py-atelier-3 text-left font-body text-atelier-md text-text marker:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
  {
    variants: {
      disposition: {
        liste: "",
        bande:
          "md:px-atelier-3 md:[writing-mode:vertical-rl] md:group-open:[writing-mode:horizontal-tb]",
      },
    },
    defaultVariants: {
      disposition: "liste",
    },
  },
)

const answerVariants = cva(
  "max-w-prose break-words px-atelier-4 pb-atelier-4 text-atelier-md text-text-muted [&_a]:underline [&_a]:underline-offset-4 [&_a]:focus-visible:outline-none [&_a]:focus-visible:ring-2 [&_a]:focus-visible:ring-focus [&_a]:focus-visible:ring-offset-2 [&_a]:focus-visible:ring-offset-surface",
  {
    variants: {
      disposition: {
        liste: "",
        bande: "md:py-atelier-4",
      },
    },
    defaultVariants: {
      disposition: "liste",
    },
  },
)

type FaqEntry = {
  id: string
  question: string
  answer: React.ReactNode
  /**
   * Ouverte au premier affichage. En mode « une », seule la première
   * entrée marquée ainsi reste ouverte.
   */
  open?: boolean
}

function FaqDetails({
  initiallyOpen = false,
  onToggle,
  ...props
}: React.ComponentProps<"details"> & { initiallyOpen?: boolean }) {
  const [open, setOpen] = React.useState(initiallyOpen)

  return (
    <details
      {...props}
      open={open}
      onToggle={(event) => {
        setOpen(event.currentTarget.open)
        onToggle?.(event)
      }}
    />
  )
}

function FaqList({
  title,
  items,
  children,
  disposition = "liste",
  ouverture = "une",
  className,
  ...props
}: React.ComponentProps<"section"> &
  VariantProps<typeof faqListVariants> & {
    title: string
    items: readonly FaqEntry[]
  }) {
  const headingId = React.useId()
  const groupName = `faq-${React.useId().replace(/:/g, "")}`
  const resolvedDisposition = disposition ?? "liste"
  const resolvedOuverture = ouverture ?? "une"
  const flagged = items.filter((item) => item.open)
  const seeded = resolvedOuverture === "une" ? flagged.slice(0, 1) : flagged
  const openIds = new Set(seeded.map((item) => item.id))

  return (
    <section
      aria-labelledby={headingId}
      {...props}
      data-source={sourceUrl}
      className={cn(
        faqListVariants({ disposition: resolvedDisposition, ouverture: resolvedOuverture }),
        className,
      )}
    >
      <div className="flex max-w-prose flex-col gap-atelier-3">
        <h2 id={headingId} className="font-display text-atelier-lg text-balance">
          {title}
        </h2>
        {children ? <div className="text-text-muted">{children}</div> : null}
      </div>
      {items.length > 0 ? (
        <ul className={listVariants({ disposition: resolvedDisposition })}>
          {items.map((item) => (
            <li key={item.id} className={itemVariants({ disposition: resolvedDisposition })}>
              <FaqDetails
                id={item.id}
                initiallyOpen={openIds.has(item.id)}
                {...(resolvedOuverture === "une" ? { name: groupName } : {})}
                className={detailsVariants({ disposition: resolvedDisposition })}
              >
                <summary className={summaryVariants({ disposition: resolvedDisposition })}>
                  {item.question}
                </summary>
                <div className={answerVariants({ disposition: resolvedDisposition })}>{item.answer}</div>
              </FaqDetails>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}

export { FaqList, faqListVariants }
export type { FaqEntry }
