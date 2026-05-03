// Zentrale Mock-Daten für die Vision-Plattform
// Alle Daten sind realistisch und auf Deutsch.

export type Status = "online" | "abwesend" | "offline";

export interface Nutzer {
  id: string;
  name: string;
  fakultät: string;
  email: string;
  status: Status;
  rolle: "Student" | "Dozent" | "Tutor";
}

export interface Kurs {
  id: string;
  name: string;
  semester: string;
  dozent: string;
  beschreibung: string;
  fortschritt: number; // 0-100
  farbe: string; // Tailwind-Klasse oder Hex
  icon: string; // Emoji oder Initialen
  letzterZugriff: Date;
  ects: number;
}

export type AufgabenStatus = "offen" | "überfällig" | "abgegeben";

export interface Aufgabe {
  id: string;
  titel: string;
  kursId: string;
  beschreibung: string;
  abgabe: Date;
  status: AufgabenStatus;
}

export interface Material {
  id: string;
  kursId: string;
  name: string;
  typ: "pdf" | "video" | "doc" | "zip" | "link";
  größe: string;
  hochgeladen: Date;
}

export interface Ankündigung {
  id: string;
  kursId: string;
  autor: string;
  datum: Date;
  titel: string;
  text: string;
}

export type EventTyp = "vorlesung" | "deadline" | "zoom" | "privat";

export interface KalenderEvent {
  id: string;
  titel: string;
  datum: Date;
  endDatum?: Date;
  typ: EventTyp;
  ort?: string;
  beschreibung?: string;
  kursId?: string;
}

export interface ChatNachricht {
  id: string;
  von: string; // user id
  text: string;
  zeit: Date;
}

export interface ChatKontakt {
  id: string;
  name: string;
  rolle: string;
  status: Status;
  ungelesen: number;
  nachrichten: ChatNachricht[];
}

// Aktueller Nutzer
export const aktuellerNutzer: Nutzer = {
  id: "u1",
  name: "Leon Müller",
  fakultät: "Wirtschaftsinformatik",
  email: "leon.mueller@vision.edu",
  status: "online",
  rolle: "Student",
};

// Kurse
const heute = new Date();
const tageOffset = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d;
};
const stundenOffset = (n: number) => {
  const d = new Date();
  d.setHours(d.getHours() + n);
  return d;
};

export const kurse: Kurs[] = [
  {
    id: "k1",
    name: "Grundlagen der BWL",
    semester: "WS 2024/25",
    dozent: "Prof. Dr. Schmidt",
    beschreibung:
      "Einführung in betriebswirtschaftliche Grundbegriffe, Unternehmensformen und Rechnungswesen.",
    fortschritt: 45,
    farbe: "#4F46E5",
    icon: "BWL",
    letzterZugriff: tageOffset(-1),
    ects: 6,
  },
  {
    id: "k2",
    name: "Webentwicklung I",
    semester: "WS 2024/25",
    dozent: "Dr. Weber",
    beschreibung:
      "HTML, CSS, JavaScript Grundlagen. Aufbau moderner Webanwendungen mit Frameworks.",
    fortschritt: 78,
    farbe: "#10B981",
    icon: "WEB",
    letzterZugriff: stundenOffset(-3),
    ects: 5,
  },
  {
    id: "k3",
    name: "Marketing Grundlagen",
    semester: "WS 2024/25",
    dozent: "Prof. Klein",
    beschreibung:
      "Marketing-Mix, Konsumentenverhalten und strategisches Marketing in der Praxis.",
    fortschritt: 20,
    farbe: "#F59E0B",
    icon: "MKT",
    letzterZugriff: tageOffset(-3),
    ects: 5,
  },
  {
    id: "k4",
    name: "Statistik I",
    semester: "WS 2024/25",
    dozent: "Dr. Hoffmann",
    beschreibung:
      "Deskriptive Statistik, Wahrscheinlichkeitsrechnung und einfache Inferenzstatistik.",
    fortschritt: 90,
    farbe: "#EF4444",
    icon: "STA",
    letzterZugriff: stundenOffset(-26),
    ects: 6,
  },
  {
    id: "k5",
    name: "Wirtschaftsenglisch",
    semester: "WS 2024/25",
    dozent: "Ms. Taylor",
    beschreibung:
      "Business English: Communication, Negotiation und Präsentationstechniken.",
    fortschritt: 55,
    farbe: "#8B5CF6",
    icon: "ENG",
    letzterZugriff: tageOffset(-5),
    ects: 3,
  },
];

