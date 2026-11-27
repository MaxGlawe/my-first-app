# CONTENT-INVENTAR — Startseite wwwpraxis-os.com

Stand: Commit `9aeca64` (main), erfasst am 27.11.2026 aus dem Quellcode.
Dieses Dokument ist die Referenz für den Text-Abgleich in Phase 4. Alles hier steht **im Wortlaut**, so wie es im Browser erscheint (Variablen sind aufgelöst: 90 Tage, 24 Stunden, 8 Sitzungen, 20 Minuten, `299,00 €`, `499,00 €`).

Schreibweisen, die erhalten bleiben müssen: Gedankenstrich `—` (Geviertstrich), Halbgeviertstrich `–` in „Woche 1 – 4“, deutsche Anführungszeichen `„ “`, Mittelpunkt `·`, Preisformat `299,00 €` (mit geschütztem Leerzeichen vor dem €).

---

## 0. Reihenfolge der Seite

| # | Abschnitt | Komponente | Anker / ID | Hintergrund heute |
|---|-----------|------------|------------|-------------------|
| – | Kopfzeile | `LandingHeader` | – | transparent → Papier |
| 1 | Hero | `HeroSection` | – | Papier `#F8F5F0` |
| 2 | Warum es oft nicht reicht | `ProblemSection` | – | Weiß |
| 3 | Wendepunkt / Was ist das 90-Tage-Programm? | `WendepunktSection` | `#was-ist-praxis-os` | Dunkelgrün `#2C3E2D` |
| 4 | Der Ablauf (Tag 0 – Tag 90) | `JourneySection` | `#ablauf` | Papier |
| 5 | CTA-Band 1 | `CtaBand` | – | Papier |
| 6 | Unser Versprechen | `GarantieSection` | – | Weiß |
| 7 | Wer dich betreut — Max Glawe | `CredentialsSection` | `#wer-betreut-dich` | Weiß |
| 8 | CTA-Band 2 | `CtaBand` | – | Weiß |
| 9 | Ehrlich gesagt — Passt das zu dir? | `EignungSection` | `#eignung` | Papier |
| 10 | Das Angebot / Preise | `PricingSection` | `#preis` | Weiß |
| 11 | Häufige Fragen | `FaqSection` | `#faq` | Papier |
| 12 | Abschluss | `CtaSection` | – | Vollbild |
| – | Fußzeile | `LandingFooter` | – | Papier |

---

## 1. Kopfzeile

- Logo: Bild `/images/physio-logo.png`, Alt: „Physiotherapie Glawe — Logo“ → Link `/`
- Wortmarke: **Praxis OS**
- Unterzeile: by Physiotherapie Glawe
- Menü: **Ablauf** (`/#ablauf`) · **Preis** (`/#preis`) · **Fragen** (`/#faq`) · **Über mich** (`/max-glawe`)
- Link: **Anmelden** (`/login`)
- Knopf: **Kostenloses Kennenlernen buchen** (utm_content `kopfzeile`, mobil `kopfzeile-mobil`)
- Mobil: Menü-Schalter mit `aria-label="Menü"`

---

## 2. Hero

- Kennzeichnung (Pille): **Heilpraktiker für Physiotherapie**
- **H1:** Dein Physiotherapeut für die Hosentasche.
- Text: 90 Tage Betreuung per Video und App. Ein Therapeut, der deinen Plan schreibt, deinen Verlauf liest und ihn anpasst — bis du allein weitermachst.
- Knopf: **Kostenloses Kennenlernen buchen** (utm_content `hero`)
- Zusatz unter dem Knopf: Im Gespräch prüfen wir ehrlich, ob wir dein Beschwerdebild aus der Ferne betreuen können. Wenn nicht, sagen wir es dir.
- Bild: `/images/max-portrait.jpg`, Alt: „Max Glawe, Heilpraktiker für Physiotherapie, in seinen Praxisräumen“

### Betreuungsbogen (Zeitachse unter dem Hero)

- Links: **Tag 0 · Kennenlernen**
- Rechts: **Tag 90 · Abschluss**
- Grafik (SVG), `aria-label`: „Zeitachse über zwölf Wochen: In den Wochen 1 bis 4 findet wöchentlich eine Video-Sitzung statt, in den Wochen 5 bis 8 alle zwei Wochen, in den Wochen 9 bis 12 ein Zwischengespräch und das Abschlussgespräch.“
- Sitzungspunkte in Woche 1, 2, 3, 4, 6, 8, 10, 12 (echte Taktung, nicht dekorativ)
- Beschriftung:
  - **Woche 1–4** — wöchentlich
  - **Woche 5–8** — alle zwei Wochen
  - **Woche 9–12** — Zwischen- und Abschlussgespräch
- Text darunter: Täglich ein kurzes Check-in und ein Chat, der werktags innerhalb von 24 Stunden beantwortet wird. Dazu, wenn du willst, 8 Video-Sitzungen — am Anfang eng getaktet, zum Ende hin seltener.

---

## 3. Warum es oft nicht reicht

- Dachzeile: **Warum es oft nicht reicht**
- **H2:** Nicht zu wenig Können. / Zu wenig Zeit. *(zwei Zeilen)*
- Einleitung: In den Praxen arbeiten gute Leute. Das System, in dem sie arbeiten, gibt nur wenig her — und das merkt man vor allem dann, wenn Beschwerden länger bleiben.

Vier Punkte (je H3 + Text):

1. **Wochen warten auf einen Termin**
   Bis es losgeht, hat sich die Schonhaltung längst eingeschliffen.
2. **Sechs Einheiten, dann ist die Verordnung leer**
   Gerade wenn es anfängt zu greifen, ist Schluss — und der nächste Termin beim Arzt steht an.
3. **Zwanzig Minuten, dann der nächste**
   Für Fragen zwischendurch ist im Takt einer vollen Praxis kaum Platz.
4. **Zuhause allein mit dem Übungszettel**
   Mache ich das richtig? Ist der Schmerz normal? Genau da hört die Betreuung meist auf.

---

## 4. Wendepunkt — „Was ist das 90-Tage-Programm?“ (`#was-ist-praxis-os`)

- Leitsatz (kein Heading, großer Absatz):
  **Was fehlt, ist selten die bessere Übung.**
  **Es ist jemand, der über Wochen dranbleibt.**
