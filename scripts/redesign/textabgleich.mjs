#!/usr/bin/env node
/**
 * Redesign-Prüfung: Text-Abgleich.
 *
 * Drei Vergleiche, jede Abweichung wird ausgegeben:
 *
 *   A  Neue Seite gegen CONTENT-INVENTAR.md
 *      Jeder Textblock, jeder Alt-Text und jedes aria-label der neuen Seite
 *      muss wörtlich im Inventar stehen.
 *
 *   B  Alte Seite (Referenz-URL) gegen neue Seite, Wort für Wort
 *      Zeigt alles, was hinzukam oder wegfiel — in beide Richtungen.
 *
 *   C  Links, Anker, Meta-Tags und strukturierte Daten: alt gegen neu.
 *      Zusätzlich: Jede FAQ-Antwort wird aufgeklappt und gegen das JSON-LD
 *      geprüft.
 *
 *   node scripts/redesign/textabgleich.mjs <neu-url> <alt-url> [inventar.md]
 *
 * Endet mit Code 1, wenn es Abweichungen gibt.
 */
import puppeteer from "puppeteer-core"
import { readFileSync } from "node:fs"

const [neuUrl, altUrl, inventarPfad = "CONTENT-INVENTAR.md"] = process.argv.slice(2)
if (!neuUrl || !altUrl) {
  console.error("Aufruf: textabgleich.mjs <neu-url> <alt-url> [inventar.md]")
  process.exit(1)
}
const CHROME =
  process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe"

/** Läuft im Browser: sammelt alles, was ein Mensch oder ein Vorleseprogramm liest. */
function sammeln() {
  const BLOCK = new Set([
    "ADDRESS", "ARTICLE", "ASIDE", "BLOCKQUOTE", "DIV", "DL", "FIGCAPTION", "FIGURE",
    "FOOTER", "H1", "H2", "H3", "H4", "H5", "H6", "HEADER", "LI", "MAIN", "NAV", "OL",
    "P", "SECTION", "UL", "BUTTON", "A", "BR", "B", "STRONG", "SPAN",
  ])
  const AUSLASSEN = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "SVG"])
  const wurzeln = ["header", "main", "footer"]
    .map((s) => document.querySelector(s))
    .filter(Boolean)

  const bloecke = []
  const woerter = []
  const versteckt = []

  const lauf = (knoten, verborgen) => {
    for (const k of knoten.childNodes) {
      if (k.nodeType === 3) {
        const t = k.textContent.replace(/[\s\u00a0]+/g, " ").trim()
        if (!t) continue
        if (verborgen) versteckt.push(t)
        else {
          bloecke.push(t)
          woerter.push(...t.split(" "))
        }
      } else if (k.nodeType === 1) {
        if (AUSLASSEN.has(k.tagName.toUpperCase())) continue
        // Zugeklappte Antworten (natives <details>) zählen nicht zum sofort
        // sichtbaren Text; sie werden unten als FAQ eigens geprüft.
        if (k.parentElement?.tagName === "DETAILS" && k.tagName !== "SUMMARY") continue
        lauf(k, verborgen || k.getAttribute("aria-hidden") === "true")
      }
    }
  }
  wurzeln.forEach((w) => lauf(w, false))
  void BLOCK

  const alts = Array.from(document.querySelectorAll("header img, main img, footer img"))
    .filter((i) => !i.closest('[aria-hidden="true"]'))
    .map((i) => i.getAttribute("alt") || "")
    .filter(Boolean)
  const arias = Array.from(
    document.querySelectorAll("header [aria-label], main [aria-label], footer [aria-label]")
  ).map((e) => e.getAttribute("aria-label"))

  const links = Array.from(document.querySelectorAll("header a, main a, footer a")).map((a) => ({
    text: a.textContent.replace(/[\s\u00a0]+/g, " ").trim() || a.querySelector("img")?.alt || "",
    href: a.getAttribute("href"),
    target: a.getAttribute("target") || "",
    rel: a.getAttribute("rel") || "",
  }))

  const ueberschriften = Array.from(document.querySelectorAll("h1,h2,h3,h4,h5,h6")).map(
    (h) => `${h.tagName} ${h.textContent.replace(/[\s\u00a0]+/g, " ").trim()}`
  )

  const meta = {}
  meta.title = document.title
  for (const m of document.querySelectorAll("meta[name], meta[property]")) {
    const key = m.getAttribute("name") || m.getAttribute("property")
    if (/^(description|keywords|robots|theme-color|og:|twitter:)/.test(key)) {
      meta[key] = (meta[key] ? meta[key] + " | " : "") + m.getAttribute("content")
    }
  }
  meta.canonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href") || ""
  meta.lang = document.documentElement.lang

  const jsonld = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(
    (s) => s.textContent
  )
  const ids = Array.from(document.querySelectorAll("main section[id], main [id]"))
    .map((e) => e.id)
    .filter((id) => !/^radix-|^_r_|^:r/.test(id))

  return { bloecke, woerter, versteckt, alts, arias, links, ueberschriften, meta, jsonld, ids }
}