// Aufgaben
export const aufgaben: Aufgabe[] = [
  {
    id: "a1",
    titel: "Hausarbeit: Unternehmensanalyse",
    kursId: "k1",
    beschreibung: "Analyse eines DAX-Unternehmens nach Porter's Five Forces.",
    abgabe: tageOffset(2),
    status: "offen",
  },
  {
    id: "a2",
    titel: "Projekt: Portfolio-Website",
    kursId: "k2",
    beschreibung: "Eigene Portfolio-Seite mit Next.js und Tailwind erstellen.",
    abgabe: tageOffset(5),
    status: "offen",
  },
  {
    id: "a3",
    titel: "Übungsblatt 4: Hypothesentests",
    kursId: "k4",
    beschreibung: "Aufgaben 1-6 zum Thema t-Test und Chi-Quadrat-Test.",
    abgabe: tageOffset(-1),
    status: "überfällig",
  },
  {
    id: "a4",
    titel: "Marketingplan-Entwurf",
    kursId: "k3",
    beschreibung: "Entwurf eines Marketingplans für ein Startup deiner Wahl.",
    abgabe: tageOffset(7),
    status: "offen",
  },
  {
    id: "a5",
    titel: "Übungsblatt 3: Deskriptive Statistik",
    kursId: "k4",
    beschreibung: "Berechnungen zu Mittelwert, Median und Varianz.",
    abgabe: tageOffset(-7),
    status: "abgegeben",
  },
  {
    id: "a6",
    titel: "Lab Report: HTML & CSS",
    kursId: "k2",
    beschreibung: "Praktischer Bericht über die ersten Übungen.",
    abgabe: tageOffset(-10),
    status: "abgegeben",
  },
  {
    id: "a7",
    titel: "Essay: Business Trends 2025",
    kursId: "k5",
    beschreibung: "1500 Wörter Essay über aktuelle Business-Trends.",
    abgabe: tageOffset(10),
    status: "offen",
  },
];