- **H2:** Was ist das 90-Tage-Programm?
- Definitionsabsatz:
  Praxis OS ist ein 90-Tage-Programm für physiotherapeutische Fernbetreuung. Am Anfang steht ein kostenloses Kennenlernen von 20 Minuten, in dem geprüft wird, ob sich das Beschwerdebild aus der Ferne betreuen lässt. Danach erhältst du einen persönlichen Plan aus täglichen Micro-Übungen und einem Trainingsplan für festgelegte Trainingstage, checkst täglich kurz in der App ein und hast über die gesamte Zeit denselben Behandler, im Chat erreichbar. Es gibt zwei Varianten: „Begleitet“ für 299,00 € läuft über den Chat, „Intensiv“ für 499,00 € enthält zusätzlich 8 Video-Sitzungen, die anfangs wöchentlich stattfinden und zum Ende hin seltener werden. Behandelt wird von Max Glawe, Heilpraktiker für Physiotherapie, mit Praxis in Wildau. Die Betreuung endet nach 90 Tagen automatisch; ein Abonnement entsteht nicht.

---

## 5. Der Ablauf (`#ablauf`)

- Dachzeile: **Der Ablauf**
- **H2:** 90 Tage, Schritt für Schritt
- Einleitung: Am Anfang eng, zum Schluss auf eigenen Beinen. Der Halt, den wir geben, nimmt mit Absicht ab — bis du ihn nicht mehr brauchst.

Fünf Etappen (geordnete Liste, je Marke + H3 + Text + Bild):

### Tag 0 — Das kostenlose Kennenlernen
20 Minuten per Video, unverbindlich. Wir sprechen über deine Beschwerden, deinen Alltag und dein Ziel — und klären ehrlich, ob sich dein Beschwerdebild aus der Ferne betreuen lässt. Wenn nicht, sagen wir dir das, und du verlierst keine Zeit.
- Bild: `/images/journey/1-samen.webp`
- Alt: Ein Tontopf mit dunkler Erde, darauf ein einzelnes Samenkorn — noch ist nichts gepflanzt.

### Tag 1 — Dein Plan steht
Kurze Übungen für jeden Tag, dazu ein Trainingsplan für die Tage, die du dir vorgenommen hast. Alles mit Video-Anleitung, alles auf dich zugeschnitten. Du musst nichts selbst zusammensuchen.
- Bild: `/images/journey/2-keimling.webp`
- Alt: Ein junger Keimling im Topf, daneben ein frisch gesetzter Holzstab mit einer Leinenbindung.

### Woche 1 – 4 — Die engste Phase
Du checkst täglich kurz ein — Schmerz, Schlaf, Belastung, in unter einer Minute. Dein Therapeut liest den Verlauf mit und passt den Plan an, statt ihn stehen zu lassen. In „Intensiv“ sehen wir uns zusätzlich einmal pro Woche per Video.
- Bild: `/images/journey/3-gestuetzt.webp`
- Alt: Eine junge Pflanze, eng an einen Holzstab gebunden — der Halt liegt dicht am Stamm.

### Woche 5 – 8 — Die Leine wird länger
Du kennst deine Übungen, du weißt, worauf du achtest. Der Chat bleibt offen, Antwort werktags innerhalb von 24 Stunden; die Video-Sitzungen in „Intensiv“ rücken auf alle zwei Wochen auseinander. Und wenn es schlechter wird, schieben wir eine zusätzliche Sitzung ein — in beiden Varianten.
- Bild: `/images/journey/4-gelockert.webp`
- Alt: Eine kräftigere Pflanze, die sich vom Stab wegneigt — nur noch eine lockere Bindung hält sie.

### Tag 90 — Der Abschluss
Was hat getragen, was nimmst du mit, wie machst du allein weiter — in „Intensiv“ in einem Zwischen-Call und einem Abschlussgespräch, in „Begleitet“ im Chat. Danach endet die Betreuung automatisch — kein Abo, keine Verlängerung, keine Abbuchung.
- Bild: `/images/journey/5-frei.webp`
- Alt: Die Pflanze steht aufrecht ohne Stütze, der Holzstab liegt daneben auf dem Tisch.

### Hinweis am Ende des Ablaufs (⚖️ Notdienst-Hinweis)
In „Intensiv“ sind 8 Video-Sitzungen fest eingeplant; fällt eine aus, wird sie nachgeholt. In „Begleitet“ läuft die Begleitung über den Chat. Praxis OS ist kein Notdienst — bei akuten Beschwerden wende dich bitte an den ärztlichen Notdienst oder die 112.

---

## 6. CTA-Band 1 (nach dem Ablauf)

- `aria-label` der Sektion: „Termin buchen“
- Satz: **Klingt das nach dem, was dir bisher gefehlt hat?**
- Zusatz: Dann lass uns 20 Minuten sprechen — kostenlos und unverbindlich. Erst wenn du starten möchtest, wählst du ein Paket.
- Knopf: **Kostenloses Kennenlernen buchen** (utm_content `nach-ablauf`)

---

## 7. Unser Versprechen

- Dachzeile: **Unser Versprechen**
- **H2:** Das sagen wir dir zu
- Einleitung: Wir versprechen dir kein Ergebnis — das wäre unseriös, und niemand kann es halten. Wir versprechen dir, was wir tun. Daran kannst du uns messen.

Acht nummerierte Zusagen in drei Phasen (je H3 + Text):

**Phase: Bevor es losgeht**

- **01 — Eine ehrliche Eignungsprüfung**
  Im kostenlosen Kennenlernen klären wir, ob sich dein Beschwerdebild aus der Ferne betreuen lässt. Wenn nicht, sagen wir es dir — und es entstehen dir keine Kosten.
- **02 — Ein Plan, der zu dir gehört**
  Tägliche Micro-Übungen und ein Trainingsplan für deine Trainingstage, zusammengestellt von deinem Therapeuten. Nicht von einem Algorithmus.

**Phase: Während der 90 Tage**

- **03 — Ein fester Ansprechpartner**
  Derselbe Behandler über die gesamten 90 Tage. Kein Wechsel, kein Erklären von vorn.
- **04 — Antwort innerhalb von 24 Stunden**
  Deine Nachricht im Chat wird an Werktagen innerhalb eines Arbeitstages beantwortet. Kein vages Später, keine Hotline.
- **05 — In „Intensiv“: 8 Video-Sitzungen, fest eingeplant**
  Wöchentlich, dann vierzehntägig, zum Schluss Zwischen- und Abschlussgespräch. Fällt eine aus, wird sie nachgeholt. In „Begleitet“ ist außer der Erstbefundung kein Videotermin vereinbart — dafür ist diese Variante günstiger.
- **06 — Anpassung statt Zettel**
  Dein tägliches Check-in landet beim Therapeuten. Läuft etwas anders als gedacht, ändert sich der Plan — nicht erst beim nächsten Termin.
