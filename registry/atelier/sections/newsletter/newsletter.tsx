/**
 * Bande d'inscription au courriel.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@kevingirelli/components/newsletter
 * Auteur : Kevin Girelli
 * Copyright (c) 2026 Kevin Girelli
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : le label du champ est visible, les états
 * restent dans la page, aucun envoi n'est lancé. Les aperçus, images
 * et textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@kevingirelli/components/newsletter"

const newsletterVariants = cva("min-w-0 max-w-full font-body text-text", {
  variants: {
    variant: {
      band: "border-y border-border bg-surface px-atelier-4 py-atelier-6 md:px-atelier-6",
      framed: "rounded-control border border-border bg-surface-muted p-atelier-4 md:p-atelier-6",
    },
  },
  defaultVariants: {
    variant: "band",
  },
})

const fieldVariants = cva(
  "min-w-0 flex-1 rounded-control border border-border bg-surface px-atelier-3 py-atelier-2 text-atelier-md text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:opacity-50",
)

const submitVariants = cva(
  "inline-flex items-center justify-center rounded-control border border-transparent bg-accent px-atelier-4 py-atelier-2 text-atelier-md text-accent-text shadow-1 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-50",
)

type NewsletterStatus = "ready" | "pending" | "subscribed"

function Newsletter({
  title,
  description,
  note = "Aucun message ne part de cette page.",
  label = "Adresse courriel",
  placeholder = "prenom@exemple.fr",
  submitLabel = "S'inscrire",
  pendingLabel = "Inscription en cours",
  subscribedLabel = "Adresse inscrite",
  subscribedMessage = "L'adresse est inscrite sur cette page.",
  variant = "band",
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> &
  VariantProps<typeof newsletterVariants> & {
    title: string
    description?: string
    note?: string | null
    label?: string
    placeholder?: string
    submitLabel?: string
    pendingLabel?: string
    subscribedLabel?: string
    subscribedMessage?: string
  }) {
  const headingId = React.useId()
  const fieldId = React.useId()
  const statusId = React.useId()
  const resolved = variant ?? "band"
  const [status, setStatus] = React.useState<NewsletterStatus>("ready")
  const timeoutRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
    }
  }, [])

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status !== "ready") return
    setStatus("pending")
    timeoutRef.current = window.setTimeout(() => {
      setStatus("subscribed")
    }, 625)
  }

  const busy = status === "pending"
  const done = status === "subscribed"

  return (
    <section
      aria-labelledby={headingId}
      data-source={sourceUrl}
      data-variant={resolved}
      data-status={status}
      className={cn(newsletterVariants({ variant: resolved }), className)}
      {...props}
    >
      <div className="mx-auto flex min-w-0 max-w-full flex-col gap-atelier-5 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0 max-w-prose">
          <h2 id={headingId} className="font-display text-atelier-lg text-balance">
            {title}
          </h2>
          {description ? <p className="mt-atelier-3 text-text-muted">{description}</p> : null}
        </div>
        <form
          className="flex w-full min-w-0 flex-col gap-atelier-2 md:max-w-md"
          aria-busy={busy}
          onSubmit={handleSubmit}
        >
          <label htmlFor={fieldId} className="text-atelier-sm text-text">
            {label}
          </label>
          <div className="flex min-w-0 flex-col gap-atelier-2 sm:flex-row">
            <input
              id={fieldId}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              placeholder={placeholder}
              disabled={busy || done}
              aria-describedby={statusId}
              className={fieldVariants()}
            />
            <button type="submit" disabled={busy || done} className={submitVariants()}>
              {done ? subscribedLabel : busy ? pendingLabel : submitLabel}
            </button>
          </div>
          <p id={statusId} role="status" className="min-h-atelier-5 text-atelier-sm text-text">
            {done ? subscribedMessage : busy ? pendingLabel : ""}
          </p>
          {note ? <p className="text-atelier-sm text-text-muted">{note}</p> : null}
        </form>
      </div>
    </section>
  )
}

export { Newsletter, newsletterVariants, type NewsletterStatus }
