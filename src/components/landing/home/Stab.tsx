"use client"

/**
 * Der Stab am Rand — das eine, was nur diese Seite tut.
 *
 * Ein schmaler Holzstab steht fest am Seitenrand. Die acht Bindungen sitzen in
 * der echten Taktung der Video-Sitzungen (Woche 1, 2, 3, 4, 6, 8, 10, 12):
 * oben dicht, nach unten weiter auseinander. Ein Blatt wandert mit dem
 * Scrollen am Stab entlang. Erreicht man den Abschluss, kippt der Stab und
 * legt sich ab — „Irgendwann ist der Stab nicht mehr nötig."
 *
 * Erzählt wird der Halt, den WIR geben und wieder wegnehmen, kein Ergebnis
 * beim Patienten. Das ist dieselbe Abgrenzung wie im Ablauf (§ 3 HWG).
 *
 * Rein dekorativ: `aria-hidden`, keine Bedienung, keine Information, die
 * nicht auch im Text steht. Auf kleinen Schirmen liegt der Stab waagerecht
 * unter der Kopfzeile und verschwindet am Ende.
 *
 * Bewegung: Das Blatt läuft über eine CSS-Scroll-Timeline. Wo der Browser
 * die nicht kennt, übernimmt unten ein kleiner Ersatz mit requestAnimationFrame.
 * Bei „Bewegung reduzieren" steht der Stab still und blendet am Ende nur aus.
 */

import { useEffect, useRef } from "react"

const WOCHEN = [1, 2, 3, 4, 6, 8, 10, 12]
const WOCHEN_GESAMT = 12

/** Position einer Bindung in Prozent der Stablänge, mit etwas Rand oben und unten. */
const lage = (woche: number) => 5 + ((woche - 1) / (WOCHEN_GESAMT - 1)) * 90

interface StabProps {
  /** ID des Abschnitts, bei dem der Stab abgelegt wird. */
  ablegenBei: string
  /** ID des Elements, bei dem der Stab ganz verschwindet (Fußzeile). */
  verschwindenBei: string
}

export function Stab({ ablegenBei, verschwindenBei }: StabProps) {
  const stab = useRef<HTMLDivElement>(null)
  const lauf = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = stab.current
    if (!el) return

    const ziel = document.getElementById(ablegenBei)
    const ende = document.getElementById(verschwindenBei)

    const beobachter = new IntersectionObserver(
      (eintraege) => {
        for (const e of eintraege) {
          if (e.target === ziel) el.classList.toggle("ist-abgelegt", e.isIntersecting)
          if (e.target === ende) el.classList.toggle("ist-weg", e.isIntersecting)
        }
      },
      // Abgelegt wird, sobald der Abschluss die untere Bildschirmhälfte erreicht.
      { rootMargin: "0px 0px -45% 0px" }
    )
    if (ziel) beobachter.observe(ziel)
    if (ende) beobachter.observe(ende)

    // Ersatz für Browser ohne Scroll-Timeline.
    const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const kannTimeline =
      typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()")
    let bild = 0
    let aufScroll: (() => void) | undefined

    if (!ruhig && !kannTimeline && lauf.current) {
      const l = lauf.current
      const setzen = () => {
        bild = 0
        const max = document.documentElement.scrollHeight - window.innerHeight
        const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
        const hoch = window.matchMedia("(min-width: 1024px)").matches
        l.style.transform = hoch ? `translateY(${p * 100}%)` : `translateX(${p * 100}%)`
      }
      aufScroll = () => {
        if (!bild) bild = window.requestAnimationFrame(setzen)
      }
      window.addEventListener("scroll", aufScroll, { passive: true })
      window.addEventListener("resize", aufScroll, { passive: true })
      setzen()
    }

    return () => {
      beobachter.disconnect()
      if (aufScroll) {
        window.removeEventListener("scroll", aufScroll)
        window.removeEventListener("resize", aufScroll)
      }
      if (bild) window.cancelAnimationFrame(bild)
    }
  }, [ablegenBei, verschwindenBei])

  return (
    <div ref={stab} className="po-stab" aria-hidden="true">
      <div className="po-stab__holz" />
      {WOCHEN.map((w) => (
        <span key={w} className="po-stab__bindung" style={{ top: `${lage(w)}%` }} />
      ))}
      <div ref={lauf} className="po-stab__lauf">
        <svg className="po-stab__blatt" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 21C3 11 9 3 21 3c0 12-8 18-18 18Z" />
          <path d="M3 21 14 10" fill="none" stroke="#05261B" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  )
}
