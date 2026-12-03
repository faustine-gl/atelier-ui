/**
 * Liste d'expositions pour une salle ou une galerie.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@originui/components/table
 * Auteur : Origin UI
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : chaque ligne est une exposition fournie
 * par le projet (titre, lieu, dates déjà rédigées). En-têtes, filets,
 * survol et légende en bas viennent du tableau d'origine.
 * Sous la largeur tablette, les colonnes deviennent des blocs.
 * Pas de case à cocher, pas de total, pas de défilement horizontal.
 * Les aperçus et textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@originui/components/table"

const exhibitionListVariants = cva(
  "flex min-w-0 max-w-full flex-col gap-atelier-4 bg-surface px-atelier-4 py-atelier-6 font-body text-text",
  {
    variants: {
      variant: {
        filets: "",
        bandes: "",
      },
    },
    defaultVariants: {
      variant: "filets",
    },
  },
)

const rowVariants = cva("motion-safe:transition-colors hover:bg-surface-muted", {
  variants: {
    variant: {
      filets: "border-b border-border last:border-b-0",
      bandes: "odd:bg-surface-muted",
    },
  },
  defaultVariants: {
    variant: "filets",
  },
})

type ExhibitionListRow = {
  id: string
  title: string
  place: string
  /** Dates déjà rédigées par le projet. Le composant n'écrit pas de nombre. */
  dates: string
}

type ExhibitionListColumns = {
  title: string
  place: string
  dates: string
}

const defaultColumns: ExhibitionListColumns = {
  title: "Titre",
  place: "Lieu",
  dates: "Dates",
}

function ExhibitionBlocks({
  rows,
  columns,
  variant,
}: {
  rows: readonly ExhibitionListRow[]
  columns: ExhibitionListColumns
  variant: "filets" | "bandes"
}) {
  return (
    <ul
      data-slot="exhibition-blocks"
      className="m-0 flex list-none flex-col p-0 md:hidden"
    >
      {rows.map((row) => (
        <li
          key={row.id}
          data-slot="exhibition-block"
          className={cn(
            rowVariants({ variant }),
            "flex min-w-0 flex-col gap-atelier-3 px-atelier-3 py-atelier-4",
          )}
        >
          <p className="m-0 flex min-w-0 flex-col gap-atelier-1">
            <span className="text-atelier-sm text-text-muted">{columns.title}</span>
            <span className="break-words font-display text-atelier-md">{row.title}</span>
          </p>
          <p className="m-0 flex min-w-0 flex-col gap-atelier-1">
            <span className="text-atelier-sm text-text-muted">{columns.place}</span>
            <span className="break-words text-atelier-md">{row.place}</span>
          </p>
          <p className="m-0 flex min-w-0 flex-col gap-atelier-1">
            <span className="text-atelier-sm text-text-muted">{columns.dates}</span>
            <span className="break-words text-atelier-md">{row.dates}</span>
          </p>
        </li>
      ))}
    </ul>
  )
}

function ExhibitionTable({
  rows,
  columns,
  caption,
  variant,
}: {
  rows: readonly ExhibitionListRow[]
  columns: ExhibitionListColumns
  caption?: string
  variant: "filets" | "bandes"
}) {
  const titleHeadId = React.useId()
  const placeHeadId = React.useId()
  const datesHeadId = React.useId()

  return (
    <table
      data-slot="table"
      className="hidden w-full caption-bottom border-collapse md:table"
    >
      {caption ? (
        <caption
          data-slot="table-caption"
          className="mt-atelier-4 text-left text-atelier-sm text-text-muted"
        >
          {caption}
        </caption>
      ) : null}
      <thead data-slot="table-header">
        <tr>
          <th
            id={titleHeadId}
            scope="col"
            data-slot="table-head"
            className="px-atelier-3 py-atelier-3 text-left align-bottom text-atelier-sm font-medium text-text-muted"
          >
            {columns.title}
          </th>
          <th
            id={placeHeadId}
            scope="col"
            data-slot="table-head"
            className="px-atelier-3 py-atelier-3 text-left align-bottom text-atelier-sm font-medium text-text-muted"
          >
            {columns.place}
          </th>
          <th
            id={datesHeadId}
            scope="col"
            data-slot="table-head"
            className="px-atelier-3 py-atelier-3 text-left align-bottom text-atelier-sm font-medium text-text-muted"
          >
            {columns.dates}
          </th>
        </tr>
      </thead>
      <tbody data-slot="table-body" className="[&_tr:last-child]:border-b-0">
        {rows.map((row) => (
          <tr key={row.id} data-slot="table-row" className={rowVariants({ variant })}>
            <th
              scope="row"
              headers={titleHeadId}
              data-slot="table-cell"
              className="break-words px-atelier-3 py-atelier-4 text-left align-top font-display text-atelier-md font-medium text-text"
            >
              {row.title}
            </th>
            <td
              headers={placeHeadId}
              data-slot="table-cell"
              className="break-words px-atelier-3 py-atelier-4 align-top text-atelier-md"
            >
              {row.place}
            </td>
            <td
              headers={datesHeadId}
              data-slot="table-cell"
              className="break-words px-atelier-3 py-atelier-4 align-top text-atelier-md"
            >
              {row.dates}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function ExhibitionList({
  title,
  caption,
  rows,
  columns,
  emptyLabel = "Aucune exposition annoncée pour l'instant.",
  variant = "filets",
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> &
  VariantProps<typeof exhibitionListVariants> & {
    title: string
    caption?: string
    rows: readonly ExhibitionListRow[]
    columns?: ExhibitionListColumns
    emptyLabel?: string
  }) {
  const headingId = React.useId()
  const labels = columns ?? defaultColumns
  const rowVariant = variant ?? "filets"

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-slot="exhibition-list"
      className={cn(exhibitionListVariants({ variant }), className)}
      {...props}
    >
      <h2 id={headingId} className="m-0 font-display text-atelier-lg text-text">
        {title}
      </h2>
      {rows.length === 0 ? (
        <p className="m-0 text-atelier-md text-text">{emptyLabel}</p>
      ) : (
        <>
          <ExhibitionBlocks rows={rows} columns={labels} variant={rowVariant} />
          {caption ? (
            <p className="m-0 text-atelier-sm text-text-muted md:hidden">{caption}</p>
          ) : null}
          <ExhibitionTable
            rows={rows}
            columns={labels}
            caption={caption}
            variant={rowVariant}
          />
        </>
      )}
      {rows.length === 0 && caption ? (
        <p className="m-0 text-atelier-sm text-text-muted">{caption}</p>
      ) : null}
    </section>
  )
}

export {
  ExhibitionList,
  exhibitionListVariants,
  type ExhibitionListColumns,
  type ExhibitionListRow,
}
