/**
 * Grille rétro : un sol en perspective, derrière un contenu.
 *
 * Dérivé d'un composant publié sous licence MIT, avec attribution.
 * Source : https://21st.dev/@dillionverma/components/retro-grid
 * Auteur : Dillion Verma, Magic UI
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : la grille suit la couleur du thème.
 * Le texte posé dessus reste lisible. Le mouvement s'arrête si la
 * personne le réduit. Pas de lueur.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const sourceUrl = "https://21st.dev/@dillionverma/components/retro-grid"

const gridCss = `
.retro-grid-plane {
  background-image:
    linear-gradient(to right, currentColor 1px, transparent 1px),
    linear-gradient(to bottom, currentColor 1px, transparent 1px);
  background-size: 3rem 3rem;
  transform: perspective(475px) rotateX(58deg);
  transform-origin: center top;
  opacity: 0.45;
  mask-image: linear-gradient(to top, #000 18%, transparent 72%);
}
@media (prefers-reduced-motion: no-preference) {
  .retro-grid-plane {
    animation: retro-grid-shift 18s linear infinite;
  }
}
@keyframes retro-grid-shift {
  from { background-position: 0 0; }
  to { background-position: 0 3rem; }
}
`

const retroGridVariants = cva("relative isolate overflow-hidden bg-surface text-text", {
  variants: {
    variant: {
      fond: "min-h-64",
    },
  },
  defaultVariants: {
    variant: "fond",
  },
})

function RetroGrid({
  children,
  variant = "fond",
  className,
}: React.ComponentProps<"div"> &
  VariantProps<typeof retroGridVariants> & {
    children?: React.ReactNode
  }) {
  const resolved = variant ?? "fond"

  return (
    <div
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(retroGridVariants({ variant: resolved }), className)}
    >
      <style>{gridCss}</style>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-text">
        <div className="retro-grid-plane absolute inset-x-[-8%] top-0 h-[136%] w-[118%]" />
      </div>
      <div className="relative">{children}</div>
    </div>
  )
}

export { RetroGrid, retroGridVariants }
