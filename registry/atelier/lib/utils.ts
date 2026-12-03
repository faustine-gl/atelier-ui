/**
 * Fonction cn, partagée par les composants du registre.
 *
 * Source : écrit dans ce dépôt, sans reprise externe.
 * Auteur : faustine-gl
 * Licence : MIT. Voir LICENSE à la racine.
 */
import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      // Les tailles atelier ne doivent pas effacer la couleur du texte.
      "font-size": [{ text: ["atelier-sm", "atelier-md", "atelier-lg"] }],
      "text-color": [
        {
          text: [
            "surface",
            "surface-muted",
            "text",
            "text-muted",
            "border",
            "accent",
            "accent-text",
            "accent-hover",
            "focus",
          ],
        },
      ],
      "bg-color": [
        {
          bg: [
            "surface",
            "surface-muted",
            "text",
            "text-muted",
            "border",
            "accent",
            "accent-text",
            "accent-hover",
            "focus",
          ],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