- **07 — Eine zusätzliche Sitzung, wenn es schlechter wird**
  Melde dich, und wir schieben einen Termin ein. Rückmeldung spätestens am nächsten Werktag.

**Phase: Danach**

- **08 — Ein klares Ende**
  Nach 90 Tagen ist Schluss — automatisch. Kein Abonnement, keine stille Verlängerung, keine weitere Abbuchung.

### Gegen-Absatz (⚖️ kein Heilversprechen — gleiches Gewicht wie die Zusagen)

- **H3:** Und das sagen wir dir bewusst nicht zu
- Absatz 1: Dass deine Beschwerden verschwinden. Wie ein Körper auf Bewegung reagiert, hängt von zu vielem ab, als dass irgendjemand das seriös zusagen könnte — und wer es trotzdem tut, sagt mehr über sich als über deine Aussichten.
- Absatz 2: Was wir zusagen können, ist die Begleitung. Und dass wir dir ehrlich sagen, wenn dieser Weg für dich nicht der richtige ist.

---

## 8. Wer dich betreut — Max Glawe (`#wer-betreut-dich`)

- Bild: `/images/max-portrait.jpg`, Alt: „Max Glawe, Heilpraktiker für Physiotherapie, in den Räumen der Praxis Physiotherapie Glawe in Wildau“
- Dachzeile: **Wer dich betreut**
- **H2:** Max Glawe
- Unterzeile: Heilpraktiker für Physiotherapie · Physiotherapie Glawe, Wildau
- Zitat (blockquote):
  „Ich habe oft erlebt, dass Menschen nach sechs Einheiten wieder allein dastanden — nicht, weil zu wenig getan wurde, sondern weil die Zeit fehlte. Praxis OS ist mein Versuch, genau diese Lücke zu schließen: nicht mehr Behandlung auf einmal, sondern länger dabeibleiben."
  *(Hinweis: Das schließende Anführungszeichen ist im Quelltext ein gerades `"`, kein `“`.)*

Drei Qualifikationen (je H3 + Text):

1. **Heilpraktiker für Physiotherapie**
   Staatlich geprüfte Erlaubnis nach dem Heilpraktikergesetz, beschränkt auf das Gebiet der Physiotherapie. Sie erlaubt eigenständige Befunderhebung und Behandlung — du brauchst keine ärztliche Verordnung und keine Überweisung.
2. **Kursleiter-Qualifikation bei der ZPP registriert** (⚖️ kein zertifizierter Präventionskurs)
   Die Qualifikation als Kursleiter ist bei der Zentralen Prüfstelle Prävention hinterlegt (§ 20 SGB V). Das 90-Tage-Programm selbst ist kein zertifizierter Präventionskurs und wird nicht von der gesetzlichen Krankenkasse bezuschusst.
3. **Praxispartner der BTU Cottbus–Senftenberg**
   Physiotherapie Glawe ist Praxispartner der Brandenburgischen Technischen Universität und begleitet dort Studierende der Therapiewissenschaften in ihrer praktischen Ausbildung.

Stammdaten-Block:

- Logo-Link → `https://www.b-tu.de` (neuer Tab, `rel="noopener noreferrer"`), Bild `/images/BTU.png`, Alt: „Logo der Brandenburgischen Technischen Universität Cottbus–Senftenberg“
- Adresse (`<address>`):
  **Physiotherapie Glawe**
  Karl-Marx-Straße 117, 15745 Wildau
  Telefon 03375 9209877 → `tel:+4933759209877`

---

## 9. CTA-Band 2 (nach dem Therapeuten)

- `aria-label`: „Termin buchen“
- Satz: **Der schnellste Weg herauszufinden, ob das passt: miteinander reden.**
- Zusatz: 20 Minuten per Video, kostenlos, ohne Verordnung, ohne Wartezeit.
- Knopf: **Kostenloses Kennenlernen buchen** (utm_content `nach-therapeut`)

---

## 10. Ehrlich gesagt — Passt das zu dir? (`#eignung`)

- Dachzeile: **Ehrlich gesagt**
- **H2:** Passt das zu dir?
- Einleitung: Fernbetreuung ist nicht für jedes Beschwerdebild das Richtige. Genau deshalb steht am Anfang das Kennenlernen — und nicht der Kauf.

### Hauptblock — H3: Dann bist du hier richtig

1. Deine Beschwerden bestehen schon länger oder kommen immer wieder
2. Es geht um Rücken, Nacken, Schulter, Hüfte oder Knie
3. Du hattest schon Physiotherapie — und willst diesmal wirklich dranbleiben
4. Du bist bereit, dir täglich ein paar Minuten zu nehmen
5. Du willst verstehen, warum du was tust, statt einen Zettel abzuarbeiten
6. Dir ist wichtig, dass derselbe Mensch dich über Wochen begleitet
7. Anfahrten und Wartezeiten passen nicht in deinen Alltag
8. Ein Arzt hat abgeklärt, dass nichts Ernsthaftes dahintersteckt

### Hinweisblock — H3: Bitte zuerst ärztlich abklären (⚖️ Warnzeichen)

- Einleitung: Unabhängig davon, wer dich behandelt: Bei diesen Anzeichen gehört zuerst eine Ärztin oder ein Arzt dazu.
- Liste:
  1. Frische Verletzungen, Brüche oder eine Operation vor Kurzem
  2. Starke Schmerzen, die plötzlich und ohne erkennbaren Anlass begannen
  3. Taubheitsgefühl im Sattelbereich oder Probleme beim Wasserlassen
  4. Gewichtsverlust, Fieber oder Nachtschweiß zusammen mit den Beschwerden
- Schluss (⚖️ Notdienst-Hinweis): Im Kennenlernen gehen wir diese Punkte ohnehin gemeinsam durch. Bei akuten Notfällen wende dich bitte an den ärztlichen Notdienst oder die 112.

---

## 11. Das Angebot / Preise (`#preis`)

- Dachzeile: **Das Angebot**
- **H2:** Zwei Wege durch die 90 Tage
- Einleitung: Beide enthalten dieselbe Betreuung. Der Unterschied ist, wie oft wir uns per Video sehen.

### Karte 1 — Begleitet (helle Karte, zuerst)

- **H3:** Begleitet
- Untertitel: In deinem Tempo — per Chat
- Preis: **299,00 €** einmalig
- Zeile: für 90 Tage Betreuung · Erstbefundung inbegriffen
- Unterschied: **Keine festen Video-Sitzungen**
- Detail: Außer der Erstbefundung zu Beginn ist kein Videotermin vereinbart. Die Begleitung läuft über den Chat und deinen Verlauf in der App.
- Knopf: **Kostenloses Kennenlernen buchen** (utm_content `preis`, utm_campaign `programm-90-tage-begleitet`)
- Unter dem Knopf: Bei der Buchung wird noch nichts abgebucht.

