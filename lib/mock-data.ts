export type UserStatus = "online" | "abwesend" | "offline";

export interface User {
  id: string;
  name: string;
  fakultaet: string;
  rolle: "Studentin" | "Student" | "Dozent" | "Tutor";
  status: UserStatus;
  email: string;
}

export interface Kurs {
  id: string;
  name: string;
  semester: string;
  dozent: string;
  fortschritt: number;
  farbe: string;
  icon: string;
  beschreibung: string;
  letzterZugriff: string;
}

export type AufgabenStatus = "offen" | "ueberfaellig" | "abgegeben";

export interface Aufgabe {
  id: string;
  titel: string;
  kursId: string;
  kursName: string;
  faelligAm: string;
  status: AufgabenStatus;
  beschreibung: string;
}

export interface Material {
  id: string;
  kursId: string;
  name: string;
  typ: "pdf" | "video" | "slide" | "doc";
  groesse: string;
  hochgeladenAm: string;
}

export interface Ankuendigung {
  id: string;
  kursId: string;
  autor: string;
  datum: string;
  titel: string;
  text: string;
}

export interface Nachricht {
  id: string;
  von: string;
  an: string;
  text: string;
  zeitpunkt: string;
}

export interface ChatPartner {
  id: string;
  name: string;
  rolle: string;
  status: UserStatus;
  ungelesen: number;
}

export interface Chat {
  partner: ChatPartner;
  nachrichten: Nachricht[];
}

export type EventTyp = "vorlesung" | "abgabe" | "zoom" | "privat";

export interface KalenderEvent {
  id: string;
  titel: string;
  typ: EventTyp;
  datum: string;
  startZeit: string;
  endZeit: string;
  ort?: string;
  beschreibung?: string;
}

export const aktuellerNutzer: User = {
  id: "u-leon",
  name: "Leon Müller",
  fakultaet: "Wirtschaftsinformatik",
  rolle: "Student",
  status: "online",
  email: "leon.mueller@vision-uni.de",
};

export const kurse: Kurs[] = [
  {
    id: "k-bwl",
    name: "Grundlagen der BWL",
    semester: "WS 2024/25",
    dozent: "Prof. Dr. Schmidt",
    fortschritt: 45,
    farbe: "#4F46E5",
    icon: "BWL",
    beschreibung:
      "Einführung in die Betriebswirtschaftslehre. Grundlegende Konzepte, Unternehmensführung, Marketing, Finanzierung und Controlling.",
    letzterZugriff: "2026-05-01T10:23:00",
  },
  {
    id: "k-web",
    name: "Webentwicklung I",
    semester: "WS 2024/25",
    dozent: "Dr. Weber",
    fortschritt: 78,
    farbe: "#0EA5E9",
    icon: "WEB",
    beschreibung:
      "HTML, CSS, JavaScript und moderne Frontend-Frameworks. Einführung in React, Komponenten und State-Management.",
    letzterZugriff: "2026-05-02T08:45:00",
  },
  {
    id: "k-mrk",
    name: "Marketing Grundlagen",
    semester: "WS 2024/25",
    dozent: "Prof. Klein",
    fortschritt: 20,
    farbe: "#F59E0B",
    icon: "MRK",
    beschreibung:
      "Marketing-Mix, Markenführung, Konsumentenverhalten und digitale Marketingstrategien für Studierende der Wirtschaftsinformatik.",
    letzterZugriff: "2026-04-29T14:10:00",
  },
  {
    id: "k-stat",
    name: "Statistik I",
    semester: "WS 2024/25",
    dozent: "Dr. Hoffmann",
    fortschritt: 90,
    farbe: "#10B981",
    icon: "STA",
    beschreibung:
      "Beschreibende Statistik, Wahrscheinlichkeitsrechnung und schließende Statistik. Mit praktischen Übungen in R.",
    letzterZugriff: "2026-04-30T16:00:00",
  },
];

