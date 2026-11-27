/**
 * Abschluss.
 *
 * Vollflächiges Bild, ein Satz, ein Knopf. Hier schließt sich die Klammer:
 * Die Pflanze steht allein, der Stab liegt daneben — und der Stab, der die
 * ganze Seite am Rand begleitet hat, legt sich an dieser Stelle ebenfalls ab
 * (siehe Stab.tsx).
 *
 * Der Schlusssatz ist eine Einladung und kein Versprechen.
 *
 * Kein eingebetteter Kalender: Der Knopf führt direkt zum Kalender auf
 * physiotherapie-glawe.de, mit UTM-Parametern.
 */

import Image from "next/image"
import { PROGRAMM, KENNENLERNEN } from "@/lib/programm"
import { Kennenlernen } from "./Kennenlernen"

export function Abschluss() {
  return (
    <section id="abschluss" className="po-schluss">
      <Image
        src="/images/journey/abschluss.webp"
        alt="Eine junge Pflanze im Tontopf steht aufrecht ohne Stütze, der Holzstab liegt daneben auf der Fläche."
        fill
        loading="lazy"
        sizes="100vw"
      />
      {/* Schleier nur dort, wo der Text steht — als Geschwister, nicht als Kind des Textes. */}
      <div className="po-schluss__schleier" aria-hidden />

      <div className="po-wrap">
        <h2>
          Irgendwann ist der Stab
          <br />
          nicht mehr nötig.
        </h2>

        <p className="po-schluss__text">
          {PROGRAMM.tage} Tage, ein Therapeut, ein Plan. Am Anfang eng begleitet, am Ende ohne
          uns.
        </p>

        <Kennenlernen abschnitt="abschluss" />
        <p className="po-klein">
          {KENNENLERNEN.minuten} Minuten per Video, unverbindlich und kostenlos. Erst wenn du
          starten möchtest, wählst du ein Paket.
        </p>
      </div>
    </section>
  )
}
