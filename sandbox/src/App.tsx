import { Button } from "@/components/ui/button"

export function App() {
  return (
    <main className="min-h-screen bg-surface p-atelier-6 font-body text-text">
      <h1 className="font-display text-atelier-lg">Installation du bouton d'exemple</h1>
      <p className="mt-atelier-2 max-w-prose text-text-muted">
        Page jetable. Elle compile une fois les jetons et le bouton installés depuis le registre.
      </p>
      <div className="mt-atelier-4">
        <Button>Enregistrer le brouillon</Button>
      </div>
    </main>
  )
}
