/**
 * Schmales Zwischenband mit Handlungsaufforderung.
 *
 * Liest sich als Pause, nicht als Verkaufsunterbrechung. Jede Platzierung
 * behält ihr eigenes `abschnitt` und landet damit als utm_content in der
 * Statistik.
 */

import { Kennenlernen } from "./Kennenlernen"

interface BandProps {
  satz: string
  zusatz?: string
  /** Landet als utm_content im Buchungslink. */
  abschnitt: string
  /** Auf der hellen Fläche statt auf Papier. */
  flaeche?: boolean
}

export function Band({ satz, zusatz, abschnitt, flaeche = false }: BandProps) {
  return (
    <section className={flaeche ? "po-sec--flaeche" : undefined} aria-label="Termin buchen">
      <div className="po-wrap">
        <div className="po-band__innen">
          <div>
            <p className="po-band__satz">{satz}</p>
            {zusatz && <p className="po-band__zusatz">{zusatz}</p>}
          </div>
          <Kennenlernen abschnitt={abschnitt} />
        </div>
      </div>
    </section>
  )
}
