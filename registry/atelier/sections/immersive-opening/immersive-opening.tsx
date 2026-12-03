/**
 * Ouverture immersive : un visuel grandit pendant que la page défile.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@arunachalam/components/scroll-expansion-hero
 * Auteur : Arunachalam
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : le visuel grandit dans sa section, le titre
 * reste lisible dès le chargement, la page n'est pas bloquée.
 * Pas de next/image, pas de framer-motion. Les aperçus, images et
 * textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const sourceUrl = "https://21st.dev/@arunachalam/components/scroll-expansion-hero"

const immersiveOpeningVariants = cva("bg-surface font-body text-text", {
  variants: {
    variant: {
      galerie: "",
    },
  },
  defaultVariants: {
    variant: "galerie",
  },
})

function splitTitle(title: string) {
  const parts = title.trim().split(/\s+/)
  if (parts.length < 2) return { lead: title, rest: "" }
  return { lead: parts[0] ?? title, rest: parts.slice(1).join(" ") }
}

function ImmersiveOpening({
  title,
  detail,
  media,
  className,
  children,
  variant = "galerie",
}: React.ComponentProps<"section"> &
  VariantProps<typeof immersiveOpeningVariants> & {
    title: string
    detail?: string
    media: React.ReactNode
  }) {
  const headingId = React.useId()
  const timeline = `immersive${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`
  const { lead, rest } = splitTitle(title)
  const resolved = variant ?? "galerie"

  const motionCss = `
.${timeline}-stage { view-timeline-name: --${timeline}; view-timeline-axis: block; }
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .${timeline}-frame {
      width: 46%;
      height: 42%;
      animation: ${timeline}-grow linear both;
      animation-timeline: --${timeline};
      animation-range: entry 0% cover 48%;
    }
    .${timeline}-lead {
      animation: ${timeline}-left linear both;
      animation-timeline: --${timeline};
      animation-range: entry 0% cover 48%;
    }
    .${timeline}-rest {
      animation: ${timeline}-right linear both;
      animation-timeline: --${timeline};
      animation-range: entry 0% cover 48%;
    }
  }
}
@keyframes ${timeline}-grow {
  from { width: 46%; height: 42%; }
  to { width: 92%; height: 76%; }
}
@keyframes ${timeline}-left {
  from { transform: translateX(0); }
  to { transform: translateX(-8%); }
}
@keyframes ${timeline}-right {
  from { transform: translateX(0); }
  to { transform: translateX(8%); }
}
@media (prefers-reduced-motion: reduce) {
  .${timeline}-frame { width: 92%; height: 72%; }
}
`

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(immersiveOpeningVariants({ variant: resolved }), className)}
    >
      <style>{motionCss}</style>
      <div className={cn(`${timeline}-stage`, "relative h-[160vh]")}>
        <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
          <div
            className={cn(
              `${timeline}-frame`,
              "absolute overflow-hidden rounded-control bg-surface-muted shadow-2",
              "[&_img]:h-full [&_img]:w-full [&_img]:object-cover",
              "[&_svg]:h-full [&_svg]:w-full",
              "[&_video]:h-full [&_video]:w-full [&_video]:object-cover",
            )}
          >
            {media}
          </div>
          <div className="pointer-events-none relative z-10 flex max-w-full flex-col items-center px-atelier-4 text-center">
            <h2
              id={headingId}
              className="flex max-w-full flex-col items-center font-display text-atelier-lg text-balance text-surface"
            >
              <span className={cn(`${timeline}-lead`, "max-w-full bg-text/65 px-atelier-3 py-atelier-1")}>
                {lead}
              </span>
              {rest ? (
                <span className={cn(`${timeline}-rest`, "max-w-full bg-text/65 px-atelier-3 py-atelier-1")}>
                  {rest}
                </span>
              ) : null}
            </h2>
            {detail ? (
              <p className="mt-atelier-3 max-w-prose bg-text/65 px-atelier-3 py-atelier-1 text-atelier-sm text-surface">
                {detail}
              </p>
            ) : null}
          </div>
        </div>
      </div>
      {children ? (
        <div className="mx-auto max-w-prose px-atelier-4 py-atelier-6 text-text md:px-atelier-6">
          {children}
        </div>
      ) : null}
    </section>
  )
}

export { ImmersiveOpening, immersiveOpeningVariants }
