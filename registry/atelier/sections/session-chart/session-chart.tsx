/**
 * Courbe de séances, pour lire une suite de valeurs.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@kuratlielia/components/line-chart
 * Auteur : kuratlielia
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : une polyline en couleur d'accent, des points
 * fournis par le projet, et le même contenu dans un tableau. Pas de
 * librairie de graphiques. Les aperçus et textes de la page d'origine
 * ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@kuratlielia/components/line-chart"

const sessionChartVariants = cva(
  "min-w-0 max-w-full bg-surface px-atelier-4 py-atelier-6 font-body text-text md:px-atelier-6",
  {
    variants: {
      layout: {
        stacked: "",
        split: "",
      },
      markers: {
        plain: "",
        marked: "",
      },
    },
    defaultVariants: {
      layout: "stacked",
      markers: "plain",
    },
  },
)

const frameVariants = cva("grid min-w-0 gap-atelier-6", {
  variants: {
    layout: {
      stacked: "grid-cols-1",
      split: "grid-cols-1 md:grid-cols-2 md:items-start",
    },
  },
  defaultVariants: {
    layout: "stacked",
  },
})

const valueFormat = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 2,
})

const plot = {
  width: 96,
  height: 48,
  insetX: 4,
  insetY: 6,
} as const

export type SessionPoint = {
  label: string
  value: number
}

function isPlottable(point: SessionPoint) {
  return Number.isFinite(point.value)
}

function toCoordinates(points: readonly SessionPoint[]) {
  const values = points.map((point) => point.value)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const innerWidth = plot.width - plot.insetX * 2
  const innerHeight = plot.height - plot.insetY * 2
  const last = Math.max(points.length - 1, 1)

  return points.map((point, index) => {
    const across = points.length === 1 ? 0.5 : index / last
    const rise = (point.value - min) / span
    return {
      x: plot.insetX + across * innerWidth,
      y: plot.insetY + (1 - rise) * innerHeight,
    }
  })
}

function SessionChart({
  title,
  description,
  points,
  unit,
  valueHeading = "Valeur",
  tableCaption = "Valeurs reprises en texte",
  layout = "stacked",
  markers = "plain",
  className,
  ...props
}: React.ComponentProps<"section"> &
  VariantProps<typeof sessionChartVariants> & {
    title: string
    description?: string
    points: readonly SessionPoint[]
    unit?: string
    valueHeading?: string
    tableCaption?: string
  }) {
  const titleId = React.useId()
  const resolvedLayout = layout ?? "stacked"
  const resolvedMarkers = markers ?? "plain"
  const plottable = points.filter(isPlottable)
  const coordinates = plottable.length > 0 ? toCoordinates(plottable) : []
  const polyline =
    coordinates.length >= 2
      ? coordinates.map((spot) => `${spot.x},${spot.y}`).join(" ")
      : ""
  const curveNote =
    plottable.length >= 2
      ? "Courbe tracée à partir des valeurs du tableau, dans la couleur d'accent."
      : "La courbe attend au moins deux valeurs. Le tableau reste lisible."

  return (
    <section
      aria-labelledby={titleId}
      data-source={sourceUrl}
      className={cn(
        sessionChartVariants({
          layout: resolvedLayout,
          markers: resolvedMarkers,
        }),
        className,
      )}
      {...props}
    >
      <div className="flex max-w-3xl flex-col gap-atelier-3">
        <h2 id={titleId} className="font-display text-atelier-lg">
          {title}
        </h2>
        {description ? (
          <p className="text-atelier-md text-text-muted">{description}</p>
        ) : null}
      </div>
      <div className={cn(frameVariants({ layout: resolvedLayout }), "mt-atelier-6")}>
        <figure className="min-w-0">
          {coordinates.length >= 2 ? (
            <svg
              viewBox={`0 0 ${plot.width} ${plot.height}`}
              aria-hidden="true"
              className="h-auto w-full text-accent"
            >
              <line
                x1={plot.insetX}
                y1={plot.height - plot.insetY}
                x2={plot.width - plot.insetX}
                y2={plot.height - plot.insetY}
                stroke="currentColor"
                strokeWidth="1"
                className="text-border"
                vectorEffect="non-scaling-stroke"
              />
              <polyline
                points={polyline}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              {resolvedMarkers === "marked"
                ? coordinates.map((spot, index) => (
                    <circle
                      key={`${spot.x}-${spot.y}-${index}`}
                      cx={spot.x}
                      cy={spot.y}
                      r="1.6"
                      fill="currentColor"
                    />
                  ))
                : null}
            </svg>
          ) : (
            <p className="text-atelier-md text-text-muted">{curveNote}</p>
          )}
          {coordinates.length >= 2 ? (
            <figcaption className="mt-atelier-3 text-atelier-sm text-text-muted">
              {curveNote}
            </figcaption>
          ) : null}
        </figure>
        <table className="w-full min-w-0 border-collapse text-left text-atelier-sm">
          <caption className="pb-atelier-3 text-left text-atelier-md text-text">
            {tableCaption}
          </caption>
          <thead>
            <tr className="border-b border-border text-text-muted">
              <th scope="col" className="py-atelier-2 pr-atelier-4 font-normal">
                Séance
              </th>
              <th scope="col" className="py-atelier-2 font-normal">
                {valueHeading}
              </th>
            </tr>
          </thead>
          <tbody>
            {points.length === 0 ? (
              <tr>
                <td colSpan={2} className="py-atelier-3 text-text-muted">
                  Aucune séance à afficher.
                </td>
              </tr>
            ) : (
              points.map((point, index) => (
                <tr
                  key={`${point.label}-${index}`}
                  className="border-b border-border"
                >
                  <th scope="row" className="py-atelier-2 pr-atelier-4 font-normal">
                    {point.label}
                  </th>
                  <td className="py-atelier-2 tabular-nums">
                    {isPlottable(point)
                      ? unit
                        ? `${valueFormat.format(point.value)} ${unit}`
                        : valueFormat.format(point.value)
                      : "Valeur absente"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export { SessionChart, sessionChartVariants }
