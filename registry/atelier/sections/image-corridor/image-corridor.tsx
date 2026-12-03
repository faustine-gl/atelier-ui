/**
 * Couloir d'images pour présenter des œuvres, surtout des peintures.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@helloweblisy/components/endless
 * Auteur : Weblisy
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : jetons du thème, grille calme ou défilement CSS.
 * Le défilement n'est pas le seul accès aux œuvres. Pas de GSAP.
 * Les aperçus, images et textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@helloweblisy/components/endless"

const corridorMotionCss = `
@keyframes image-corridor-shift {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-50%, 0, 0); }
}
@media (prefers-reduced-motion: no-preference) {
  .image-corridor-shift {
    animation: image-corridor-shift 48s linear infinite;
  }
}
.image-corridor-viewport:hover .image-corridor-shift,
.image-corridor-motion:has(:checked) .image-corridor-shift {
  animation-play-state: paused;
}
@media (prefers-reduced-motion: reduce) {
  .image-corridor-motion { display: none; }
}
@media print {
  .image-corridor-motion { display: none; }
}
`

const imageCorridorVariants = cva(
  "flex min-w-0 max-w-full flex-col gap-atelier-6 overflow-x-clip bg-surface py-atelier-6 font-body text-text",
  {
    variants: {
      variant: {
        grid: "",
        scroll: "",
      },
    },
    defaultVariants: {
      variant: "grid",
    },
  },
)

const laneVariants = cva("m-0 min-w-0 list-none p-0", {
  variants: {
    variant: {
      grid: "grid grid-cols-1 gap-atelier-6 px-atelier-4 sm:grid-cols-2 md:px-atelier-6 lg:grid-cols-3",
      scroll: "flex w-max gap-atelier-5 pr-atelier-5",
    },
  },
  defaultVariants: {
    variant: "grid",
  },
})

const frameVariants = cva(
  "overflow-hidden rounded-control [&_img]:block [&_img]:h-full [&_img]:w-full [&_img]:object-contain [&_svg]:block [&_svg]:h-full [&_svg]:w-full",
  {
    variants: {
      placement: {
        grid: "aspect-3/4 w-full bg-surface-muted",
        strip: "aspect-3/4 w-full bg-surface",
        list: "aspect-3/4 w-24 shrink-0 bg-surface-muted",
      },
    },
  },
)

type Placement = "grid" | "strip" | "list"

type ImageCorridorWork = {
  title: string
  detail?: string
  href?: string
  media?: React.ReactNode
}

function renderMedia(media: React.ReactNode) {
  if (React.isValidElement(media)) return React.cloneElement(media)
  return media
}

function MaybeLink({
  href,
  className,
  tabIndex,
  children,
}: {
  href?: string
  className?: string
  tabIndex?: number
  children: React.ReactNode
}) {
  if (!href) return <div className={className}>{children}</div>

  return (
    <a
      href={href}
      tabIndex={tabIndex}
      className={cn(
        "rounded-control text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
        className,
      )}
    >
      {children}
    </a>
  )
}

function WorkView({ work, placement }: { work: ImageCorridorWork; placement: Placement }) {
  const TitleTag = placement === "strip" ? "p" : "h3"

  return (
    <li
      className={cn(
        placement === "strip" ? "w-64 shrink-0" : "min-w-0",
        placement === "list" && "py-atelier-4",
      )}
    >
      <figure className="min-w-0">
        <MaybeLink
          href={work.href}
          tabIndex={placement === "strip" ? -1 : undefined}
          className={cn(
            "flex min-w-0",
            placement === "list" ? "flex-row items-start gap-atelier-4" : "flex-col gap-atelier-3",
          )}
        >
          {work.media ? (
            <div className={frameVariants({ placement })}>{renderMedia(work.media)}</div>
          ) : null}
          <figcaption
            className={cn(
              "flex min-w-0 flex-col gap-atelier-1",
              placement === "list" && "flex-1",
            )}
          >
            <TitleTag
              className={cn(
                "font-display text-balance break-words text-text",
                placement === "strip" ? "text-atelier-sm" : "text-atelier-md",
                work.href && "underline decoration-border underline-offset-4",
              )}
            >
              {work.title}
            </TitleTag>
            {work.detail ? (
              <p className="text-atelier-sm text-text-muted">{work.detail}</p>
            ) : null}
          </figcaption>
        </MaybeLink>
      </figure>
    </li>
  )
}

function ImageCorridor({
  title,
  children,
  works,
  variant = "grid",
  pauseLabel = "Pause du défilement",
  className,
}: React.ComponentProps<"section"> &
  VariantProps<typeof imageCorridorVariants> & {
    title: string
    works: readonly ImageCorridorWork[]
    pauseLabel?: string
  }) {
  const headingId = React.useId()
  const pauseId = React.useId()
  const pauseHintId = React.useId()
  const resolved = variant ?? "grid"
  const hasWorks = works.length > 0

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(imageCorridorVariants({ variant: resolved }), className)}
    >
      <header className="flex max-w-prose flex-col gap-atelier-3 px-atelier-4 md:px-atelier-6">
        <h2 id={headingId} className="font-display text-atelier-lg text-balance">
          {title}
        </h2>
        {children ? <div className="text-text-muted">{children}</div> : null}
      </header>

      {hasWorks && resolved === "grid" ? (
        <ul className={laneVariants({ variant: "grid" })}>
          {works.map((work, index) => (
            <WorkView key={`${work.title}-${index}`} work={work} placement="grid" />
          ))}
        </ul>
      ) : null}

      {hasWorks && resolved === "scroll" ? (
        <>
          <style>{corridorMotionCss}</style>
          <div className="image-corridor-motion flex flex-col gap-atelier-4">
            <div className="flex items-center gap-atelier-3 px-atelier-4 md:px-atelier-6">
              <input
                id={pauseId}
                type="checkbox"
                aria-describedby={pauseHintId}
                className="size-atelier-5 shrink-0 accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              />
              <label htmlFor={pauseId} className="text-atelier-sm text-text">
                {pauseLabel}
              </label>
              <p id={pauseHintId} className="sr-only">
                Le couloir visuel se met en pause. La liste des œuvres reste en place.
              </p>
            </div>
            <div className="image-corridor-viewport overflow-hidden bg-surface-muted py-atelier-5">
              <div inert aria-hidden="true" className="pointer-events-none">
                <div className="image-corridor-shift flex w-max items-start">
                  <ul className={laneVariants({ variant: "scroll" })}>
                    {works.map((work, index) => (
                      <WorkView key={`lane-${work.title}-${index}`} work={work} placement="strip" />
                    ))}
                  </ul>
                  <ul className={laneVariants({ variant: "scroll" })} aria-hidden="true">
                    {works.map((work, index) => (
                      <WorkView key={`loop-${work.title}-${index}`} work={work} placement="strip" />
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="px-atelier-4 md:px-atelier-6">
            <ul
              aria-label="Liste des œuvres"
              className="m-0 list-none divide-y divide-border border-y border-border p-0"
            >
              {works.map((work, index) => (
                <WorkView key={`list-${work.title}-${index}`} work={work} placement="list" />
              ))}
            </ul>
          </div>
        </>
      ) : null}
    </section>
  )
}

export { ImageCorridor, imageCorridorVariants, type ImageCorridorWork }
