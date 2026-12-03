import type { Meta, StoryObj } from "@storybook/react-vite"

const rows = [
  { nom: "Surface", classe: "bg-surface", usage: "Fond de page" },
  { nom: "Surface atténuée", classe: "bg-surface-muted", usage: "Fond d'un second plan" },
  { nom: "Texte", classe: "bg-text", usage: "Texte principal" },
  { nom: "Texte atténué", classe: "bg-text-muted", usage: "Texte secondaire" },
  { nom: "Filet", classe: "bg-border", usage: "Séparateur" },
  { nom: "Accent", classe: "bg-accent", usage: "Action principale" },
]

function Nuancier() {
  return (
    <div className="font-body text-text">
      <h1 className="font-display text-atelier-lg">Jetons du thème neutre</h1>
      <p className="mt-atelier-3 max-w-prose text-text-muted">
        Decode, Artistes et Loyal-e sont des brouillons. Le sélecteur de thème
        les active. Aucune couleur de marque n'est définie tant que le projet
        n'a pas rempli son fichier.
      </p>
      <ul className="mt-atelier-5 border-y border-border">
        {rows.map((row) => (
          <li
            key={row.nom}
            className="flex items-center gap-atelier-4 border-b border-border py-atelier-3 last:border-b-0"
          >
            <span
              className={`${row.classe} inline-block h-atelier-5 w-atelier-5 rounded-control border border-border`}
            />
            <span>{row.nom}</span>
            <span className="text-text-muted">{row.usage}</span>
          </li>
        ))}
      </ul>
      <p className="mt-atelier-5 font-display text-atelier-md">
        Titre en police d'affichage
      </p>
      <p className="mt-atelier-2 max-w-prose">
        Paragraphe en police de texte. Les deux piles sont la police système.
        Un projet les remplace dans son thème, avec une raison.
      </p>
    </div>
  )
}

const meta = {
  title: "Jetons/Thème neutre",
  component: Nuancier,
} satisfies Meta<typeof Nuancier>

export default meta

type Story = StoryObj<typeof meta>

export const Apercu: Story = {}
