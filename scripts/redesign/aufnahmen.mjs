#!/usr/bin/env node
/**
 * Redesign-Prüfung: fährt die Startseite in Schritten ab und speichert je
 * Scrollposition eine Aufnahme. Eine Scroll-Seite hat keinen einzelnen
 * Zustand — die Fehler liegen zwischen den zwei Stellen, die man zufällig
 * angesehen hat.
 *
 *   node scripts/redesign/aufnahmen.mjs <url> <zielordner> <breite> <hoehe> [reduced]
 *
 * Braucht ein installiertes Chrome (Pfad über CHROME_PATH überschreibbar).
 */
import puppeteer from "puppeteer-core"
import { mkdirSync } from "node:fs"
import { join } from "node:path"

const [url, ziel, breite = "1440", hoehe = "900", modus] = process.argv.slice(2)
if (!url || !ziel) {
  console.error("Aufruf: aufnahmen.mjs <url> <zielordner> <breite> <hoehe> [reduced]")
  process.exit(1)
}

const CHROME =
  process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe"
const w = Number(breite)
const h = Number(hoehe)
mkdirSync(ziel, { recursive: true })

const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new" })
const page = await browser.newPage()
await page.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: w < 700, hasTouch: w < 700 })
if (modus === "reduced") {
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }])
}

const fehler = []
page.on("pageerror", (e) => fehler.push(`pageerror: ${e.message}`))
page.on("console", (m) => {
  if (m.type() === "error") fehler.push(`console: ${m.text()}`)
})

// `?intern=1` nimmt den Besuch aus der eigenen Messung heraus.
await page.goto(url + (url.includes("?") ? "&" : "?") + "intern=1", { waitUntil: "networkidle2" })

// Cookie-Hinweis schließen, damit er die Aufnahmen nicht verdeckt.
await page.evaluate(() => {
  const knopf = Array.from(document.querySelectorAll("button")).find((b) =>
    /nur notwendige|ablehnen/i.test(b.textContent || "")
  )
  knopf?.click()
})
await new Promise((r) => setTimeout(r, 400))

const gesamt = await page.evaluate(() => document.documentElement.scrollHeight)
const quer = await page.evaluate(
  () => document.documentElement.scrollWidth > document.documentElement.clientWidth
)
const schritt = Math.round(h * 0.8)
let nr = 0
for (let y = 0; y < gesamt; y += schritt) {
  await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y)
  await new Promise((r) => setTimeout(r, 1300)) // Überblendungen und Lazy-Bilder abwarten
  nr += 1
  await page.screenshot({
    path: join(ziel, `${String(nr).padStart(2, "0")}.jpg`),
    type: "jpeg",
    quality: 72,
  })
}

console.log(
  JSON.stringify(
    { url, breite: w, hoehe: h, modus: modus || "normal", seitenhoehe: gesamt, bildschirme: +(gesamt / h).toFixed(1), aufnahmen: nr, horizontalesScrollen: quer, fehler },
    null,
    2
  )
)
await browser.close()
