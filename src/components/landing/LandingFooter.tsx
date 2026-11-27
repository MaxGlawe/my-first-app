import Link from "next/link"
import { ConsentEinstellungenLink } from "@/components/analytics/ConsentBanner"
import Image from "next/image"
import { FARBE, SERIF } from "@/components/landing/home/tokens"

/**
 * Fußzeile — auch auf den Unterseiten in Gebrauch. Deshalb Tailwind und
 * Inline-Farben aus `home/tokens.ts`, nichts aus `home.css`.
 *
 * Inhalt und Linkziele sind unverändert; neu ist nur die Gestaltung.
 */

const FOKUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"

const LINK = `inline-block rounded py-1.5 text-[15px] transition-opacity hover:opacity-70 ${FOKUS}`

export function LandingFooter() {
  return (
    <footer
      id="fusszeile"
      className="border-t"
      style={{ backgroundColor: FARBE.papier, borderColor: FARBE.linie }}
    >
      <div className="mx-auto max-w-[78rem] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="mb-5 flex items-center gap-2.5">
              <Image
                src="/images/physio-logo.png"
                alt="Physiotherapie Glawe — Logo"
                width={36}
                height={36}
                className="rounded-xl object-contain"
              />
              <div className="flex flex-col">
                <span
                  className="text-[17px] leading-tight"
                  style={{ fontFamily: SERIF, fontWeight: 600, color: FARBE.tinte }}
                >
                  Praxis OS
                </span>
                <span className="text-[11px] leading-tight" style={{ color: FARBE.gedaempft }}>
                  by Physiotherapie Glawe
                </span>
              </div>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed" style={{ color: FARBE.text }}>
              Professionelle Online-Physiotherapie. Heilpraktiker-Behandlung per
              Video, individuelle Trainingspläne und persönliche Betreuung —
              alles in einer App.
            </p>
          </div>

          {/* Produkt */}
          <div>
            <h3
              className="mb-3 text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: FARBE.tinte }}
            >
              Produkt
            </h3>
            <ul>
              {[
                // Beim Menue-Umbau uebersehen: "#features", "#vorteile" und
                // "#preise" zeigten auf Sektionen, die es nicht mehr gibt
                // (der Preis heisst "#preis", ohne e). Tote Anker scrollen ins
                // Leere und fallen dem auf, der die Seite NICHT gebaut hat.
                { label: "Ablauf", href: "/#ablauf" },
                { label: "Preis", href: "/#preis" },
                { label: "Fragen", href: "/#faq" },
                { label: "Über Max Glawe", href: "/max-glawe" },
                // Shop und B2B stehen bewusst nur hier und nicht im Menue:
                // erreichbar fuer bestehende Kampagnen-Links, aber nicht im Weg.
                { label: "Shop", href: "/kurse" },
                { label: "Für Unternehmen", href: "/unternehmen" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={LINK} style={{ color: FARBE.gedaempft }}>
                    {l.label}
                  </Link>
                </li>
              ))}
              {/* Die Einwilligung muss jederzeit widerrufbar sein — § 7 Abs. 3
                  DSGVO. Ohne diesen Link waere die Zustimmung endgueltig. */}
              <li>
                <ConsentEinstellungenLink className={LINK} style={{ color: FARBE.gedaempft }} />
              </li>
            </ul>
          </div>

          {/* Behandlung */}
          <div>
            <h3
              className="mb-3 text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: FARBE.tinte }}
            >
              Behandlung
            </h3>
            <ul>
              {[
                { label: "Alle Beschwerden", href: "/beschwerden" },
                { label: "Rückenschmerzen", href: "/beschwerden/rueckenschmerzen" },
                { label: "Knieschmerzen", href: "/beschwerden/knieschmerzen" },
                { label: "Schulterschmerzen", href: "/beschwerden/schulterschmerzen" },
                { label: "Physiotherapie in deiner Stadt", href: "/online-physiotherapie" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={LINK} style={{ color: FARBE.gedaempft }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Rechtliches */}
          <div>
            <h3
              className="mb-3 text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: FARBE.tinte }}
            >
              Rechtliches
            </h3>
            <ul>
              {[
                { label: "Impressum", href: "/impressum" },
                { label: "Datenschutz", href: "/datenschutz" },
                { label: "AGB", href: "/agb" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={LINK} style={{ color: FARBE.gedaempft }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="mt-14 flex flex-col items-start justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
          style={{ borderColor: FARBE.linie }}
        >
          <div>
            <p className="text-[13px] font-medium" style={{ color: FARBE.text }}>
              Praxis OS — ein Produkt der Physiotherapie Glawe.
            </p>
            <p className="mt-1 text-[13px]" style={{ color: FARBE.gedaempft }}>
              &copy; {new Date().getFullYear()} Physiotherapie Glawe. Alle Rechte
              vorbehalten.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div
              aria-hidden
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: FARBE.smaragd }}
            />
            <span className="text-[13px]" style={{ color: FARBE.gedaempft }}>
              Alle Systeme verfügbar
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
