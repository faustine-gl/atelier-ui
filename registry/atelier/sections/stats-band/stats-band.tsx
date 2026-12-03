/**
 * Bande de repères pour un tableau de bord sport.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@kuratlielia/components/stats-band
 * Auteur : kuratlielia
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : chaque repère arrive déjà rédigé
 * (libellé et valeur). La bande se lit en ligne ou en grille
 * à filets. Pas de compteur, pas de graphique, pas de
 * dépendance motion. Les aperçus et textes de la page
 * d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@kuratlielia/components/stats-band"

const statsBandVariants = cva("min-w-0 max-w-full bg-surface font-body text-text", {
  variants: {
    layout: {
      plain: "",
      grid: "",
    },
  },
  defaultVariants: {
    layout: "plain",
  },
})

const listVariants = cva("min-w-0", {
  variants: {
    layout: {
      plain: "flex flex-wrap border-t border-border",
      grid: "grid grid-cols-1 gap-px overflow-hidden rounded-control border border-border bg-border sm:grid-cols-2 xl:grid-cols-4",
    },
  },
  defaultVariants: {
    layout: "plain",
  },
})

const markVariants = cva(
  "flex min-w-0 flex-col gap-atelier-2 bg-surface px-atelier-4 py-atelier-4",
  {
    variants: {
      layout: {
        plain: "flex-1 basis-full border-b border-border sm:basis-1/2 xl:basis-1/4",
        grid: "",
      },
    },
    defaultVariants: {
      layout: "plain",
    },
  },
)

type StatsBandMark = {
  id: string
  /** Libellé déjà rédigé par le projet. */
  label: string
  /** Valeur déjà rédigée par le projet. Le composant ne formate pas un nombre. */
  value: string
  /** Précision déjà rédigée, toujours visible. */
  note?: string
}

function StatsBand({
  title,
  children,
  marks,
  layout = "plain",
  className,
}: React.ComponentProps<"section"> &
  VariantProps<typeof statsBandVariants> & {
    title: string
    marks: readonly StatsBandMark[]
  }) {
  const headingId = React.useId()
  const resolved = layout ?? "plain"

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-layout={resolved}
      className={cn(statsBandVariants({ layout: resolved }), className)}
    >
      <div className="flex min-w-0 flex-col gap-atelier-5 p-atelier-4 md:p-atelier-6">
        <div className="flex max-w-prose flex-col gap-atelier-3">
          <h2 id={headingId} className="font-display text-atelier-lg text-balance">
            {title}
          </h2>
          {children ? <div className="text-text-muted">{children}</div> : null}
        </div>

        {marks.length === 0 ? (
          <p className="text-atelier-md text-text-muted">
            Aucun repère n'est indiqué pour cette séance.
          </p>
        ) : (
          <dl className={listVariants({ layout: resolved })}>
            {marks.map((mark) => (
              <div key={mark.id} className={markVariants({ layout: resolved })}>
                <dt className="text-atelier-sm text-text-muted text-balance">{mark.label}</dt>
                <dd className="font-display text-atelier-lg text-balance wrap-break-word">
                  {mark.value}
                </dd>
                {mark.note ? (
                  <dd className="text-atelier-sm text-text text-balance wrap-break-word">
                    {mark.note}
                  </dd>
                ) : null}
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}

export { StatsBand, statsBandVariants }
export type { StatsBandMark }
