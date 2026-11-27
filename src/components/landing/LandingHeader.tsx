"use client"

import { KonsultationLink } from "@/components/landing/KonsultationLink"
import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { ArrowRight, Menu, X } from "lucide-react"
import { FARBE, SERIF } from "@/components/landing/home/tokens"

/**
 * PROJ-26: Menue fuehrt ausschliesslich durch das Programm.
 *
 * Shop und "Fuer Unternehmen" stehen bewusst NICHT hier. Eine Startseite, die
 * ein Angebot verkauft, sollte im Menue nicht auf drei weitere zeigen. Beide
 * bleiben ueber den Fussbereich erreichbar — abgeschaltet sind sie nicht:
 * Die Masterclass-Kampagne verlinkt laufend in den Shop, und eine Mail, die
 * auf eine Fehlerseite fuehrt, ist teurer als ein Menuepunkt weniger.
 *
 * Redesign: Diese Kopfzeile wird auch auf Unterseiten benutzt, die die
 * Startseiten-Styles nicht laden. Deshalb steht hier alles in Tailwind und
 * Inline-Farben aus `home/tokens.ts`, nichts aus `home.css`.
 *
 * Die Knöpfe sind jetzt die Links selbst (vorher <button> im <a> — ungültiges
 * HTML, doppelte Tab-Stopps).
 */
const NAV: { label: string; href: string }[] = [
  { label: "Ablauf", href: "/#ablauf" },
  { label: "Preis", href: "/#preis" },
  { label: "Fragen", href: "/#faq" },
  { label: "Über mich", href: "/max-glawe" },
]

const FOKUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"

export function LandingHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Escape schließt das Mobilmenü.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [menuOpen])

  const fest = scrolled || menuOpen

  return (
    <>
      <header
        className="fixed top-0 z-50 w-full transition-colors duration-200"
        style={
          fest
            ? {
                backgroundColor: "rgba(247,243,236,0.94)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                borderBottom: `1px solid ${FARBE.linie}`,
              }
            : { backgroundColor: "transparent", borderBottom: "1px solid transparent" }
        }
      >
        <div className="mx-auto flex h-16 max-w-[78rem] items-center justify-between px-4 sm:px-6 lg:px-10">
          <Link href="/" className={`flex items-center gap-2.5 rounded-lg ${FOKUS}`}>
            <Image
              src="/images/physio-logo.png"
              alt="Physiotherapie Glawe — Logo"
              width={36}
              height={36}
              className="rounded-xl object-contain"
            />
            <span className="flex flex-col">
              <span
                className="text-[17px] leading-tight"
                style={{ fontFamily: SERIF, fontWeight: 600, color: FARBE.tinte }}
              >
                Praxis OS
              </span>
              <span className="text-[11px] leading-tight" style={{ color: FARBE.gedaempft }}>
                by Physiotherapie Glawe
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 text-[15px] lg:flex" aria-label="Hauptmenü">
            {NAV.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`rounded-lg px-3 py-2.5 transition-opacity hover:opacity-70 ${FOKUS}`}
                style={{ color: FARBE.tinte }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/login"
              className={`rounded-lg px-3 py-2.5 text-[15px] transition-opacity hover:opacity-70 ${FOKUS}`}
              style={{ color: FARBE.text }}
            >
              Anmelden
            </Link>
            <KonsultationLink
              abschnitt={"kopfzeile"}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-[15px] font-semibold transition-opacity hover:opacity-90 ${FOKUS}`}
              style={{ backgroundColor: FARBE.smaragd, color: FARBE.smaragdTinte }}
            >
              Kostenloses Kennenlernen buchen
              <ArrowRight className="h-4 w-4" aria-hidden />
            </KonsultationLink>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`-mr-2 flex h-11 w-11 items-center justify-center rounded-lg lg:hidden ${FOKUS}`}
            style={{ color: FARBE.tinte }}
            aria-label="Menü"
            aria-expanded={menuOpen}
            aria-controls="mobilmenue"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobilmenue"
          className="fixed inset-0 z-40 overflow-y-auto pt-16 lg:hidden"
          style={{ backgroundColor: FARBE.papier }}
        >
          <nav className="flex flex-col px-6 py-8" aria-label="Hauptmenü">
            {NAV.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`border-b py-4 text-[1.75rem] leading-tight ${FOKUS}`}
                style={{ fontFamily: SERIF, color: FARBE.tinte, borderColor: FARBE.linie }}
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/login"
              className={`rounded-lg py-4 text-lg ${FOKUS}`}
              style={{ color: FARBE.text }}
              onClick={() => setMenuOpen(false)}
            >
              Anmelden
            </Link>
            <KonsultationLink
              abschnitt={"kopfzeile-mobil"}
              onClick={() => setMenuOpen(false)}
              className={`mt-4 inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full px-6 text-base font-semibold ${FOKUS}`}
              style={{ backgroundColor: FARBE.smaragd, color: FARBE.smaragdTinte }}
            >
              Kostenloses Kennenlernen buchen
              <ArrowRight className="h-4 w-4" aria-hidden />
            </KonsultationLink>
          </nav>
        </div>
      )}
    </>
  )
}
