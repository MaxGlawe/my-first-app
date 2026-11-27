#!/usr/bin/env node
/** Setzt die Aufnahmen eines Ordners zu einem Kontaktbogen zusammen: bogen.mjs <ordner> <spalten> <kachelbreite> */
import puppeteer from "puppeteer-core"
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
const [ordner, spalten = "5", kb = "440"] = process.argv.slice(2)
const CHROME = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe"
const dateien = readdirSync(ordner).filter((f) => /^\d+\.jpg$/.test(f)).sort()
const html = `<body style="margin:0;background:#222;display:grid;grid-template-columns:repeat(${spalten},${kb}px);gap:6px;padding:6px;font:12px sans-serif;color:#fff">${dateien
  .map((f) => `<div><div>${f}</div><img style="width:100%;display:block" src="data:image/jpeg;base64,${readFileSync(join(ordner, f)).toString("base64")}"></div>`)
  .join("")}</body>`
const b = await puppeteer.launch({ executablePath: CHROME, headless: "new" })
const p = await b.newPage()
await p.setViewport({ width: Number(spalten) * (Number(kb) + 6) + 6, height: 800 })
await p.setContent(html)
await p.screenshot({ path: join(ordner, "bogen.jpg"), type: "jpeg", quality: 80, fullPage: true })
await b.close()
console.log(join(ordner, "bogen.jpg"))
