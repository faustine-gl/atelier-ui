/**
 * Pied de page visuel : des crêtes sous les liens.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@kedhareswer/components/ridgeline-dither-footer
 * Auteur : Kedhareswer Naidu
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : les liens sont lisibles tout de suite.
 * Les crêtes suivent la couleur du thème. Pas de brume au pointeur,
 * pas de toile. Les aperçus et textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const sourceUrl = "https://21st.dev/@kedhareswer/components/ridgeline-dither-footer"

const driftCss = `
@media (prefers-reduced-motion: no-preference) {
  .ridge-footer-drift {
    animation: ridge-footer-drift 36s linear infinite;
  }
}
@keyframes ridge-footer-drift {
  from { transform: translateX(0); }
  to { transform: translateX(-3%); }
}
`

const ridgeFooterVariants = cva("bg-surface font-body text-text", {
  variants: {
    variant: {
      cretes: "",
    },
  },
  defaultVariants: {
    variant: "cretes",
  },
})

type RidgeLink = {
  label: string
  href: string
}

type RidgeColumn = {
  title: string
  links: readonly RidgeLink[]
}

function Ridges() {
  return (
    <div className="pointer-events-none relative h-36 overflow-hidden text-text md:h-44" aria-hidden="true">
      <style>{driftCss}</style>
      <svg
        viewBox="0 0 96 32"
        preserveAspectRatio="none"
        className="ridge-footer-drift absolute inset-x-0 bottom-0 h-full w-[108%] max-w-none [mask-image:linear-gradient(to_top,#000_62%,transparent)]"
      >
        <path d="M0 26 L12 18 L24 22 L41 12 L56 19 L72 9 L88 16 L96 14 L96 32 L0 32 Z" fill="currentColor" opacity="0.18" />
        <path d="M0 28 L16 22 L31 25 L48 16 L64 23 L81 15 L96 19 L96 32 L0 32 Z" fill="currentColor" opacity="0.35" />
        <path d="M0 29 L18 24 L36 27 L52 21 L71 26 L96 22 L96 32 L0 32 Z" fill="currentColor" opacity="0.55" />
      </svg>
    </div>
  )
}

function RidgeFooter({
  name,
  detail,
  columns,
  variant = "cretes",
  className,
}: React.ComponentProps<"footer"> &
  VariantProps<typeof ridgeFooterVariants> & {
    name: string
    detail?: string
    columns: readonly RidgeColumn[]
  }) {
  const headingId = React.useId()
  const resolved = variant ?? "cretes"

  return (
    <footer
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(ridgeFooterVariants({ variant: resolved }), "border-t border-border", className)}
    >
      <div className="grid gap-atelier-6 px-atelier-4 py-atelier-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)] md:px-atelier-6">
        <div className="max-w-prose">
          <p id={headingId} className="font-display text-atelier-lg text-balance">
            {name}
          </p>
          {detail ? <p className="mt-atelier-3 text-text-muted">{detail}</p> : null}
        </div>
        <div className="grid gap-atelier-5 sm:grid-cols-3">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="font-display text-atelier-sm">{column.title}</p>
              <ul className="mt-atelier-3 flex flex-col gap-atelier-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-text underline decoration-border underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <Ridges />
    </footer>
  )
}

export { RidgeFooter, ridgeFooterVariants }
export type { RidgeColumn, RidgeLink }
