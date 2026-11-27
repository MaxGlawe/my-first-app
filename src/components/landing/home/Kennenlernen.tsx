/**
 * Der Buchungsknopf der Startseite.
 *
 * Reine Gestaltung um `KonsultationLink` herum — Ziel, UTM-Parameter, Zählung
 * und Kampagnen-Herkunft bleiben dort und werden hier nicht angefasst.
 *
 * Der Knopf ist jetzt der Link selbst. Vorher lag ein <button> in einem <a>;
 * das ist ungültiges HTML und für Tastatur und Vorleseprogramme zwei
 * ineinander verschachtelte Bedienelemente.
 */

import { ArrowRight } from "lucide-react"
import { KonsultationLink } from "@/components/landing/KonsultationLink"
import type { ProgrammVariante } from "@/lib/programm"

interface KennenlernenProps {
  /** Landet als utm_content und cta im Buchungslink. */
  abschnitt: string
  variante?: ProgrammVariante
  className?: string
}

export function Kennenlernen({ abschnitt, variante, className }: KennenlernenProps) {
  return (
    <KonsultationLink
      abschnitt={abschnitt}
      variante={variante}
      className={["po-btn", className].filter(Boolean).join(" ")}
    >
      Kostenloses Kennenlernen buchen
      <ArrowRight width={18} height={18} aria-hidden />
    </KonsultationLink>
  )
}
