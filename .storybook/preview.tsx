import type { Preview } from "@storybook/react-vite"
import { withThemeByDataAttribute } from "@storybook/addon-themes"

import "../src/atelier.css"

const preview: Preview = {
  decorators: [
    withThemeByDataAttribute({
      themes: {
        Neutre: "neutre",
        Sport: "sport",
        Artistes: "artistes",
        "Decode, brouillon": "decode",
        "Loyal-e, brouillon": "loyal-e",
      },
      defaultTheme: "Neutre",
      attributeName: "data-theme",
    }),
  ],
  parameters: {
    backgrounds: { disable: true },
    layout: "padded",
    a11y: {
      test: "todo",
    },
    options: {
      storySort: {
        order: ["Stock", ["Le stock", "Site vitrine", "Page sport"], "Jetons", "Primitives", "Sections", "Exemples"],
      },
    },
  },
}

export default preview
