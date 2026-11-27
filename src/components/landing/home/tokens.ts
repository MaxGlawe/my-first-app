/**
 * Farbwelt der Startseite (Redesign).
 *
 * Kopf- und Fußzeile werden auch auf Unterseiten benutzt, die `home.css` nicht
 * laden — deshalb stehen die Werte hier als Konstanten und nicht nur als
 * CSS-Variablen. `home.css` führt dieselben Werte unter `.po` als Variablen;
 * wer hier etwas ändert, ändert es dort mit.
 *
 * Smaragd #10b981 ist die Markenfarbe. Auf hellem Grund reicht ihr Kontrast
 * nicht für Text (ca. 2,3:1). Deshalb zwei Regeln:
 *   - Knöpfe: Smaragd als Fläche, dunkle Tinte als Schrift (ca. 7:1).
 *   - Text und Linien auf Hell: die dunkle Stufe desselben Tons (ca. 5:1).
 */
export const FARBE = {
  papier: "#F7F3EC",
  flaeche: "#FFFDF9",
  tinte: "#14201B",
  text: "#3B4A43",
  gedaempft: "#586860",
  linie: "#E4DDD0",
  smaragd: "#10b981",
  smaragdTief: "#047857",
  smaragdTinte: "#05261B",
  wald: "#0E2A21",
  holz: "#C8A46A",
} as const

export const SERIF = "var(--font-serif), Georgia, 'Times New Roman', serif"
