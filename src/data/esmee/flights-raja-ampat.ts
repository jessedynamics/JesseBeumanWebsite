import type { FlightItem, FlightPickCard, FlightTableConfig } from "./types";
import raw from "./flights-raja-ampat-data.json";

const data = raw as {
  retour: FlightItem[];
  heen: FlightItem[];
  terug: FlightItem[];
};

export const RA_FLIGHT_PICKS: FlightPickCard[] = [
  {
    tableKey: "heen",
    flightId: "out-ga-thu4",
    tag: "Beste 1-ticket heen (za 6 feb)",
    title: "Garuda / KLM (2×23 kg · 2 stoelen!)",
    meta: "Do 4 feb 20:25 → za 6 feb 06:20 · 09:00 ferry",
    price: 825,
  },
  {
    tableKey: "heen",
    flightId: "out-ga-mon1",
    tag: "Goedkoopste 1-ticket (1-stop)",
    title: "Garuda ma 1 feb (+€ 20 Sorong)",
    meta: "Nonstop GA89 · −€ 85 vs 12 dec · do 4 feb ferry",
    price: 799,
  },
  {
    tableKey: "heen",
    flightId: "out-eyga-tue2",
    tag: "Goedkoopst met 23–25 kg",
    title: "Etihad + Garuda via Bali (self-tr.)",
    meta: "Di 2 feb (€ 592†) / wo 3 feb (€ 597†) · 14:00 ferry",
    price: 592,
  },
  {
    tableKey: "retour",
    flightId: "rt-ga-4-12",
    tag: "Retour · Beste comfort (12 dec)",
    title: "Garuda / KLM (1 ticket, 2×23 kg)",
    meta: "Do 4 feb – vr 12 mrt · 13:30 terug (geen hotel)",
    price: 1200,
  },
];

export const RA_FLIGHT_TABLES: FlightTableConfig[] = [
  {
    key: "retour",
    title: "1. Retourvluchten (AMS ⇄ SOQ)",
    subtitle: "Peildatum 12 dec 2026 · 1 volwassene · alle vluchten zijn volledige retourtjes op 1 boeking.",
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
    title: "Enkele reis (22 dec) vs. retour (12 dec)",
    text: "Losse heenvluchten AMS → SOQ (aankomst Scuba Republic 4–6 feb) kosten nu € 592 – € 910. Vlieg je na de Misool-boot (3 mrt) door naar de jungle? Kies dan een enkele heenreis (Garuda € 799 1-stop / € 825 do 4 feb, of Etihad+Garuda via Bali € 592†). †Controleer bij Trip.com in de laatste stap of ruimbagage écht inbegrepen is (het € 575/€ 580-tarief rekent € 138 extra).",
  },
  {
    tone: "amber" as const,
    title: "Imlek-drukte (5–6 feb) & 10 kg Lion Air",
    text: "Losse binnenlandse GA682 CGK→SOQ steeg op vr 5 & za 6 feb al naar € 631–€ 638. Op do 4 feb zijn er nog maar 2 stoelen bij Trip.com (€ 863) en Kiwi (€ 897) voor Garuda/KLM. Lion Air geeft slechts 10 kg ruimbagage gratis; voor aankomst Scuba Republic za 6 feb moet je landing op za 6 feb ≤ 12:15 zijn.",
  },
  {
    tone: "red" as const,
    title: "Nyepi (ma 8 mrt 2027) & BRU/DUS/EIN",
    text: "Op ma 8 mrt 2027 is Bali (DPS) 24 uur dicht i.v.m. Nyepi (routes via Jakarta CGK hebben geen last). BRU en DUS kloppen AMS niet (1-ticket vanaf € 1.176, middag 15:10) en Eindhoven (EIN) heeft 0 bruikbare vluchten.",
  },
];
