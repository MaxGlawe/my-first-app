import { MetaPixel } from "@/components/analytics/MetaPixel"
import { AufmerksamkeitMessen } from "@/components/analytics/AufmerksamkeitMessen"
import { GEMESSENE_SEITEN } from "@/lib/gemessene-seiten"
import { Suspense } from "react"
import { Metadata } from "next"
import { StructuredData } from "@/components/landing/StructuredData"
import { LandingAnalytics } from "@/components/landing/LandingAnalytics"
import { LandingHeader } from "@/components/landing/LandingHeader"
import { Hero } from "@/components/landing/home/Hero"
import { Problem } from "@/components/landing/home/Problem"
import { Wendepunkt } from "@/components/landing/home/Wendepunkt"
import { Ablauf } from "@/components/landing/home/Ablauf"
import { Band } from "@/components/landing/home/Band"
import { Versprechen } from "@/components/landing/home/Versprechen"
import { Betreuer } from "@/components/landing/home/Betreuer"
import { Eignung } from "@/components/landing/home/Eignung"
import { Preise } from "@/components/landing/home/Preise"
import { Faq } from "@/components/landing/home/Faq"
import { Abschluss } from "@/components/landing/home/Abschluss"
import { Stab } from "@/components/landing/home/Stab"
import "@/components/landing/home/home.css"
import { LandingFooter } from "@/components/landing/LandingFooter"

export const metadata: Metadata = {
  // PROJ-26: Auf das 90-Tage-Programm ausgerichtet. Vorher stand hier das
  // abgeloeste Angebot (Video-Analyse, Abo) — Title und Description sind das,
  // was in der Trefferliste steht, und wirkten laenger nach als der Fliesstext.
  title: "90 Tage Physiotherapie per Video | Praxis OS — Physiotherapie Glawe",
  description:
    "Physiotherapeutische Fernbetreuung über 90 Tage. Einstieg: kostenloses Kennenlernen " +
    "(20 Min. per Video), danach persönlicher Trainingsplan, tägliches Check-in und Chat mit dem Behandler — "
    + "wahlweise mit acht Video-Sitzungen. " +
    "Heilpraktiker für Physiotherapie — ohne ärztliche Verordnung, ohne Wartezeit.",
  keywords: [
    "Online Physiotherapie",
    "Physiotherapie per Video",
    "Heilpraktiker Physiotherapie",
    "Rückenschmerzen online behandeln",
    "Physiotherapie ohne Verordnung",
    "Telerehabilitation",
    "Physiotherapie ohne Wartezeit",
    "Physiotherapie Wildau",
    "digitale Physiotherapie",
    "Trainingsplan Physiotherapie",
  ],
  openGraph: {
    title: "90 Tage Physiotherapie per Video | Praxis OS",
    description:
      "Ein Therapeut, ein Plan, täglicher Kontakt — 90 Tage begleitet, Schritt für Schritt in " +
      "die Selbstständigkeit. Am Anfang steht ein kostenloses Kennenlernen, 20 Minuten per Video.",
    type: "website",
    locale: "de_DE",
    url: "https://wwwpraxis-os.com",
    siteName: "Praxis OS",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Praxis OS — 90 Tage physiotherapeutische Fernbetreuung",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "90 Tage Physiotherapie per Video | Praxis OS",
    description:
      "Kostenloses Kennenlernen, persönlicher Plan, täglicher Kontakt. " +
      "Kein Abo — die Betreuung endet nach 90 Tagen automatisch.",
  },
  alternates: {
    canonical: "https://wwwpraxis-os.com",
  },
}

export default function LandingPage() {
  return (
    <div className="po min-h-screen flex flex-col">
      <MetaPixel />
      {/* Misst Lesetiefe, aktive Zeit und erreichte Abschnitte — der
          Unterschied zwischen "sofort weg" und "bis zum Preis gelesen".
          Die IDs sind die der Abschnitte weiter unten, in Leserichtung;
          wird einer umbenannt, muss er hier mit. */}
      <AufmerksamkeitMessen
        seite="startseite"
        abschnitte={GEMESSENE_SEITEN.startseite.abschnitte.map((a) => a.id)}
      />
      <StructuredData />
      <Suspense fallback={null}>
        <LandingAnalytics />
      </Suspense>
      <LandingHeader />
      {/* Der Stab am Rand: begleitet die Seite und legt sich am Abschluss ab. */}
      <Stab ablegenBei="abschluss" verschwindenBei="fusszeile" />
      <main className="flex-1">
        <Hero />
        <Problem />
        <Wendepunkt />
        <Ablauf />
        <Band
          abschnitt="nach-ablauf"
          satz="Klingt das nach dem, was dir bisher gefehlt hat?"
          zusatz="Dann lass uns 20 Minuten sprechen — kostenlos und unverbindlich. Erst wenn du starten möchtest, wählst du ein Paket."
        />
        <Versprechen />
        <Betreuer />
        <Band
          flaeche
          abschnitt="nach-therapeut"
          satz="Der schnellste Weg herauszufinden, ob das passt: miteinander reden."
          zusatz="20 Minuten per Video, kostenlos, ohne Verordnung, ohne Wartezeit."
        />
        <Eignung />
        <Preise />
        <Faq />
        <Abschluss />
      </main>
      <LandingFooter />
    </div>
  )
}