### Karte 2 — Intensiv (hervorgehoben)

- Label: **Am engsten begleitet**
- **H3:** Intensiv
- Untertitel: Mit regelmäßigen Video-Sitzungen
- Preis: **499,00 €** einmalig
- Zeile: für 90 Tage Betreuung · Erstbefundung inbegriffen
- Unterschied: **8 Video-Sitzungen, fest eingeplant**
- Detail: Woche 1 bis 4 wöchentlich, Woche 5 bis 8 vierzehntägig, zum Schluss eine Zwischensitzung und das Abschlussgespräch. Fällt eine aus, wird sie nachgeholt.
- Knopf: **Kostenloses Kennenlernen buchen** (utm_content `preis`, utm_campaign `programm-90-tage-intensiv`)
- Unter dem Knopf: Bei der Buchung wird noch nichts abgebucht.

### H3: In beiden enthalten

1. Ausführliche Erstbefundung per Video zum Start
2. Persönlicher Plan: tägliche Micro-Übungen und Trainingsplan für deine Trainingstage
3. Tägliches Kurz-Check-in, das dein Therapeut mitliest
4. Chat mit deinem Behandler — Antwort an Werktagen innerhalb von 24 Stunden
5. Laufende Anpassung des Plans, statt ihn stehen zu lassen
6. Eine zusätzliche Video-Sitzung, wenn es schlechter wird
7. Zugang zur Praxis-App ohne gesonderte Kosten
8. Klares Ende nach 90 Tagen — kein Abonnement

### H3: Welche passt zu dir?

- Absatz 1: Wenn du weißt, dass du feste Termine brauchst, um dranzubleiben, nimm **Intensiv**. Wenn du deinen Weg lieber eigenständig gehst und es dir reicht, deinen Therapeuten im Chat zu haben, ist **Begleitet** die richtige Wahl — die Betreuung dahinter ist dieselbe.
- Absatz 2: Du musst dich jetzt nicht festlegen. Wir entscheiden das gemeinsam im Kennenlernen, wenn wir wissen, worum es bei dir geht.

### Bedingungen (drei Spalten)

- **Das Kennenlernen ist kostenlos**
  299,00 € oder 499,00 € zahlst du erst, wenn du das Programm startest. Entscheidest du dich dagegen, entstehen dir keine Kosten.
- **Rechnung vom Heilpraktiker** (⚖️ Erstattung nur „je nach Tarif“)
  Heilkundliche Leistung, umsatzsteuerfrei nach § 4 Nr. 14a UStG. Je nach Tarif teilweise erstattungsfähig — Kostenvoranschlag vorab.
- **Zahlung** (⚖️ Klarna ohne Ratenbeträge)
  Per Karte oder Klarna. Ratenzahlung über Klarna ist möglich; ob sie angeboten wird und in welchen Raten, entscheidet Klarna.

---

## 12. Häufige Fragen (`#faq`)

- Dachzeile: **Häufige Fragen**
- **H2:** Was du wissen solltest
- Einleitung: Offene Fragen klären wir ohnehin im Kennenlernen. Das Wichtigste steht aber schon hier.

Zehn Fragen (Akkordeon, einzeln aufklappbar; dieselbe Liste erzeugt das FAQPage-JSON-LD):

**1. Wie läuft das 90-Tage-Programm von Praxis OS ab?**
Das 90-Tage-Programm beginnt mit einer 30-minütigen Videokonsultation, in der Beschwerden, Vorgeschichte und Ziele besprochen werden und geprüft wird, ob sich das Beschwerdebild aus der Ferne betreuen lässt. Passt es, erstellt der Behandler einen persönlichen Plan aus täglichen Micro-Übungen und einem Trainingsplan für festgelegte Trainingstage. In der App wird täglich kurz eingecheckt, der Plan wird laufend angepasst, und der Behandler ist durchgehend im Chat erreichbar. Es gibt zwei Varianten: In „Begleitet“ läuft die Begleitung über den Chat, in „Intensiv“ kommen 8 Video-Sitzungen dazu — in den Wochen 1 bis 4 wöchentlich, in den Wochen 5 bis 8 alle zwei Wochen, in den Wochen 9 bis 12 ein Zwischengespräch und ein Abschlussgespräch. Nach 90 Tagen endet die Betreuung automatisch.

**2. Was ist der Unterschied zwischen „Begleitet“ und „Intensiv“?**
Beide Varianten des 90-Tage-Programms von Praxis OS enthalten dieselbe Betreuung: die ausführliche Erstbefundung per Video zu Beginn, den persönlichen Plan aus täglichen Micro-Übungen und Trainingsplan, das tägliche Check-in, die laufende Anpassung durch den Behandler und den Chat mit Antwort innerhalb von 24 Stunden an Werktagen. Der Unterschied sind die festen Video-Sitzungen: „Intensiv“ (499,00 €) enthält 8 davon, anfangs wöchentlich und zum Ende hin seltener; bei „Begleitet“ (299,00 €) ist außer der Erstbefundung kein Videotermin vereinbart. Verschlechtern sich die Beschwerden, wird in beiden Varianten kurzfristig eine zusätzliche Sitzung eingeschoben. Welche Variante passt, wird im kostenlosen Kennenlernen gemeinsam entschieden.

**3. Brauche ich eine ärztliche Verordnung oder eine Überweisung?**
Für das 90-Tage-Programm von Praxis OS ist weder eine ärztliche Verordnung noch eine Überweisung nötig. Behandelt wird von Max Glawe, Heilpraktiker für Physiotherapie. Diese Erlaubnis nach dem Heilpraktikergesetz, beschränkt auf das Gebiet der Physiotherapie, erlaubt eigenständige Befunderhebung und Behandlung — man spricht vom Direktzugang. Unabhängig davon empfehlen wir, ungeklärte oder plötzlich aufgetretene Beschwerden vorab ärztlich abklären zu lassen.

**4. Was kostet das Programm, und wann wird abgerechnet?**
Das 90-Tage-Programm von Praxis OS gibt es in zwei Varianten: „Begleitet“ kostet 299,00 € einmalig, „Intensiv“ mit 8 Video-Sitzungen 499,00 € einmalig. Die ausführliche Erstbefundung per Video ist in beiden enthalten. Der Einstieg ist ein kostenloses Kennenlernen (20 Min., unverbindlich); bei der Terminbuchung wird nichts abgebucht und es entstehen keine Kosten. Bezahlt wird erst, wenn das Programm startet. Bezahlt wird per Karte oder Klarna; ob Klarna eine Ratenzahlung anbietet, entscheidet Klarna nach eigener Prüfung.

