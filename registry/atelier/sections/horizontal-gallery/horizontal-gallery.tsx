/**
 * Galerie horizontale : des cadres carrés, de tailles différentes, à faire défiler.
 *
 * Dérivé d'un Pen public, licence MIT.
 * Source : https://codepen.io/sfi0zy/pen/PoGvYyy
 * Auteur : Ivan Bogachev
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : défilement natif, coins carrés, titres sous les cadres.
 * Pas de Locomotive Scroll. Les images de la démo ne sont pas reprises.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const sourceUrl = "https://codepen.io/sfi0zy/pen/PoGvYyy"

const frameVariants = cva(
  "overflow-hidden rounded-none bg-surface-muted [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_svg]:h-full [&_svg]:w-full",
  {
    variants: {
      format: {
        portrait: "aspect-3/4 w-44 sm:w-56",
        paysage: "aspect-4/3 w-64 sm:w-80",
        grand: "aspect-3/4 w-56 sm:w-72",
      },
    },
    defaultVariants: {
      format: "portrait",
    },
  },
)

const horizontalGalleryVariants = cva("bg-surface font-body text-text", {
  variants: {
    variant: {
      bande: "",
    },
  },
  defaultVariants: {
    variant: "bande",
  },
})

type HorizontalGalleryWork = {
  title: string
  detail?: string
  media: React.ReactNode
  format?: "portrait" | "paysage" | "grand"
}

function HorizontalGallery({
  title,
  works,
  variant = "bande",
  className,
  children,
}: React.ComponentProps<"section"> &
  VariantProps<typeof horizontalGalleryVariants> & {
    title: string
    works: readonly HorizontalGalleryWork[]
  }) {
  const headingId = React.useId()
  const resolved = variant ?? "bande"

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(horizontalGalleryVariants({ variant: resolved }), className)}
    >
      <header className="flex max-w-prose flex-col gap-atelier-3 px-atelier-4 pt-atelier-6 md:px-atelier-6">
        <h2 id={headingId} className="font-display text-atelier-lg text-balance">
          {title}
        </h2>
        {children ? <div className="text-text-muted">{children}</div> : null}
      </header>
      <ul className="m-0 flex list-none items-end gap-atelier-4 overflow-x-auto px-atelier-4 py-atelier-6 md:px-atelier-6">
        {works.map((work, index) => (
          <li key={`${work.title}-${index}`} className="shrink-0">
            <figure className="flex flex-col gap-atelier-2">
              <div className={frameVariants({ format: work.format ?? "portrait" })}>
                {work.media}
              </div>
              <figcaption>
                <p className="font-display text-atelier-sm text-balance">{work.title}</p>
                {work.detail ? <p className="text-atelier-sm text-text-muted">{work.detail}</p> : null}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

export { HorizontalGallery, horizontalGalleryVariants }
export type { HorizontalGalleryWork }