async function laden(browser, url) {
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 900 })
  await page.goto(url + (url.includes("?") ? "&" : "?") + "intern=1", { waitUntil: "networkidle2" })
  const daten = await page.evaluate(sammeln)

  // FAQ: jede Antwort aufklappen und lesen.
  const faq = await page.evaluate(async () => {
    const aus = []
    const glatt = (t) => (t || "").replace(/[\s\u00a0]+/g, " ").trim()
    // Neu: natives <details>
    for (const d of document.querySelectorAll("#faq details")) {
      const frage = glatt(d.querySelector("summary")?.textContent)
      const antwort = glatt(
        Array.from(d.children)
          .filter((c) => c.tagName !== "SUMMARY")
          .map((c) => c.textContent)
          .join(" ")
      )
      aus.push({ frage, antwort })
    }
    if (aus.length) return aus
    // Alt: Akkordeon mit Schaltflächen
    const knoepfe = Array.from(document.querySelectorAll("#faq button[aria-controls]"))
    for (const k of knoepfe) {
      k.click()
      await new Promise((r) => setTimeout(r, 350))
      const feld = document.getElementById(k.getAttribute("aria-controls"))
      aus.push({ frage: glatt(k.textContent), antwort: glatt(feld?.textContent) })
    }
    return aus
  })
  await page.close()
  return { ...daten, faq }
}

/** Wortweiser Vergleich (längste gemeinsame Teilfolge). */
function diff(a, b) {
  const n = a.length
  const m = b.length
  const t = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1))
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1])
  const aus = []
  let i = 0
  let j = 0
  let weg = []
  let neu = []
  let davor = []
  const schliessen = () => {
    if (weg.length || neu.length)
      aus.push({ davor: davor.slice(-6).join(" "), entfernt: weg.join(" "), hinzu: neu.join(" ") })
    weg = []
    neu = []
  }
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      schliessen()
      davor.push(a[i])
      i++
      j++
    } else if (t[i + 1][j] >= t[i][j + 1]) weg.push(a[i++])
    else neu.push(b[j++])
  }
  while (i < n) weg.push(a[i++])
  while (j < m) neu.push(b[j++])
  schliessen()
  return aus
}

const eng = (s) => s.replace(/[\s\u00a0*`_]+/g, "")

const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new" })
const neu = await laden(browser, neuUrl)
const alt = await laden(browser, altUrl)
await browser.close()

let abweichungen = 0
const melden = (titel, zeilen) => {
  console.log(`\n── ${titel} ${"─".repeat(Math.max(0, 66 - titel.length))}`)
  if (zeilen.length === 0) console.log("   keine Abweichung")
  else {
    abweichungen += zeilen.length
    zeilen.forEach((z) => console.log("   " + z))
  }
}

// ── A: neue Seite gegen Inventar ──────────────────────────────────────────
const inventar = eng(readFileSync(inventarPfad, "utf8"))
const jahr = String(new Date().getFullYear())
const fehltImInventar = [...new Set([...neu.bloecke, ...neu.alts, ...neu.arias])].filter(
  (b) => !inventar.includes(eng(b)) && !inventar.includes(eng(b.replace(jahr, "2026")))
)
melden(
  `A  Neue Seite → Inventar (${neu.bloecke.length} Textblöcke, ${neu.alts.length} Alt-Texte, ${neu.arias.length} aria-labels)`,
  fehltImInventar.map((b) => `nicht im Inventar: „${b}“`)
)

// ── B: alt gegen neu, Wort für Wort ───────────────────────────────────────
melden(
  `B  Alt → Neu, sichtbarer Text (${alt.woerter.length} / ${neu.woerter.length} Wörter)`,
  diff(alt.woerter, neu.woerter).map(
    (d) => `nach „…${d.davor}“:  entfernt [${d.entfernt}]  hinzugefügt [${d.hinzu}]`
  )
)

const menge = (liste) => [...new Set(liste)].sort()
const nurIn = (a, b) => menge(a).filter((x) => !b.includes(x))

melden("B  Alt-Texte", [
  ...nurIn(alt.alts, neu.alts).map((x) => `fehlt neu: „${x}“`),
  ...nurIn(neu.alts, alt.alts).map((x) => `neu dazu: „${x}“`),
])
melden("B  aria-labels", [
  ...nurIn(alt.arias, neu.arias).map((x) => `fehlt neu: „${x}“`),
  ...nurIn(neu.arias, alt.arias).map((x) => `neu dazu: „${x}“`),
])

// Für Vorleseprogramme verborgener Text (nur zur Kenntnis, zählt nicht als Abweichung)
console.log(`\n── Zur Kenntnis: per aria-hidden verborgener Text in der neuen Seite`)
console.log("   " + (menge(neu.versteckt).join(" | ") || "keiner"))

// ── C: Links, Anker, Überschriften, Meta, JSON-LD ─────────────────────────
const linkSchluessel = (l) => `${l.text}  →  ${l.href}  [${l.target} ${l.rel}]`.trim()
melden(`C  Links (${alt.links.length} alt / ${neu.links.length} neu)`, [
  ...nurIn(alt.links.map(linkSchluessel), neu.links.map(linkSchluessel)).map((x) => `fehlt neu: ${x}`),
  ...nurIn(neu.links.map(linkSchluessel), alt.links.map(linkSchluessel)).map((x) => `neu dazu: ${x}`),
])

const pflichtIds = ["was-ist-praxis-os", "ablauf", "wer-betreut-dich", "eignung", "preis", "faq"]
const reihenfolge = neu.ids.filter((id) => pflichtIds.includes(id))
melden("C  Anker / Abschnitts-IDs (Reihenfolge für die Messung)", [
  ...(JSON.stringify(reihenfolge) === JSON.stringify(pflichtIds)
    ? []
    : [`erwartet ${pflichtIds.join(", ")} — gefunden ${reihenfolge.join(", ")}`]),
  ...nurIn(alt.ids, neu.ids).map((x) => `ID fehlt neu: #${x}`),
])
console.log("   neue IDs zusätzlich: " + (nurIn(neu.ids, alt.ids).join(", ") || "keine"))

