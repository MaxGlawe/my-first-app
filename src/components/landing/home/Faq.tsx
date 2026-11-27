/**
 * FAQ.
 *
 * Zwei Regeln, nach denen jede Antwort hier geschrieben ist — beide bleiben:
 *
 *  1. IN SICH GESCHLOSSEN. Jede Antwort ist ohne die Frage und ohne den Rest
 *     der Seite verständlich (GEO: Sprachmodelle zitieren einzelne Absätze).
 *
 *  2. KEINE WIRKUNGSAUSSAGE. Auch nicht in der Frage.
 *
 * Das JSON-LD unten wird aus derselben Liste erzeugt wie die sichtbaren
 * Texte. So können Rich Snippet und Seite nicht auseinanderlaufen.
 *
 * Die Texte sind unverändert aus der bisherigen FaqSection übernommen.
 */

import { ChevronDown } from "lucide-react"
import { PROGRAMM, KENNENLERNEN, VARIANTEN, formatEuro } from "@/lib/programm"

const BEGLEITET = VARIANTEN.begleitet
const INTENSIV = VARIANTEN.intensiv

const FRAGEN: { frage: string; antwort: string }[] = [
  {
    frage: "Wie läuft das 90-Tage-Programm von Praxis OS ab?",
    antwort: `Das 90-Tage-Programm beginnt mit einer 30-minütigen Videokonsultation, in der Beschwerden, Vorgeschichte und Ziele besprochen werden und geprüft wird, ob sich das Beschwerdebild aus der Ferne betreuen lässt. Passt es, erstellt der Behandler einen persönlichen Plan aus täglichen Micro-Übungen und einem Trainingsplan für festgelegte Trainingstage. In der App wird täglich kurz eingecheckt, der Plan wird laufend angepasst, und der Behandler ist durchgehend im Chat erreichbar. Es gibt zwei Varianten: In „${BEGLEITET.name}“ läuft die Begleitung über den Chat, in „${INTENSIV.name}“ kommen ${INTENSIV.calls} Video-Sitzungen dazu — in den Wochen 1 bis 4 wöchentlich, in den Wochen 5 bis 8 alle zwei Wochen, in den Wochen 9 bis 12 ein Zwischengespräch und ein Abschlussgespräch. Nach ${PROGRAMM.tage} Tagen endet die Betreuung automatisch.`,
  },
  {
    frage: "Was ist der Unterschied zwischen „Begleitet“ und „Intensiv“?",
    antwort: `Beide Varianten des 90-Tage-Programms von Praxis OS enthalten dieselbe Betreuung: die ausführliche Erstbefundung per Video zu Beginn, den persönlichen Plan aus täglichen Micro-Übungen und Trainingsplan, das tägliche Check-in, die laufende Anpassung durch den Behandler und den Chat mit Antwort innerhalb von ${PROGRAMM.chatAntwortStunden} Stunden an Werktagen. Der Unterschied sind die festen Video-Sitzungen: „${INTENSIV.name}“ (${formatEuro(INTENSIV.preis)}) enthält ${INTENSIV.calls} davon, anfangs wöchentlich und zum Ende hin seltener; bei „${BEGLEITET.name}“ (${formatEuro(BEGLEITET.preis)}) ist außer der Erstbefundung kein Videotermin vereinbart. Verschlechtern sich die Beschwerden, wird in beiden Varianten kurzfristig eine zusätzliche Sitzung eingeschoben. Welche Variante passt, wird im kostenlosen Kennenlernen gemeinsam entschieden.`,
  },
  {
    frage: "Brauche ich eine ärztliche Verordnung oder eine Überweisung?",
    antwort:
      "Für das 90-Tage-Programm von Praxis OS ist weder eine ärztliche Verordnung noch eine Überweisung nötig. Behandelt wird von Max Glawe, Heilpraktiker für Physiotherapie. Diese Erlaubnis nach dem Heilpraktikergesetz, beschränkt auf das Gebiet der Physiotherapie, erlaubt eigenständige Befunderhebung und Behandlung — man spricht vom Direktzugang. Unabhängig davon empfehlen wir, ungeklärte oder plötzlich aufgetretene Beschwerden vorab ärztlich abklären zu lassen.",
  },
  {
    frage: "Was kostet das Programm, und wann wird abgerechnet?",
    antwort: `Das 90-Tage-Programm von Praxis OS gibt es in zwei Varianten: „${BEGLEITET.name}“ kostet ${formatEuro(BEGLEITET.preis)} einmalig, „${INTENSIV.name}“ mit ${INTENSIV.calls} Video-Sitzungen ${formatEuro(INTENSIV.preis)} einmalig. Die ausführliche Erstbefundung per Video ist in beiden enthalten. Der Einstieg ist ein kostenloses Kennenlernen (${KENNENLERNEN.minuten} Min., unverbindlich); bei der Terminbuchung wird nichts abgebucht und es entstehen keine Kosten. Bezahlt wird erst, wenn das Programm startet. Bezahlt wird per Karte oder Klarna; ob Klarna eine Ratenzahlung anbietet, entscheidet Klarna nach eigener Prüfung.`,
  },
  {
    frage: "Was passiert, wenn ihr mein Beschwerdebild nicht betreuen könnt?",
    antwort: `Dann wird das im kostenlosen Kennenlernen offen gesagt. Fernbetreuung ist nicht für jedes Beschwerdebild geeignet — etwa nicht bei frischen Verletzungen, nach einer kürzlichen Operation oder bei Anzeichen, die zuerst ärztlich abgeklärt gehören. In diesem Fall entstehen keine Kosten, und es wird kein Programm abgeschlossen. Nach Möglichkeit wird auf einen geeigneteren Weg hingewiesen.`,
  },
  {
    frage: "Ist das ein Abonnement, und was passiert nach den 90 Tagen?",
    antwort: `Das 90-Tage-Programm von Praxis OS ist kein Abonnement. Es endet nach ${PROGRAMM.tage} Tagen automatisch, verlängert sich nicht und es wird danach nichts weiter abgebucht. Der bisherige Verlauf — Pläne, Check-ins, Nachrichten — bleibt danach einsehbar. Wer die App darüber hinaus aktiv weiternutzen möchte, kann das gesondert für 16,99 € im Monat tun; diese Weiternutzung ist jederzeit kündbar und enthält keine Video-Sitzungen. Sie ist nicht Bestandteil des Programms und muss ausdrücklich beauftragt werden.`,
  },
  {
    frage: "Übernimmt die Krankenkasse die Kosten?",
    antwort:
      "Die gesetzliche Krankenkasse übernimmt die Kosten für das 90-Tage-Programm von Praxis OS nicht. Es handelt sich um eine Privatleistung, abgerechnet über eine Heilpraktiker-Rechnung; als heilkundliche Leistung ist sie nach § 4 Nr. 14a UStG umsatzsteuerfrei. Private Krankenversicherungen, Beihilfestellen und Heilpraktiker-Zusatzversicherungen erstatten je nach Tarif teilweise — das hängt ausschließlich vom individuellen Vertrag ab. Ein Kostenvoranschlag wird auf Wunsch vorab ausgestellt. Das Programm ist kein nach § 20 SGB V zertifizierter Präventionskurs.",
  },
  {
    frage: "Wie schnell bekomme ich eine Antwort, wenn ich eine Frage habe?",
    antwort: `Im Chat von Praxis OS wird an Werktagen innerhalb von ${PROGRAMM.chatAntwortStunden} Stunden geantwortet, und zwar vom betreuenden Behandler selbst, nicht von einem Team oder einer Hotline. Verschlechtern sich die Beschwerden, kann zusätzlich eine weitere Video-Sitzung vereinbart werden; eine Rückmeldung dazu erfolgt spätestens am nächsten Werktag. Praxis OS ist kein Notdienst: Bei akuten Beschwerden ist der ärztliche Notdienst oder die 112 zuständig.`,
  },
  {
    frage: "Was brauche ich technisch, um mitzumachen?",
    antwort:
      "Für das 90-Tage-Programm von Praxis OS genügen ein Smartphone, Tablet oder Computer mit Kamera, Mikrofon und Internetverbindung sowie etwas Platz zum Bewegen. Die Video-Sitzungen laufen im digitalen Sprechzimmer von Praxis OS direkt im Browser; dafür wird vor jedem Termin ein persönlicher Zugangslink verschickt, eine Installation ist nicht nötig. Plan, Check-in und Chat laufen über die Praxis-OS-App im Browser, die sich auf dem Startbildschirm ablegen lässt. Besondere Geräte oder Trainingsmittel werden nicht vorausgesetzt.",
  },
  {
    frage: "Kann ich den Vertrag widerrufen?",
    antwort:
      "Ja. Für das 90-Tage-Programm von Praxis OS besteht ein Widerrufsrecht von 14 Tagen ab Vertragsschluss. Beim Abschluss wird ausdrücklich zugestimmt, dass die Betreuung sofort beginnt — dadurch ist im Fall eines Widerrufs nach Beginn ein anteiliger Wertersatz für die bereits erbrachten Leistungen zu zahlen (§ 357 Abs. 8 BGB). Die vollständigen Bedingungen stehen im Behandlungsvertrag, der vor der Zahlung vollständig einsehbar ist.",
  },
]

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FRAGEN.map((f) => ({
      "@type": "Question",
      name: f.frage,
      acceptedAnswer: { "@type": "Answer", text: f.antwort },
    })),
  }

  return (
    <section id="faq" className="po-sec po-faq">
      {/* Aus derselben Liste wie die sichtbaren Texte — sie können nicht auseinanderlaufen. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="po-wrap po-zwei">
        <div className="po-zwei__kopf">
          <span className="po-dach">Häufige Fragen</span>
          <h2 className="po-h2">Was du wissen solltest</h2>
          <p className="po-einleitung">
            Offene Fragen klären wir ohnehin im Kennenlernen. Das Wichtigste steht aber schon
            hier.
          </p>
        </div>

        {/* Natives <details>: Die Antworten stehen als echter Text im HTML
            (auch ohne JavaScript, für Suchmaschinen und die Suche auf der
            Seite), Tastatur und Vorleseprogramme bedienen es von Haus aus.
            `name` sorgt dafür, dass immer nur eine Antwort offen ist. */}
        <div>
          {FRAGEN.map((f) => (
            <details key={f.frage} name="faq">
              <summary>
                <h3 className="po-faq__frage">{f.frage}</h3>
                <ChevronDown width={18} height={18} aria-hidden />
              </summary>
              <p className="po-faq__antwort">{f.antwort}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
