/**
 * Visionneuse d'une œuvre : le titre, l'image et la légende sont sur la page,
 * et l'image peut s'agrandir dans un dialogue.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@infiniterraetincelle/components/image-zoom
 * Auteur : terra vidhal
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : jetons du thème, dialogue natif, focus rendu au bouton.
 * Pas de bibliothèque d'animation, pas de loupe, pas de comparateur.
 * Les aperçus, images et textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@infiniterraetincelle/components/image-zoom"

const artworkViewerVariants = cva(
  "min-w-0 max-w-full overflow-x-clip bg-surface py-atelier-6 font-body text-text",
  {
    variants: {
      variant: {
        stacked: "",
        beside: "",
      },
    },
    defaultVariants: {
      variant: "stacked",
    },
  },
)

const figureVariants = cva("m-0 flex min-w-0 flex-col gap-atelier-4", {
  variants: {
    variant: {
      stacked: "",
      beside:
        "md:grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] md:items-start md:gap-atelier-6",
    },
  },
  defaultVariants: {
    variant: "stacked",
  },
})

const frameVariants = cva("overflow-hidden rounded-control bg-surface-muted", {
  variants: {
    place: {
      page: "w-full max-w-sm [&_img]:block [&_img]:h-auto [&_img]:w-full [&_svg]:block [&_svg]:h-auto [&_svg]:w-full",
      enlarged:
        "mx-auto w-fit max-w-full bg-transparent [&_img]:block [&_img]:h-auto [&_img]:max-h-[75vh] [&_img]:w-auto [&_img]:max-w-full [&_svg]:block [&_svg]:h-[75vh] [&_svg]:max-h-[75vh] [&_svg]:w-auto [&_svg]:max-w-full",
    },
  },
})

const enlargeButtonVariants = cva(
  "inline-flex max-w-full items-center justify-center rounded-control border border-transparent bg-accent px-atelier-4 py-atelier-2 text-center font-body text-atelier-md text-accent-text shadow-1 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
)

const closeButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-control border border-border bg-surface px-atelier-3 py-atelier-2 font-body text-atelier-sm text-text hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
)

const dialogVariants = cva(
  "m-0 h-full max-h-none w-full max-w-none border-0 bg-transparent p-0 open:flex open:items-center open:justify-center open:bg-text/45 open:p-atelier-4",
)

function renderMedia(media: React.ReactNode) {
  if (React.isValidElement(media)) return React.cloneElement(media)
  return media
}

function ArtworkViewer({
  title,
  media,
  caption,
  variant = "stacked",
  enlargeLabel = "Agrandir l'œuvre",
  closeLabel = "Fermer l'agrandissement",
  open: openControlled,
  defaultOpen = false,
  onOpenChange,
  className,
  ...props
}: React.ComponentProps<"section"> &
  VariantProps<typeof artworkViewerVariants> & {
    title: string
    media: React.ReactNode
    caption: string
    enlargeLabel?: string
    closeLabel?: string
    defaultOpen?: boolean
    open?: boolean
    onOpenChange?: (open: boolean) => void
  }) {
  const [openUncontrolled, setOpenUncontrolled] = React.useState(defaultOpen)
  const open = openControlled ?? openUncontrolled
  const resolved = variant ?? "stacked"
  const headingId = React.useId()
  const dialogHeadingId = React.useId()
  const dialogId = React.useId()
  const dialogRef = React.useRef<HTMLDialogElement>(null)
  const closeRef = React.useRef<HTMLButtonElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const wasOpen = React.useRef(false)

  function setOpen(next: boolean) {
    onOpenChange?.(next)
    if (openControlled === undefined) setOpenUncontrolled(next)
  }

  React.useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open) {
      if (!dialog.open) dialog.showModal()
      closeRef.current?.focus()
      wasOpen.current = true
      return
    }

    if (dialog.open) dialog.close()
    if (wasOpen.current) {
      wasOpen.current = false
      triggerRef.current?.focus()
    }
  }, [open])

  return (
    <section
      {...props}
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      data-state={open ? "open" : "closed"}
      className={cn(artworkViewerVariants({ variant: resolved }), className)}
    >
      <div className="mx-auto flex w-full min-w-0 max-w-6xl flex-col gap-atelier-4 px-atelier-4 md:px-atelier-6">
        <h2 id={headingId} className="font-display text-atelier-lg text-balance">
          {title}
        </h2>
        <figure className={figureVariants({ variant: resolved })}>
          <div className={frameVariants({ place: "page" })}>{renderMedia(media)}</div>
          <figcaption className="flex min-w-0 flex-col items-start gap-atelier-4">
            <p className="max-w-prose text-text-muted">{caption}</p>
            <button
              ref={triggerRef}
              type="button"
              className={enlargeButtonVariants()}
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls={dialogId}
              onClick={() => setOpen(true)}
            >
              {enlargeLabel}
            </button>
          </figcaption>
        </figure>
      </div>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={dialogHeadingId}
        className={dialogVariants()}
        onCancel={(event) => {
          event.preventDefault()
          setOpen(false)
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false)
        }}
        onClose={() => setOpen(false)}
      >
        <div className="flex max-h-full w-fit min-w-0 max-w-full flex-col gap-atelier-4 overflow-y-auto rounded-control border border-border bg-surface p-atelier-4 text-text shadow-3">
          <div className="sticky top-0 z-10 flex items-start justify-between gap-atelier-3 bg-surface">
            <h2 id={dialogHeadingId} className="min-w-0 font-display text-atelier-lg text-balance">
              {title}
            </h2>
            <button
              ref={closeRef}
              type="button"
              className={closeButtonVariants()}
              onClick={() => setOpen(false)}
            >
              {closeLabel}
            </button>
          </div>
          <div className={frameVariants({ place: "enlarged" })}>
            {open ? renderMedia(media) : null}
          </div>
          <p className="max-w-prose text-text-muted">{caption}</p>
        </div>
      </dialog>
    </section>
  )
}

export { ArtworkViewer, artworkViewerVariants }