export const aufgaben: Aufgabe[] = [
  {
    id: "a-1",
    titel: "Hausarbeit: Marktanalyse Tech-Branche",
    kursId: "k-bwl",
    kursName: "Grundlagen der BWL",
    faelligAm: "2026-05-08T23:59:00",
    status: "offen",
    beschreibung:
      "Erstellen Sie eine Marktanalyse mit mindestens 12 Seiten. Quellen sauber zitieren.",
  },
  {
    id: "a-2",
    titel: "Übung 5: React Komponenten",
    kursId: "k-web",
    kursName: "Webentwicklung I",
    faelligAm: "2026-05-04T20:00:00",
    status: "offen",
    beschreibung:
      "Setzen Sie das Demo-Projekt mit drei wiederverwendbaren Komponenten um.",
  },
  {
    id: "a-3",
    titel: "Quiz: Marketing-Mix",
    kursId: "k-mrk",
    kursName: "Marketing Grundlagen",
    faelligAm: "2026-04-28T18:00:00",
    status: "ueberfaellig",
    beschreibung: "Online-Quiz im Lernportal. 20 Fragen, 30 Minuten.",
  },
  {
    id: "a-4",
    titel: "Statistik-Aufgabenblatt 7",
    kursId: "k-stat",
    kursName: "Statistik I",
    faelligAm: "2026-04-26T23:59:00",
    status: "abgegeben",
    beschreibung: "Lösung als PDF im Kursportal hochladen.",
  },
  {
    id: "a-5",
    titel: "Lesezirkel: Kapitel 3",
    kursId: "k-bwl",
    kursName: "Grundlagen der BWL",
    faelligAm: "2026-05-12T12:00:00",
    status: "offen",
    beschreibung: "Lesen Sie Kapitel 3 und beantworten Sie die Leitfragen.",
  },
  {
    id: "a-6",
    titel: "Praxisprojekt: Landing Page",
    kursId: "k-web",
    kursName: "Webentwicklung I",
    faelligAm: "2026-05-20T23:59:00",
    status: "offen",
    beschreibung: "Eigene Landing Page mit modernem Tech-Stack umsetzen.",
  },
];

export const materialien: Material[] = [
  // BWL
  {
    id: "m-1",
    kursId: "k-bwl",
    name: "Skript_Kapitel_1_Grundlagen.pdf",
    typ: "pdf",
    groesse: "2.4 MB",
    hochgeladenAm: "2026-04-15",
  },
  {
    id: "m-2",
    kursId: "k-bwl",
    name: "Vorlesung_Folien_Woche_3.pdf",
    typ: "slide",
    groesse: "5.1 MB",
    hochgeladenAm: "2026-04-22",
  },
  {
    id: "m-3",
    kursId: "k-bwl",
    name: "Fallstudie_Tesla.pdf",
    typ: "pdf",
    groesse: "3.8 MB",
    hochgeladenAm: "2026-04-26",
  },
  {
    id: "m-4",
    kursId: "k-bwl",
    name: "Aufzeichnung_Vorlesung_3.mp4",
    typ: "video",
    groesse: "412 MB",
    hochgeladenAm: "2026-04-26",
  },
  // Web
  {
    id: "m-5",
    kursId: "k-web",
    name: "React_Hooks_Cheatsheet.pdf",
    typ: "pdf",
    groesse: "1.1 MB",
    hochgeladenAm: "2026-04-28",
  },
  {
    id: "m-6",
    kursId: "k-web",
    name: "Demo_Projekt_Setup.zip",
    typ: "doc",
    groesse: "8.7 MB",
    hochgeladenAm: "2026-04-20",
  },
  {
    id: "m-7",
    kursId: "k-web",
    name: "Folien_Woche_8.pdf",
    typ: "slide",
    groesse: "4.2 MB",
    hochgeladenAm: "2026-04-30",
  },
  // Marketing
  {
    id: "m-8",
    kursId: "k-mrk",
    name: "Marketing_Lehrbuch_Auszug.pdf",
    typ: "pdf",
    groesse: "6.3 MB",
    hochgeladenAm: "2026-04-10",
  },
  {
    id: "m-9",
    kursId: "k-mrk",
    name: "Markenmanagement_Folien.pdf",
    typ: "slide",
    groesse: "3.4 MB",
    hochgeladenAm: "2026-04-18",
  },
  {
    id: "m-10",
    kursId: "k-mrk",
    name: "Übung_Konsumentenverhalten.pdf",
    typ: "pdf",
    groesse: "1.7 MB",
    hochgeladenAm: "2026-04-25",
  },
  // Statistik
  {
    id: "m-11",
    kursId: "k-stat",
    name: "Formelsammlung_Statistik.pdf",
    typ: "pdf",
    groesse: "0.9 MB",
    hochgeladenAm: "2026-04-05",
  },
  {
    id: "m-12",
    kursId: "k-stat",
    name: "R_Einfuehrung.pdf",
    typ: "pdf",
    groesse: "2.2 MB",
    hochgeladenAm: "2026-04-12",
  },
  {
    id: "m-13",
    kursId: "k-stat",
    name: "Aufgabenblatt_7.pdf",
    typ: "doc",
    groesse: "0.5 MB",
    hochgeladenAm: "2026-04-22",
  },
];

