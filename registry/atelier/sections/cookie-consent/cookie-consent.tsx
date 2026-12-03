/**
 * Bandeau de consentement pour les cookies.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@mohammadshehadeh/components/cookie-consent
 * Auteur : Mohammad Shehadeh
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : interrupteurs par catégorie, trois actions
 * au même gabarit, aucun interrupteur coché au départ. Le choix est
 * mémorisé dans le navigateur. Pas d'icône, pas de bibliothèque
 * d'animation. Les aperçus et textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@mohammadshehadeh/components/cookie-consent"

const cookieConsentVariants = cva(
  "min-w-0 max-w-full border border-border bg-surface font-body text-text shadow-2 focus:outline-none",
  {
    variants: {
      variant: {
        carte: "w-full max-w-xl rounded-control p-atelier-4 shadow-3",
        bande: "w-full rounded-none p-atelier-4 md:p-atelier-5",
      },
    },
    defaultVariants: {
      variant: "carte",
    },
  },
)

const consentActionVariants = cva(
  "inline-flex w-full items-center justify-center border border-border bg-surface px-atelier-4 py-atelier-2 font-body text-atelier-sm font-normal text-text rounded-control hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-safe:transition-colors",
)

const switchVariants = cva(
  "inline-flex h-atelier-5 w-atelier-6 shrink-0 items-center rounded-control border px-atelier-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-safe:transition-colors",
  {
    variants: {
      state: {
        on: "border-accent bg-accent",
        off: "border-border bg-surface-muted",
      },
    },
    defaultVariants: {
      state: "off",
    },
  },
)

const knobVariants = cva(
  "pointer-events-none block size-atelier-3 rounded-control bg-surface motion-safe:transition-transform",
  {
    variants: {
      state: {
        on: "translate-x-atelier-3",
        off: "translate-x-0",
      },
    },
    defaultVariants: {
      state: "off",
    },
  },
)

type CookieCategory = {
  id: string
  name: string
  description: string
  /** Présents pour le fonctionnement. Pas d'interrupteur. */
  required?: boolean
}

type CookiePolicyLink = {
  href: string
  label: string
}

type StoredChoices = Record<string, boolean>

function readChoice(key: string): StoredChoices | null {
  if (typeof window === "undefined") return null
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { choices?: unknown }
    if (!parsed || typeof parsed !== "object" || !parsed.choices || typeof parsed.choices !== "object") {
      return null
    }
    const result: StoredChoices = {}
    for (const [id, value] of Object.entries(parsed.choices)) {
      if (typeof value === "boolean") result[id] = value
    }
    return result
  } catch {
    return null
  }
}

function writeChoice(key: string, choices: StoredChoices) {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(key, JSON.stringify({ choices }))
  } catch {
    // La page reste utilisable si le navigateur refuse le stockage.
  }
}

function optionalChoices(
  categories: readonly CookieCategory[],
  source: StoredChoices,
  forced?: boolean,
): StoredChoices {
  const next: StoredChoices = {}
  for (const category of categories) {
    if (category.required) continue
    next[category.id] = forced ?? Boolean(source[category.id])
  }
  return next
}

