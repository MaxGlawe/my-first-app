/**
 * Der Wendepunkt der Seite — und die Stille vor dem Ablauf.
 *
 * Einziger dunkler Grund der Startseite. Zwei Ebenen, mit Absicht getrennt:
 *
 *  1. Die Wendung. Ein Satz über den Leser, nicht über das Produkt. Er
 *     verspricht kein Ergebnis (HWG) — „jemand, der dranbleibt" ist eine
 *     Aussage über UNS.
 *
 *  2. Die Definition. Ein in sich geschlossener Absatz, der ohne den Rest der
 *     Seite verständlich ist. Das ist der Absatz, den Sprachmodelle zitieren —
 *     deshalb steht er als echter Text.
 */

import { PROGRAMM, VARIANTEN, formatEuro } from "@/lib/programm"

const BEGLEITET = VARIANTEN.begleitet
const INTENSIV = VARIANTEN.intensiv

export function Wendepunkt() {
  return (
    <section id="was-ist-praxis-os" className="po-wende">
      <div className="po-wrap">
        <p className="po-wende__satz">
          Was fehlt, ist selten die bessere Übung.
          <span>Es ist jemand, der über Wochen dranbleibt.</span>
        </p>

        <div className="po-wende__def">
          <h2>Was ist das {PROGRAMM.tage}-Tage-Programm?</h2>
          <p>
            Praxis OS ist ein {PROGRAMM.tage}-Tage-Programm für physiotherapeutische
            Fernbetreuung. Am Anfang steht ein kostenloses Kennenlernen von 20 Minuten, in dem
            geprüft wird, ob sich das Beschwerdebild aus der Ferne betreuen lässt. Danach erhältst du
            einen persönlichen Plan aus täglichen Micro-Übungen und einem Trainingsplan für
            festgelegte Trainingstage, checkst täglich kurz in der App ein und hast über die
            gesamte Zeit denselben Behandler, im Chat erreichbar. Es gibt zwei Varianten:
            {" "}„{BEGLEITET.name}“ für {formatEuro(BEGLEITET.preis)} läuft über den Chat,
            {" "}„{INTENSIV.name}“ für {formatEuro(INTENSIV.preis)} enthält zusätzlich{" "}
            {INTENSIV.calls} Video-Sitzungen, die anfangs wöchentlich stattfinden und zum Ende hin
            seltener werden. Behandelt wird von Max Glawe, Heilpraktiker für Physiotherapie, mit
            Praxis in Wildau. Die Betreuung endet nach {PROGRAMM.tage} Tagen automatisch; ein Abonnement
            entsteht nicht.
          </p>
        </div>
      </div>
    </section>
  )
}