export const ankuendigungen: Ankuendigung[] = [
  {
    id: "an-1",
    kursId: "k-bwl",
    autor: "Prof. Dr. Schmidt",
    datum: "2026-05-01",
    titel: "Sprechstunde verschoben",
    text: "Die Sprechstunde am Donnerstag fällt aus. Ersatz am kommenden Montag um 14:00 Uhr in Raum B-202.",
  },
  {
    id: "an-2",
    kursId: "k-bwl",
    autor: "Prof. Dr. Schmidt",
    datum: "2026-04-28",
    titel: "Hausarbeit Themenwahl",
    text: "Bitte tragen Sie Ihr Thema bis Freitag in die Liste ein. Doppelvergaben werden nach Eingangsdatum aufgelöst.",
  },
  {
    id: "an-3",
    kursId: "k-web",
    autor: "Dr. Weber",
    datum: "2026-04-30",
    titel: "Neuer Demo-Code online",
    text: "Der Code zur letzten Vorlesung steht im Kursordner. Bitte vor der Übung am Donnerstag durchgehen.",
  },
  {
    id: "an-4",
    kursId: "k-mrk",
    autor: "Prof. Klein",
    datum: "2026-04-26",
    titel: "Quiz-Termin",
    text: "Das Online-Quiz öffnet am Mittwoch um 10:00 und schließt am Sonntag um 18:00.",
  },
  {
    id: "an-5",
    kursId: "k-stat",
    autor: "Dr. Hoffmann",
    datum: "2026-04-22",
    titel: "Klausur-Information",
    text: "Die Klausur findet am 15. Juli statt. Hilfsmittel: Taschenrechner, Formelsammlung (eine A4-Seite).",
  },
];

