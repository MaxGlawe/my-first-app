/**
 * Die 90 Tage — der Höhepunkt der Seite.
 *
 * Auf großen Schirmen bleibt links eine Fotoplatte stehen, während rechts die
 * fünf Etappen vorbeiziehen. Mit jeder Etappe blendet die nächste Aufnahme
 * ein: Samenkorn, Keimling mit frisch gesetztem Stab, eng gebunden, locker
 * gebunden, Stab daneben.
 *
 * Erzählt wird DER STAB, nicht die Pflanze — er zeigt unsere Leistung: Halt
 * geben und wieder wegnehmen. Jede Zeile beschreibt entsprechend eine
 * Leistung, kein Ergebnis (§ 3 HWG). Daran ändert das Redesign nichts.
 *
 * Auf dem Telefon gibt es keine stehende Platte. Dort bekommt jede Etappe ihr
 * Bild direkt über dem Text — eine eigene Komposition, kein verkleinerter
 * Desktop.
 *
 * Die Texte stehen immer vollständig im HTML; die stehende Platte ist nur eine
 * zweite Ansicht derselben Bilder.
 */

import Image from "next/image"
import { PROGRAMM, VARIANTEN } from "@/lib/programm"
import { AblaufBuehne } from "./AblaufBuehne"

const INTENSIV = VARIANTEN.intensiv

interface Etappe {
  marke: string
  titel: string
  text: string
  bild: string
  alt: string
}

const ETAPPEN: Etappe[] = [
  {
    marke: "Tag 0",
    titel: "Das kostenlose Kennenlernen",
    text: "20 Minuten per Video, unverbindlich. Wir sprechen über deine Beschwerden, deinen Alltag und dein Ziel — und klären ehrlich, ob sich dein Beschwerdebild aus der Ferne betreuen lässt. Wenn nicht, sagen wir dir das, und du verlierst keine Zeit.",
    bild: "/images/journey/1-samen.webp",
    alt: "Ein Tontopf mit dunkler Erde, darauf ein einzelnes Samenkorn — noch ist nichts gepflanzt.",
  },
  {
    marke: "Tag 1",
    titel: "Dein Plan steht",
    text: "Kurze Übungen für jeden Tag, dazu ein Trainingsplan für die Tage, die du dir vorgenommen hast. Alles mit Video-Anleitung, alles auf dich zugeschnitten. Du musst nichts selbst zusammensuchen.",
    bild: "/images/journey/2-keimling.webp",
    alt: "Ein junger Keimling im Topf, daneben ein frisch gesetzter Holzstab mit einer Leinenbindung.",
  },
  {
    marke: "Woche 1 – 4",
    titel: "Die engste Phase",
    text: "Du checkst täglich kurz ein — Schmerz, Schlaf, Belastung, in unter einer Minute. Dein Therapeut liest den Verlauf mit und passt den Plan an, statt ihn stehen zu lassen. In „Intensiv“ sehen wir uns zusätzlich einmal pro Woche per Video.",
    bild: "/images/journey/3-gestuetzt.webp",
    alt: "Eine junge Pflanze, eng an einen Holzstab gebunden — der Halt liegt dicht am Stamm.",
  },
  {
    marke: "Woche 5 – 8",
    titel: "Die Leine wird länger",
    text: "Du kennst deine Übungen, du weißt, worauf du achtest. Der Chat bleibt offen, Antwort werktags innerhalb von 24 Stunden; die Video-Sitzungen in „Intensiv“ rücken auf alle zwei Wochen auseinander. Und wenn es schlechter wird, schieben wir eine zusätzliche Sitzung ein — in beiden Varianten.",
    bild: "/images/journey/4-gelockert.webp",
    alt: "Eine kräftigere Pflanze, die sich vom Stab wegneigt — nur noch eine lockere Bindung hält sie.",
  },
  {
    marke: `Tag ${PROGRAMM.tage}`,
    titel: "Der Abschluss",
    text: "Was hat getragen, was nimmst du mit, wie machst du allein weiter — in „Intensiv“ in einem Zwischen-Call und einem Abschlussgespräch, in „Begleitet“ im Chat. Danach endet die Betreuung automatisch — kein Abo, keine Verlängerung, keine Abbuchung.",
    bild: "/images/journey/5-frei.webp",
    alt: "Die Pflanze steht aufrecht ohne Stütze, der Holzstab liegt daneben auf dem Tisch.",
  },
]

export function Ablauf() {
  return (
    <section id="ablauf" className="po-sec">
      <div className="po-wrap">
        <div className="po-ablauf__kopf">
          <span className="po-dach">Der Ablauf</span>
          <h2 className="po-h2">{PROGRAMM.tage} Tage, Schritt für Schritt</h2>
          <p className="po-einleitung">
            Am Anfang eng, zum Schluss auf eigenen Beinen. Der Halt, den wir geben, nimmt mit
            Absicht ab — bis du ihn nicht mehr brauchst.
          </p>
        </div>

        <div className="po-ablauf__raster">
          {/* Stehende Platte — nur auf großen Schirmen sichtbar. */}
          <AblaufBuehne
            listeId="etappen"
            etappen={ETAPPEN.map((e) => ({ marke: e.marke, bild: e.bild }))}
          />

          <ol id="etappen" className="po-etappen">
            {ETAPPEN.map((e) => (
              <li key={e.marke} className="po-etappe">
                <div className="po-etappe__bild">
                  <Image
                    src={e.bild}
                    alt={e.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 1px, 100vw"
                  />
                </div>
                <span className="po-marke">{e.marke}</span>
                <h3 className="po-etappe__titel">{e.titel}</h3>
                <p className="po-p">{e.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="po-hinweis">
          In „Intensiv“ sind {INTENSIV.calls} Video-Sitzungen fest eingeplant; fällt eine aus,
          wird sie nachgeholt. In „Begleitet“ läuft die Begleitung über den Chat. Praxis OS ist
          kein Notdienst — bei akuten Beschwerden wende dich bitte an den ärztlichen Notdienst
          oder die 112.
        </p>
      </div>
    </section>
  )
}