// Materialien
export const materialien: Material[] = [
  // BWL
  { id: "m1", kursId: "k1", name: "Skript_Kapitel_1_Einführung.pdf", typ: "pdf", größe: "2.4 MB", hochgeladen: tageOffset(-30) },
  { id: "m2", kursId: "k1", name: "Skript_Kapitel_2_Unternehmensformen.pdf", typ: "pdf", größe: "3.1 MB", hochgeladen: tageOffset(-21) },
  { id: "m3", kursId: "k1", name: "Vorlesung_Aufzeichnung_05.mp4", typ: "video", größe: "412 MB", hochgeladen: tageOffset(-7) },
  { id: "m4", kursId: "k1", name: "Übungsaufgaben_Sammlung.pdf", typ: "pdf", größe: "1.8 MB", hochgeladen: tageOffset(-14) },
  // Webentwicklung
  { id: "m5", kursId: "k2", name: "01_HTML_Grundlagen.pdf", typ: "pdf", größe: "1.2 MB", hochgeladen: tageOffset(-40) },
  { id: "m6", kursId: "k2", name: "02_CSS_Layout.pdf", typ: "pdf", größe: "2.0 MB", hochgeladen: tageOffset(-30) },
  { id: "m7", kursId: "k2", name: "Beispielcode_Projekt.zip", typ: "zip", größe: "5.6 MB", hochgeladen: tageOffset(-10) },
  { id: "m8", kursId: "k2", name: "Next.js Dokumentation", typ: "link", größe: "—", hochgeladen: tageOffset(-5) },
  // Marketing
  { id: "m9", kursId: "k3", name: "Marketing_Mix_Folien.pdf", typ: "pdf", größe: "4.2 MB", hochgeladen: tageOffset(-20) },
  { id: "m10", kursId: "k3", name: "Fallstudie_Apple.docx", typ: "doc", größe: "0.8 MB", hochgeladen: tageOffset(-12) },
  { id: "m11", kursId: "k3", name: "Konsumentenverhalten_Skript.pdf", typ: "pdf", größe: "3.4 MB", hochgeladen: tageOffset(-8) },
  // Statistik
  { id: "m12", kursId: "k4", name: "Formelsammlung_Statistik.pdf", typ: "pdf", größe: "0.9 MB", hochgeladen: tageOffset(-50) },
  { id: "m13", kursId: "k4", name: "Übungen_Kapitel_1-3.pdf", typ: "pdf", größe: "1.5 MB", hochgeladen: tageOffset(-25) },
  { id: "m14", kursId: "k4", name: "Klausurvorbereitung.pdf", typ: "pdf", größe: "2.7 MB", hochgeladen: tageOffset(-3) },
  // Englisch
  { id: "m15", kursId: "k5", name: "Vocabulary_Business_English.pdf", typ: "pdf", größe: "0.6 MB", hochgeladen: tageOffset(-35) },
  { id: "m16", kursId: "k5", name: "Negotiation_Examples.pdf", typ: "pdf", größe: "1.1 MB", hochgeladen: tageOffset(-15) },
  { id: "m17", kursId: "k5", name: "Presentation_Skills.docx", typ: "doc", größe: "0.7 MB", hochgeladen: tageOffset(-9) },
];

// Ankündigungen
export const ankündigungen: Ankündigung[] = [
  {
    id: "an1",
    kursId: "k1",
    autor: "Prof. Dr. Schmidt",
    datum: tageOffset(-1),
    titel: "Vorlesung am Donnerstag fällt aus",
    text: "Liebe Studierende, die Vorlesung am 9.5. fällt krankheitsbedingt aus. Die Folien stelle ich rechtzeitig online. Beste Grüße, Schmidt.",
  },
  {
    id: "an2",
    kursId: "k1",
    autor: "Prof. Dr. Schmidt",
    datum: tageOffset(-7),
    titel: "Hausarbeit-Themen verfügbar",
    text: "Die Themen für die Hausarbeit sind nun in der Materialien-Sektion. Bitte melden Sie sich bis Ende der Woche für ein Thema an.",
  },
  {
    id: "an3",
    kursId: "k2",
    autor: "Dr. Weber",
    datum: stundenOffset(-12),
    titel: "Neue Beispielprojekte online",
    text: "Ich habe drei neue Beispielprojekte hochgeladen, die als Inspiration für eure Portfolios dienen können. Viel Spaß beim Stöbern!",
  },
  {
    id: "an4",
    kursId: "k4",
    autor: "Dr. Hoffmann",
    datum: tageOffset(-2),
    titel: "Klausur-Termin bestätigt",
    text: "Die Klausur findet am 15.7. um 09:00 Uhr im Hörsaal H1 statt. Erlaubte Hilfsmittel: Taschenrechner, Formelsammlung.",
  },
  {
    id: "an5",
    kursId: "k3",
    autor: "Prof. Klein",
    datum: tageOffset(-4),
    titel: "Gastvortrag nächste Woche",
    text: "Wir haben das Vergnügen, einen Marketing-Manager von BMW als Gastredner begrüßen zu dürfen. Termin: nächsten Mittwoch, 14:00 Uhr.",
  },
];

// Kalender Events (im aktuellen Monat)
const monatStart = new Date(heute.getFullYear(), heute.getMonth(), 1);
const eventDatum = (tag: number, stunde: number, minute = 0) =>
  new Date(monatStart.getFullYear(), monatStart.getMonth(), tag, stunde, minute);

