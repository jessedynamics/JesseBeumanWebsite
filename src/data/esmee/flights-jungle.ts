import type { FlightItem, FlightPickCard, FlightTableConfig } from "./types";
import sumatraRaw from "./flights-sumatra-data.json";
import borneoRaw from "./flights-borneo-data.json";
import klRaw from "./flights-kl-data.json";

const sumData = sumatraRaw as { soq_kno: FlightItem[]; kno_ams: FlightItem[] };
const borData = borneoRaw as { soq_bor: FlightItem[]; bor_ams: FlightItem[] };
const klData = klRaw as { soq_kul: FlightItem[]; kul_ams: FlightItem[] };

// Thailand (uitgebreide opties gebaseerd op peildata 3 & 16 dec 2026 + directe live zoeklinks voor 4 & 11 mrt 2027)
const TH_OUT: FlightItem[] = [
  {
    id: "th-soq-hkt-garuda",
    pick: true,
    badge: "Indicatie 3 dec · 1 ticket optie",
    badgeTone: "amber",
    dateLabel: "Do 4 mrt → HKT",
    depDate: "2027-03-04",
    airline: "Garuda Indonesia (via DPS / CGK)",
    single: true,
    transferType: "single",
    routeShort: "SOQ → DPS/CGK → HKT/BKK",
    timesShort: "ca. 20–30u (incl. nacht CGK)",
    durLabel: "± 24u",
    durMin: 1440,
    stops: 2,
    bagLabel: "2×23 kg (Garuda indicatie)",
    bagKg: 23,
    price: 420,
    priceNote: "Indicatie p.p. (3 dec 2026: € 840 voor 2 p. op 1 ticket)",
    platforms: ["Indicatie 3 dec", "Live check nodig voor 4 mrt"],
    notes: [
      "Gebaseerd op het eerdere onderzoek (3 dec 2026, Kiwi): voor 2 personen € 840 samen (€ 420 p.p.) als 1 ticket via Bali + nacht Jakarta.",
      "Let op: in maart 2027 moet je voor 4 mrt 2027 even live doorklikken via Google Flights of Trip.com voor de actuele prijs.",
      "Khao Sok ligt op ca. 2,5u rijden van Phuket Airport (HKT) of ca. 1,5u van Surat Thani (URT).",
    ],
    links: [
      {
        label: "Google Flights SOQ→HKT (4 mrt)",
        url: "https://www.google.com/travel/flights?curr=EUR&hl=nl&q=Flights%20from%20SOQ%20to%20HKT%20on%202027-03-04%20one%20way",
        primary: true,
      },
      {
        label: "Trip.com SOQ→HKT (4 mrt)",
        url: "https://www.trip.com/flights/showfarefirst?dcity=soq&acity=hkt&ddate=2027-03-04&triptype=ow&class=y&quantity=1&curr=EUR&locale=en-XX",
      },
      {
        label: "Skyscanner SOQ→HKT (4 mrt)",
        url: "https://www.skyscanner.nl/transport/vluchten/soq/hkt/270304/?adultsv2=1&cabinclass=economy&rtn=0",
      },
    ],
    outLeg: {
      title: "Indicatieve route: Sorong → Phuket (HKT)",
      summary: "Meerdere stops via Jakarta/Bali + Bangkok/Singapore (geen directe vlucht)",
      arrival: "Do 4 / vr 5 mrt 2027 (controleer live tijden)",
      duration: "17–30u",
      steps: [
        {
          kind: "leg",
          dep: "ca. 08:15 / 13:30",
          arr: "middag",
          dur: "3–4u",
          from: "SOQ Sorong",
          to: "DPS Bali of CGK Jakarta",
          airline: "Garuda Indonesia",
          fn: "GA683 / GA687 (live check)",
          bag: "23 kg ruim",
          cab: "7 kg cabin",
        },
        {
          kind: "layover",
          dur: "variabel",
          layKind: "normal",
          text: "Jakarta (CGK) / Bali (DPS) — bij 1 ticket doorgelabeld; controleer eventuele nachtoverstap.",
        },
        {
          kind: "leg",
          dep: "ochtend",
          arr: "+1",
          dur: "ca. 4u",
          from: "CGK / DPS / SIN / BKK",
          to: "HKT Phuket",
          airline: "Garuda / partner (live check)",
          fn: "check live",
          bag: "20–23 kg ruim",
          cab: "7 kg cabin",
        },
      ],
    },
  },
  {
    id: "th-soq-hkt-budget",
    badge: "Indicatie 3 & 16 dec · goedkoopst",
    badgeTone: "blue",
    dateLabel: "Do 4 mrt → HKT",
    depDate: "2027-03-04",
    airline: "Lion / TransNusa + Scoot / AirAsia",
    single: false,
    transferType: "self",
    routeShort: "SOQ → CGK/MDC → SIN/KUL → HKT",
    timesShort: "ca. 18–28u (self-transfer)",
    durLabel: "± 22u",
    durMin: 1320,
    stops: 2,
    bagLabel: "10–20 kg (check per leg)",
    bagKg: 10,
    price: 284,
    priceNote: "Indicatie p.p. (3 dec: € 568 voor 2 p. incl. nacht SIN; 16 dec: € 260–€ 320 p.p.)",
    platforms: ["Indicatie 3 & 16 dec", "Live check nodig voor 4 mrt"],
    notes: [
      "Gebaseerd op het eerdere onderzoek (3 dec: € 284 p.p. met self-transfer in Manado + nacht Singapore; 16 dec: € 260–€ 320 p.p.).",
      "Let op bagage: bij Lion Air zit maar 10 kg gratis ruimbagage; Scoot en AirAsia rekenen ruimbagage apart bij het laagste tarief.",
      "Alternatief vliegveld: Bangkok (BKK/DMK) of Krabi (KBV) — soms sneller/goedkoper te combineren met Khao Sok.",
    ],
    links: [
      {
        label: "Google Flights SOQ→BKK (4 mrt)",
        url: "https://www.google.com/travel/flights?curr=EUR&hl=nl&q=Flights%20from%20SOQ%20to%20BKK%20on%202027-03-04%20one%20way",
        primary: true,
      },
      {
        label: "Google Flights SOQ→KBV (4 mrt)",
        url: "https://www.google.com/travel/flights?curr=EUR&hl=nl&q=Flights%20from%20SOQ%20to%20KBV%20on%202027-03-04%20one%20way",
      },
      {
        label: "Trip.com SOQ→HKT (4 mrt)",
        url: "https://www.trip.com/flights/showfarefirst?dcity=soq&acity=hkt&ddate=2027-03-04&triptype=ow&class=y&quantity=1&curr=EUR&locale=en-XX",
      },
    ],
    outLeg: {
      title: "Indicatieve budgetroute: Sorong → Phuket / Krabi",
      summary: "2 stops (MDC/CGK + SIN/KUL) · losse tickets (self-transfer)",
      arrival: "Vr 5 mrt 2027 (indicatie)",
      duration: "18–28u",
      steps: [
        {
          kind: "leg",
          dep: "ochtend/middag",
          arr: "—",
          dur: "2–4u",
          from: "SOQ Sorong",
          to: "MDC Manado of CGK Jakarta",
          airline: "Lion Air / TransNusa",
          fn: "check live",
          bag: "10 kg ruim (Lion)",
          cab: "7 kg cabin",
        },
        {
          kind: "layover",
          dur: "ruime buffer",
          layKind: "self",
          text: "Self-transfer (Manado/Jakarta en/of Singapore/KL): bagage ophalen en opnieuw inchecken.",
        },
        {
          kind: "leg",
          dep: "—",
          arr: "+1",
          dur: "1u30–2u30",
          from: "SIN Singapore of KUL Kuala Lumpur",
          to: "HKT Phuket / KBV Krabi",
          airline: "Scoot / AirAsia",
          fn: "check live",
          bag: "0–20 kg (bijboeken)",
          cab: "7–10 kg cabin",
        },
      ],
    },
  },
];