**5. Was passiert, wenn ihr mein Beschwerdebild nicht betreuen könnt?**
Dann wird das im kostenlosen Kennenlernen offen gesagt. Fernbetreuung ist nicht für jedes Beschwerdebild geeignet — etwa nicht bei frischen Verletzungen, nach einer kürzlichen Operation oder bei Anzeichen, die zuerst ärztlich abgeklärt gehören. In diesem Fall entstehen keine Kosten, und es wird kein Programm abgeschlossen. Nach Möglichkeit wird auf einen geeigneteren Weg hingewiesen.

**6. Ist das ein Abonnement, und was passiert nach den 90 Tagen?**
Das 90-Tage-Programm von Praxis OS ist kein Abonnement. Es endet nach 90 Tagen automatisch, verlängert sich nicht und es wird danach nichts weiter abgebucht. Der bisherige Verlauf — Pläne, Check-ins, Nachrichten — bleibt danach einsehbar. Wer die App darüber hinaus aktiv weiternutzen möchte, kann das gesondert für 16,99 € im Monat tun; diese Weiternutzung ist jederzeit kündbar und enthält keine Video-Sitzungen. Sie ist nicht Bestandteil des Programms und muss ausdrücklich beauftragt werden.

**7. Übernimmt die Krankenkasse die Kosten?** (⚖️ Erstattung / kein Präventionskurs)
Die gesetzliche Krankenkasse übernimmt die Kosten für das 90-Tage-Programm von Praxis OS nicht. Es handelt sich um eine Privatleistung, abgerechnet über eine Heilpraktiker-Rechnung; als heilkundliche Leistung ist sie nach § 4 Nr. 14a UStG umsatzsteuerfrei. Private Krankenversicherungen, Beihilfestellen und Heilpraktiker-Zusatzversicherungen erstatten je nach Tarif teilweise — das hängt ausschließlich vom individuellen Vertrag ab. Ein Kostenvoranschlag wird auf Wunsch vorab ausgestellt. Das Programm ist kein nach § 20 SGB V zertifizierter Präventionskurs.

**8. Wie schnell bekomme ich eine Antwort, wenn ich eine Frage habe?** (⚖️ Notdienst-Hinweis)
Im Chat von Praxis OS wird an Werktagen innerhalb von 24 Stunden geantwortet, und zwar vom betreuenden Behandler selbst, nicht von einem Team oder einer Hotline. Verschlechtern sich die Beschwerden, kann zusätzlich eine weitere Video-Sitzung vereinbart werden; eine Rückmeldung dazu erfolgt spätestens am nächsten Werktag. Praxis OS ist kein Notdienst: Bei akuten Beschwerden ist der ärztliche Notdienst oder die 112 zuständig.

**9. Was brauche ich technisch, um mitzumachen?**
Für das 90-Tage-Programm von Praxis OS genügen ein Smartphone, Tablet oder Computer mit Kamera, Mikrofon und Internetverbindung sowie etwas Platz zum Bewegen. Die Video-Sitzungen laufen im digitalen Sprechzimmer von Praxis OS direkt im Browser; dafür wird vor jedem Termin ein persönlicher Zugangslink verschickt, eine Installation ist nicht nötig. Plan, Check-in und Chat laufen über die Praxis-OS-App im Browser, die sich auf dem Startbildschirm ablegen lässt. Besondere Geräte oder Trainingsmittel werden nicht vorausgesetzt.

**10. Kann ich den Vertrag widerrufen?**
Ja. Für das 90-Tage-Programm von Praxis OS besteht ein Widerrufsrecht von 14 Tagen ab Vertragsschluss. Beim Abschluss wird ausdrücklich zugestimmt, dass die Betreuung sofort beginnt — dadurch ist im Fall eines Widerrufs nach Beginn ein anteiliger Wertersatz für die bereits erbrachten Leistungen zu zahlen (§ 357 Abs. 8 BGB). Die vollständigen Bedingungen stehen im Behandlungsvertrag, der vor der Zahlung vollständig einsehbar ist.

---

## 13. Abschluss

- Bild (Vollfläche): `/images/journey/abschluss.webp`, Alt: „Eine junge Pflanze im Tontopf steht aufrecht ohne Stütze, der Holzstab liegt daneben auf der Fläche.“
- **H2:** Irgendwann ist der Stab / nicht mehr nötig. *(zwei Zeilen)*
- Text: 90 Tage, ein Therapeut, ein Plan. Am Anfang eng begleitet, am Ende ohne uns.
- Knopf: **Kostenloses Kennenlernen buchen** (utm_content `abschluss`)
- Zusatz: 20 Minuten per Video, unverbindlich und kostenlos. Erst wenn du starten möchtest, wählst du ein Paket.

---

## 14. Fußzeile

**Marke**
- Logo `/images/physio-logo.png`, Alt: „Physiotherapie Glawe — Logo“
- **Praxis OS** / by Physiotherapie Glawe
- Text: Professionelle Online-Physiotherapie. Heilpraktiker-Behandlung per Video, individuelle Trainingspläne und persönliche Betreuung — alles in einer App.

**Spalte „Produkt“ (H3)**
- Ablauf → `/#ablauf`
- Preis → `/#preis`
- Fragen → `/#faq`
- Über Max Glawe → `/max-glawe`
- Shop → `/kurse`
- Für Unternehmen → `/unternehmen`
- Cookie-Einstellungen → Schaltfläche, öffnet `window.praxisConsent.open()` (Pflicht: Widerruf der Einwilligung)

**Spalte „Behandlung“ (H3)**
- Alle Beschwerden → `/beschwerden`
- Rückenschmerzen → `/beschwerden/rueckenschmerzen`
- Knieschmerzen → `/beschwerden/knieschmerzen`
- Schulterschmerzen → `/beschwerden/schulterschmerzen`
- Physiotherapie in deiner Stadt → `/online-physiotherapie`

**Spalte „Rechtliches“ (H3)**
- Impressum → `/impressum`
- Datenschutz → `/datenschutz`
- AGB → `/agb`

**Unterste Zeile**
- Praxis OS — ein Produkt der Physiotherapie Glawe.
- © 2026 Physiotherapie Glawe. Alle Rechte vorbehalten. *(Jahr wird automatisch gesetzt)*
- Statuspunkt: Alle Systeme verfügbar

---

## 15. Buchungs-Links (CTAs) mit UTM-Parametern