export const kalenderEvents: KalenderEvent[] = [
  {
    id: "e1",
    titel: "Vorlesung BWL",
    datum: eventDatum(heute.getDate(), 10, 0),
    endDatum: eventDatum(heute.getDate(), 11, 30),
    typ: "vorlesung",
    ort: "Hörsaal H1",
    kursId: "k1",
  },
  {
    id: "e2",
    titel: "Vorlesung Webentwicklung",
    datum: eventDatum(heute.getDate() + 1, 14, 0),
    endDatum: eventDatum(heute.getDate() + 1, 15, 30),
    typ: "vorlesung",
    ort: "Raum 2.04",
    kursId: "k2",
  },
  {
    id: "e3",
    titel: "Abgabe: Hausarbeit BWL",
    datum: eventDatum(heute.getDate() + 2, 23, 59),
    typ: "deadline",
    kursId: "k1",
  },
  {
    id: "e4",
    titel: "Lerngruppe Statistik (Zoom)",
    datum: eventDatum(heute.getDate() + 3, 18, 0),
    endDatum: eventDatum(heute.getDate() + 3, 20, 0),
    typ: "zoom",
    ort: "Zoom-Meeting",
    kursId: "k4",
  },
  {
    id: "e5",
    titel: "Sprechstunde Prof. Klein",
    datum: eventDatum(heute.getDate() + 4, 11, 0),
    endDatum: eventDatum(heute.getDate() + 4, 12, 0),
    typ: "vorlesung",
    ort: "Büro 3.21",
    kursId: "k3",
  },
  {
    id: "e6",
    titel: "Zahnarzt",
    datum: eventDatum(heute.getDate() + 6, 9, 30),
    endDatum: eventDatum(heute.getDate() + 6, 10, 30),
    typ: "privat",
  },
  {
    id: "e7",
    titel: "Abgabe: Portfolio-Projekt",
    datum: eventDatum(heute.getDate() + 5, 23, 59),
    typ: "deadline",
    kursId: "k2",
  },
  {
    id: "e8",
    titel: "Gastvortrag Marketing",
    datum: eventDatum(heute.getDate() + 7, 14, 0),
    endDatum: eventDatum(heute.getDate() + 7, 16, 0),
    typ: "vorlesung",
    ort: "Audimax",
    kursId: "k3",
  },
  {
    id: "e9",
    titel: "Online-Tutorial Statistik",
    datum: eventDatum(heute.getDate() - 2, 16, 0),
    endDatum: eventDatum(heute.getDate() - 2, 17, 30),
    typ: "zoom",
    kursId: "k4",
  },
  {
    id: "e10",
    titel: "Geburtstag Anna",
    datum: eventDatum(Math.min(28, heute.getDate() + 10), 19, 0),
    typ: "privat",
  },
  {
    id: "e11",
    titel: "Vorlesung Englisch",
    datum: eventDatum(heute.getDate() + 1, 8, 30),
    endDatum: eventDatum(heute.getDate() + 1, 10, 0),
    typ: "vorlesung",
    ort: "Raum 1.12",
    kursId: "k5",
  },
];

