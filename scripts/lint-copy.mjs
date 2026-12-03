/**
 * Cherche, dans les stories et les démos, les marques d'un texte « fait par IA » :
 * mots interdits, séparateurs au milieu d'une phrase, étincelles, nombres ronds
 * sans source.
 *
 * Ne lit pas docs/ : le règlement a le droit de citer ce qu'il interdit.
 */
import { readdir, readFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

const WORDS = [
  "simple",
  "simples",
  "vrai",
  "vraie",
  "vrais",
  "vraies",
  "real",
  "seamless",
  "effortless",
]

const WORD_RE = new RegExp(`\\b(?:${WORDS.join("|")})\\b`, "gi")
const SEPARATOR_RE = /[·•]/g
const SPARK_RE = /[✦✨]/g
const ROUND_RE = /(?<![\w-])(\d{1,3}(?:[ \u00a0]\d{3})+|\d{2,})(?![\w-])/g

const SCAN_ROOTS = ["stories", "registry", "sandbox"]
const SCAN_EXT = new Set([".tsx", ".ts", ".jsx", ".js", ".mdx"])

export async function lintCopy(dir = root) {
  const files = await collect(dir)
  const findings = []
  for (const file of files) {
    const text = await readFile(file, "utf8")
    findings.push(...scanText(text, path.relative(dir, file)))
  }
  return findings
}

export function scanText(text, file) {
  const findings = []
  const lines = text.split(/\r?\n/)
  lines.forEach((line, index) => {
    const lineNo = index + 1
    for (const match of line.matchAll(WORD_RE)) {
      findings.push({
        file,
        line: lineNo,
        rule: "mot-interdit",
        message: `mot interdit « ${match[0]} »`,
      })
    }
    if (SEPARATOR_RE.test(line)) {
      findings.push({
        file,
        line: lineNo,
        rule: "separateur",
        message: "séparateur · ou • entre des mots",
      })
    }
    SEPARATOR_RE.lastIndex = 0
    if (SPARK_RE.test(line)) {
      findings.push({
        file,
        line: lineNo,
        rule: "etincelle",
        message: "symbole étincelle",
      })
    }
    SPARK_RE.lastIndex = 0
    for (const match of line.matchAll(ROUND_RE)) {
      const raw = match[1]
      if (!isRoundNumber(raw)) continue
      if (hasSourceNearby(lines, index)) continue
      findings.push({
        file,
        line: lineNo,
        rule: "nombre-rond",
        message: `nombre rond « ${raw.trim()} » sans source ni mention « fictif »`,
      })
    }
  })
  return findings
}

function isRoundNumber(raw) {
  const digits = raw.replace(/[^\d]/g, "")
  const value = Number(digits)
  if (!Number.isFinite(value) || value < 10) return false
  if (value >= 1900 && value <= 2099) return false
  return digits.endsWith("0")
}

function hasSourceNearby(lines, index) {
  const from = Math.max(0, index - 6)
  const to = Math.min(lines.length, index + 7)
  const window = lines.slice(from, to).join("\n")
  return /source\s*=/i.test(window) || /fictif/i.test(window)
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
    if (entry.isDirectory()) {
      await walk(full, files)
    } else if (SCAN_EXT.has(path.extname(entry.name))) {
      files.push(full)
    }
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
    path.join(root, "scripts/fixtures/copy/interdit.tsx"),
    "utf8",
  )
  const good = await readFile(
    path.join(root, "scripts/fixtures/copy/acceptable.tsx"),
    "utf8",
  )
  const badFindings = scanText(bad, "scripts/fixtures/copy/interdit.tsx")
  const goodFindings = scanText(good, "scripts/fixtures/copy/acceptable.tsx")
  const rules = new Set(badFindings.map((finding) => finding.rule))
  const expected = ["mot-interdit", "separateur", "etincelle", "nombre-rond"]
  const missing = expected.filter((rule) => !rules.has(rule))
  const wordsFound = new Set(
    badFindings
      .filter((finding) => finding.rule === "mot-interdit")
      .map((finding) => finding.message.toLowerCase()),
  )
  const missingWords = WORDS.filter(
    (word) => ![...wordsFound].some((message) => message.includes(word)),
  )
  if (missing.length || missingWords.length || goodFindings.length) {
    console.error("lint:copy --self-test a échoué.")
    if (missing.length) console.error("règles manquantes :", missing.join(", "))
    if (missingWords.length) {
      console.error("mots non détectés :", missingWords.join(", "))
    }
    if (goodFindings.length) {
      console.error("faux positifs :")
      report(goodFindings)
    }
    process.exit(1)
  }
  console.log(
    "lint:copy : les exemples interdits sont détectés, le texte acceptable passe.",
  )
}

async function main() {
  if (process.argv.includes("--self-test")) {
    await selfTest()
    return
  }
  const findings = await lintCopy(root)
  if (findings.length) {
    console.error(`lint:copy a trouvé ${findings.length} problème(s).`)
    report(findings)
    process.exit(1)
  }
  console.log("lint:copy : rien à signaler dans les stories et les démos.")
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isDirectRun) {
  main().catch((error) => {
    console.error(error)
    process.exit(1)
  })
}