function CookieConsent({
  title,
  description,
  policy,
  categories,
  storageKey,
  variant = "carte",
  open,
  onOpenChange,
  onChoice,
  acceptLabel = "Tout accepter",
  rejectLabel = "Tout refuser",
  saveLabel = "Enregistrer le choix",
  className,
  ...props
}: React.ComponentProps<"section"> &
  VariantProps<typeof cookieConsentVariants> & {
    title: string
    description?: string
    policy?: CookiePolicyLink
    categories: readonly CookieCategory[]
    storageKey: string
    open?: boolean
    onOpenChange?: (open: boolean) => void
    onChoice?: (choices: StoredChoices) => void
    acceptLabel?: string
    rejectLabel?: string
    saveLabel?: string
  }) {
  const titleId = React.useId()
  const descriptionId = React.useId()
  const rootRef = React.useRef<HTMLElement>(null)
  const [choices, setChoices] = React.useState<StoredChoices>({})
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(true)
  const [status, setStatus] = React.useState("")
  const visible = open ?? uncontrolledOpen
  const resolvedVariant = variant ?? "carte"
  const categoriesRef = React.useRef(categories)
  categoriesRef.current = categories
  const categoryKey = categories
    .map((category) => `${category.id}:${category.required ? "r" : "o"}`)
    .join("|")

  React.useEffect(() => {
    const stored = readChoice(storageKey)
    if (!stored) return
    setChoices(optionalChoices(categoriesRef.current, stored))
    if (open === undefined) setUncontrolledOpen(false)
  }, [categoryKey, open, storageKey])

  React.useEffect(() => {
    if (!visible) return
    const previous = document.activeElement
    rootRef.current?.focus()
    return () => {
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [visible])

  function commit(next: StoredChoices, label: string) {
    const limited = optionalChoices(categories, next)
    setChoices(limited)
    writeChoice(storageKey, limited)
    setStatus(label)
    onChoice?.(limited)
    if (open === undefined) setUncontrolledOpen(false)
    onOpenChange?.(false)
  }

  if (!visible) {
    return status ? (
      <p role="status" className="sr-only" data-source={sourceUrl}>
        {status}
      </p>
    ) : null
  }

  return (
    <section
      {...props}
      ref={rootRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      tabIndex={-1}
      data-source={sourceUrl}
      data-variant={resolvedVariant}
      className={cn(cookieConsentVariants({ variant: resolvedVariant }), className)}
    >
      <div className="flex min-w-0 flex-col gap-atelier-2">
        <h2 id={titleId} className="font-body text-atelier-lg font-normal text-text">
          {title}
        </h2>
        {description ? (
          <p id={descriptionId} className="text-atelier-sm text-text-muted">
            {description}{" "}
            {policy ? (
              <a
                href={policy.href}
                className="text-text underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                {policy.label}
              </a>
            ) : null}
          </p>
        ) : null}
      </div>

      <ul className="mt-atelier-4 flex min-w-0 list-none flex-col gap-0 p-0">
        {categories.map((category) => {
          const nameId = `${titleId}-${category.id}-nom`
          const detailId = `${titleId}-${category.id}-detail`
          const on = Boolean(choices[category.id])
          return (
            <li
              key={category.id}
              className="flex min-w-0 items-start justify-between gap-atelier-3 border-t border-border py-atelier-3"
            >
              <div className="min-w-0">
                <p id={nameId} className="text-atelier-md text-text">
                  {category.name}
                </p>
                <p id={detailId} className="text-atelier-sm text-text-muted">
                  {category.description}
                  {category.required ? " Ils restent en place, sans interrupteur." : null}
                </p>
              </div>
              {category.required ? null : (
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-labelledby={nameId}
                  aria-describedby={detailId}
                  className={switchVariants({ state: on ? "on" : "off" })}
                  onClick={() =>
                    setChoices((current) =>
                      optionalChoices(categories, {
                        ...current,
                        [category.id]: !current[category.id],
                      }),
                    )
                  }
                >
                  <span aria-hidden="true" className={knobVariants({ state: on ? "on" : "off" })} />
                </button>
              )}
            </li>
          )
        })}
      </ul>

      <div
        role="group"
        aria-label="Décision sur les cookies"
        className="mt-atelier-4 grid grid-cols-1 gap-atelier-2 sm:grid-cols-3"
      >
        <button
          type="button"
          className={consentActionVariants()}
          onClick={() => commit(optionalChoices(categories, {}, false), rejectLabel)}
        >
          {rejectLabel}
        </button>
        <button
          type="button"
          className={consentActionVariants()}
          onClick={() => commit(optionalChoices(categories, {}, true), acceptLabel)}
        >
          {acceptLabel}
        </button>
        <button
          type="button"
          className={consentActionVariants()}
          onClick={() => commit(choices, saveLabel)}
        >
          {saveLabel}
        </button>
      </div>
      <p role="status" className="sr-only">
        {status}
      </p>
    </section>
  )
}

export {
  CookieConsent,
  cookieConsentVariants,
  consentActionVariants,
  type CookieCategory,
  type CookiePolicyLink,
  type StoredChoices,
}