export const chats: Chat[] = [
  {
    partner: {
      id: "u-anna",
      name: "Anna Becker",
      rolle: "Kommilitonin",
      status: "online",
      ungelesen: 2,
    },
    nachrichten: [
      {
        id: "n-1",
        von: "u-anna",
        an: "u-leon",
        text: "Hi Leon, hast du die Übung 5 schon angefangen?",
        zeitpunkt: "2026-05-02T09:14:00",
      },
      {
        id: "n-2",
        von: "u-leon",
        an: "u-anna",
        text: "Hey! Bin gerade dabei. Komme mit der dritten Aufgabe nicht klar.",
        zeitpunkt: "2026-05-02T09:18:00",
      },
      {
        id: "n-3",
        von: "u-anna",
        an: "u-leon",
        text: "Geht mir auch so. Sollen wir uns heute Nachmittag in die Bib setzen?",
        zeitpunkt: "2026-05-02T09:20:00",
      },
      {
        id: "n-4",
        von: "u-leon",
        an: "u-anna",
        text: "Klingt gut. 14:00 in der HSU-Bib?",
        zeitpunkt: "2026-05-02T09:22:00",
      },
      {
        id: "n-5",
        von: "u-anna",
        an: "u-leon",
        text: "Perfekt, bis dann!",
        zeitpunkt: "2026-05-02T09:23:00",
      },
      {
        id: "n-6",
        von: "u-anna",
        an: "u-leon",
        text: "Ach, bring bitte das React-Cheatsheet mit, falls du es ausgedruckt hast.",
        zeitpunkt: "2026-05-02T11:02:00",
      },
    ],
  },
  {
    partner: {
      id: "u-jonas",
      name: "Jonas Klein",
      rolle: "Lerngruppe Statistik",
      status: "abwesend",
      ungelesen: 0,
    },
    nachrichten: [
      {
        id: "n-7",
        von: "u-jonas",
        an: "u-leon",
        text: "Aufgabenblatt 7 ist abgegeben. Danke nochmal für die Hilfe gestern!",
        zeitpunkt: "2026-04-26T20:10:00",
      },
      {
        id: "n-8",
        von: "u-leon",
        an: "u-jonas",
        text: "Sehr gerne! Wie war deine Lösung zu Aufgabe 3b?",
        zeitpunkt: "2026-04-26T20:14:00",
      },
      {
        id: "n-9",
        von: "u-jonas",
        an: "u-leon",
        text: "Hab den Chi-Quadrat-Test angewendet. Hat super gepasst.",
        zeitpunkt: "2026-04-26T20:18:00",
      },
      {
        id: "n-10",
        von: "u-leon",
        an: "u-jonas",
        text: "Top, dann passt das. Schreiben wir nächste Woche zusammen das Quiz?",
        zeitpunkt: "2026-04-26T20:25:00",
      },
      {
        id: "n-11",
        von: "u-jonas",
        an: "u-leon",
        text: "Auf jeden Fall. Sag mir nur kurz wann.",
        zeitpunkt: "2026-04-26T20:30:00",
      },
    ],
  },
  {
    partner: {
      id: "u-weber",
      name: "Dr. Weber",
      rolle: "Dozent Webentwicklung",
      status: "offline",
      ungelesen: 1,
    },
    nachrichten: [
      {
        id: "n-12",
        von: "u-weber",
        an: "u-leon",
        text: "Hallo Leon, vielen Dank für Ihre Frage zur Praxisaufgabe.",
        zeitpunkt: "2026-04-29T15:00:00",
      },
      {
        id: "n-13",
        von: "u-weber",
        an: "u-leon",
        text: "Sie können den Hook auch in einer separaten Datei auslagern. Das ist die übliche Vorgehensweise.",
        zeitpunkt: "2026-04-29T15:01:00",
      },
      {
        id: "n-14",
        von: "u-leon",
        an: "u-weber",
        text: "Vielen Dank für die schnelle Antwort! Ich versuche es so.",
        zeitpunkt: "2026-04-29T15:08:00",
      },
      {
        id: "n-15",
        von: "u-weber",
        an: "u-leon",
        text: "Gerne. Bei weiteren Fragen kommen Sie einfach in die Sprechstunde.",
        zeitpunkt: "2026-05-01T08:30:00",
      },
    ],
  },
  {
    partner: {
      id: "u-mira",
      name: "Mira Sayed",
      rolle: "Tutorin BWL",
      status: "online",
      ungelesen: 0,
    },
    nachrichten: [
      {
        id: "n-16",
        von: "u-mira",
        an: "u-leon",
        text: "Hi Leon, dein Themenvorschlag ist eingetragen.",
        zeitpunkt: "2026-04-30T11:00:00",
      },
      {
        id: "n-17",
        von: "u-leon",
        an: "u-mira",
        text: "Super, danke! Brauche ich noch ein Exposé?",
        zeitpunkt: "2026-04-30T11:05:00",
      },
      {
        id: "n-18",
        von: "u-mira",
        an: "u-leon",
        text: "Ja, eine halbe Seite mit Forschungsfrage und Methode reicht.",
        zeitpunkt: "2026-04-30T11:08:00",
      },
      {
        id: "n-19",
        von: "u-leon",
        an: "u-mira",
        text: "Alles klar, schicke ich dir bis morgen.",
        zeitpunkt: "2026-04-30T11:09:00",
      },
    ],
  },
];