Alle acht Knöpfe heißen **„Kostenloses Kennenlernen buchen“**, öffnen in neuem Tab (`target="_blank" rel="noopener noreferrer"`) und laufen über die Komponente `KonsultationLink` (zählt den Klick, hängt Kampagnen-Herkunft an). **Diese Komponente bleibt unverändert.**

Basis: `https://physiotherapie-glawe.de/termin-buchen.html`
Feste Parameter bei allen: `service=video-sprechstunde-praxis-os` · `utm_source=praxis-os` · `utm_medium=website`

| # | Ort | utm_campaign | utm_content | cta |
|---|-----|--------------|-------------|-----|
| 1 | Kopfzeile (Desktop) | `programm-90-tage` | `kopfzeile` | `kopfzeile` |
| 2 | Kopfzeile (Mobilmenü) | `programm-90-tage` | `kopfzeile-mobil` | `kopfzeile-mobil` |
| 3 | Hero | `programm-90-tage` | `hero` | `hero` |
| 4 | CTA-Band nach Ablauf | `programm-90-tage` | `nach-ablauf` | `nach-ablauf` |
| 5 | CTA-Band nach Therapeut | `programm-90-tage` | `nach-therapeut` | `nach-therapeut` |
| 6 | Preiskarte „Begleitet“ | `programm-90-tage-begleitet` | `preis` | `preis` |
| 7 | Preiskarte „Intensiv“ | `programm-90-tage-intensiv` | `preis` | `preis` |
| 8 | Abschluss | `programm-90-tage` | `abschluss` | `abschluss` |

Vollständige Adressen:

1. `https://physiotherapie-glawe.de/termin-buchen.html?service=video-sprechstunde-praxis-os&utm_source=praxis-os&utm_medium=website&utm_campaign=programm-90-tage&utm_content=kopfzeile&cta=kopfzeile`
2. `…&utm_campaign=programm-90-tage&utm_content=kopfzeile-mobil&cta=kopfzeile-mobil`
3. `…&utm_campaign=programm-90-tage&utm_content=hero&cta=hero`
4. `…&utm_campaign=programm-90-tage&utm_content=nach-ablauf&cta=nach-ablauf`
5. `…&utm_campaign=programm-90-tage&utm_content=nach-therapeut&cta=nach-therapeut`
6. `…&utm_campaign=programm-90-tage-begleitet&utm_content=preis&cta=preis`
7. `…&utm_campaign=programm-90-tage-intensiv&utm_content=preis&cta=preis`
8. `…&utm_campaign=programm-90-tage&utm_content=abschluss&cta=abschluss`

Am 27.11.2026 gegen die Live-Seite geprüft: Die Adressen 1 und 3–8 stehen dort wortgleich im HTML (Nr. 2 erscheint erst, wenn das Mobilmenü geöffnet wird).

Kam der Besucher über eine Anzeige, ersetzt `mitHerkunft()` die `utm_*`-Werte durch die der Anzeige (auch `fbclid`, `gclid`, `utm_term`); `cta` bleibt immer der geklickte Knopf.

## 16. Weitere Links

| Ziel | Wo |
|------|----|
| `/` | Logo in der Kopfzeile |
| `/#ablauf`, `/#preis`, `/#faq` | Kopfzeile, Mobilmenü, Fußzeile |
| `/max-glawe` | Kopfzeile („Über mich“), Fußzeile („Über Max Glawe“) |
| `/login` | Kopfzeile, Mobilmenü („Anmelden“) |
| `/kurse`, `/unternehmen` | Fußzeile |
| `/beschwerden`, `/beschwerden/rueckenschmerzen`, `/beschwerden/knieschmerzen`, `/beschwerden/schulterschmerzen` | Fußzeile |
| `/online-physiotherapie` | Fußzeile |
| `/impressum`, `/datenschutz`, `/agb` | Fußzeile |
| `https://www.b-tu.de` (neuer Tab) | BTU-Logo |
| `tel:+4933759209877` | Telefonnummer |

## 17. Anker und Abschnitts-IDs

Öffentlich verlinkt: `#ablauf`, `#preis`, `#faq`.

Zusätzlich **für die Messung zwingend** (`AufmerksamkeitMessen`, Quelle `src/lib/gemessene-seiten.ts`) — diese sechs IDs müssen in genau dieser Reihenfolge auf der Seite stehen, sonst zeigt die Leseleiter im Dashboard einen falschen Abbruch:

1. `was-ist-praxis-os`
2. `ablauf`
3. `wer-betreut-dich`
4. `eignung`
5. `preis`
6. `faq`

`#preis` ist außerdem Ziel der `url` in den strukturierten Daten (Offer).

## 18. Überschriften-Hierarchie (heute)

- **H1** Dein Physiotherapeut für die Hosentasche.
- **H2** Nicht zu wenig Können. Zu wenig Zeit.
  - H3 ×4 (die vier Punkte)
- **H2** Was ist das 90-Tage-Programm?
- **H2** 90 Tage, Schritt für Schritt
  - H3 ×5 (die Etappen)
- **H2** Das sagen wir dir zu
  - H3 ×8 (Zusagen) + H3 „Und das sagen wir dir bewusst nicht zu“
- **H2** Max Glawe
  - H3 ×3 (Qualifikationen)
- **H2** Passt das zu dir?
  - H3 „Dann bist du hier richtig“, H3 „Bitte zuerst ärztlich abklären“
- **H2** Zwei Wege durch die 90 Tage
  - H3 „Begleitet“, „Intensiv“, „In beiden enthalten“, „Welche passt zu dir?“
- **H2** Was du wissen solltest
  - Fragen als Akkordeon (H3 über die shadcn-Komponente)
- **H2** Irgendwann ist der Stab nicht mehr nötig.
- Fußzeile: H3 „Produkt“, „Behandlung“, „Rechtliches“

## 19. Meta-Tags der Startseite (`src/app/page.tsx`)

- **Title:** `90 Tage Physiotherapie per Video | Praxis OS — Physiotherapie Glawe`
  *(Am 27.11.2026 gegen die Live-Seite geprüft: genau so im `<title>`. Die Vorlage `%s | Praxis OS` aus dem Wurzel-Layout greift auf der Startseite nicht.)*
- **Description:** Physiotherapeutische Fernbetreuung über 90 Tage. Einstieg: kostenloses Kennenlernen (20 Min. per Video), danach persönlicher Trainingsplan, tägliches Check-in und Chat mit dem Behandler — wahlweise mit acht Video-Sitzungen. Heilpraktiker für Physiotherapie — ohne ärztliche Verordnung, ohne Wartezeit.
- **Keywords:** Online Physiotherapie · Physiotherapie per Video · Heilpraktiker Physiotherapie · Rückenschmerzen online behandeln · Physiotherapie ohne Verordnung · Telerehabilitation · Physiotherapie ohne Wartezeit · Physiotherapie Wildau · digitale Physiotherapie · Trainingsplan Physiotherapie
- **Canonical:** `https://wwwpraxis-os.com`

