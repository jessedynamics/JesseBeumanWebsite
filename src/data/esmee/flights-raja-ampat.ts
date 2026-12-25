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
    flightId: "rt-tkga-4-9",
    tag: "Goedkoopste 1-ticket retour (25 dec)",
    title: "Turkish + Garuda (20 kg · 6 dgn marge)",
    meta: "Do 4 feb – di 9 mrt · Nyepi-vrij via CGK",
    price: 1197,
  },
  {
    tableKey: "retour",
    flightId: "rt-ga-4-9",
    tag: "Beste comfort retour (25 dec)",
    title: "Garuda / KLM (2×23 kg · 1 ticket)",
    meta: "Do 4 feb – di 9 mrt · 25u55 heen / 30u05 terug",
    price: 1234,
  },
  {
    tableKey: "retour",
    flightId: "rt-ga-4-5",
    tag: "≤ 30 dgn e-VOA retour (25 dec)",
    title: "Garuda / KLM (2 dgn marge · 2×23 kg)",
    meta: "Do 4 feb – vr 5 mrt · geen visumverlenging",
    price: 1277,
  },
  {
    tableKey: "retour",
    flightId: "rt-eyjt-4-9",
    tag: "Goedkoopst totaal (self-transfer)",
    title: "Etihad + Lion via Bali (25 / 10 kg)",
    meta: "Do 4 feb – di 9 mrt (€ 1.166 op za 6 mrt)",
    price: 1146,
  },
];

export const RA_FLIGHT_TABLES: FlightTableConfig[] = [
  {
    key: "retour",
    title: "1. Retourvluchten (AMS ⇄ SOQ)",
    subtitle: "Hercontrole 25 dec 2026 · heen do 4 feb (controle wo 3 feb) · terug 5–9 mrt 2027 (2–6 dgn marge na Misool-boot 3 mrt) · Skyscanner, Trip.com & Momondo.",
    directionLabel: "Retour",
    rows: data.retour,
    extraFilter: {
      label: "Marge / visum",
      field: "win",
      options: [
        { value: "voa", label: "≤ 30 dgn e-VOA" },
        { value: "ext", label: "> 30 dgn (verlengen)" },
      ],
    },
  },
  {
    key: "heen",
    title: "2. Losse heenvluchten (AMS → SOQ)",
    subtitle: "Hercontrole 22 dec 2026 · aankomst Scuba Republic do 4 – za 6 feb 2027 (ferry 09:00 & 14:00) · alle 4 platforms live gecheckt.",
    directionLabel: "Heenreis",
    rows: data.heen,
    extraFilter: {
      label: "Aankomst Scuba Rep.",
      field: "win",
      options: [
        { value: "4feb", label: "Do 4 feb" },
        { value: "5feb", label: "Vr 5 feb" },
        { value: "6feb", label: "Za 6 feb" },
      ],
    },
  },
  {
    key: "terug",
    title: "3. Losse terugvluchten (SOQ → AMS)",
    subtitle: "Peildatum 12 dec 2026 · gecontroleerd voor 4–12 mrt 2027. Alleen zinvol als je niet naar een junglebestemming doorvliegt.",
    directionLabel: "Terugreis",
    rows: data.terug,
  },
];

export const RA_FLIGHT_ALERTS = [
  {
    tone: "blue" as const,
    title: "Retour hercontrole 25 dec 2026 (na Misool-boot 3 mrt)",
    text: "Do 4 feb blijft goedkoper dan wo 3 feb (€ 1.277 vs € 1.320 voor vr 5 mrt). Di 9 mrt (6 dgn marge) is het goedkoopst: Turkish + Garuda € 1.197 (20 kg, 1 ticket), Garuda/KLM € 1.234 (2×23 kg, 1 ticket) of Etihad + Lion € 1.146 (self-transfer via Bali).",
  },
  {
    tone: "amber" as const,
    title: "Marge, e-VOA (30 dgn) & 10 kg Lion Air",
    text: "De Misool-boot eindigt wo 3 mrt. Vr 5 mrt (€ 1.277, 2 dgn marge) blijft binnen de 30-dagen e-VOA (bespaart ≈ € 25); zo 7 mrt (€ 1.253) geeft 4 dgn marge en di 9 mrt (€ 1.197–€ 1.234) 6 dgn marge (+1× e-VOA verlengen). Let op: Lion Air geeft slechts 10 kg ruimbagage gratis.",
  },
  {
    tone: "red" as const,
    title: "Nyepi (ma 8 mrt 2027) & do 4 mrt krap",
    text: "Op ma 8 mrt 2027 is Bali (DPS) 24 uur dicht i.v.m. Nyepi. Vermijd de CZ+AK+SJ+JT self-transfer (€ 1.184) die 8 mrt via DPS gaat; Turkish + Garuda (€ 1.354) en Garuda via CGK zijn Nyepi-vrij. Do 4 mrt (€ 1.416) heeft maar 1 dag marge en een 54u30 terugreis.",
  },
];