const aktuellesJahr = 2026;
const aktuellerMonat = 5; // Mai

const tag = (t: number) =>
  `${aktuellesJahr}-${String(aktuellerMonat).padStart(2, "0")}-${String(t).padStart(2, "0")}`;

export const events: KalenderEvent[] = [
  {
    id: "e-1",
    titel: "Vorlesung BWL",
    typ: "vorlesung",
    datum: tag(4),
    startZeit: "10:00",
    endZeit: "11:30",
    ort: "Hörsaal B-101",
    beschreibung: "Kapitel 4: Marketing-Grundlagen",
  },
  {
    id: "e-2",
    titel: "Übung 5: React Komponenten",
    typ: "abgabe",
    datum: tag(4),
    startZeit: "20:00",
    endZeit: "20:00",
    beschreibung: "Abgabe der Übung im Kursportal.",
  },
  {
    id: "e-3",
    titel: "Vorlesung Webentwicklung",
    typ: "vorlesung",
    datum: tag(5),
    startZeit: "14:00",
    endZeit: "15:30",
    ort: "Raum C-204",
    beschreibung: "State-Management mit React Context",
  },
  {
    id: "e-4",
    titel: "Lerngruppe Statistik",
    typ: "zoom",
    datum: tag(6),
    startZeit: "18:00",
    endZeit: "19:30",
    beschreibung: "Zoom-Call mit Jonas und Anna",
  },
  {
    id: "e-5",
    titel: "Hausarbeit BWL",
    typ: "abgabe",
    datum: tag(8),
    startZeit: "23:59",
    endZeit: "23:59",
    beschreibung: "Abgabe Hausarbeit Marktanalyse",
  },
  {
    id: "e-6",
    titel: "Vorlesung Statistik",
    typ: "vorlesung",
    datum: tag(11),
    startZeit: "08:30",
    endZeit: "10:00",
    ort: "Hörsaal A-001",
  },
  {
    id: "e-7",
    titel: "Geburtstag Anna",
    typ: "privat",
    datum: tag(13),
    startZeit: "19:00",
    endZeit: "23:00",
    ort: "Café Schwarzwald",
  },
  {
    id: "e-8",
    titel: "Sprechstunde Prof. Schmidt",
    typ: "vorlesung",
    datum: tag(15),
    startZeit: "14:00",
    endZeit: "15:00",
    ort: "Raum B-202",
  },
  {
    id: "e-9",
    titel: "Praxisprojekt Webentwicklung",
    typ: "abgabe",
    datum: tag(20),
    startZeit: "23:59",
    endZeit: "23:59",
    beschreibung: "Landing Page abgeben",
  },
  {
    id: "e-10",
    titel: "Zoom: Karriere-Talk",
    typ: "zoom",
    datum: tag(22),
    startZeit: "17:00",
    endZeit: "18:30",
    beschreibung: "Talk zu Berufseinstieg in der Wirtschaftsinformatik",
  },
];

export function kursById(id: string): Kurs | undefined {
  return kurse.find((k) => k.id === id);
}

export function aufgabenByKurs(kursId: string): Aufgabe[] {
  return aufgaben.filter((a) => a.kursId === kursId);
}

export function materialienByKurs(kursId: string): Material[] {
  return materialien.filter((m) => m.kursId === kursId);
}

export function ankuendigungenByKurs(kursId: string): Ankuendigung[] {
  return ankuendigungen.filter((a) => a.kursId === kursId);
}

export function ungelesenGesamt(): number {
  return chats.reduce((sum, c) => sum + c.partner.ungelesen, 0);
}