### OpenGraph
- `og:title`: 90 Tage Physiotherapie per Video | Praxis OS
- `og:description`: Ein Therapeut, ein Plan, täglicher Kontakt — 90 Tage begleitet, Schritt für Schritt in die Selbstständigkeit. Am Anfang steht ein kostenloses Kennenlernen, 20 Minuten per Video.
- `og:type`: website · `og:locale`: de_DE · `og:url`: https://wwwpraxis-os.com · `og:site_name`: Praxis OS
- `og:image`: `/opengraph-image` (1200×630), Alt: „Praxis OS — 90 Tage physiotherapeutische Fernbetreuung“

### Twitter
- `twitter:card`: summary_large_image
- `twitter:title`: 90 Tage Physiotherapie per Video | Praxis OS
- `twitter:description`: Kostenloses Kennenlernen, persönlicher Plan, täglicher Kontakt. Kein Abo — die Betreuung endet nach 90 Tagen automatisch.
- `twitter:image`: `/opengraph-image` (aus dem Wurzel-Layout)

### Aus dem Wurzel-Layout (`src/app/layout.tsx`, gilt für alle Seiten — bleibt unverändert)
- `<html lang="de">`
- `metadataBase`: https://wwwpraxis-os.com
- Manifest `/manifest.json`, `themeColor` `#10b981`, Apple-Web-App-Titel „Praxis OS“, `formatDetection.telephone: false`
- Viewport: `width=device-width, initial-scale=1` (Zoom bewusst nicht gesperrt)
- Icons: `/icons/apple-touch-icon.png`, `/icons/icon-192.png`, `/icons/icon-512.png`
- Preconnect/DNS-Prefetch zu Supabase
- Consent-Mode-Snippet im `<head>`, `ConsentBanner`, `HerkunftMerken`, Service-Worker-Registrierung

### OG-Bild (`src/app/opengraph-image.tsx`, generiert)
Dunkler Verlauf, Kachel „P“, **Praxis OS**, „Online Physiotherapie“, „Physiotherapie Glawe“, „Professionelle Behandlung per Video — individuelle Trainingspläne und persönliche Betreuung per App“.

### robots / sitemap
`robots.ts` (KI-Crawler ausdrücklich erlaubt, geschützte Bereiche gesperrt) und `sitemap.ts` — bleiben unverändert.

## 20. Strukturierte Daten (JSON-LD)

Vier Blöcke. Drei aus `StructuredData.tsx`, einer aus `FaqSection.tsx`.

### 20.1 MedicalBusiness — `@id` `https://wwwpraxis-os.com/#praxis`
- name: Physiotherapie Glawe
- description: Physiotherapeutische Fernbetreuung als 90-Tage-Programm: Videokonsultation mit Eignungsprüfung, persönlicher Trainingsplan, tägliches Check-in in der App, Chat mit dem Behandler, wahlweise mit gestaffelten Video-Sitzungen. Behandlung durch einen Heilpraktiker für Physiotherapie — ohne ärztliche Verordnung.
- url: https://wwwpraxis-os.com
- logo: https://wwwpraxis-os.com/images/physio-logo.png
- image: https://wwwpraxis-os.com/images/max-portrait.jpg
- telephone: +49 3375 9209877
- priceRange: €€ · medicalSpecialty: Physiotherapy
- address: Karl-Marx-Straße 117, 15745 Wildau, DE
- areaServed: Deutschland · availableLanguage: de
- sameAs: `https://www.instagram.com/physiotherapie.glawe/`, `https://www.google.com/search?kgmid=/g/11s5bz3p_z`

### 20.2 Person — `@id` `https://wwwpraxis-os.com/#max-glawe`
- name: Max Glawe · jobTitle: Heilpraktiker für Physiotherapie
- description: Max Glawe ist Heilpraktiker für Physiotherapie mit Praxis in Wildau und betreut die Patientinnen und Patienten im 90-Tage-Programm von Praxis OS persönlich.
- image: …/images/max-portrait.jpg · url: https://wwwpraxis-os.com/max-glawe
- worksFor: `#praxis`
- knowsAbout: Physiotherapie, Telerehabilitation, Rückenschmerzen, Trainingstherapie, Prävention
- hasCredential:
  - license — Erlaubnis nach dem Heilpraktikergesetz, beschränkt auf das Gebiet der Physiotherapie
  - certification — Bei der Zentralen Prüfstelle Prävention registrierte Kursleiter-Qualifikation (§ 20 SGB V)

### 20.3 Service — `@id` `https://wwwpraxis-os.com/#programm`
- name: Praxis OS — 90-Tage-Programm
- serviceType: Physiotherapeutische Fernbetreuung
- description: Das 90-Tage-Programm beginnt mit einer 30-minütigen Videokonsultation, in der geprüft wird, ob sich das Beschwerdebild aus der Ferne betreuen lässt. Danach erhalten Patientinnen und Patienten einen persönlichen Plan aus täglichen Micro-Übungen und einem Trainingsplan, checken täglich kurz in der App ein und haben durchgehend denselben Behandler im Chat. Es gibt zwei Varianten: „Begleitet“ für 299 € läuft über den Chat, „Intensiv“ für 499 € enthält zusätzlich 8 Video-Sitzungen, anfangs wöchentlich und zum Ende hin seltener. Nach 90 Tagen endet die Betreuung automatisch; ein Abonnement entsteht nicht.
- provider: `#praxis` · areaServed: Deutschland · termsOfService: https://wwwpraxis-os.com/agb
- offers (2):
  - **Offer „Begleitet“** — name: 90-Tage-Programm „Begleitet“ inklusive Videokonsultation · price `299` EUR · InStock · url `https://wwwpraxis-os.com/#preis`
    description: Einmalzahlung von 299 €. Die ausführliche Erstbefundung per Video ist enthalten. Die Begleitung läuft über den Chat; feste Video-Sitzungen sind nicht enthalten. Der Einstieg ist ein kostenloses Kennenlernen (20 Min. per Video, unverbindlich); Kosten entstehen erst mit dem Programmstart. Heilkundliche Leistung, umsatzsteuerfrei nach § 4 Nr. 14a UStG.
  - **Offer „Intensiv“** — name: 90-Tage-Programm „Intensiv“ inklusive Videokonsultation · price `499` EUR · InStock · url `https://wwwpraxis-os.com/#preis`
    description: Einmalzahlung von 499 €. Die ausführliche Erstbefundung per Video ist enthalten. Enthält 8 feste Video-Sitzungen. Der Einstieg ist ein kostenloses Kennenlernen (20 Min. per Video, unverbindlich); Kosten entstehen erst mit dem Programmstart. Heilkundliche Leistung, umsatzsteuerfrei nach § 4 Nr. 14a UStG.