const TH_BACK: FlightItem[] = [
  {
    id: "th-bkk-ams-ai",
    pick: true,
    badge: "Indicatie 3 dec · 1 ticket",
    badgeTone: "green",
    dateLabel: "Do 11 mrt → AMS",
    depDate: "2027-03-11",
    airline: "Air India (via Delhi)",
    single: true,
    transferType: "single",
    routeShort: "BKK → DEL → AMS",
    timesShort: "ca. 16–20u (1 ticket)",
    durLabel: "± 18u",
    durMin: 1080,
    stops: 1,
    bagLabel: "1 koffer (check live)",
    bagKg: 20,
    price: 260,
    priceNote: "Indicatie p.p. (3 dec 2026: € 520 voor 2 p. op ma 8 mrt)",
    platforms: ["Indicatie 3 dec", "Live check nodig voor 11 mrt"],
    notes: [
      "Scherpste prijs uit het 3 december-onderzoek: € 260 p.p. (€ 520 voor 2) vanaf Bangkok (BKK) op 1 ticket via Delhi.",
      "Let op: controleer of India airside-transit zonder visum geldt bij dit exacte ticket en check de prijs voor 11 mrt / 25 mrt live.",
      "Vanaf Khao Sok/Krabi neem je een goedkope binnenlandse vlucht of nachttrein naar Bangkok (~€ 25–€ 45).",
    ],
    links: [
      {
        label: "Google Flights BKK→AMS (11 mrt)",
        url: "https://www.google.com/travel/flights?curr=EUR&hl=nl&q=Flights%20from%20BKK%20to%20AMS%20on%202027-03-11%20one%20way",
        primary: true,
      },
      {
        label: "Trip.com BKK→AMS (11 mrt)",
        url: "https://www.trip.com/flights/showfarefirst?dcity=bkk&acity=ams&ddate=2027-03-11&triptype=ow&class=y&quantity=1&curr=EUR&locale=en-XX",
      },
      {
        label: "Skyscanner HKT→AMS (11 mrt)",
        url: "https://www.skyscanner.nl/transport/vluchten/hkt/ams/270311/?adultsv2=1&cabinclass=economy&rtn=0",
      },
    ],
    outLeg: {
      title: "Indicatieve terugvlucht: Bangkok (BKK) → Amsterdam",
      summary: "1 stop (DEL) · 1 ticket doorgelabeld (controleer India-transit)",
      arrival: "Do 11 / vr 12 mrt 2027 (live check)",
      duration: "ca. 16–20u",
      steps: [
        {
          kind: "leg",
          dep: "check live",
          arr: "check live",
          dur: "ca. 4u 30m",
          from: "BKK Bangkok",
          to: "DEL Delhi",
          airline: "Air India",
          fn: "check live",
          bag: "check kg (meestal 23 kg)",
          cab: "7 kg cabin",
        },
        {
          kind: "layover",
          dur: "3–6u",
          layKind: "warn",
          text: "Delhi (DEL) — controleer airside-transit / eventueel e-Transit visa vóór boeken.",
        },
        {
          kind: "leg",
          dep: "check live",
          arr: "check live",
          dur: "ca. 9u 30m",
          from: "DEL Delhi",
          to: "AMS Amsterdam Schiphol",
          airline: "Air India",
          fn: "check live",
          bag: "doorgelabeld",
          cab: "7 kg cabin",
        },
      ],
    },
  },
  {
    id: "th-hkt-ams-check",
    badge: "Direct vanaf Phuket",
    badgeTone: "blue",
    dateLabel: "10–13 mrt → AMS",
    depDate: "2027-03-11",
    airline: "Qatar / Etihad / Oman / Emirates (live check)",
    single: true,
    transferType: "single",
    routeShort: "HKT → DOH/AUH/DXB → AMS",
    timesShort: "ca. 16–20u (1 ticket)",
    durLabel: "± 18u",
    durMin: 1080,
    stops: 1,
    bagLabel: "20–25 kg (live check)",
    bagKg: 23,
    price: 380,
    priceNote: "Richtprijs (nog niet live op 20–21 dec gecheckt)",
    platforms: ["Live check aanbevolen"],
    notes: [
      "Geen losse vlucht naar Bangkok nodig als je rechtstreeks vanaf Phuket (HKT) terugvliegt.",
      "Ideaal voor jou op 11 mrt zodat je niet helemaal naar Bangkok hoeft te reizen na Khao Sok/Krabi.",
    ],
    links: [
      {
        label: "Google Flights HKT→AMS (11 mrt)",
        url: "https://www.google.com/travel/flights?curr=EUR&hl=nl&q=Flights%20from%20HKT%20to%20AMS%20on%202027-03-11%20one%20way",
        primary: true,
      },
      {
        label: "Trip.com HKT→AMS (11 mrt)",
        url: "https://www.trip.com/flights/showfarefirst?dcity=hkt&acity=ams&ddate=2027-03-11&triptype=ow&class=y&quantity=1&curr=EUR&locale=en-XX",
      },
      {
        label: "Google Flights BKK→AMS (25 mrt Esmee)",
        url: "https://www.google.com/travel/flights?curr=EUR&hl=nl&q=Flights%20from%20BKK%20to%20AMS%20on%202027-03-25%20one%20way",
      },
    ],
    outLeg: {
      title: "Live check: Phuket (HKT) → Amsterdam",
      summary: "1 stop via Midden-Oosten · 1 ticket",
      arrival: "Do 11 / vr 12 mrt 2027",
      duration: "ca. 16–20u",
      steps: [
        {
          kind: "leg",
          dep: "check live",
          arr: "check live",
          dur: "ca. 7u",
          from: "HKT Phuket",
          to: "DOH / AUH / DXB",
          airline: "Qatar / Etihad / Emirates",
          fn: "check live",
          bag: "20–25 kg ruim",
          cab: "7 kg cabin",
        },
        {
          kind: "layover",
          dur: "2–4u",
          layKind: "normal",
          text: "Normale overstap op 1 ticket, bagage doorgelabeld naar Schiphol.",
        },
        {
          kind: "leg",
          dep: "check live",
          arr: "check live",
          dur: "ca. 7u",
          from: "DOH / AUH / DXB",
          to: "AMS Amsterdam Schiphol",
          airline: "Qatar / Etihad / Emirates",
          fn: "check live",
          bag: "doorgelabeld",
          cab: "7 kg cabin",
        },
      ],
    },
  },
];

