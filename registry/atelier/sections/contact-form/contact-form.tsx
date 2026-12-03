/**
 * Formulaire de contact pour une page d'atelier.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@kevingirelli/components/contact-form
 * Auteur : kevingirelli
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : nom, message et bouton, en deux colonnes ou
 * empilés. L'état d'envoi reste dans la page (en cours, envoyé, erreur).
 * Pas d'adresse affichée, pas de requête. Les aperçus, images et textes
 * de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Lien exigé par 21st.dev lors d'une republication. Gardé dans le code,
// parce que l'installeur retire le commentaire de tête.
const sourceUrl = "https://21st.dev/@kevingirelli/components/contact-form"

const contactFormVariants = cva(
  "min-w-0 max-w-full bg-surface px-atelier-4 py-atelier-6 font-body text-text md:px-atelier-6",
  {
    variants: {
      variant: {
        columns:
          "grid gap-atelier-6 md:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] md:items-start",
        stacked: "flex flex-col gap-atelier-6",
      },
    },
    defaultVariants: {
      variant: "columns",
    },
  },
)

const formVariants = cva("flex min-w-0 flex-col gap-atelier-4", {
  variants: {
    variant: {
      columns: "max-md:border-t max-md:border-border max-md:pt-atelier-6",
      stacked: "border-t border-border pt-atelier-6",
    },
  },
  defaultVariants: {
    variant: "columns",
  },
})

const controlVariants = cva(
  "w-full min-w-0 rounded-control border bg-surface px-atelier-3 py-atelier-2 font-body text-atelier-md text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface read-only:bg-surface-muted",
  {
    variants: {
      invalid: {
        true: "border-accent",
        false: "border-border",
      },
    },
    defaultVariants: {
      invalid: false,
    },
  },
)

const noticeVariants = cva("rounded-control px-atelier-3 py-atelier-3 text-atelier-sm text-text", {
  variants: {
    tone: {
      progress: "bg-surface-muted",
      sent: "bg-surface-muted",
      error: "border border-border bg-surface",
    },
  },
  defaultVariants: {
    tone: "progress",
  },
})

const submitVariants = cva(
  "inline-flex w-fit items-center justify-center rounded-control border border-transparent bg-accent px-atelier-4 py-atelier-2 font-body text-atelier-md text-accent-text shadow-1 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-50",
)

type ContactSendStatus = "idle" | "pending" | "sent" | "error"

type ContactFieldErrors = {
  name?: string
  message?: string
}

type ContactFormValues = {
  name: string
  message: string
}

type ContactFormProps = React.ComponentProps<"section"> &
  VariantProps<typeof contactFormVariants> & {
    title: string
    /** Texte d'introduction. Le composant n'affiche pas d'adresse. */
    children?: React.ReactNode
    status?: ContactSendStatus
    defaultStatus?: ContactSendStatus
    onStatusChange?: (status: ContactSendStatus) => void
    /** Appelé après validation. Le composant n'envoie rien. */
    onSubmit?: (values: ContactFormValues) => void
    /** Résultat local quand `status` n'est pas piloté. */
    localResult?: "sent" | "error"
    errors?: ContactFieldErrors
    defaultName?: string
    defaultMessage?: string
    nameLabel?: string
    messageLabel?: string
    submitLabel?: string
    pendingLabel?: string
    sentLabel?: string
    retryLabel?: string
    pendingNotice?: string
    sentNotice?: string
    errorNotice?: string
    nameError?: string
    messageError?: string
  }

