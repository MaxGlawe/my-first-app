/**
 * „Das sagen wir dir zu".
 *
 * Leistungsversprechen statt Heilversprechen. Jede Zeile beschreibt etwas,
 * das WIR tun — nachprüfbar und zusagbar. Keine einzige beschreibt ein
 * Ergebnis beim Patienten. Wer hier „weniger Schmerzen" ergänzen möchte,
 * überschreitet genau die Grenze, die diese Sektion halten muss (§ 3 HWG).
 *
 * Gestaltung: eine nummerierte Urkunde in drei Phasen. Der Gegen-Absatz
 * („was wir NICHT zusagen") ist die Pointe und bekommt die schwerste Fläche
 * der Sektion — er ist nicht das Kleingedruckte.
 */

import { PROGRAMM, VARIANTEN } from "@/lib/programm"

const INTENSIV = VARIANTEN.intensiv

interface Gruppe {
  phase: string
  zusagen: { titel: string; text: string }[]
}

const GRUPPEN: Gruppe[] = [
  {
    phase: "Bevor es losgeht",
    zusagen: [
      {
        titel: "Eine ehrliche Eignungsprüfung",
        text: `Im kostenlosen Kennenlernen klären wir, ob sich dein Beschwerdebild aus der Ferne betreuen lässt. Wenn nicht, sagen wir es dir — und es entstehen dir keine Kosten.`,
      },
      {
        titel: "Ein Plan, der zu dir gehört",
        text: "Tägliche Micro-Übungen und ein Trainingsplan für deine Trainingstage, zusammengestellt von deinem Therapeuten. Nicht von einem Algorithmus.",
      },
    ],
  },
  {
    phase: `Während der ${PROGRAMM.tage} Tage`,
    zusagen: [
      {
        titel: "Ein fester Ansprechpartner",
        text: `Derselbe Behandler über die gesamten ${PROGRAMM.tage} Tage. Kein Wechsel, kein Erklären von vorn.`,
      },
      {
        titel: "Antwort innerhalb von 24 Stunden",
        text: "Deine Nachricht im Chat wird an Werktagen innerhalb eines Arbeitstages beantwortet. Kein vages Später, keine Hotline.",
      },
      {
        titel: `In „${INTENSIV.name}“: ${INTENSIV.calls} Video-Sitzungen, fest eingeplant`,
        text: `Wöchentlich, dann vierzehntägig, zum Schluss Zwischen- und Abschlussgespräch. Fällt eine aus, wird sie nachgeholt. In „${VARIANTEN.begleitet.name}“ ist außer der Erstbefundung kein Videotermin vereinbart — dafür ist diese Variante günstiger.`,
      },
      {
        titel: "Anpassung statt Zettel",
        text: "Dein tägliches Check-in landet beim Therapeuten. Läuft etwas anders als gedacht, ändert sich der Plan — nicht erst beim nächsten Termin.",
      },
      {
        titel: "Eine zusätzliche Sitzung, wenn es schlechter wird",
        text: "Melde dich, und wir schieben einen Termin ein. Rückmeldung spätestens am nächsten Werktag.",
      },
    ],
  },
  {
    phase: "Danach",
    zusagen: [
      {
        titel: "Ein klares Ende",
        text: `Nach ${PROGRAMM.tage} Tagen ist Schluss — automatisch. Kein Abonnement, keine stille Verlängerung, keine weitere Abbuchung.`,
      },
    ],
  },
]

export function Versprechen() {
  // Fortlaufende Nummern über alle drei Phasen.
  let zaehler = 0
  const gruppen = GRUPPEN.map((g) => ({
    ...g,
    zusagen: g.zusagen.map((z) => ({ ...z, nr: String(++zaehler).padStart(2, "0") })),
  }))

  return (
    <section className="po-sec po-sec--flaeche">
      <div className="po-wrap">
        <div style={{ maxWidth: "40rem" }}>
          <span className="po-dach">Unser Versprechen</span>
          <h2 className="po-h2">Das sagen wir dir zu</h2>
          <p className="po-einleitung">
            Wir versprechen dir kein Ergebnis — das wäre unseriös, und niemand kann es halten.
            Wir versprechen dir, was wir tun. Daran kannst du uns messen.
          </p>
        </div>

        <div className="po-zusagen">
          {gruppen.map((g) => (
            <div key={g.phase} className="po-phase">
              <p className="po-phase__name">{g.phase}</p>
              <ol start={Number(g.zusagen[0].nr)}>
                {g.zusagen.map((z) => (
                  <li key={z.titel} className="po-auf">
                    <span className="po-nr" aria-hidden>
                      {z.nr}
                    </span>
                    <div>
                      <h3 className="po-h3">{z.titel}</h3>
                      <p className="po-p">{z.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <div className="po-nicht po-auf">
          <h3>Und das sagen wir dir bewusst nicht zu</h3>
          <p>
            Dass deine Beschwerden verschwinden. Wie ein Körper auf Bewegung reagiert, hängt von
            zu vielem ab, als dass irgendjemand das seriös zusagen könnte — und wer es trotzdem
            tut, sagt mehr über sich als über deine Aussichten.
          </p>
          <p>
            Was wir zusagen können, ist die Begleitung. Und dass wir dir ehrlich sagen, wenn
            dieser Weg für dich nicht der richtige ist.
          </p>
        </div>
      </div>
    </section>
  )
}
