/**
 * En-tête de site : liens, choix de langue, menu mobile.
 *
 * Dérivé d'un composant publié sous licence MIT.
 * Source : https://21st.dev/@mohitsapat/components/navbar
 * Auteur : Mohit Sapat
 * Licence : MIT
 * Vérifié le 3 décembre 2026.
 *
 * Réécriture atelier-ui : la barre, la carte flottante, le choix de langue
 * et le menu mobile restent. La surbrillance suit la page courante, sans
 * animation. Pas de lien GitHub, pas de flèche, pas de drapeaux.
 * Les aperçus et textes de la page d'origine ne sont pas repris.
 */
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const sourceUrl = "https://21st.dev/@mohitsapat/components/navbar"

const siteHeaderVariants = cva("relative z-20 font-body text-text", {
  variants: {
    variant: {
      bande: "border-b border-border bg-surface",
      flottant: "bg-transparent px-atelier-3 pt-atelier-3",
    },
  },
  defaultVariants: {
    variant: "bande",
  },
})

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface"

type SiteHeaderLink = {
  label: string
  href: string
}

type SiteHeaderLocale = {
  code: string
  label: string
}

type SiteHeaderAction = {
  label: string
  href: string
}

function linkClass(current: boolean) {
  return cn(
    "rounded-control px-atelier-3 py-atelier-2 text-atelier-sm no-underline",
    focusRing,
    current ? "bg-surface-muted text-text" : "text-text-muted hover:bg-surface-muted hover:text-text",
  )
}

const actionClass = cn(
  "inline-flex items-center justify-center rounded-control bg-accent px-atelier-4 py-atelier-2 text-atelier-sm text-accent-text no-underline shadow-1 hover:bg-accent-hover",
  focusRing,
)

const triggerClass = cn(
  "inline-flex items-center justify-center gap-atelier-2 rounded-control px-atelier-3 py-atelier-2 text-atelier-sm text-text hover:bg-surface-muted",
  focusRing,
)