export interface JungleFlightDestConfig {
  key: "kl" | "sumatra" | "borneo" | "thailand";
  label: string;
  headline: string;
  checkedDate: string;
  summaryNote: string;
  picks: FlightPickCard[];
  tables: FlightTableConfig[];
}

export const JUNGLE_FLIGHT_DESTS: JungleFlightDestConfig[] = [
  {
    key: "kl",
    label: "Maleisië (KUL)",
    headline: "Sorong → Kuala Lumpur (KUL) & KUL → Amsterdam",
    checkedDate: "21 dec 2026 (live)",
    summaryNote: "Voordeligste én snelste optie van alle vier. Terugvluchten KUL → AMS zijn allemaal 1 ticket doorgelabeld in 16–18 uur.",
    picks: [
      { tableKey: "soq_kul", flightId: "sk-gamh", tag: "Heen · Haalt 09:00 ferry", title: "Garuda + Malaysia (20 kg)", meta: "Do 4 mrt 13:30 → 22:15 (zelfde dag)", price: 328 },
      { tableKey: "soq_kul", flightId: "sk-ga-aa-am", tag: "Heen · Goedkoopst", title: "Garuda + AirAsia (23 kg)", meta: "Self-transfer DPS · aankomst +1", price: 285 },
      { tableKey: "kul_ams", flightId: "ka-qr", tag: "Terug · 1 ticket 25 kg", title: "Qatar Airways (17u05)", meta: "Do 11 mrt · doorgelabeld", price: 324 },
      { tableKey: "kul_ams", flightId: "ka-ey", tag: "Terug · Snelste 1-stop", title: "Etihad Airways (16u00)", meta: "Do 11 mrt · 25 kg bagage", price: 328 },
    ],
    tables: [
      {
        key: "soq_kul",
        title: "1. Sorong → Kuala Lumpur (do 4 mrt 2027)",
        subtitle: "Losse enkele reizen (kosten strikt gescheiden van terugvlucht).",
        directionLabel: "SOQ → KUL",
        rows: klData.soq_kul,
      },
      {
        key: "kul_ams",
        title: "2. Kuala Lumpur → Amsterdam (10–13 mrt 2027)",
        subtitle: "Alle topopties zijn 1 ticket doorgelabeld, 20–25 kg ruimbagage.",
        directionLabel: "KUL → AMS",
        rows: klData.kul_ams,
      },
    ],
  },
  {
    key: "sumatra",
    label: "Sumatra (KNO)",
    headline: "Sorong → Medan (KNO) & Medan → Amsterdam",
    checkedDate: "20 dec 2026 (live)",
    summaryNote: "Alleen ochtendvluchten komen dezelfde dag aan (let op 09:00-ferry Waisai!). Terugvlucht via KUL is soms goedkoper voor Esmee.",
    picks: [
      { tableKey: "soq_kno", flightId: "sk-ga-0815", tag: "Heen · Zelfde dag (23 kg)", title: "Garuda Indonesia", meta: "Do 4 mrt 08:15 → 18:10 (let op ferry)", price: 416 },
      { tableKey: "soq_kno", flightId: "sk-jt-1530", tag: "Heen · Goedkoopst", title: "Lion Air (10 kg)", meta: "Do 4 mrt 15:30 · nacht Jakarta", price: 344 },
      { tableKey: "kno_ams", flightId: "ka-bt-tk-11", tag: "Terug · Do 11 mrt", title: "Batik + Turkish (20/23 kg)", meta: "Self-transfer KUL · vr/za € 441", price: 456 },
      { tableKey: "kno_ams", flightId: "ka-ga-12", tag: "Terug · Vr 12 mrt 2×23 kg", title: "Garuda 1-stop", meta: "CGK re-check · stabiel comfort", price: 547 },
    ],
    tables: [
      {
        key: "soq_kno",
        title: "1. Sorong → Medan (do 4 mrt 2027)",
        subtitle: "Losse enkele reizen (kosten strikt gescheiden van terugvlucht).",
        directionLabel: "SOQ → KNO",
        rows: sumData.soq_kno,
      },
      {
        key: "kno_ams",
        title: "2. Medan → Amsterdam (10–13 mrt 2027)",
        subtitle: "Vergelijk ook KNO→PEN/KUL hop voor Esmee (+ terug via KUL).",
        directionLabel: "KNO → AMS",
        rows: sumData.kno_ams,
      },
    ],
  },
  {
    key: "borneo",
    label: "Borneo (BKI / SDK)",
    headline: "Sorong → Borneo (BKI/SDK) & Borneo → Amsterdam",
    checkedDate: "20 dec 2026 (live)",
    summaryNote: "Heen voor Sepilok/Kinabatangan: SDK (13:30 haalt 09:00-ferry). Terug: BKI is 4–8 uur sneller én € 40–€ 140 goedkoper dan SDK.",
    picks: [
      { tableKey: "soq_bor", flightId: "sb-sdk-gamh", tag: "Heen SDK · Haalt 09:00 ferry", title: "Garuda + Malaysia (20 kg)", meta: "Do 4 mrt 13:30 → vr 5 mrt 11:25", price: 400 },
      { tableKey: "soq_bor", flightId: "sb-bki-gamh-am", tag: "Heen BKI · 1 ticket zelfde dag", title: "Garuda + Malaysia (2 koffers)", meta: "Do 4 mrt 08:15 → 22:50", price: 428 },
      { tableKey: "bor_ams", flightId: "ba-bki-cz", tag: "Terug BKI · Beste 1-stop", title: "China Southern (23 kg)", meta: "Do 11 mrt · doorgelabeld", price: 469 },
      { tableKey: "bor_ams", flightId: "ba-bki-mhqr", tag: "Terug BKI · Snelste 2-stop", title: "Malaysia + Qatar (20 kg)", meta: "Do 11 mrt 05:20 → 20:20", price: 403 },
    ],
    tables: [
      {
        key: "soq_bor",
        title: "1. Sorong → Borneo (BKI / SDK, do 4 mrt 2027)",
        subtitle: "Losse enkele reizen — filter op Kota Kinabalu (BKI) of Sandakan (SDK).",
        directionLabel: "SOQ → Borneo",
        rows: borData.soq_bor,
        extraFilter: {
          label: "Luchthaven",
          field: "airport",
          options: [
            { value: "SDK", label: "Sandakan (SDK)" },
            { value: "BKI", label: "Kota Kinabalu (BKI)" },
          ],
        },
      },
      {
        key: "bor_ams",
        title: "2. Borneo (BKI / SDK) → Amsterdam (10–13 mrt 2027)",
        subtitle: "Losse enkele reizen — BKI is doorgaans veel sneller & goedkoper dan SDK.",
        directionLabel: "Borneo → AMS",
        rows: borData.bor_ams,
        extraFilter: {
          label: "Luchthaven",
          field: "airport",
          options: [
            { value: "BKI", label: "Kota Kinabalu (BKI)" },
            { value: "SDK", label: "Sandakan (SDK)" },
          ],
        },
      },
    ],
  },
  {
    key: "thailand",
    label: "Thailand (HKT / BKK)",
    headline: "Sorong → Phuket/Bangkok & Thailand → Amsterdam",
    checkedDate: "Indicatie 3 & 16 dec 2026 (live checklinks toegevoegd)",
    summaryNote: "Droogste weer van alle vier de opties! Let op: 20–21 dec zijn alleen KUL/KNO/BKI/SDK live her-gecheckt; klik de directe zoeklinks open voor exacte dagprijzen van 4 & 11 mrt 2027.",
    picks: [
      { tableKey: "soq_th", flightId: "th-soq-hkt-garuda", tag: "Heen · Indicatie 1 ticket", title: "Garuda naar HKT/BKK", meta: "Peildatum 3 dec (€ 840 / 2 p.)", price: 420 },
      { tableKey: "soq_th", flightId: "th-soq-hkt-budget", tag: "Heen · Budget indicatie", title: "Lion/TransNusa + Scoot/AA", meta: "Peildatum 3 & 16 dec · self-transfer", price: 284 },
      { tableKey: "th_ams", flightId: "th-bkk-ams-ai", tag: "Terug · Indicatie BKK", title: "Air India (via Delhi)", meta: "Peildatum 3 dec (€ 520 / 2 p.)", price: 260 },
      { tableKey: "th_ams", flightId: "th-hkt-ams-check", tag: "Terug · Richtprijs HKT", title: "Midden-Oosten 1-stop", meta: "Direct vanaf Phuket · live check", price: 380 },
    ],
    tables: [
      {
        key: "soq_th",
        title: "1. Sorong → Thailand (HKT / BKK / KBV, ca. 4 mrt 2027)",
        subtitle: "Indicaties op basis van 3 & 16 dec 2026 + directe zoeklinks voor live tarieven.",
        directionLabel: "SOQ → Thailand",
        rows: TH_OUT,
      },
      {
        key: "th_ams",
        title: "2. Thailand (BKK / HKT) → Amsterdam (ca. 11 mrt 2027)",
        subtitle: "Indicaties op basis van 3 dec 2026 + directe zoeklinks (ook voor Esmee 25 mrt).",
        directionLabel: "Thailand → AMS",
        rows: TH_BACK,
      },
    ],
  },
];
