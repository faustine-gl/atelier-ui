/**
 * Cherche, dans le code des composants, les motifs visuels à éviter :
 * bordure colorée à gauche, ombre ou lueur colorée, point qui pulse,
 * police Instrument Serif.
 *
 * Ne lit pas docs/ ni scripts/ (hors --self-test) : ces fichiers citent les motifs.
 */
import { readdir, readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

const SCAN_ROOTS = ["registry", "src", "stories", "sandbox"]
const SCAN_EXT = new Set([".tsx", ".ts", ".jsx", ".js", ".css"])

const BORDER_RE =
  /\bborder-l-(?!0\b|2\b|4\b|8\b|px\b|transparent\b|current\b|inherit\b)(\[[^\]]+\]|[a-zA-Z][\w-]*)/g

const PALETTE =
  "red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose"

const SHADOW_UTILITY_RE = new RegExp(
  `\\b(?:drop-)?shadow-(?:${PALETTE})(?:-\\d{2,3})?\\b`,
  "g",
)

const CSS_BORDER_RE = /border-left(?:-color)?\s*:[^;}{]+/g
const CSS_SHADOW_RE = /box-shadow\s*:[^;}{]+/g
const ARBITRARY_SHADOW_RE = /shadow-\[[^\]]+\]/g

export function scanText(text, file) {
  const findings = []
  const lines = text.split(/\r?\n/)
  lines.forEach((line, index) => {
    const lineNo = index + 1
    for (const match of line.matchAll(BORDER_RE)) {
      findings.push({
        file,
        line: lineNo,
        rule: "bordure-gauche",
        message: `bordure gauche colorée « border-l-${match[1]} »`,
      })
    }
    for (const match of line.matchAll(CSS_BORDER_RE)) {
      if (hasNonNeutralColor(match[0])) {
        findings.push({
          file,
          line: lineNo,
          rule: "bordure-gauche",
          message: "border-left avec une couleur",
        })
      }
    }
    for (const match of line.matchAll(SHADOW_UTILITY_RE)) {
      findings.push({
        file,
        line: lineNo,
        rule: "ombre-coloree",
        message: `ombre colorée « ${match[0]} »`,
      })
    }
    for (const match of line.matchAll(ARBITRARY_SHADOW_RE)) {
      if (hasNonNeutralColor(match[0])) {
        findings.push({
          file,
          line: lineNo,
          rule: "ombre-coloree",
          message: "ombre arbitraire colorée",
        })
      }
    }
    for (const match of line.matchAll(CSS_SHADOW_RE)) {
      if (hasNonNeutralColor(match[0])) {
        findings.push({
          file,
          line: lineNo,
          rule: "ombre-coloree",
          message: "box-shadow avec une couleur",
        })
      }
    }
    if (/instrument\s+serif/i.test(line)) {
      findings.push({
        file,
        line: lineNo,
        rule: "instrument-serif",
        message: "police Instrument Serif",
      })
    }
  })

  for (let index = 0; index < lines.length; index += 1) {
    const window = lines.slice(index, index + 6).join("\n")
    if (!window.includes("animate-pulse")) continue
    const looksLikeDot =
      /rounded-full/.test(window) ||
      new RegExp(`\\bbg-(?:${PALETTE})-\\d{2,3}\\b`).test(window)
    const small =
      /\b(?:h|w|size)-(?:1|1\.5|2|2\.5)\b/.test(window) || /rounded-full/.test(window)
    if (looksLikeDot && small && /animate-pulse/.test(window)) {
      findings.push({
        file,
        line: index + 1,
        rule: "point-anime",
        message: "point animé avec animate-pulse",
      })
      index += 5
    }
  }

  return findings
}

function hasNonNeutralColor(text) {
  const hexes = text.match(/#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/g) ?? []
  if (hexes.some((hex) => !isNeutralHex(hex))) return true

  for (const match of text.matchAll(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/g)) {
    const channels = [match[1], match[2], match[3]].map(Number)
    const spread = Math.max(...channels) - Math.min(...channels)
    if (spread > 12) return true
  }

  if (/hsla?\(\s*\d+[\s,]+(?!0(?:\.0+)?%?\b)\d+(?:\.\d+)?%/i.test(text)) return true

  if (
    new RegExp(`\\b(?:${PALETTE})(?:-\\d{2,3})?\\b`, "i").test(text) &&
    !/border-l-/.test(text)
  ) {
    return true
  }

  return false
}

function isNeutralHex(hex) {
  let body = hex.slice(1)
  if (body.length === 3 || body.length === 4) {
    body = body
      .slice(0, 3)
      .split("")
      .map((char) => char + char)
      .join("")
  } else {
    body = body.slice(0, 6)
  }
  const channels = [
    Number.parseInt(body.slice(0, 2), 16),
    Number.parseInt(body.slice(2, 4), 16),
    Number.parseInt(body.slice(4, 6), 16),
  ]
  return Math.max(...channels) - Math.min(...channels) <= 12
}

async function collect(dir) {
  const files = []
  for (const folder of SCAN_ROOTS) {
    await walk(path.join(dir, folder), files)
  }
  return files
}

async function walk(dir, files) {
  let entries
  try {
    entries = await readdir(dir, { withFileTypes: true })
  } catch (error) {
    if (error && error.code === "ENOENT") return
    throw error
  }
  for (const entry of entries) {
    if (entry.name === "node_modules" || entry.name === "dist") continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) await walk(full, files)
    else if (SCAN_EXT.has(path.extname(entry.name))) files.push(full)
  }
}

function report(findings) {
  for (const finding of findings) {
    console.error(
      `${finding.file}:${finding.line}  ${finding.rule}  ${finding.message}`,
    )
  }
}

async function selfTest() {
  const bad = await readFile(
    path.join(root, "scripts/fixtures/style/interdit.tsx"),
    "utf8",
  )
  const good = await readFile(
    path.join(root, "scripts/fixtures/style/acceptable.tsx"),
    "utf8",
  )
  const badFindings = scanText(bad, "scripts/fixtures/style/interdit.tsx")
  const goodFindings = scanText(good, "scripts/fixtures/style/acceptable.tsx")
  const rules = new Set(badFindings.map((finding) => finding.rule))
  const expected = [
    "bordure-gauche",
    "ombre-coloree",
    "point-anime",
    "instrument-serif",
  ]
  const missing = expected.filter((rule) => !rules.has(rule))
  if (missing.length || goodFindings.length === 0 ? false : goodFindings.length) {
    console.error("lint:style --self-test a échoué.")
    if (missing.length) console.error("règles manquantes :", missing.join(", "))
    if (goodFindings.length) {
      console.error("faux positifs :")
      report(goodFindings)
    }
    process.exit(1)
  }
  if (missing.length) {
    console.error("lint:style --self-test a échoué.")
    console.error("règles manquantes :", missing.join(", "))
    report(badFindings)
    process.exit(1)
  }
  console.log(
    "lint:style : les motifs interdits sont détectés, le code acceptable passe.",
  )
}

async function main() {
  if (process.argv.includes("--self-test")) {
    await selfTest()
    return
  }
  const findings = []
  for (const file of await collect(root)) {
    const text = await readFile(file, "utf8")
    findings.push(...scanText(text, path.relative(root, file)))
  }
  if (findings.length) {
    console.error(`lint:style a trouvé ${findings.length} problème(s).`)
    report(findings)
    process.exit(1)
  }
  console.log("lint:style : rien à signaler dans le code.")
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isDirectRun) {
  main().catch((error) => {
    console.error(error)
    process.exit(1)
  })
}