function LocaleMenu({
  locales,
  code,
  onChange,
}: {
  locales: readonly SiteHeaderLocale[]
  code: string
  onChange: (code: string) => void
}) {
  const [open, setOpen] = React.useState(false)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const buttonRef = React.useRef<HTMLButtonElement>(null)
  const listRef = React.useRef<HTMLUListElement>(null)
  const listId = React.useId()
  const current = locales.find((item) => item.code === code) ?? locales[0]

  React.useEffect(() => {
    if (!open) return
    const selected = listRef.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')
    selected?.focus()
  }, [open])

  React.useEffect(() => {
    if (!open) return

    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }

    document.addEventListener("mousedown", onPointer)
    return () => document.removeEventListener("mousedown", onPointer)
  }, [open])

  function onListKeyDown(event: React.KeyboardEvent<HTMLUListElement>) {
    const buttons = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="option"]'),
    )
    if (buttons.length === 0) return
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement)

    if (event.key === "ArrowDown") {
      event.preventDefault()
      const next = index < 0 ? 0 : (index + 1) % buttons.length
      buttons[next]?.focus()
      return
    }

    if (event.key === "ArrowUp") {
      event.preventDefault()
      const next = index <= 0 ? buttons.length - 1 : index - 1
      buttons[next]?.focus()
      return
    }

    if (event.key === "Home") {
      event.preventDefault()
      buttons[0]?.focus()
      return
    }

    if (event.key === "End") {
      event.preventDefault()
      buttons[buttons.length - 1]?.focus()
      return
    }

    if (event.key === "Escape") {
      event.stopPropagation()
      setOpen(false)
      buttonRef.current?.focus()
    }
  }

  if (!current) return null

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        className={triggerClass}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listId}
        aria-label={`Langue affichée : ${current.label}`}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{current.label}</span>
        <span
          aria-hidden="true"
          className={cn(
            "inline-block size-atelier-2 border-b border-r border-current motion-safe:transition-transform",
            open ? "-translate-y-px -rotate-135" : "translate-y-px rotate-45",
          )}
        />
      </button>
      {open ? (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label="Choisir la langue"
          onKeyDown={onListKeyDown}
          className="absolute right-0 z-20 mt-atelier-2 min-w-full overflow-y-auto rounded-control border border-border bg-surface p-atelier-1 shadow-2"
        >
          {locales.map((item) => {
            const selected = item.code === current.code
            return (
              <li key={item.code} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={cn(
                    "w-full rounded-control px-atelier-3 py-atelier-2 text-start text-atelier-sm",
                    focusRing,
                    selected ? "bg-surface-muted text-text" : "text-text hover:bg-surface-muted",
                  )}
                  onClick={() => {
                    onChange(item.code)
                    setOpen(false)
                    buttonRef.current?.focus()
                  }}
                >
                  {item.label}
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}

function SiteHeader({
  name,
  homeHref = "#",
  links,
  activeHref,
  action,
  locales = [],
  locale: localeProp,
  defaultLocale,
  onLocaleChange,
  sticky = true,
  variant = "bande",
  className,
  ...props
}: React.ComponentProps<"header"> &
  VariantProps<typeof siteHeaderVariants> & {
    name: string
    homeHref?: string
    links: readonly SiteHeaderLink[]
    activeHref?: string
    action?: SiteHeaderAction
    locales?: readonly SiteHeaderLocale[]
    locale?: string
    defaultLocale?: string
    onLocaleChange?: (code: string) => void
    sticky?: boolean
  }) {
  const resolved = variant ?? "bande"
  const menuId = React.useId()
  const menuRef = React.useRef<HTMLDivElement>(null)
  const menuButtonRef = React.useRef<HTMLButtonElement>(null)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [localeState, setLocaleState] = React.useState(
    defaultLocale ?? locales[0]?.code ?? "",
  )
  const locale = localeProp ?? localeState

  function chooseLocale(code: string) {
    onLocaleChange?.(code)
    if (localeProp === undefined) setLocaleState(code)
  }

  React.useEffect(() => {
    if (!menuOpen) return

    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }

    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [menuOpen])

  React.useEffect(() => {
    if (!menuOpen) return
    menuRef.current?.querySelector<HTMLElement>("a")?.focus()
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  const showLocales = locales.length > 0

  return (
    <header
      {...props}
      data-source={sourceUrl}
      data-variant={resolved}
      className={cn(
        siteHeaderVariants({ variant: resolved }),
        sticky && "sticky top-0",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-6xl",
          resolved === "flottant" && "rounded-control border border-border bg-surface shadow-2",
        )}
      >
        <div className="flex items-center justify-between gap-atelier-3 px-atelier-4 py-atelier-3">
          <a
            href={homeHref}
            className={cn(
              "min-w-0 truncate font-display text-atelier-md text-text no-underline",
              focusRing,
              "rounded-control",
            )}
          >
            {name}
          </a>

          <nav aria-label="Pages du site" className="hidden min-w-0 items-center gap-atelier-1 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={link.href === activeHref ? "page" : undefined}
                className={linkClass(link.href === activeHref)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-atelier-2 md:flex">
            {showLocales ? (
              <LocaleMenu locales={locales} code={locale} onChange={chooseLocale} />
            ) : null}
            {action ? (
              <a href={action.href} className={actionClass}>
                {action.label}
              </a>
            ) : null}
          </div>

          <div className="flex shrink-0 items-center gap-atelier-2 md:hidden">
            {showLocales ? (
              <LocaleMenu locales={locales} code={locale} onChange={chooseLocale} />
            ) : null}
            <button
              ref={menuButtonRef}
              type="button"
              className={triggerClass}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? "Fermer" : "Menu"}
            </button>
          </div>
        </div>

        <div
          id={menuId}
          ref={menuRef}
          hidden={!menuOpen}
          className="border-t border-border md:hidden"
        >
          <nav aria-label="Pages du site" className="flex flex-col gap-atelier-1 px-atelier-3 py-atelier-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={link.href === activeHref ? "page" : undefined}
                className={linkClass(link.href === activeHref)}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </nav>
          {action ? (
            <div className="px-atelier-3 pb-atelier-3">
              <a href={action.href} className={cn(actionClass, "w-full")} onClick={closeMenu}>
                {action.label}
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  )
}

export { SiteHeader, siteHeaderVariants }
export type { SiteHeaderAction, SiteHeaderLink, SiteHeaderLocale }
