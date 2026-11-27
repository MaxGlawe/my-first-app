/**
 * Warum es oft nicht reicht.
 *
 * Ton unverändert: keine andere Praxis abwerten. Das Problem ist das System
 * (Wartezeiten, getaktete Termine, sechs Einheiten pro Verordnung), nicht die
 * Kolleginnen und Kollegen darin.
 *
 * Gestaltung: vier Sätze, groß gesetzt wie Einträge in einem Heft. Keine
 * Symbole, keine Kästchen — die Sätze sind das Bild.
 */

const PUNKTE: { titel: string; text: string }[] = [
  {
    titel: "Wochen warten auf einen Termin",
    text: "Bis es losgeht, hat sich die Schonhaltung längst eingeschliffen.",
  },
  {
    titel: "Sechs Einheiten, dann ist die Verordnung leer",
    text: "Gerade wenn es anfängt zu greifen, ist Schluss — und der nächste Termin beim Arzt steht an.",
  },
  {
    titel: "Zwanzig Minuten, dann der nächste",
    text: "Für Fragen zwischendurch ist im Takt einer vollen Praxis kaum Platz.",
  },
  {
    titel: "Zuhause allein mit dem Übungszettel",
    text: "Mache ich das richtig? Ist der Schmerz normal? Genau da hört die Betreuung meist auf.",
  },
]

export function Problem() {
  return (
    <section className="po-sec po-sec--flaeche">
      <div className="po-wrap po-zwei">
        <div className="po-zwei__kopf">
          <span className="po-dach">Warum es oft nicht reicht</span>
          <h2 className="po-h2">
            Nicht zu wenig Können.
            <br />
            Zu wenig Zeit.
          </h2>
          <p className="po-einleitung">
            In den Praxen arbeiten gute Leute. Das System, in dem sie arbeiten, gibt nur wenig her
            — und das merkt man vor allem dann, wenn Beschwerden länger bleiben.
          </p>
        </div>

        <ul className="po-heft">
          {PUNKTE.map((p) => (
            <li key={p.titel} className="po-auf">
              <h3 className="po-heft__titel">{p.titel}</h3>
              <p className="po-p">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
