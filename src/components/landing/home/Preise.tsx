/**
 * Die Angebotssektion mit zwei Varianten.
 *
 * In jeder Karte steht nur, was sie UNTERSCHEIDET — der Unterschied ist EIN
 * Punkt: die festen Video-Sitzungen. Was beide enthalten, steht einmal
 * darunter, mit gleichem Gewicht für beide.
 *
 * Die Entscheidungshilfe empfiehlt bewusst nicht pauschal die teurere.
 *
 * Alle Zahlen kommen aus lib/programm.ts — dieselbe Quelle, aus der Vertrag,
 * Checkout und Rechnung lesen. Hier wird keine Zahl von Hand eingetragen.
 */

import { Check } from "lucide-react"
import {
  PROGRAMM,
  VARIANTEN,
  VARIANTEN_REIHENFOLGE,
  formatEuro,
  type ProgrammVariante,
} from "@/lib/programm"
import { Kennenlernen } from "./Kennenlernen"

/** Was BEIDE Varianten enthalten — einmal genannt, nicht zweimal. */
const GEMEINSAM: string[] = [
  "Ausführliche Erstbefundung per Video zum Start",
  "Persönlicher Plan: tägliche Micro-Übungen und Trainingsplan für deine Trainingstage",
  "Tägliches Kurz-Check-in, das dein Therapeut mitliest",
  `Chat mit deinem Behandler — Antwort an Werktagen innerhalb von ${PROGRAMM.chatAntwortStunden} Stunden`,
  "Laufende Anpassung des Plans, statt ihn stehen zu lassen",
  "Eine zusätzliche Video-Sitzung, wenn es schlechter wird",
  "Zugang zur Praxis-App ohne gesonderte Kosten",
  `Klares Ende nach ${PROGRAMM.tage} Tagen — kein Abonnement`,
]

/** Der eine Unterschied, pro Variante in einem Satz. */
const UNTERSCHIED: Record<ProgrammVariante, { zeile: string; detail: string }> = {
  begleitet: {
    zeile: "Keine festen Video-Sitzungen",
    detail:
      "Außer der Erstbefundung zu Beginn ist kein Videotermin vereinbart. Die Begleitung läuft über den Chat und deinen Verlauf in der App.",
  },
  intensiv: {
    zeile: `${VARIANTEN.intensiv.calls} Video-Sitzungen, fest eingeplant`,
    detail:
      "Woche 1 bis 4 wöchentlich, Woche 5 bis 8 vierzehntägig, zum Schluss eine Zwischensitzung und das Abschlussgespräch. Fällt eine aus, wird sie nachgeholt.",
  },
}

export function Preise() {
  return (
    <section id="preis" className="po-sec po-sec--flaeche">
      <div className="po-wrap">
        <div className="po-preise__kopf">
          <span className="po-dach">Das Angebot</span>
          <h2 className="po-h2">Zwei Wege durch die {PROGRAMM.tage} Tage</h2>
          <p className="po-einleitung">
            Beide enthalten dieselbe Betreuung. Der Unterschied ist, wie oft wir uns per Video
            sehen.
          </p>
        </div>

        <div className="po-karten">
          {VARIANTEN_REIHENFOLGE.map((id) => {
            const v = VARIANTEN[id]
            const u = UNTERSCHIED[id]

            return (
              <div
                key={v.id}
                className={v.hervorgehoben ? "po-karte po-karte--dunkel" : "po-karte"}
              >
                {v.label && <span className="po-karte__label">{v.label}</span>}

                <h3>{v.name}</h3>
                <p className="po-karte__unter">{v.untertitel}</p>

                <p className="po-karte__preis">
                  <b>{formatEuro(v.preis)}</b>
                  <span>einmalig</span>
                </p>
                <p className="po-karte__zeile">
                  für {PROGRAMM.tage} Tage Betreuung · Erstbefundung inbegriffen
                </p>

                <div className="po-karte__unterschied">
                  <b>{u.zeile}</b>
                  <p>{u.detail}</p>
                </div>

                <Kennenlernen abschnitt="preis" variante={v.id} className="po-btn--block" />
                <p className="po-karte__fuss">Bei der Buchung wird noch nichts abgebucht.</p>
              </div>
            )
          })}
        </div>

        <div className="po-beide">
          <h3 className="po-h3">In beiden enthalten</h3>
          <ul>
            {GEMEINSAM.map((g) => (
              <li key={g}>
                <Check width={18} height={18} strokeWidth={2.5} aria-hidden />
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="po-wahl">
          <h3 className="po-h3">Welche passt zu dir?</h3>
          <p className="po-p">
            Wenn du weißt, dass du feste Termine brauchst, um dranzubleiben, nimm{" "}
            <strong>{VARIANTEN.intensiv.name}</strong>. Wenn du deinen Weg lieber eigenständig
            gehst und es dir reicht, deinen Therapeuten im Chat zu haben, ist{" "}
            <strong>{VARIANTEN.begleitet.name}</strong> die richtige Wahl — die Betreuung dahinter
            ist dieselbe.
          </p>
          <p className="po-klein" style={{ fontSize: "0.9375rem" }}>
            Du musst dich jetzt nicht festlegen. Wir entscheiden das gemeinsam im Kennenlernen,
            wenn wir wissen, worum es bei dir geht.
          </p>
        </div>

        <div className="po-bedingungen">
          <p>
            <strong>Das Kennenlernen ist kostenlos</strong>
            {formatEuro(VARIANTEN.begleitet.preis)} oder {formatEuro(VARIANTEN.intensiv.preis)}{" "}
            zahlst du erst, wenn du das Programm startest. Entscheidest du dich dagegen, entstehen
            dir keine Kosten.
          </p>
          <p>
            <strong>Rechnung vom Heilpraktiker</strong>
            Heilkundliche Leistung, umsatzsteuerfrei nach § 4 Nr. 14a UStG. Je nach Tarif
            teilweise erstattungsfähig — Kostenvoranschlag vorab.
          </p>
          <p>
            <strong>Zahlung</strong>
            Per Karte oder Klarna. Ratenzahlung über Klarna ist möglich; ob sie angeboten wird und
            in welchen Raten, entscheidet Klarna.
          </p>
        </div>
      </div>
    </section>
  )
}