function ContactForm({
  title,
  children,
  variant = "columns",
  status,
  defaultStatus = "idle",
  onStatusChange,
  onSubmit,
  localResult = "sent",
  errors,
  defaultName = "",
  defaultMessage = "",
  nameLabel = "Nom",
  messageLabel = "Message",
  submitLabel = "Envoyer le message",
  pendingLabel = "Envoi en cours",
  sentLabel = "Message noté",
  retryLabel = "Renvoyer le message",
  pendingNotice = "Envoi en cours sur cette page.",
  sentNotice = "Message noté sur cette page. Il n'a pas été transmis.",
  errorNotice = "L'envoi sur cette page s'est arrêté. Le texte est encore dans les champs.",
  nameError = "Indiquez un nom.",
  messageError = "Écrivez un message.",
  className,
  ...props
}: ContactFormProps) {
  const baseId = React.useId()
  const titleId = `${baseId}-titre`
  const nameId = `${baseId}-nom`
  const messageId = `${baseId}-message`
  const nameErrorId = `${baseId}-nom-erreur`
  const messageErrorId = `${baseId}-message-erreur`
  const statusId = `${baseId}-statut`
  const nameRef = React.useRef<HTMLInputElement>(null)
  const messageRef = React.useRef<HTMLTextAreaElement>(null)
  const [internalStatus, setInternalStatus] = React.useState<ContactSendStatus>(defaultStatus)
  const [internalErrors, setInternalErrors] = React.useState<ContactFieldErrors>({})

  const shownStatus = status ?? internalStatus
  const shownErrors = errors ?? internalErrors
  const locked = shownStatus === "pending" || shownStatus === "sent"
  const buttonLabel =
    shownStatus === "pending"
      ? pendingLabel
      : shownStatus === "sent"
        ? sentLabel
        : shownStatus === "error"
          ? retryLabel
          : submitLabel
  const notice =
    shownStatus === "pending"
      ? pendingNotice
      : shownStatus === "sent"
        ? sentNotice
        : shownStatus === "error"
          ? errorNotice
          : null

  function applyStatus(next: ContactSendStatus) {
    if (status === undefined) setInternalStatus(next)
    onStatusChange?.(next)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (shownStatus === "pending" || shownStatus === "sent") return

    const data = new FormData(event.currentTarget)
    const name = String(data.get("contact-name") ?? "").trim()
    const message = String(data.get("contact-message") ?? "").trim()
    const nextErrors: ContactFieldErrors = {}
    if (!name) nextErrors.name = nameError
    if (!message) nextErrors.message = messageError

    if (errors === undefined) setInternalErrors(nextErrors)
    if (nextErrors.name || nextErrors.message) {
      if (nextErrors.name) nameRef.current?.focus()
      else messageRef.current?.focus()
      return
    }

    onSubmit?.({ name, message })
    if (status === undefined) applyStatus(localResult)
  }

  return (
    <section
      aria-labelledby={titleId}
      data-slot="contact-form"
      data-source={sourceUrl}
      className={cn(contactFormVariants({ variant }), className)}
      {...props}
    >
      <header className="flex min-w-0 flex-col gap-atelier-3">
        <h2 id={titleId} className="break-words font-display text-atelier-lg">
          {title}
        </h2>
        {children ? (
          <div className="max-w-prose break-words text-atelier-md text-text-muted">{children}</div>
        ) : null}
      </header>
      {variant === "columns" ? (
        <div aria-hidden="true" className="hidden bg-border md:block" />
      ) : null}
      <form
        noValidate
        aria-describedby={notice ? statusId : undefined}
        className={formVariants({ variant })}
        onSubmit={handleSubmit}
      >
        <div className="flex min-w-0 flex-col gap-atelier-2">
          <label htmlFor={nameId} className="text-atelier-sm text-text">
            {nameLabel}
          </label>
          <input
            ref={nameRef}
            id={nameId}
            name="contact-name"
            type="text"
            autoComplete="name"
            defaultValue={defaultName}
            readOnly={locked}
            aria-invalid={Boolean(shownErrors.name)}
            aria-describedby={shownErrors.name ? nameErrorId : undefined}
            className={controlVariants({ invalid: Boolean(shownErrors.name) })}
          />
          {shownErrors.name ? (
            <p id={nameErrorId} className="text-atelier-sm text-text">
              {shownErrors.name}
            </p>
          ) : null}
        </div>
        <div className="flex min-w-0 flex-col gap-atelier-2">
          <label htmlFor={messageId} className="text-atelier-sm text-text">
            {messageLabel}
          </label>
          <textarea
            ref={messageRef}
            id={messageId}
            name="contact-message"
            rows={5}
            autoComplete="off"
            defaultValue={defaultMessage}
            readOnly={locked}
            aria-invalid={Boolean(shownErrors.message)}
            aria-describedby={shownErrors.message ? messageErrorId : undefined}
            className={cn(controlVariants({ invalid: Boolean(shownErrors.message) }), "resize-y")}
          />
          {shownErrors.message ? (
            <p id={messageErrorId} className="text-atelier-sm text-text">
              {shownErrors.message}
            </p>
          ) : null}
        </div>
        {notice ? (
          <p
            id={statusId}
            role={shownStatus === "error" ? "alert" : "status"}
            className={noticeVariants({
              tone: shownStatus === "error" ? "error" : shownStatus === "sent" ? "sent" : "progress",
            })}
          >
            {notice}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={locked}
          aria-busy={shownStatus === "pending"}
          className={submitVariants()}
        >
          {buttonLabel}
        </button>
      </form>
    </section>
  )
}

export {
  ContactForm,
  contactFormVariants,
  type ContactFieldErrors,
  type ContactFormProps,
  type ContactFormValues,
  type ContactSendStatus,
}