melden(`C  Überschriften (${alt.ueberschriften.length} alt / ${neu.ueberschriften.length} neu)`, [
  ...nurIn(alt.ueberschriften, neu.ueberschriften).map((x) => `fehlt neu: ${x}`),
  ...nurIn(neu.ueberschriften, alt.ueberschriften).map((x) => `neu dazu: ${x}`),
  ...(neu.ueberschriften.filter((u) => u.startsWith("H1 ")).length === 1
    ? []
    : ["es gibt nicht genau eine H1"]),
])

const metaKeys = menge([...Object.keys(alt.meta), ...Object.keys(neu.meta)])
melden(
  `C  Meta-Tags (${metaKeys.length} Felder)`,
  metaKeys
    .filter((k) => alt.meta[k] !== neu.meta[k])
    .map((k) => `${k}: alt „${alt.meta[k]}“ / neu „${neu.meta[k]}“`)
)

melden(`C  Strukturierte Daten (${alt.jsonld.length} alt / ${neu.jsonld.length} neu Blöcke)`, [
  ...nurIn(alt.jsonld, neu.jsonld).map((x) => `Block fehlt oder geändert: ${x.slice(0, 90)}…`),
  ...nurIn(neu.jsonld, alt.jsonld).map((x) => `Block neu oder geändert: ${x.slice(0, 90)}…`),
])

// FAQ: aufgeklappte Antwort gegen JSON-LD und gegen die alte Seite
const faqLd = neu.jsonld.map((j) => JSON.parse(j)).find((j) => j["@type"] === "FAQPage")
const glatt = (s) => s.replace(/[\s\u00a0]+/g, " ").trim()
const faqFehler = []
if (!faqLd) faqFehler.push("FAQPage-JSON-LD fehlt")
else {
  if (neu.faq.length !== faqLd.mainEntity.length)
    faqFehler.push(`${neu.faq.length} sichtbare Fragen, ${faqLd.mainEntity.length} im JSON-LD`)
  neu.faq.forEach((f, i) => {
    const ld = faqLd.mainEntity[i]
    if (!ld) return
    if (glatt(ld.name) !== f.frage) faqFehler.push(`Frage ${i + 1} weicht vom JSON-LD ab`)
    if (glatt(ld.acceptedAnswer.text) !== f.antwort)
      faqFehler.push(`Antwort ${i + 1} weicht vom JSON-LD ab`)
    if (alt.faq[i] && (alt.faq[i].frage !== f.frage || alt.faq[i].antwort !== f.antwort))
      faqFehler.push(`Frage/Antwort ${i + 1} weicht von der alten Seite ab`)
    if (!inventar.includes(eng(f.antwort))) faqFehler.push(`Antwort ${i + 1} nicht im Inventar`)
  })
}
melden(`C  FAQ aufgeklappt (${neu.faq.length} Fragen)`, faqFehler)

console.log(`\n${abweichungen === 0 ? "✔ Keine Abweichungen." : `✖ ${abweichungen} Abweichung(en).`}`)
process.exit(abweichungen === 0 ? 0 : 1)
