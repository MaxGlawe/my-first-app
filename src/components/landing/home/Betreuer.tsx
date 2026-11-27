/**
 * Wer dich betreut.
 *
 * Zwei Formulierungen sind bewusst so und bleiben so:
 *
 *  1. Bei der ZPP registriert ist die KURSLEITER-QUALIFIKATION von Max. Weder
 *     die App noch das 90-Tage-Programm sind ein nach § 20 SGB V
 *     zertifizierter Präventionskurs — das steht ausdrücklich im Text.
 *
 *  2. Keine Wirkungsaussage („nachweislich wirksam" o. Ä.).
 *
 * Stammdaten (Name, Adresse, Telefon) stehen ausgeschrieben als echter Text:
 * Sie müssen auf allen Seiten identisch sein und von Suchmaschinen wie von
 * Sprachmodellen gelesen werden können.
 */

import Image from "next/image"
import { ExternalLink } from "lucide-react"

const QUALIFIKATIONEN = [
  {
    titel: "Heilpraktiker für Physiotherapie",
    text: "Staatlich geprüfte Erlaubnis nach dem Heilpraktikergesetz, beschränkt auf das Gebiet der Physiotherapie. Sie erlaubt eigenständige Befunderhebung und Behandlung — du brauchst keine ärztliche Verordnung und keine Überweisung.",
  },
  {
    titel: "Kursleiter-Qualifikation bei der ZPP registriert",
    text: "Die Qualifikation als Kursleiter ist bei der Zentralen Prüfstelle Prävention hinterlegt (§ 20 SGB V). Das 90-Tage-Programm selbst ist kein zertifizierter Präventionskurs und wird nicht von der gesetzlichen Krankenkasse bezuschusst.",
  },
  {
    titel: "Praxispartner der BTU Cottbus–Senftenberg",
    text: "Physiotherapie Glawe ist Praxispartner der Brandenburgischen Technischen Universität und begleitet dort Studierende der Therapiewissenschaften in ihrer praktischen Ausbildung.",
  },
]

export function Betreuer() {
  return (
    <section id="wer-betreut-dich" className="po-sec po-sec--flaeche">
      <div className="po-wrap po-max">
        <div className="po-max__bild">
          <Image
            src="/images/max-portrait.jpg"
            alt="Max Glawe, Heilpraktiker für Physiotherapie, in den Räumen der Praxis Physiotherapie Glawe in Wildau"
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 30vw, 384px"
          />
        </div>

        <div>
          <span className="po-dach">Wer dich betreut</span>
          <h2 className="po-h2">Max Glawe</h2>
          <p className="po-max__unter">
            Heilpraktiker für Physiotherapie · Physiotherapie Glawe, Wildau
          </p>

          <blockquote className="po-zitat po-auf">
            „Ich habe oft erlebt, dass Menschen nach sechs Einheiten wieder allein dastanden —
            nicht, weil zu wenig getan wurde, sondern weil die Zeit fehlte. Praxis OS ist mein
            Versuch, genau diese Lücke zu schließen: nicht mehr Behandlung auf einmal, sondern
            länger dabeibleiben.&quot;
          </blockquote>

          <div className="po-quali">
            {QUALIFIKATIONEN.map((q) => (
              <div key={q.titel}>
                <h3 className="po-h3">{q.titel}</h3>
                <p className="po-p">{q.text}</p>
              </div>
            ))}
          </div>

          <div className="po-stamm">
            <a
              className="po-stamm__btu"
              href="https://www.b-tu.de"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/BTU.png"
                alt="Logo der Brandenburgischen Technischen Universität Cottbus–Senftenberg"
                width={110}
                height={49}
                loading="lazy"
                style={{ width: 92, height: "auto" }}
              />
              <ExternalLink width={14} height={14} aria-hidden />
            </a>

            <address>
              <b>Physiotherapie Glawe</b>
              <br />
              Karl-Marx-Straße 117, 15745 Wildau
              <br />
              Telefon <a href="tel:+4933759209877">03375 9209877</a>
            </address>
          </div>
        </div>
      </div>
    </section>
  )
}