// Chats
export const chats: ChatKontakt[] = [
  {
    id: "c1",
    name: "Anna Wagner",
    rolle: "Kommilitonin · Wirtschaftsinformatik",
    status: "online",
    ungelesen: 2,
    nachrichten: [
      { id: "n1", von: "c1", text: "Hey Leon, wie läuft's mit der Hausarbeit?", zeit: stundenOffset(-26) },
      { id: "n2", von: "u1", text: "Hi! Geht so, ich häng beim Marketing-Mix-Teil.", zeit: stundenOffset(-25) },
      { id: "n3", von: "c1", text: "Wir treffen uns morgen in der Bib um 10, willst du dabei sein?", zeit: stundenOffset(-25) },
      { id: "n4", von: "u1", text: "Klingt super, bin dabei!", zeit: stundenOffset(-24) },
      { id: "n5", von: "c1", text: "Perfekt 🙌", zeit: stundenOffset(-24) },
      { id: "n6", von: "c1", text: "Hast du das neue Skript zu Statistik schon gesehen?", zeit: stundenOffset(-2) },
      { id: "n7", von: "c1", text: "Hoffmann hat noch eine Klausurvorbereitung hochgeladen.", zeit: stundenOffset(-2) },
    ],
  },
  {
    id: "c2",
    name: "Dr. Weber",
    rolle: "Dozent · Webentwicklung",
    status: "abwesend",
    ungelesen: 1,
    nachrichten: [
      { id: "n8", von: "u1", text: "Guten Tag Dr. Weber, ich habe eine Frage zu Aufgabe 3.", zeit: tageOffset(-2) },
      { id: "n9", von: "c2", text: "Hallo Herr Müller, gerne. Worum geht es?", zeit: tageOffset(-2) },
      { id: "n10", von: "u1", text: "Bei der API-Integration bekomme ich CORS-Fehler. Ist das relevant für die Bewertung?", zeit: tageOffset(-2) },
      { id: "n11", von: "c2", text: "Ja, bitte achten Sie darauf. Sie können einen Proxy verwenden oder die Fetch-Konfiguration anpassen.", zeit: tageOffset(-1) },
      { id: "n12", von: "c2", text: "Reichen Sie mir gerne einen Code-Auszug, ich schaue drüber.", zeit: stundenOffset(-1) },
    ],
  },
  {
    id: "c3",
    name: "Max Becker",
    rolle: "Kommilitone · Wirtschaftsinformatik",
    status: "offline",
    ungelesen: 0,
    nachrichten: [
      { id: "n13", von: "c3", text: "Yo, gehst du heute Abend zum Stammtisch?", zeit: tageOffset(-3) },
      { id: "n14", von: "u1", text: "Klar! Wo trefft ihr euch?", zeit: tageOffset(-3) },
      { id: "n15", von: "c3", text: "Wie immer im Café Central, 19 Uhr.", zeit: tageOffset(-3) },
      { id: "n16", von: "u1", text: "Top, bis dann!", zeit: tageOffset(-3) },
      { id: "n17", von: "c3", text: "👍", zeit: tageOffset(-3) },
    ],
  },
  {
    id: "c4",
    name: "Lena Fischer",
    rolle: "Tutorin · Statistik I",
    status: "online",
    ungelesen: 0,
    nachrichten: [
      { id: "n18", von: "c4", text: "Hi Leon, dein Übungsblatt 3 ist korrigiert.", zeit: tageOffset(-5) },
      { id: "n19", von: "c4", text: "Super Arbeit, 18 von 20 Punkten 🎉", zeit: tageOffset(-5) },
      { id: "n20", von: "u1", text: "Cool, danke fürs schnelle Feedback!", zeit: tageOffset(-5) },
      { id: "n21", von: "c4", text: "Bei Aufgabe 4 hast du den Median statt des Mittelwerts berechnet.", zeit: tageOffset(-5) },
      { id: "n22", von: "u1", text: "Ah, klar. Schau ich mir nochmal an.", zeit: tageOffset(-5) },
    ],
  },
];

// Hilfsfunktionen
export const getKurs = (id: string) => kurse.find((k) => k.id === id);
export const getMaterialienByKurs = (kursId: string) =>
  materialien.filter((m) => m.kursId === kursId);
export const getAufgabenByKurs = (kursId: string) =>
  aufgaben.filter((a) => a.kursId === kursId);
export const getAnkündigungenByKurs = (kursId: string) =>
  ankündigungen.filter((a) => a.kursId === kursId);

export const fakultäten = [
  "Wirtschaftsinformatik",
  "Informatik",
  "Betriebswirtschaftslehre",
  "Maschinenbau",
  "Psychologie",
  "Rechtswissenschaften",
  "Medizin",
  "Lehramt",
];
