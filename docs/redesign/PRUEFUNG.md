# Prüfbericht — Redesign Startseite

Stand 27.11.2026, Branch `redesign`. Gemessen am lokalen Produktions-Build (`npm run build`, `next start`).

## Ergebnis

| Prüfung | Ergebnis |
|---------|----------|
| `npm run build` | fehlerfrei |
| `npx tsc --noEmit` | fehlerfrei |
| `npm run hwg:check` | bestanden |
| Lighthouse mobil, 4 Läufe | Performance 93 / 93 / 95 / 90 · Accessibility 100 · Best Practices 100 · SEO 100 |
| Zum Vergleich: bisherige Live-Seite, 2 Läufe | Performance 84 / 83 · Accessibility 88 (Kontrast, Listenstruktur) |
| LCP / CLS (lokal) | 1,4–1,6 s / 0 |
| Textabgleich sichtbarer Text alt → neu | 1860 von 1860 Wörtern identisch |
| Links (29), Überschriften (50), Meta-Tags (23 Felder), JSON-LD (4 Blöcke) | identisch |
| FAQ (10 Fragen, 10 Antworten) | identisch mit alter Seite, JSON-LD und Inventar |
| Aufnahmen Desktop 1440, Tablet 820, Mobil 390, reduced-motion | kein horizontales Scrollen, keine Konsolenfehler |
| Tastatur | logische Reihenfolge, Fokusring auf jedem Element, FAQ per Enter bedienbar |
| Unterseiten `/max-glawe`, `/beschwerden`, `/kurse`, `/impressum` | laden mit neuer Kopf- und Fußzeile, Inhalt unverändert |
| Impeccable `detect` auf der gerenderten Seite | 1 Befund (Schrift Inter), bewusst beibehalten |

Lokale Performance-Werte schwanken je nach Auslastung des Rechners um einige Punkte; maßgeblich ist die Messung auf der Vercel-Preview.

Nicht geprüft: ein echtes iPhone oder Android-Gerät. Headless-Chrome ersetzt das nicht (Touch-Scrollen, Safari-Eigenheiten).

## Abweichungen im Textabgleich

1. **`aria-label="Hauptmenü"`** an der Navigation — neu, unsichtbar, nur für Vorleseprogramme.
2. **`#bogen`** fehlt — das war keine Sprungmarke, sondern die interne Kennung eines SVG-Farbverlaufs, den es nicht mehr gibt.
3. **Neue IDs** `abschluss`, `etappen`, `fusszeile`, `mobilmenue` — technische Anker für Stab, Bildbühne und Menü.

Per `aria-hidden` verborgen und deshalb nicht im Abgleich: die Schmuckziffern `01`–`08` vor den Zusagen (gab es vorher auch) und die Etappen-Marke auf der stehenden Fotoplatte (Dopplung des sichtbaren Textes daneben).

## Impeccable: was behoben wurde, was bleibt

Behoben: zu große H1 mit Überlauf, Pillen-Etikett über der H1, sieben Versal-Dachzeilen (jetzt als gesprochene Vorzeile in der Serif gesetzt, Wortlaut unverändert), Zeilen über 80 Zeichen.

Bleibt, weil der Auftrag es festlegt:
- **Inter** als Textschrift (Markenschrift von Praxis OS, bereits für alle Seiten geladen).
- **29 Geviertstriche** im Fließtext (Wortlaut ist wörtlich zu übernehmen).

## Gefühlskurve: geplant gegen erlebt

| Abschnitt | Geplant | Erlebt beim Durchscrollen |
|-----------|---------|---------------------------|
| Hero | Zutrauen | Zutrauen |
| Warum es oft nicht reicht | Wiedererkennen | Wiedererkennen |
| Wendepunkt | Stille | Stille |
| Ablauf | Geführt werden | Geführt werden — größter Scrollraum, größte sichtbare Veränderung |
| Versprechen | Verlässlichkeit | Verlässlichkeit, die linke Spalte wirkt auf sehr breiten Schirmen leer |
| Max Glawe | Nähe | Nähe |
| Passt das zu dir | Ehrlichkeit | Ehrlichkeit |
| Preise | Klarheit | Klarheit |
| FAQ | Ruhe | Ruhe |
| Abschluss | Loslassen | Loslassen — der Stab liegt, die Seite steht |

Geändert nach dem ersten Durchgang: Bildwechsel im Ablauf früher ausgelöst (das Bild hinkte dem Text hinterher), harte Lichtkante im Hero entfernt, H1 auf zwei Sinnzeilen gebracht.

## Prüfungen wiederholen

```bash
npm run build && npx next start -p 3311
node scripts/redesign/textabgleich.mjs http://localhost:3311/ https://wwwpraxis-os.com/
node scripts/redesign/aufnahmen.mjs http://localhost:3311/ ./aufnahmen/mobil 390 844
node scripts/redesign/aufnahmen.mjs http://localhost:3311/ ./aufnahmen/reduced 1440 900 reduced
bash scripts/redesign/lighthouse.sh "http://localhost:3311/?intern=1" ./lighthouse 3
```

Der Textabgleich vergleicht gegen die Live-Seite. Sobald das Redesign live ist, vergleicht er die Seite mit sich selbst — dann stattdessen gegen einen Build von `main` laufen lassen.
