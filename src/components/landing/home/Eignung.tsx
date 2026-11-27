/**
 * Für wen das Programm passt — und wann zuerst ein Arzt ranmuss.
 *
 * Asymmetrisch mit Absicht: links die ausführliche, den Leser ansprechende
 * Seite; rechts ein ruhigerer, schmalerer Hinweisblock. Die rechte Spalte ist
 * kein Gegenargument, sondern ein Sicherheitshinweis (medizinische
 * Warnzeichen). Sie bleibt vollständig stehen.
 */

import { Check, Stethoscope } from "lucide-react"

const PASST = [
  "Deine Beschwerden bestehen schon länger oder kommen immer wieder",
  "Es geht um Rücken, Nacken, Schulter, Hüfte oder Knie",
  "Du hattest schon Physiotherapie — und willst diesmal wirklich dranbleiben",
  "Du bist bereit, dir täglich ein paar Minuten zu nehmen",
  "Du willst verstehen, warum du was tust, statt einen Zettel abzuarbeiten",
  "Dir ist wichtig, dass derselbe Mensch dich über Wochen begleitet",
  "Anfahrten und Wartezeiten passen nicht in deinen Alltag",
  "Ein Arzt hat abgeklärt, dass nichts Ernsthaftes dahintersteckt",
]

const ZUERST_ZUM_ARZT = [
  "Frische Verletzungen, Brüche oder eine Operation vor Kurzem",
  "Starke Schmerzen, die plötzlich und ohne erkennbaren Anlass begannen",
  "Taubheitsgefühl im Sattelbereich oder Probleme beim Wasserlassen",
  "Gewichtsverlust, Fieber oder Nachtschweiß zusammen mit den Beschwerden",
]

export function Eignung() {
  return (
    <section id="eignung" className="po-sec">
      <div className="po-wrap">
        <div style={{ maxWidth: "40rem" }}>
          <span className="po-dach">Ehrlich gesagt</span>
          <h2 className="po-h2">Passt das zu dir?</h2>
          <p className="po-einleitung">
            Fernbetreuung ist nicht für jedes Beschwerdebild das Richtige. Genau deshalb steht am
            Anfang das Kennenlernen — und nicht der Kauf.
          </p>
        </div>

        <div className="po-eignung">
          <div className="po-passt">
            <h3>Dann bist du hier richtig</h3>
            <ul>
              {PASST.map((p) => (
                <li key={p}>
                  <Check width={18} height={18} strokeWidth={2.5} aria-hidden />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="po-arzt">
            <h3>
              <Stethoscope width={18} height={18} strokeWidth={1.75} aria-hidden />
              Bitte zuerst ärztlich abklären
            </h3>

            <p className="po-p">
              Unabhängig davon, wer dich behandelt: Bei diesen Anzeichen gehört zuerst eine
              Ärztin oder ein Arzt dazu.
            </p>

            <ul>
              {ZUERST_ZUM_ARZT.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>

            <p className="po-klein">
              Im Kennenlernen gehen wir diese Punkte ohnehin gemeinsam durch. Bei akuten
              Notfällen wende dich bitte an den ärztlichen Notdienst oder die 112.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
