# BRIEF — Redesign Startseite Praxis OS

**Self-authored under explicit creative delegation** („mach einfach ein Design“, 27.11.2026).
Belegt ist, was im Auftrag und im Repo steht; alles Gestalterische ist eine Entscheidung von mir und als solche markiert.

## Die acht Themen

1. **Vibe** (Auftrag, wörtlich): „warm, empathisch, fachlich, Du-Form. Seriös-medizinisch, keine Effekthascherei.“ „Grundton hell und warm.“ Referenz (meine Wahl): ein Pflanztagebuch — Papier, Fotoplatten, Randnotizen.
2. **Scroll-Reise** (Auftrag: Reihenfolge und Inhalte bleiben): Hero → Warum es oft nicht reicht → Was ist das Programm → Ablauf Tag 0–90 → Versprechen → Max Glawe → Passt das zu dir → Preise → FAQ → Abschluss.
3. **Energie**: durchgehend ruhig. Lauter wird es nie; dichter wird es einmal, im Ablauf.
4. **Gefühl und der eine Moment**: siehe Gefühlskurve und Höhepunkt unten.
5. **Was keine andere Seite tut** (meine Wahl): Der Holzstab begleitet die ganze Seite am Rand — und wird am Ende abgelegt.
6. **Abstand zu Premium-Minimal**: Editorial. Papier, Maß, Zurückhaltung.
7. **Eine Welt oder Szenen**: Szenen (Kapitel). Kein Kameraflug.
8. **Vorhandenes Material**: fünf Pflanzenfotos + Abschlussbild (`/images/journey/*`), Porträt, Logos. Nichts wird generiert (Auftrag: keine KI-Bilder ohne Rückfrage).

## Grammatik

**Kapitel-Editorial**, in einem Punkt bewusst abgewandelt: Die feste Kopfzeile bleibt, weil sie Funktion trägt (Menü, Anmelden, Buchungsknopf mit eigenem UTM-Wert) und der Auftrag „Funktionen bleiben komplett erhalten“ lautet.

Warum die anderen nicht: *Filmic one-shot* und *Continuous world* brauchen Video oder generierte Welten (verboten) und wären Effekthascherei. *Live surface* würde eine App-Oberfläche nachbauen, die es als Bild nicht gibt. *Typographic poster* verschenkt die Pflanzenfotos. *Gallery* und *Split stage* passen nicht zu einem linearen Argument. *Rhythmic cutlist* ist das Gegenteil von „seriös-medizinisch“.

## Signature-Move: der Stab am Rand

Ein schmaler Holzstab steht fest am linken Seitenrand. Auf ihm sitzen acht Leinenbindungen in der **echten Taktung** der Video-Sitzungen (Woche 1, 2, 3, 4, 6, 8, 10, 12): oben dicht, nach unten immer weiter auseinander. Ein kleines Blatt wandert mit dem Scrollen am Stab entlang. Erreicht man den Abschluss („Irgendwann ist der Stab nicht mehr nötig.“), kippt der Stab und legt sich ab.

Der Stab erzählt die Leistung (Halt geben und wieder wegnehmen), nicht ein Behandlungsergebnis. Das folgt der im Code dokumentierten Begründung zu § 3 HWG: keine Vorher-Nachher-Darstellung.

**Erzähl-es-weiter-Satz:** „Das ist die Seite, bei der dich ein Holzstab am Rand begleitet, und ganz am Ende legt er sich hin.“

## Gefühlskurve

| # | Abschnitt | Gefühl | Was es auslöst |
|---|-----------|--------|----------------|
| 1 | Hero | Zutrauen | Ein Mensch, eine Pflanze am Stab, ein Satz. Drei Ebenen mit unterschiedlicher Scrollgeschwindigkeit |
| 2 | Warum es oft nicht reicht | Wiedererkennen | Vier Sätze groß gesetzt, ohne Icons, wie Einträge in einem Heft |
| 3 | Wendepunkt | Stille | Einziger dunkler Grund der Seite, ein Satz, viel Luft |
| 4 | **Ablauf** | **Geführt werden (Höhepunkt)** | Fotoplatte bleibt stehen, die fünf Aufnahmen blenden ineinander, während die Etappen vorbeiziehen |
| 5 | Versprechen | Verlässlichkeit | Nummerierte Urkunde, Gegen-Absatz als gleich schwere Platte |
| 6 | Max Glawe | Nähe | Porträt, Zitat groß |
| 7 | Passt das zu dir | Ehrlichkeit | Asymmetrisch: Einladung groß, Warnzeichen ruhig daneben |
| 8 | Preise | Klarheit | Zwei Karten, der eine Unterschied |
| 9 | FAQ | Ruhe | Reines Lesen |
| 10 | Abschluss | Loslassen | Vollbild, Stab liegt, Seite steht still |

**Höhepunkt:** „Das Bild blieb stehen, und während ich die 90 Tage gelesen habe, wurde aus dem Samenkorn eine Pflanze, die allein steht.“ Er liegt im Ablauf und bekommt den größten Scrollraum. Davor: der stille dunkle Wendepunkt.

## Typografie und Farbe

- **Schriften:** Source Serif 4 (Überschriften) und Inter (Text). Beide lädt das Wurzel-Layout bereits für alle Seiten; die Markenwelt von Praxis OS ist auf Inter festgelegt, und die unveränderten Unterseiten nutzen dieselbe Serif. Keine zusätzliche Schrift, kein zusätzlicher Ladevorgang.
- **Farbwelt:** Papier `#F7F3EC`, Fläche `#FFFDF9`, Tinte `#14201B`, Text `#3B4A43`, Gedämpft `#586860`, Linie `#E4DDD0`. Marke **Smaragd `#10b981`** auf Knöpfen (mit dunkler Tinte `#05261B` als Schrift, Kontrast ca. 7:1) und in Zeichen. Für Text auf Hell die dunkle Stufe desselben Tons `#047857` (ca. 5:1). Dunkler Grund `#0E2A21`. Holz `#C8A46A` nur für den Stab.

## Abweichungen von den Skill-Regeln (Auftrag geht vor)

- Geviertstriche bleiben, weil die Texte wörtlich zu übernehmen sind.
- Dachzeilen über den Abschnitten bleiben, weil sie Inhalt sind.
- Keine `clip-path`-Wischer: Der Auftrag erlaubt nur `transform` und `opacity`.
- Kein eigenständiges HTML mit der Scroll-Craft-Engine: Die Seite ist Next.js und bleibt es.
