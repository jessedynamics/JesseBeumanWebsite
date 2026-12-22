import type { FlightItem, FlightPickCard, FlightTableConfig } from "./types";
import raw from "./flights-raja-ampat-data.json";

const data = raw as {
  retour: FlightItem[];
  heen: FlightItem[];
  terug: FlightItem[];
};

export const RA_FLIGHT_PICKS: FlightPickCard[] = [
  {
    tableKey: "retour",
    flightId: "rt-tk-4-12",
    tag: "Retour · Goedkoopst 1 ticket",
    title: "Turkish + Garuda (20 kg)",
    meta: "Do 4 feb – vr 12 mrt · 36 dgn (let op: e-VOA)",
    price: 1135,
  },
  {
    tableKey: "retour",
    flightId: "rt-ga-4-12",
    tag: "Retour · Beste comfort 2×23 kg",
    title: "Garuda / KLM (1 ticket)",
    meta: "Do 4 feb – vr 12 mrt · 9 mrt € 1.197",
    price: 1200,
  },
  {
    tableKey: "retour",
    flightId: "rt-ga-3-5",
    tag: "Retour · Binnen 30 dgn e-VOA",
    title: "Garuda / KLM (2×23 kg)",
    meta: "Wo 3 feb – vr 5 mrt · geen verlenging",
    price: 1248,
  },
  {
    tableKey: "heen",
    flightId: "out-ga-wed3",
    tag: "Enkele heenreis · 1 ticket",
    title: "Garuda / KLM (2×23 kg)",
    meta: "Wo 3 feb 20:25 → vr 5 feb 06:20 · do 4 feb € 792",
    price: 768,
  },
];

export const RA_FLIGHT_TABLES: FlightTableConfig[] = [
  {
    key: "retour",
    title: "1. Retourvluchten (AMS ⇄ SOQ)",
    subtitle: "Gecontroleerd op 12 dec 2026 · 1 volwassene · alle vluchten zijn volledige retourtjes op 1 boeking.",
    directionLabel: "Retour",
    rows: data.retour,
    extraFilter: {
      label: "Filter",
      field: "win",
      options: [
        { value: "B", label: "Waisai 7 feb" },
        { value: "A", label: "Waisai 4 feb" },
      ],
    },
  },
  {
    key: "heen",
    title: "2. Losse heenvluchten (AMS → SOQ)",
    subtitle: "Relevant als je terugvliegt vanaf je junglebestemming (bijv. KUL, KNO, BKI of HKT) in plaats van Sorong.",
    directionLabel: "Heenreis",
    rows: data.heen,
    extraFilter: {
      label: "Aankomst Waisai",
      field: "win",
      options: [
        { value: "B", label: "Zo 7 feb" },
        { value: "A", label: "Do 4 feb" },
      ],
    },
  },
  {
    key: "terug",
    title: "3. Losse terugvluchten (SOQ → AMS)",
    subtitle: "Gecontroleerd voor 4–12 mrt 2027. Alleen zinvol als je niet naar een junglebestemming doorvliegt.",
    directionLabel: "Terugreis",
    rows: data.terug,
  },
];

export const RA_FLIGHT_ALERTS = [
  {
    tone: "blue" as const,
    title: "Enkele reis vs. retour (cruciaal door de jungle-keuze)",
    text: "Vlieg je na de Misool-boot (3 mrt) door naar Sumatra, Borneo, Maleisië of Thailand? Dan heb je een losse heenvlucht AMS → SOQ nodig (€ 597 – € 792) en vlieg je terug vanaf de junglebestemming (bijv. KUL → AMS € 324). Een retour AMS ⇄ SOQ (€ 1.135 – € 1.248) loont vooral als je vanuit Sorong naar huis vliegt.",
  },
  {
    tone: "amber" as const,
    title: "Let op: 10 kg Lion Air & e-VOA >30 dagen",
    text: "Lion Air geeft slechts 10 kg ruimbagage gratis (Garuda/KLM 2×23 kg). Verblijf je langer dan 30 dagen in Indonesië (bijv. vertrek 4 feb en Indonesië uit op 4 mrt = precies 29–30 dgn; blijf je langer in Indonesië zoals Sumatra, dan verlengen), houd dan rekening met ca. € 25 e-VOA verlenging.",
  },
  {
    tone: "red" as const,
    title: "Waarschuwing Kiwi-links & Nyepi (ma 8 mrt 2027)",
    text: "Oude Kiwi /u/ links tonen de prijs van het aanmaakmoment; controleer de echte prijs pas vlak voor betalen. Op ma 8 mrt 2027 is Bali (DPS) 24 uur volledig dicht i.v.m. Nyepi —routes via Jakarta (CGK) hebben daar geen last van.",
  },
];
