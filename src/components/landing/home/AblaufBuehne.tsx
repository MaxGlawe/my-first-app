"use client"

/**
 * Die stehende Fotoplatte im Ablauf.
 *
 * Beobachtet die Etappen-Liste und blendet das Bild der Etappe ein, die
 * gerade gelesen wird. Für Vorleseprogramme ausgeblendet: Dieselben Bilder
 * stehen mit Alt-Text bei den Etappen.
 *
 * Nur dieses kleine Stück läuft im Browser; die Texte des Ablaufs brauchen
 * kein JavaScript.
 */

import Image from "next/image"
import { useEffect, useState } from "react"

interface AblaufBuehneProps {
  /** ID der <ol> mit den Etappen. */
  listeId: string
  etappen: { marke: string; bild: string }[]
}

export function AblaufBuehne({ listeId, etappen }: AblaufBuehneProps) {
  const [aktiv, setAktiv] = useState(0)

  useEffect(() => {
    const ol = document.getElementById(listeId)
    if (!ol) return
    const punkte = Array.from(ol.children) as HTMLElement[]

    // Aktiv ist die Etappe, die gerade die Linie bei 60 % der Bildschirmhöhe
    // kreuzt — das Bild wechselt, kurz bevor die Überschrift in der Mitte steht.
    const beobachter = new IntersectionObserver(
      (eintraege) => {
        for (const e of eintraege) {
          if (e.isIntersecting) setAktiv(punkte.indexOf(e.target as HTMLElement))
        }
      },
      { rootMargin: "-60% 0px -40% 0px" }
    )
    punkte.forEach((p) => beobachter.observe(p))
    return () => beobachter.disconnect()
  }, [listeId])

  return (
    <div className="po-ablauf__buehne" aria-hidden="true">
      <div className="po-ablauf__stapel">
        {etappen.map((e, i) => (
          <div key={e.bild} className={i === aktiv ? "ist-aktiv" : undefined}>
            <Image src={e.bild} alt="" fill loading="lazy" sizes="(min-width: 1024px) 40vw, 1px" />
          </div>
        ))}
        <span className="po-ablauf__stand">{etappen[aktiv].marke}</span>
      </div>
    </div>
  )
}