### 20.4 FAQPage
Zehn `Question`/`Answer`-Paare, wortgleich mit Abschnitt 12 (aus derselben Liste erzeugt).

## 21. Tracking und Funktionen (bleiben unverändert)

- `MetaPixel` (nur mit Einwilligung)
- `AufmerksamkeitMessen seite="startseite"` — Lesetiefe, aktive Zeit, erreichte Abschnitte (IDs siehe 17)
- `LandingAnalytics` — eigener Seitenaufruf-Zähler (`/api/analytics/pageview`, `/api/analytics/duration`)
- `KonsultationLink` — `kennenlernen_klick`, `klick_verlassen` / `klick_geblieben`, Meta-Ereignis
- `HerkunftMerken` / `mitHerkunft` — Kampagnen-Herkunft in `sessionStorage`
- `ConsentBanner` + „Cookie-Einstellungen“ in der Fußzeile
- Preise, Dauer, Sitzungszahl kommen aus `src/lib/programm.ts` (einzige Quelle für Website, Vertrag, Checkout, Rechnung) — **die neue Seite liest weiter von dort, keine Zahl wird fest eingetippt.**

## 22. Rechtlich zwingende Aussagen (HWG) — Fundstellen

| Pflicht | Wortlaut / Fundstelle |
|---------|----------------------|
| Kein Heilversprechen | „Wir versprechen dir kein Ergebnis — das wäre unseriös, und niemand kann es halten.“ (Abschn. 7) |
| Beschwerdefreiheit wird nicht zugesagt | „Und das sagen wir dir bewusst nicht zu“ / „Dass deine Beschwerden verschwinden. …“ (Abschn. 7) |
| Notdienst-Hinweis (ärztlicher Notdienst / 112) | Ablauf-Hinweis (Abschn. 5), Eignung (Abschn. 10), FAQ 8 |
| Warnzeichen „Zuerst ärztlich abklären“ | Vier Punkte im Hinweisblock (Abschn. 10), ergänzend FAQ 3 und FAQ 5 |
| Kein zertifizierter Präventionskurs | Qualifikation 2 (Abschn. 8), FAQ 7 |
| Erstattung hängt vom Vertrag/Tarif ab | Bedingungen „Rechnung vom Heilpraktiker“ (Abschn. 11), FAQ 7 |
| Klarna ohne konkrete Ratenbeträge | Bedingungen „Zahlung“ (Abschn. 11), FAQ 4 |
| Kein Abo | Wendepunkt (Abschn. 4), Tag 90 (Abschn. 5), Zusage 08 (Abschn. 7), „In beiden enthalten“ Punkt 8 (Abschn. 11), FAQ 6, Twitter-Description |
| Kostenlos ist ein *Gespräch* (§ 7 HWG) | Überall „Kennenlernen“ — nie „kostenlose Untersuchung/Befund/Behandlung“ |

Das Repo hat dafür eine eigene Prüfung: `npm run hwg:check` (läuft in Phase 4 mit).

## 23. Bilder der Startseite

| Datei | Größe | Verwendung |
|-------|-------|------------|
| `/images/max-portrait.jpg` | 171 KB, 1120×1400 | Hero, „Wer dich betreut“, strukturierte Daten |
| `/images/journey/1-samen.webp` | 30 KB | Tag 0 |
| `/images/journey/2-keimling.webp` | 23 KB | Tag 1 |
| `/images/journey/3-gestuetzt.webp` | 26 KB | Woche 1 – 4 |
| `/images/journey/4-gelockert.webp` | 34 KB | Woche 5 – 8 |
| `/images/journey/5-frei.webp` | 38 KB | Tag 90 |
| `/images/journey/abschluss.webp` | 33 KB | Abschluss |
| `/images/physio-logo.png` | 23 KB | Kopf- und Fußzeile |
| `/images/BTU.png` | 10 KB | BTU-Logo |

Alle laufen heute über `next/image`.

## 24. Auffälligkeiten (nichts davon wurde geändert — bitte entscheiden)

1. **30 statt 20 Minuten.** FAQ 1 und die strukturierten Daten (Service-Description) sprechen von einer „30-minütigen Videokonsultation“. Überall sonst steht das „kostenlose Kennenlernen (20 Min.)“. Vermutlich ein Überbleibsel von vor der Umstellung am 15.10.2026. Auch die Offer-Namen heißen noch „… inklusive Videokonsultation“.
2. **Markenfarbe.** Die Startseite nutzt heute durchgehend Dunkelgrün `#2C3E2D` mit Sand `#C9B79C` auf Papier `#F8F5F0`. Smaragd `#10b981` steht nur in `themeColor` und im OG-Bild. Für Phase 2 wichtig: `#10b981` hat auf Weiß nur ca. 2,5:1 Kontrast — als Textfarbe oder Knopf mit weißer Schrift erfüllt es WCAG AA nicht. Ich schlage im Konzept vor, wie Smaragd Markenfarbe bleibt und die Kontraste trotzdem stimmen.
3. **Zitat-Anführungszeichen.** Das Zitat von Max endet mit geradem `"` statt `“`.
4. **OG-Bild veraltet.** Zeigt noch „Online Physiotherapie“ / „Professionelle Behandlung per Video …“, nicht das 90-Tage-Programm. Der Alt-Text dazu spricht bereits vom 90-Tage-Programm.
5. **Fußzeilen-Text veraltet?** „Professionelle Online-Physiotherapie. … alles in einer App.“ stammt erkennbar vom alten Angebot.
6. **Doppelter Meta-Aufruf.** In `KonsultationLink.tsx` steht `fireKonsultationKlick(abschnitt)` zweimal hintereinander (Zeile 132/133) — jeder Klick wird vermutlich doppelt an Meta gemeldet. Tracking ist tabu, deshalb nur gemeldet.
7. **Hosting.** `CLAUDE.md` im Repo beschreibt Hetzner + PM2 als Deployment, du nennst Vercel. Für die Arbeit auf dem Branch egal, für die Preview relevant.
8. **„Über Max Glawe“.** Im Auftrag als Abschnitt genannt; auf der Seite heißt der Abschnitt „Wer dich betreut“ mit H2 „Max Glawe“. „Über Max Glawe“ ist der Fußzeilen-Link auf `/max-glawe`.
