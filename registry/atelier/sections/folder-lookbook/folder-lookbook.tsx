/**
 * Chemise de portfolio : on l'ouvre pour voir des œuvres.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@kedhareswer/components/frosted-folder-lookbook
 * Auteur : Kedhareswer Naidu
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : chemise en papier, pince, dos, feuilles.
 * Pas de verre dépoli, pas de lueur, pas de suivi du pointeur.
 * Les aperçus, images et textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@kedhareswer/components/frosted-folder-lookbook"

const folderLookbookVariants = cva("bg-surface font-body text-text", {
  variants: {
    variant: {
      empilee: "",
      eventail: "",
    },
  },
  defaultVariants: {
    variant: "empilee",
  },
})

const triggerVariants = cva(
  "inline-flex max-w-full cursor-pointer items-center justify-center rounded-control border border-transparent bg-accent px-atelier-4 py-atelier-2 text-center font-body text-atelier-md text-accent-text shadow-1 motion-safe:transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
)

const clipVariants = cva(
  "pointer-events-none absolute right-atelier-4 z-10 -translate-y-1/2 motion-safe:transition-[top,transform] motion-safe:duration-300",
  {
    variants: {
      open: {
        true: "-top-atelier-6",
        false: "top-0",
      },
    },
    defaultVariants: {
      open: false,
    },
  },
)

const worksVariants = cva("m-0 flex min-w-0 list-none flex-col p-0", {
  variants: {
    layout: {
      liste: "divide-y divide-border",
      etalee: "gap-atelier-4 p-atelier-4 md:grid md:grid-cols-2",
    },
  },
  defaultVariants: {
    layout: "liste",
  },
})

const sheetVariants = cva("min-w-0", {
  variants: {
    listed: {
      true: "px-atelier-4 py-atelier-4",
      false: "",
    },
  },
  defaultVariants: {
    listed: true,
  },
})

const revealVariants = cva(
  "grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300",
  {
    variants: {
      visible: {
        true: "grid-rows-[1fr]",
        false: "grid-rows-[0fr]",
      },
    },
    defaultVariants: {
      visible: false,
    },
  },
)

type FolderLookbookWork = {
  title: string
  media: React.ReactNode
}

function FolderLookbook({
  title,
  works,
  variant = "empilee",
  open: openControlled,
  defaultOpen = false,
  onOpenChange,
  openLabel = "Ouvrir la chemise",
  closeLabel = "Fermer la chemise",
  className,
  ...props
}: React.ComponentProps<"section"> &
  VariantProps<typeof folderLookbookVariants> & {
    title: string
    works: readonly FolderLookbookWork[]
    openLabel?: string
    closeLabel?: string
    defaultOpen?: boolean
    open?: boolean
    onOpenChange?: (open: boolean) => void
  }) {
  const [openUncontrolled, setOpenUncontrolled] = React.useState(defaultOpen)
  const open = openControlled ?? openUncontrolled
  const resolved = variant ?? "empilee"
  const spread = resolved === "eventail" && open
  const headingId = React.useId()
  const panelId = React.useId()

  function setOpen(next: boolean) {
    onOpenChange?.(next)
    if (openControlled === undefined) setOpenUncontrolled(next)
  }

  return (
    <section
      {...props}
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-state={open ? "open" : "closed"}
      className={cn(
        folderLookbookVariants({ variant: resolved }),
        "px-atelier-4 py-atelier-6",
        className,
      )}
    >
      <div className="relative mx-auto w-full min-w-0 max-w-6xl pb-atelier-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-atelier-4 bottom-0 h-atelier-4 border border-border bg-surface shadow-1"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-atelier-2 bottom-atelier-1 h-atelier-4 border border-border bg-surface"
        />

        <div className="relative flex items-end">
          <h2
            id={headingId}
            className="relative z-10 -mb-px mr-[calc(var(--space-6)+var(--space-5))] min-w-0 break-words rounded-t-control border border-b-0 border-border bg-surface-muted px-atelier-4 py-atelier-2 font-display text-atelier-lg text-balance"
          >
            {title}
          </h2>
        </div>

        <div className="relative grid grid-cols-[auto_minmax(0,1fr)] rounded-control border border-border bg-surface-muted shadow-2">
          <div aria-hidden="true" data-clip="" className={clipVariants({ open })}>
            <span className="block h-atelier-2 w-atelier-6 rounded-control border-2 border-text bg-surface shadow-1" />
            <span className="flex w-atelier-6 justify-between px-atelier-1">
              <span className="h-atelier-4 w-atelier-1 bg-text" />
              <span className="h-atelier-4 w-atelier-1 bg-text" />
            </span>
          </div>
          <div aria-hidden="true" className="w-atelier-3 border-r border-border bg-surface" />
          <div className="min-w-0">
            <div className="border-b border-border p-atelier-4">
              <button
                type="button"
                className={triggerVariants()}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen(!open)}
              >
                {open ? closeLabel : openLabel}
              </button>
            </div>
            <ul
              id={panelId}
              className={worksVariants({ layout: spread ? "etalee" : "liste" })}
            >
              {works.map((work, index) => (
                <li
                  key={`${work.title}-${index}`}
                  className={sheetVariants({ listed: !spread })}
                >
                  <h3 className="break-words font-display text-atelier-md text-balance">
                    {work.title}
                  </h3>
                  <div className={revealVariants({ visible: open })}>
                    <div className="overflow-hidden">
                      <div
                        className="pt-atelier-3 [&_img]:h-auto [&_img]:max-w-full [&_img]:w-full [&_svg]:h-auto [&_svg]:max-w-full [&_svg]:w-full"
                        inert={!open ? true : undefined}
                      >
                        {work.media}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className={cn(revealVariants({ visible: !open }), "col-span-2")}>
            <div className="overflow-hidden">
              <div aria-hidden="true" className="h-atelier-6 border-t border-border bg-surface" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export type { FolderLookbookWork }
export { FolderLookbook, folderLookbookVariants }
