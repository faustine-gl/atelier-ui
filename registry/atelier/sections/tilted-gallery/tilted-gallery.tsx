/**
 * Galerie penchée : une rangée d'œuvres qui avance, inclinée vers la salle.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@ruixen.ui/components/tilted-grid-hero
 * Auteur : Ruixen
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : la rangée s'incline et défile en CSS.
 * Chaque œuvre reste dans une liste à l'arrêt, avec son titre.
 * Pas de dépendance ajoutée. Les aperçus, images et textes de la
 * page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const sourceUrl = "https://21st.dev/@ruixen.ui/components/tilted-grid-hero"

const streamCss = `
@keyframes tilted-gallery-shift {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-50%, 0, 0); }
}
@media (prefers-reduced-motion: no-preference) {
  .tilted-gallery-shift {
    animation: tilted-gallery-shift 46s linear infinite;
  }
}
.tilted-gallery-viewport:hover .tilted-gallery-shift,
.tilted-gallery-motion:has(:checked) .tilted-gallery-shift {
  animation-play-state: paused;
}
@media (prefers-reduced-motion: reduce) {
  .tilted-gallery-motion { display: none; }
}
`

const tiltedGalleryVariants = cva("overflow-x-clip bg-surface font-body text-text", {
  variants: {
    variant: {
      flux: "",
      posee: "",
    },
  },
  defaultVariants: {
    variant: "flux",
  },
})

type TiltedGalleryWork = {
  title: string
  detail?: string
  media: React.ReactNode
}

function Card({ work }: { work: TiltedGalleryWork }) {
  return (
    <figure className="w-52 shrink-0 sm:w-64">
      <div className="aspect-3/4 overflow-hidden rounded-control bg-surface-muted shadow-2 [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_svg]:h-full [&_svg]:w-full">
        {work.media}
      </div>
      <figcaption className="mt-atelier-2 font-display text-atelier-sm text-balance">{work.title}</figcaption>
    </figure>
  )
}

function TiltedGallery({
  title,
  works,
  variant = "flux",
  pauseLabel = "Pause de la galerie",
  className,
  children,
}: React.ComponentProps<"section"> &
  VariantProps<typeof tiltedGalleryVariants> & {
    title: string
    works: readonly TiltedGalleryWork[]
    pauseLabel?: string
  }) {
  const headingId = React.useId()
  const pauseId = React.useId()
  const resolved = variant ?? "flux"
  const moving = resolved === "flux" && works.length > 1

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(tiltedGalleryVariants({ variant: resolved }), className)}
    >
      <header className="flex max-w-prose flex-col gap-atelier-3 px-atelier-4 py-atelier-6 md:px-atelier-6">
        <h2 id={headingId} className="font-display text-atelier-lg text-balance">
          {title}
        </h2>
        {children ? <div className="text-text-muted">{children}</div> : null}
      </header>

      {moving ? (
        <>
          <style>{streamCss}</style>
          <div className="tilted-gallery-motion flex flex-col gap-atelier-4">
            <div className="flex items-center gap-atelier-3 px-atelier-4 md:px-atelier-6">
              <input
                id={pauseId}
                type="checkbox"
                className="size-atelier-5 shrink-0 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              />
              <label htmlFor={pauseId} className="text-atelier-sm">
                {pauseLabel}
              </label>
            </div>
            <div
              className="tilted-gallery-viewport overflow-hidden py-atelier-6"
              style={{ perspective: "875px" }}
            >
              <div
                inert
                aria-hidden="true"
                className="pointer-events-none [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
                style={{ transform: "rotateX(14deg)" }}
              >
                <div className="tilted-gallery-shift flex w-max">
                  <ul className="m-0 flex list-none gap-atelier-4 p-0 pr-atelier-4">
                    {works.map((work, index) => (
                      <li key={`lane-${work.title}-${index}`}>
                        <Card work={work} />
                      </li>
                    ))}
                  </ul>
                  <ul className="m-0 flex list-none gap-atelier-4 p-0 pr-atelier-4" aria-hidden="true">
                    {works.map((work, index) => (
                      <li key={`loop-${work.title}-${index}`}>
                        <Card work={work} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="overflow-hidden px-atelier-4 py-atelier-6 md:px-atelier-6" style={{ perspective: "875px" }}>
          <ul
            className="m-0 flex list-none gap-atelier-4 overflow-x-auto p-0"
            style={{ transform: "rotateX(8deg)" }}
          >
            {works.map((work, index) => (
              <li key={`still-${work.title}-${index}`}>
                <Card work={work} />
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="px-atelier-4 pb-atelier-6 md:px-atelier-6">
        <ul aria-label="Liste des œuvres" className="m-0 list-none divide-y divide-border border-y border-border p-0">
          {works.map((work, index) => (
            <li key={`list-${work.title}-${index}`} className="flex items-center gap-atelier-4 py-atelier-3">
              <div className="aspect-3/4 w-16 shrink-0 overflow-hidden rounded-control bg-surface-muted [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_svg]:h-full [&_svg]:w-full">
                {work.media}
              </div>
              <div className="min-w-0">
                <p className="font-display text-atelier-md text-balance">{work.title}</p>
                {work.detail ? <p className="text-atelier-sm text-text-muted">{work.detail}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export { TiltedGallery, tiltedGalleryVariants }
export type { TiltedGalleryWork }
