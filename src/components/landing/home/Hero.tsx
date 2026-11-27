/**
 * Hero der Startseite.
 *
 * Drei Ebenen statt eines flächigen Bildes: ein Lichtband hinten, das Porträt
 * in der Mitte, vorn eine kleinere Platte mit der Pflanze am Stab, die über
 * den Rand des Porträts ragt. Beim Scrollen wandern sie verschieden schnell
 * (reines CSS, nur transform) — die Tiefe kommt aus der Überlappung, nicht aus
 * einem Effekt.
 *
 * Auf dem Telefon steht der Text zuerst: Die Überschrift ist dort das größte
 * Element im ersten Bildschirm und braucht kein Bild, um zu erscheinen.
 *
 * Die Überschrift selbst wird nicht animiert. Sie ist das, woran der Browser
 * die Ladezeit misst, und sie soll sofort lesbar sein.
 */

import Image from "next/image"
import { PROGRAMM, VARIANTEN } from "@/lib/programm"
import { Kennenlernen } from "./Kennenlernen"

const INTENSIV = VARIANTEN.intensiv

/** Wochen, in denen eine Video-Sitzung stattfindet — die echte Taktung. */
const SITZUNGEN = [1, 2, 3, 4, 6, 8, 10, 12]
const WOCHEN_GESAMT = 12
const PAD = 3
const x = (woche: number) => PAD + ((woche - 1) / (WOCHEN_GESAMT - 1)) * (100 - 2 * PAD)

export function Hero() {
  return (
    <section className="po-hero">
      <div className="po-wrap">
        <div className="po-hero__raster">
          <div>
            <p className="po-pille">
              <i aria-hidden />
              Heilpraktiker für Physiotherapie
            </p>

            {/* Zwei Sinnzeilen auf großen Schirmen; der Wortlaut bleibt ein Satz. */}
            <h1 className="po-h1">
              <span>Dein Physiotherapeut</span> <span>für die Hosentasche.</span>
            </h1>

            <p className="po-hero__text">
              {PROGRAMM.tage} Tage Betreuung per Video und App. Ein Therapeut, der deinen Plan
              schreibt, deinen Verlauf liest und ihn anpasst — bis du allein weitermachst.
            </p>

            <div className="po-hero__cta">
              <Kennenlernen abschnitt="hero" />
              <p className="po-klein">
                Im Gespräch prüfen wir ehrlich, ob wir dein Beschwerdebild aus der Ferne betreuen
                können. Wenn nicht, sagen wir es dir.
              </p>
            </div>
          </div>

          <div className="po-buehne">
            <div className="po-buehne__licht" aria-hidden />
            <div className="po-platte po-buehne__portraet">
              <Image
                src="/images/max-portrait.jpg"
                alt="Max Glawe, Heilpraktiker für Physiotherapie, in seinen Praxisräumen"
                fill
                priority
                sizes="(min-width: 1024px) 34vw, (min-width: 640px) 420px, 74vw"
                style={{ objectPosition: "50% 18%" }}
              />
            </div>
            {/* Schmuck: Dasselbe Foto steht mit vollem Alt-Text im Ablauf. */}
            <div className="po-platte po-buehne__pflanze">
              <Image
                src="/images/journey/3-gestuetzt.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 18vw, (min-width: 640px) 240px, 42vw"
              />
            </div>
          </div>
        </div>

        {/* ── Betreuungsbogen ───────────────────────────────────────────────
            Die Taktung der Betreuung als liegender Stab mit Bindungen: vorne
            dicht, nach hinten weiter auseinander. Beschriftung als echter
            Text, nicht im SVG. */}
        <div className="po-bogen">
          <div className="po-bogen__kopf">
            <span>Tag 0 · Kennenlernen</span>
            <span>Tag {PROGRAMM.tage} · Abschluss</span>
          </div>

          <figure>
            <svg
              viewBox="0 0 100 20"
              preserveAspectRatio="none"
              role="img"
              aria-label="Zeitachse über zwölf Wochen: In den Wochen 1 bis 4 findet wöchentlich eine Video-Sitzung statt, in den Wochen 5 bis 8 alle zwei Wochen, in den Wochen 9 bis 12 ein Zwischengespräch und das Abschlussgespräch."
            >
              <line
                x1={PAD - 2}
                y1="10"
                x2={100 - PAD + 2}
                y2="10"
                stroke="#C8A46A"
                strokeWidth="4"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              {SITZUNGEN.map((w, i) => (
                <line
                  key={w}
                  x1={x(w)}
                  y1="3.5"
                  x2={x(w)}
                  y2="16.5"
                  stroke={i === SITZUNGEN.length - 1 ? "#14201B" : "#047857"}
                  strokeWidth="4"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>

            <figcaption className="po-bogen__phasen">
              {[
                { phase: "Woche 1–4", takt: "wöchentlich" },
                { phase: "Woche 5–8", takt: "alle zwei Wochen" },
                { phase: "Woche 9–12", takt: "Zwischen- und Abschlussgespräch" },
              ].map((s) => (
                <div key={s.phase}>
                  <b>{s.phase}</b>
                  <span>{s.takt}</span>
                </div>
              ))}
            </figcaption>
          </figure>

          <p className="po-bogen__text">
            Täglich ein kurzes Check-in und ein Chat, der werktags innerhalb von{" "}
            {PROGRAMM.chatAntwortStunden} Stunden beantwortet wird. Dazu, wenn du willst,{" "}
            {INTENSIV.calls} Video-Sitzungen — am Anfang eng getaktet, zum Ende hin seltener.
          </p>
        </div>
      </div>
    </section>
  )
}
