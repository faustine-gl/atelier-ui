/**
 * Installe les items du registre dans une copie du bac à sable,
 * puis compile cette copie.
 *
 * Par défaut, sert les JSON produits par `shadcn build` en local
 * (les dépendances GitHub sont réécrites vers ce serveur, pour que
 * la vérification ne dépende pas de la branche par défaut).
 *
 * `node scripts/test-install.mjs --github` installe depuis
 * `faustine-gl/atelier-ui/<item>`, donc après fusion sur main,
 * ou avec `--ref <nom>` pour une branche ou un commit.
 */
import { spawn } from "node:child_process"
import { createServer } from "node:http"
import { cp, mkdir, readFile, rm, writeFile, access } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const useGithub = process.argv.includes("--github")
const refIndex = process.argv.indexOf("--ref")
const ref = refIndex >= 0 ? process.argv[refIndex + 1] : ""

const shadcnBin = path.join(root, "node_modules", ".bin", "shadcn")

function run(command, args, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      stdio: "inherit",
      env: { ...process.env, CI: "1", npm_config_fund: "false" },
    })
    child.on("error", reject)
    child.on("exit", (code) => {
      if (code === 0) resolve()
      else reject(new Error(`${command} ${args.join(" ")} a quitté avec le code ${code}`))
    })
  })
}

function startServer(files) {
  const server = createServer((request, response) => {
    const name = decodeURIComponent((request.url ?? "/").split("?")[0] ?? "/")
    const file = files.get(name)
    if (!file) {
      response.writeHead(404)
      response.end("introuvable")
      return
    }
    response.writeHead(200, { "content-type": "application/json; charset=utf-8" })
    response.end(file)
  })
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve(server))
  })
}

async function loadBuiltItems() {
  const dir = path.join(root, "public", "r")
  const names = ["tokens", "utils", "button", "hero", "status-mark", "editorial-opening", "ribbon-opening", "product-rail", "folder-lookbook", "image-corridor", "immersive-opening", "tilted-gallery", "horizontal-gallery", "depth-slider", "column-slider", "ridge-footer", "retro-grid", "team-grid", "testimonials", "newsletter", "artwork-grid", "cart-summary", "site-header", "contact-form", "cookie-consent", "faq-list", "index-list", "artwork-viewer", "link-footer", "exhibition-list", "stats-band", "session-calendar", "not-found", "session-chart"]
  const raw = new Map()
  for (const name of names) {
    const file = path.join(dir, `${name}.json`)
    try {
      raw.set(name, await readFile(file, "utf8"))
    } catch {
      throw new Error(
        `Fichier manquant : public/r/${name}.json. Lancer npm run registry:build d'abord.`,
      )
    }
  }
  return raw
}

