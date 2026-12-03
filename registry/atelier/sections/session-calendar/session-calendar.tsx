/**
 * Calendrier de séances pour une semaine.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@clevision/components/shadcn-studio-event-calendar-01
 * Auteur : Clevision
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : les séances sont des props (jour déjà rédigé,
 * titre). La semaine se lit en liste ou en grille, sans bibliothèque de
 * dates. Les aperçus, images et textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl =
  "https://21st.dev/@clevision/components/shadcn-studio-event-calendar-01"

const sessionCalendarVariants = cva(
  "min-w-0 max-w-full bg-surface font-body text-text",
  {
    variants: {
      variant: {
        list: "",
        grid: "",
      },
    },
    defaultVariants: {
      variant: "grid",
    },
  },
)

const weekVariants = cva("min-w-0", {
  variants: {
    variant: {
      list: "flex flex-col",
      grid: "grid grid-cols-1 gap-atelier-3 md:grid-cols-2 xl:grid-cols-7",
    },
  },
  defaultVariants: {
    variant: "grid",
  },
})

const dayVariants = cva("flex min-w-0 flex-col gap-atelier-2", {
  variants: {
    variant: {
      list: "border-b border-border py-atelier-3 sm:flex-row sm:items-start sm:gap-atelier-4",
      grid: "border border-border p-atelier-3",
    },
    mark: {
      marked: "bg-surface-muted",
      rest: "bg-surface",
    },
  },
  defaultVariants: {
    variant: "grid",
    mark: "rest",
  },
})

const dayNameVariants = cva(
  "inline-flex w-fit max-w-full items-center rounded-control px-atelier-2 py-atelier-1 font-display text-atelier-md wrap-break-word",
  {
    variants: {
      mark: {
        marked: "bg-accent text-accent-text",
        rest: "text-text",
      },
    },
    defaultVariants: {
      mark: "rest",
    },
  },
)

const sessionVariants = cva("min-w-0 font-body text-atelier-sm wrap-break-word", {
  variants: {
    variant: {
      list: "text-text",
      grid: "rounded-control px-atelier-2 py-atelier-2 text-text",
    },
    mark: {
      marked: "",
      rest: "",
    },
  },
  compoundVariants: [
    { variant: "grid", mark: "rest", class: "bg-surface-muted" },
    { variant: "grid", mark: "marked", class: "bg-surface" },
  ],
  defaultVariants: {
    variant: "grid",
    mark: "rest",
  },
})

type SessionCalendarSession = {
  id: string
  /** Jour déjà rédigé par le projet, par exemple « lundi ». */
  day: string
  title: string
}

function orderDays(
  days: readonly string[],
  sessions: readonly SessionCalendarSession[],
) {
  const seen = new Set<string>()
  const ordered: string[] = []
  for (const day of [...days, ...sessions.map((session) => session.day)]) {
    const key = day.trim()
    if (!key || seen.has(key)) continue
    seen.add(key)
    ordered.push(key)
  }
  return ordered
}

function SessionCalendar({
  title,
  children,
  sessions,
  days = [],
  markedDay,
  variant = "grid",
  className,
}: React.ComponentProps<"section"> &
  VariantProps<typeof sessionCalendarVariants> & {
    title: string
    sessions: readonly SessionCalendarSession[]
    /** Jours déjà rédigés, dans l'ordre voulu par le projet. */
    days?: readonly string[]
    /** Jour déjà rédigé à marquer, sans calcul de date. */
    markedDay?: string
  }) {
  const headingId = React.useId()
  const resolved = variant ?? "grid"
  const week = orderDays(days, sessions)
  const mark = markedDay?.trim() ?? ""

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(sessionCalendarVariants({ variant: resolved }), className)}
    >
      <div className="flex min-w-0 flex-col gap-atelier-5 p-atelier-4 md:p-atelier-6">
        <div className="flex max-w-prose flex-col gap-atelier-3">
          <h2 id={headingId} className="font-display text-atelier-lg text-balance">
            {title}
          </h2>
          {children ? <div className="text-text-muted">{children}</div> : null}
        </div>

        {week.length === 0 ? (
          <p className="text-atelier-md text-text-muted">Aucune séance n'est inscrite.</p>
        ) : (
          <ul aria-labelledby={headingId} className={weekVariants({ variant: resolved })}>
            {week.map((day) => {
              const marked = mark.length > 0 && mark === day
              const state = marked ? "marked" : "rest"
              const ofDay = sessions.filter((session) => session.day.trim() === day)
              return (
                <li key={day} className={dayVariants({ variant: resolved, mark: state })}>
                  <h3 className={cn(resolved === "list" && "sm:w-1/4 sm:shrink-0")}>
                    <span className={dayNameVariants({ mark: state })}>{day}</span>
                    {marked ? (
                      <span className="mt-atelier-1 block font-body text-atelier-sm text-text-muted">
                        Jour marqué
                      </span>
                    ) : null}
                  </h3>
                  {ofDay.length === 0 ? (
                    <p className="min-w-0 text-atelier-sm text-text-muted">
                      Rien d'inscrit ce jour.
                    </p>
                  ) : (
                    <ul className="flex min-w-0 flex-1 flex-col gap-atelier-2">
                      {ofDay.map((session) => (
                        <li
                          key={session.id}
                          className={sessionVariants({ variant: resolved, mark: state })}
                        >
                          {session.title}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}

export { SessionCalendar, sessionCalendarVariants }
export type { SessionCalendarSession }