function rewriteDependencies(json, port) {
  const item = JSON.parse(json)
  if (Array.isArray(item.registryDependencies)) {
    item.registryDependencies = item.registryDependencies.map((dep) => {
      const match = String(dep).match(/^faustine-gl\/atelier-ui\/([^#/]+)/)
      if (!match) return dep
      return `http://127.0.0.1:${port}/${match[1]}.json`
    })
  }
  return JSON.stringify(item)
}

async function assertInstalled(project) {
  const expected = [
    path.join(project, "src/components/ui/button.tsx"),
    path.join(project, "src/lib/utils.ts"),
    path.join(project, "src/styles/atelier/tokens.css"),
    path.join(project, "src/styles/atelier/themes/decode.css"),
    path.join(project, "src/styles/atelier/themes/artistes.css"),
    path.join(project, "src/styles/atelier/themes/loyal-e.css"),
    path.join(project, "src/styles/atelier/themes/sport.css"),
    path.join(project, "src/components/sections/hero.tsx"),
    path.join(project, "src/components/ui/status-mark.tsx"),
    path.join(project, "src/components/sections/editorial-opening.tsx"),
    path.join(project, "src/components/sections/ribbon-opening.tsx"),
    path.join(project, "src/components/sections/product-rail.tsx"),
    path.join(project, "src/components/sections/folder-lookbook.tsx"),
    path.join(project, "src/components/sections/image-corridor.tsx"),
    path.join(project, "src/components/sections/immersive-opening.tsx"),
    path.join(project, "src/components/sections/tilted-gallery.tsx"),
    path.join(project, "src/components/sections/horizontal-gallery.tsx"),
    path.join(project, "src/components/sections/depth-slider.tsx"),
    path.join(project, "src/components/sections/column-slider.tsx"),
    path.join(project, "src/components/sections/ridge-footer.tsx"),
    path.join(project, "src/components/ui/retro-grid.tsx"),
    path.join(project, "src/components/sections/team-grid.tsx"),
    path.join(project, "src/components/sections/testimonials.tsx"),
    path.join(project, "src/components/sections/newsletter.tsx"),
    path.join(project, "src/components/sections/artwork-grid.tsx"),
    path.join(project, "src/components/sections/cart-summary.tsx"),
    path.join(project, "src/components/sections/site-header.tsx"),
    path.join(project, "src/components/sections/contact-form.tsx"),
    path.join(project, "src/components/sections/cookie-consent.tsx"),
    path.join(project, "src/components/sections/faq-list.tsx"),
    path.join(project, "src/components/sections/index-list.tsx"),
    path.join(project, "src/components/sections/artwork-viewer.tsx"),
    path.join(project, "src/components/sections/link-footer.tsx"),
    path.join(project, "src/components/sections/exhibition-list.tsx"),
    path.join(project, "src/components/sections/stats-band.tsx"),
    path.join(project, "src/components/sections/session-calendar.tsx"),
    path.join(project, "src/components/sections/not-found.tsx"),
    path.join(project, "src/components/sections/session-chart.tsx"),
  ]
  for (const file of expected) {
    await access(file)
  }
  const button = await readFile(expected[0], "utf8")
  if (!button.includes("bg-accent")) {
    throw new Error("Le bouton installé n'utilise pas le jeton d'accent.")
  }
  if (button.includes("next/")) {
    throw new Error("Le bouton installé importe next/*.")
  }
  if (/instrument\s+serif/i.test(button)) {
    throw new Error("Le bouton installé cite Instrument Serif.")
  }
  const tokens = await readFile(
    path.join(project, "src/styles/atelier/tokens.css"),
    "utf8",
  )
  if (!tokens.includes("--color-surface") || !tokens.includes('[data-theme="neutre"]')) {
    throw new Error("Les jetons installés ne contiennent pas le thème neutre.")
  }
  const sport = await readFile(
    path.join(project, "src/styles/atelier/themes/sport.css"),
    "utf8",
  )
  const artistes = await readFile(
    path.join(project, "src/styles/atelier/themes/artistes.css"),
    "utf8",
  )
  if (!sport.includes("#5568ec") || !sport.includes("#e8f26a") || !sport.includes("Archivo")) {
    throw new Error("Le thème sport installé n'a pas le cobalt, le citron ou Archivo.")
  }
  if (!artistes.includes("#f4f0ec") || !artistes.includes("#e10600") || !artistes.includes("Anton")) {
    throw new Error("Le thème artistes installé n'a pas le papier, le rouge ou Anton.")
  }
  const hero = await readFile(
    path.join(project, "src/components/sections/hero.tsx"),
    "utf8",
  )
  if (!hero.includes("bg-accent")) {
    throw new Error("L'ouverture installée n'utilise pas le jeton d'accent.")
  }
  if (hero.includes("next/")) {
    throw new Error("L'ouverture installée importe next/*.")
  }
  if (!hero.includes("21st.dev/@kedhareswer/components/sneaker-product-hero")) {
    throw new Error("L'ouverture installée n'a pas le lien vers la source.")
  }
  const mark = await readFile(
    path.join(project, "src/components/ui/status-mark.tsx"),
    "utf8",
  )
  if (!mark.includes("21st.dev/@nrmk13/components/morph-orb")) {
    throw new Error("La marque de statut installée n'a pas le lien vers la source.")
  }
  if (!mark.includes("role=\"status\"")) {
    throw new Error("La marque de statut installée n'a pas de rôle status.")
  }
  if (mark.includes("next/")) {
    throw new Error("La marque de statut installée importe next/*.")
  }
  const opening = await readFile(
    path.join(project, "src/components/sections/editorial-opening.tsx"),
    "utf8",
  )
  if (!opening.includes("21st.dev/@clevision/components/elias-author-hero")) {
    throw new Error("L'ouverture éditoriale installée n'a pas le lien vers la source.")
  }
  if (opening.includes("next/")) {
    throw new Error("L'ouverture éditoriale installée importe next/*.")
  }
  const ribbon = await readFile(
    path.join(project, "src/components/sections/ribbon-opening.tsx"),
    "utf8",
  )
  if (!ribbon.includes("21st.dev/@kedhareswer/components/helix-ribbon-hero")) {
    throw new Error("Le ruban installé n'a pas le lien vers la source.")
  }
  if (ribbon.includes("next/")) {
    throw new Error("Le ruban installé importe next/*.")
  }
  const rail = await readFile(
    path.join(project, "src/components/sections/product-rail.tsx"),
    "utf8",
  )
  if (!rail.includes("21st.dev/@dhxwhy/components/product-rail-gallery")) {
    throw new Error("Le rail de produits installé n'a pas le lien vers la source.")
  }
  if (!rail.includes('role="listbox"')) {
    throw new Error("Le rail de produits installé n'a pas de liste au clavier.")
  }
  if (rail.includes("next/")) {
    throw new Error("Le rail de produits installé importe next/*.")
  }
  const folder = await readFile(
    path.join(project, "src/components/sections/folder-lookbook.tsx"),
    "utf8",
  )
  if (!folder.includes("21st.dev/@kedhareswer/components/frosted-folder-lookbook")) {
    throw new Error("La chemise de portfolio installée n'a pas le lien vers la source.")
  }
  if (!folder.includes("aria-expanded")) {
    throw new Error("La chemise de portfolio installée n'expose pas l'état ouvert.")
  }
  if (folder.includes("next/")) {
    throw new Error("La chemise de portfolio installée importe next/*.")
  }
  const corridor = await readFile(
    path.join(project, "src/components/sections/image-corridor.tsx"),
    "utf8",
  )
  if (!corridor.includes("21st.dev/@helloweblisy/components/endless")) {
    throw new Error("Le couloir d'images installé n'a pas le lien vers la source.")
  }
  if (!corridor.includes("Liste des œuvres")) {
    throw new Error("Le couloir d'images installé n'a pas la liste à l'arrêt.")
  }
  if (corridor.includes("next/")) {
    throw new Error("Le couloir d'images installé importe next/*.")
  }
  const immersive = await readFile(
    path.join(project, "src/components/sections/immersive-opening.tsx"),
    "utf8",
  )
  if (!immersive.includes("21st.dev/@arunachalam/components/scroll-expansion-hero")) {
    throw new Error("L'ouverture immersive installée n'a pas le lien vers la source.")
  }
  if (immersive.includes("next/")) {
    throw new Error("L'ouverture immersive installée importe next/*.")
  }
  const tilted = await readFile(
    path.join(project, "src/components/sections/tilted-gallery.tsx"),
    "utf8",
  )
  if (!tilted.includes("21st.dev/@ruixen.ui/components/tilted-grid-hero")) {
    throw new Error("La galerie penchée installée n'a pas le lien vers la source.")
  }
  if (!tilted.includes("Liste des œuvres")) {
    throw new Error("La galerie penchée installée n'a pas la liste à l'arrêt.")
  }
  if (tilted.includes("next/")) {
    throw new Error("La galerie penchée installée importe next/*.")
  }
  const horizontal = await readFile(
    path.join(project, "src/components/sections/horizontal-gallery.tsx"),
    "utf8",
  )
  if (!horizontal.includes("codepen.io/sfi0zy/pen/PoGvYyy")) {
    throw new Error("La galerie horizontale installée n'a pas le lien vers la source.")
  }
  if (!horizontal.includes("rounded-none")) {
    throw new Error("La galerie horizontale installée n'a pas les coins carrés.")
  }
  const depth = await readFile(
    path.join(project, "src/components/sections/depth-slider.tsx"),
    "utf8",
  )
  if (!depth.includes("codepen.io/dev_loop/pen/MWKbJmO")) {
    throw new Error("Le slider en profondeur installé n'a pas le lien vers la source.")
  }
  const columns = await readFile(
    path.join(project, "src/components/sections/column-slider.tsx"),
    "utf8",
  )
  if (!columns.includes("codepen.io/theseventh/pen/LYVqMYb")) {
    throw new Error("Le slider en colonnes installé n'a pas le lien vers la source.")
  }
  if (columns.includes("next/")) {
    throw new Error("Le slider en colonnes installé importe next/*.")
  }
  const ridge = await readFile(
    path.join(project, "src/components/sections/ridge-footer.tsx"),
    "utf8",
  )
  if (!ridge.includes("21st.dev/@kedhareswer/components/ridgeline-dither-footer")) {
    throw new Error("Le pied de crêtes installé n'a pas le lien vers la source.")
  }
  if (!ridge.includes("<footer")) {
    throw new Error("Le pied de crêtes installé n'est pas un pied de page.")
  }
  if (ridge.includes("next/")) {
    throw new Error("Le pied de crêtes installé importe next/*.")
  }
  const grid = await readFile(
    path.join(project, "src/components/ui/retro-grid.tsx"),
    "utf8",
  )
  if (!grid.includes("21st.dev/@dillionverma/components/retro-grid")) {
    throw new Error("La grille rétro installée n'a pas le lien vers la source.")
  }
  if (grid.includes("next/")) {
    throw new Error("La grille rétro installée importe next/*.")
  }
  const team = await readFile(
    path.join(project, "src/components/sections/team-grid.tsx"),
    "utf8",
  )
  if (!team.includes("21st.dev/@shaban/components/team-2")) {
    throw new Error("La grille d'équipe installée n'a pas le lien vers la source.")
  }
  if (team.includes("next/")) {
    throw new Error("La grille d'équipe installée importe next/*.")
  }
  const quotes = await readFile(
    path.join(project, "src/components/sections/testimonials.tsx"),
    "utf8",
  )
  if (!quotes.includes("21st.dev/@tommyjepsen/components/testimonials")) {
    throw new Error("Les témoignages installés n'ont pas le lien vers la source.")
  }
  if (quotes.includes("next/")) {
    throw new Error("Les témoignages installés importent next/*.")
  }
  const newsletter = await readFile(
    path.join(project, "src/components/sections/newsletter.tsx"),
    "utf8",
  )
  if (!newsletter.includes("21st.dev/@kevingirelli/components/newsletter")) {
    throw new Error("L'infolettre installée n'a pas le lien vers la source.")
  }
  if (newsletter.includes("next/")) {
    throw new Error("L'infolettre installée importe next/*.")
  }
  const artworks = await readFile(
    path.join(project, "src/components/sections/artwork-grid.tsx"),
    "utf8",
  )
  if (!artworks.includes("21st.dev/@olewandowski1/components/gallery-4")) {
    throw new Error("La grille d'œuvres installée n'a pas le lien vers la source.")
  }
  if (artworks.includes("next/")) {
    throw new Error("La grille d'œuvres installée importe next/*.")
  }
  const cart = await readFile(
    path.join(project, "src/components/sections/cart-summary.tsx"),
    "utf8",
  )
  if (!cart.includes("21st.dev/@infiniterraetincelle/components/checkout-cart")) {
    throw new Error("Le panier installé n'a pas le lien vers la source.")
  }
  if (cart.includes("next/")) {
    throw new Error("Le panier installé importe next/*.")
  }
  const header = await readFile(
    path.join(project, "src/components/sections/site-header.tsx"),
    "utf8",
  )
  if (!header.includes("21st.dev/@mohitsapat/components/navbar")) {
    throw new Error("L'en-tête installé n'a pas le lien vers la source.")
  }
  if (!header.includes("aria-expanded")) {
    throw new Error("L'en-tête installé n'expose pas l'état du menu.")
  }
  if (header.includes("next/")) {
    throw new Error("L'en-tête installé importe next/*.")
  }
  const contact = await readFile(
    path.join(project, "src/components/sections/contact-form.tsx"),
    "utf8",
  )
  if (!contact.includes("21st.dev/@kevingirelli/components/contact-form")) {
    throw new Error("Le contact installé n'a pas le lien vers la source.")
  }
  if (contact.includes("next/")) {
    throw new Error("Le contact installé importe next/*.")
  }
  const cookies = await readFile(
    path.join(project, "src/components/sections/cookie-consent.tsx"),
    "utf8",
  )
  if (!cookies.includes("21st.dev/@mohammadshehadeh/components/cookie-consent")) {
    throw new Error("Le bandeau cookies installé n'a pas le lien vers la source.")
  }
  if (!cookies.includes("Tout refuser") || !cookies.includes("Tout accepter")) {
    throw new Error("Le bandeau cookies installé n'a pas les deux décisions.")
  }
  if (cookies.includes("next/")) {
    throw new Error("Le bandeau cookies installé importe next/*.")
  }
  const faq = await readFile(
    path.join(project, "src/components/sections/faq-list.tsx"),
    "utf8",
  )
  if (!faq.includes("codepen.io/nodws/pen/MYKGxVO")) {
    throw new Error("Les questions installées n'ont pas le lien vers la source.")
  }
  if (!faq.includes("<details")) {
    throw new Error("Les questions installées n'utilisent pas details.")
  }
  if (faq.includes("next/")) {
    throw new Error("Les questions installées importent next/*.")
  }
  const indexList = await readFile(
    path.join(project, "src/components/sections/index-list.tsx"),
    "utf8",
  )
  if (!indexList.includes("21st.dev/@kedhareswer/components/index-list-carousel")) {
    throw new Error("La liste d'accueil installée n'a pas le lien vers la source.")
  }
  if (!indexList.includes("radiogroup")) {
    throw new Error("La liste d'accueil installée ne rend pas les titres comme des choix.")
  }
  if (indexList.includes("next/")) {
    throw new Error("La liste d'accueil installée importe next/*.")
  }
  const viewer = await readFile(
    path.join(project, "src/components/sections/artwork-viewer.tsx"),
    "utf8",
  )
  if (!viewer.includes("21st.dev/@infiniterraetincelle/components/image-zoom")) {
    throw new Error("La visionneuse installée n'a pas le lien vers la source.")
  }
  if (!viewer.includes("showModal")) {
    throw new Error("La visionneuse installée n'ouvre pas de fenêtre.")
  }
  if (viewer.includes("next/")) {
    throw new Error("La visionneuse installée importe next/*.")
  }
  const footer = await readFile(
    path.join(project, "src/components/sections/link-footer.tsx"),
    "utf8",
  )
  if (!footer.includes("21st.dev/@ln-dev7/components/footer-17")) {
    throw new Error("Le pied de liens installé n'a pas le lien vers la source.")
  }
  if (!footer.includes("<nav")) {
    throw new Error("Le pied de liens installé ne rend pas les colonnes.")
  }
  if (footer.includes("next/")) {
    throw new Error("Le pied de liens installé importe next/*.")
  }
  const exhibitions = await readFile(
    path.join(project, "src/components/sections/exhibition-list.tsx"),
    "utf8",
  )
  if (!exhibitions.includes("21st.dev/@originui/components/table")) {
    throw new Error("La liste d'expositions installée n'a pas le lien vers la source.")
  }
  if (!exhibitions.includes("<table")) {
    throw new Error("La liste d'expositions installée n'a pas de tableau.")
  }
  if (exhibitions.includes("next/")) {
    throw new Error("La liste d'expositions installée importe next/*.")
  }
  const stats = await readFile(
    path.join(project, "src/components/sections/stats-band.tsx"),
    "utf8",
  )
  if (!stats.includes("21st.dev/@kuratlielia/components/stats-band")) {
    throw new Error("La bande de repères installée n'a pas le lien vers la source.")
  }
  if (!stats.includes("Aucun repère")) {
    throw new Error("La bande de repères installée n'a pas l'état vide.")
  }
  if (stats.includes("next/")) {
    throw new Error("La bande de repères installée importe next/*.")
  }
  const calendar = await readFile(
    path.join(project, "src/components/sections/session-calendar.tsx"),
    "utf8",
  )
  if (!calendar.includes("21st.dev/@clevision/components/shadcn-studio-event-calendar-01")) {
    throw new Error("Le calendrier installé n'a pas le lien vers la source.")
  }
  if (!calendar.includes("Aucune séance")) {
    throw new Error("Le calendrier installé n'a pas l'état vide.")
  }
  if (calendar.includes("next/")) {
    throw new Error("Le calendrier installé importe next/*.")
  }
  const missing = await readFile(
    path.join(project, "src/components/sections/not-found.tsx"),
    "utf8",
  )
  if (!missing.includes("21st.dev/@mohammadshehadeh/components/not-found-01")) {
    throw new Error("La page introuvable installée n'a pas le lien vers la source.")
  }
  if (!missing.includes("404")) {
    throw new Error("La page introuvable installée n'affiche pas le code.")
  }
  if (missing.includes("next/")) {
    throw new Error("La page introuvable installée importe next/*.")
  }
  const chart = await readFile(
    path.join(project, "src/components/sections/session-chart.tsx"),
    "utf8",
  )
  if (!chart.includes("21st.dev/@kuratlielia/components/line-chart")) {
    throw new Error("La courbe installée n'a pas le lien vers la source.")
  }
  if (!chart.includes("<polyline") || !chart.includes("<table")) {
    throw new Error("La courbe installée n'a pas la polyline et le tableau.")
  }
  if (chart.includes("next/")) {
    throw new Error("La courbe installée importe next/*.")
  }
}

async function main() {
  const project = await mkdir(path.join(tmpdir(), "atelier-ui-install-"), {
    recursive: true,
  }).then(() => path.join(tmpdir(), `atelier-ui-install-${Date.now()}`))
  await rm(project, { recursive: true, force: true })
  await cp(path.join(root, "sandbox"), project, {
    recursive: true,
    filter: (source) => !source.includes(`${path.sep}node_modules`),
  })

  console.log(`Bac à sable temporaire : ${project}`)
  await run("npm", ["install", "--no-audit", "--no-fund"], project)

  let server
  try {
    if (useGithub) {
      const suffix = ref ? `#${ref}` : ""
      const button = `faustine-gl/atelier-ui/button${suffix}`
      const hero = `faustine-gl/atelier-ui/hero${suffix}`
      const mark = `faustine-gl/atelier-ui/status-mark${suffix}`
      const opening = `faustine-gl/atelier-ui/editorial-opening${suffix}`
      const ribbon = `faustine-gl/atelier-ui/ribbon-opening${suffix}`
      const rail = `faustine-gl/atelier-ui/product-rail${suffix}`
      const folder = `faustine-gl/atelier-ui/folder-lookbook${suffix}`
      const corridor = `faustine-gl/atelier-ui/image-corridor${suffix}`
      const immersive = `faustine-gl/atelier-ui/immersive-opening${suffix}`
      const tilted = `faustine-gl/atelier-ui/tilted-gallery${suffix}`
      const horizontal = `faustine-gl/atelier-ui/horizontal-gallery${suffix}`
      const depth = `faustine-gl/atelier-ui/depth-slider${suffix}`
      const columns = `faustine-gl/atelier-ui/column-slider${suffix}`
      const ridge = `faustine-gl/atelier-ui/ridge-footer${suffix}`
      const grid = `faustine-gl/atelier-ui/retro-grid${suffix}`
      const team = `faustine-gl/atelier-ui/team-grid${suffix}`
      const quotes = `faustine-gl/atelier-ui/testimonials${suffix}`
      const newsletter = `faustine-gl/atelier-ui/newsletter${suffix}`
      const artworks = `faustine-gl/atelier-ui/artwork-grid${suffix}`
      const cart = `faustine-gl/atelier-ui/cart-summary${suffix}`
      const header = `faustine-gl/atelier-ui/site-header${suffix}`
      const contact = `faustine-gl/atelier-ui/contact-form${suffix}`
      const cookies = `faustine-gl/atelier-ui/cookie-consent${suffix}`
      const faq = `faustine-gl/atelier-ui/faq-list${suffix}`
      const indexList = `faustine-gl/atelier-ui/index-list${suffix}`
      const viewer = `faustine-gl/atelier-ui/artwork-viewer${suffix}`
      const footer = `faustine-gl/atelier-ui/link-footer${suffix}`
      const exhibitions = `faustine-gl/atelier-ui/exhibition-list${suffix}`
      const stats = `faustine-gl/atelier-ui/stats-band${suffix}`
      const calendar = `faustine-gl/atelier-ui/session-calendar${suffix}`
      const missing = `faustine-gl/atelier-ui/not-found${suffix}`
      const chart = `faustine-gl/atelier-ui/session-chart${suffix}`
      console.log(`Installation depuis GitHub : ${button}, ${hero}, ${mark}, ${opening}, ${ribbon}, ${rail}, ${folder}, ${corridor}, ${immersive}, ${tilted}, ${horizontal}, ${depth}, ${columns}, ${ridge}, ${grid}, ${team}, ${quotes}, ${newsletter}, ${artworks}, ${cart}, ${header}, ${contact}, ${cookies}, ${faq}, ${indexList}, ${viewer}, ${footer}, ${exhibitions}, ${stats}, ${calendar}, ${missing}, ${chart}`)
      await run(
        shadcnBin,
        ["add", button, hero, mark, opening, ribbon, rail, folder, corridor, immersive, tilted, horizontal, depth, columns, ridge, grid, team, quotes, newsletter, artworks, cart, header, contact, cookies, faq, indexList, viewer, footer, exhibitions, stats, calendar, missing, chart, "-c", project, "--yes", "--overwrite"],
        root,
      )
    } else {
      await run(shadcnBin, ["build"], root)
      const built = await loadBuiltItems()
      const files = new Map()
      server = await startServer(files)
      const address = server.address()
      if (!address || typeof address === "string") {
        throw new Error("Le serveur du registre local n'a pas de port.")
      }
      const port = address.port
      for (const [name, json] of built) {
        files.set(`/${name}.json`, rewriteDependencies(json, port))
      }
      console.log(`Registre local : http://127.0.0.1:${port}/button.json`)
      await run(
        shadcnBin,
        [
          "add",
          `http://127.0.0.1:${port}/button.json`,
          `http://127.0.0.1:${port}/hero.json`,
          `http://127.0.0.1:${port}/status-mark.json`,
          `http://127.0.0.1:${port}/editorial-opening.json`,
          `http://127.0.0.1:${port}/ribbon-opening.json`,
          `http://127.0.0.1:${port}/product-rail.json`,
          `http://127.0.0.1:${port}/folder-lookbook.json`,
          `http://127.0.0.1:${port}/image-corridor.json`,
          `http://127.0.0.1:${port}/immersive-opening.json`,
          `http://127.0.0.1:${port}/tilted-gallery.json`,
          `http://127.0.0.1:${port}/horizontal-gallery.json`,
          `http://127.0.0.1:${port}/depth-slider.json`,
          `http://127.0.0.1:${port}/column-slider.json`,
          `http://127.0.0.1:${port}/ridge-footer.json`,
          `http://127.0.0.1:${port}/retro-grid.json`,
          `http://127.0.0.1:${port}/team-grid.json`,
          `http://127.0.0.1:${port}/testimonials.json`,
          `http://127.0.0.1:${port}/newsletter.json`,
          `http://127.0.0.1:${port}/artwork-grid.json`,
          `http://127.0.0.1:${port}/cart-summary.json`,
          `http://127.0.0.1:${port}/site-header.json`,
          `http://127.0.0.1:${port}/contact-form.json`,
          `http://127.0.0.1:${port}/cookie-consent.json`,
          `http://127.0.0.1:${port}/faq-list.json`,
          `http://127.0.0.1:${port}/index-list.json`,
          `http://127.0.0.1:${port}/artwork-viewer.json`,
          `http://127.0.0.1:${port}/link-footer.json`,
          `http://127.0.0.1:${port}/exhibition-list.json`,
          `http://127.0.0.1:${port}/stats-band.json`,
          `http://127.0.0.1:${port}/session-calendar.json`,
          `http://127.0.0.1:${port}/not-found.json`,
          `http://127.0.0.1:${port}/session-chart.json`,
          "-c",
          project,
          "--yes",
          "--overwrite",
        ],
        root,
      )
    }

    await assertInstalled(project)
    await run("npm", ["run", "build"], project)
    console.log("Installation et build du bac à sable : ok.")
  } finally {
    if (server) await new Promise((resolve) => server.close(resolve))
    await rm(project, { recursive: true, force: true })
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
})
