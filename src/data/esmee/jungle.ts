import type { JungleScenario, LngLat } from "./types";
import raw from "./jungle-points-raw.json";

interface RawPoint {
  id: string;
  name: string;
  coords: LngLat;
}

interface RawStop {
  id: string;
  place: string;
  role: "start" | "samen" | "jij" | "vriendin" | "opt";
  num: string;
  when: string;
  badge: string;
  title: string;
  acts: string[];
  budget: string;
}

interface RawScenario {
  id: string;
  title: string;
  short: string;
  lead: string;
  color: string;
  soqFlight: string;
  amsFlight: string;
  extraHop: string;
  dailyBudget: string;
  visa: string;
  stops: RawStop[];
  edges: { from: string; to: string; style: "flight" | "land" | "opt"; color: string }[];
}

const rawTyped = raw as {
  points: Record<string, RawPoint>;
  scenarios: Record<string, RawScenario>;
};

export const JUNGLE_POINTS: Record<string, RawPoint> = {
  ...rawTyped.points,
  hkt: { id: "hkt", name: "Phuket (HKT)", coords: { lat: 8.113, lng: 98.316 } },
  khaosok: { id: "khaosok", name: "Khao Sok & Cheow Lan-meer", coords: { lat: 8.916, lng: 98.53 } },
  krabi: { id: "krabi", name: "Krabi / Ao Nang", coords: { lat: 8.086, lng: 98.906 } },
  lanta: { id: "lanta", name: "Koh Lanta", coords: { lat: 7.61, lng: 99.04 } },
  bkk: { id: "bkk", name: "Bangkok (BKK)", coords: { lat: 13.756, lng: 100.501 } },
};

function mapRole(r: RawStop["role"]): "start" | "samen" | "jesse" | "esmee" | "opt" {
  if (r === "jij") return "jesse";
  if (r === "vriendin") return "esmee";
  return r;
}

function adaptScenario(
  code: string,
  tabLabel: string,
  flightTab: "kl" | "sumatra" | "borneo",
  rs: RawScenario,
  recommended: boolean,
  pros: string[],
  cons: string[]
): JungleScenario {
  return {
    id: rs.id,
    code,
    tabLabel,
    title: rs.title,
    subtitle: rs.short,
    flightTab,
    recommended,
    visaSummary: rs.visa,
    dailyBudgetEsmee: rs.dailyBudget,
    extraFlightEsmee: rs.extraHop,
    eidWarning: "Suikerfeest / Eid valt rond 9–10 mrt 2027: boek vervoer en lodges op tijd.",
    summary: rs.lead,
    pros,
    cons,
    stops: rs.stops.map((st) => ({
      id: st.id,
      pointKey: st.place,
      title: st.title,
      who: mapRole(st.role),
      whoLabel: st.badge,
      days: st.when,
      budget: st.budget,
      activities: st.acts,
    })),
    routes: rs.edges.map((e) => ({
      from: e.from,
      to: e.to,
      style: e.style,
      color: e.color,
    })),
  };
}

const S4_THAILAND: JungleScenario = {
  id: "s4",
  code: "4",
  tabLabel: "4 · Thailand (Khao Sok)",
  title: "Zuid-Thailand: Khao Sok + Andaman-eilanden",
  subtitle: "Droogste weer · drijvende bungalows · goedkoop voor Esmee",
  flightTab: "thailand",
  visaSummary: "30 dagen gratis visumvrij + gratis TDAC (online binnen 72u vóór aankomst).",
  dailyBudgetEsmee: "€ 28 – € 42 / dag",
  extraFlightEsmee: "€ 0 (boot/bus/nachttrein) of € 25–€ 45 naar BKK",
  eidWarning: "Geen grote Eid-drukte in Zuid-Thailand! Mijd wel Noord-Thailand (Chiang Mai) in maart i.v.m. burning season/rook.",
  summary:
    "Eind feb – maart is het droog topseizoen in Zuid-Thailand (ca. 33–35°C overdag, veel zon). Oeroud regenwoud met kalksteenkliffen en drijvende bungalows op het Cheow Lan-meer. Voor Esmee ideaal door goedkope hostels, geweldig streetfood en simpele bus-/bootverbindingen.",
  pros: [
    "Beste en droogste weer van alle 4 opties in maart",
    "Drijvende bungalows op Cheow Lan-meer (2d/1n pakket ca. € 65–€ 85 p.p. basis)",
    "Zeer makkelijk en veilig voor Esmee solo (bus/boot naar Krabi & Koh Lanta)",
    "30 dagen visumvrij (NL-paspoort) + gratis TDAC; geen Eid-spits in de boeddhistische regio's",
  ],
  cons: [
    "Geen wilde orang-oetans (wel gibbons, neushoornvogels, apen & grotten)",
    "Maart is warm (33–35°C) — bamboehutten zonder airco worden warm 's nachts",
    "Noord-Thailand (Chiang Mai/Pai) afgeraden in maart door smog/burning season",
    "Vluchten op 4 & 11 mrt moeten nog live her-gecheckt worden (zie tab Thailand)",
  ],
  stops: [
    {
      id: "s4-soq",
      pointKey: "soq",
      title: "Sorong (SOQ) — Einde Misool-boot",
      who: "start",
      whoLabel: "Vertrek",
      days: "Do 4 mrt",
      budget: "Vlucht los (indicatie € 284 – € 420)",
      activities: ["Naar Phuket (HKT), Krabi (KBV) of Bangkok (BKK)", "Let op 18–24u niet-vliegen na laatste duik"],
    },
    {
      id: "s4-khao",
      pointKey: "khaosok",
      title: "Khao Sok National Park & Cheow Lan-meer",
      who: "samen",
      whoLabel: "Week samen",
      days: "5 – 9 mrt (3–4 nachten)",
      budget: "€ 65 – € 150 p.p. (2d/1n meerpakket)",
      activities: ["Overnachten in drijvende raft-bungalow op Cheow Lan-meer", "Kajakken, kalksteengrotten & junglewandelingen", "Ochtendsafari per longtailboot (gibbons, vogels)"],
    },
    {
      id: "s4-krabi",
      pointKey: "krabi",
      title: "Krabi / Ao Nang (afscheid Jesse)",
      who: "samen",
      whoLabel: "Samen / split",
      days: "9 – 11 mrt (2 nachten)",
      budget: "€ 30 – € 45 / dag",
      activities: ["Railay Beach, rotsklimmen of viewpoints", "Jesse vliegt vanaf Phuket (HKT) of Bangkok (BKK) terug naar AMS"],
    },
    {
      id: "s4-lanta",
      pointKey: "lanta",
      title: "Koh Lanta (Esmee solo)",
      who: "esmee",
      whoLabel: "Esmee +2 wkn",
      days: "11 – 18 mrt (ca. 1 week)",
      budget: "€ 28 – € 40 / dag",
      activities: ["Ontspannen eiland, scooter, goedkope bungalows & streetfood", "Optioneel snorkelen bij Koh Rok of rustige baaien"],
    },
    {
      id: "s4-bkk",
      pointKey: "bkk",
      title: "Bangkok (via nachttrein of vlucht)",
      who: "esmee",
      whoLabel: "Esmee + terugreis",
      days: "19 – 25 mrt",
      budget: "€ 30 – € 42 / dag",
      activities: ["Nachttrein of goedkope vlucht naar Bangkok", "Cultuur, streetfood en rechtstreeks BKK → AMS (indicatie Air India € 260)"],
    },
  ],
  routes: [
    { from: "soq", to: "hkt", style: "flight", color: "#16A34A" },
    { from: "hkt", to: "khaosok", style: "land", color: "#0E7490" },
    { from: "khaosok", to: "krabi", style: "land", color: "#0E7490" },
    { from: "krabi", to: "lanta", style: "land", color: "#EA580C" },
    { from: "lanta", to: "bkk", style: "opt", color: "#D97706" },
  ],
};

export const JUNGLE_SCENARIOS: JungleScenario[] = [
  adaptScenario(
    "3",
    "3 · KL + Taman Negara",
    "kl",
    rawTyped.scenarios.s3,
    true,
    [
      "Goedkoopste en snelste vluchten (SOQ→KUL € 328 · KUL→AMS € 324 op 1 ticket, 20–25 kg)",
      "90 dagen gratis visumvrij in Maleisië (geen e-VOA verlenging nodig voor Esmee!)",
      "Oeroud regenwoud (~130 mln jr), hiken, hangbruggen & nachtwandelingen",
      "Esmee reist voor € 0 extra vlucht via Penang / Perhentian (open in mrt!) terug naar KUL",
    ],
    [
      "Geen wilde orang-oetans (die leven alleen op Sumatra en Borneo)",
      "Let op Suikerfeest / Eid rond 9–10 mrt: bussen & treinen vroeg boeken",
    ]
  ),
  adaptScenario(
    "1B",
    "1B · Sumatra + Maleisië",
    "sumatra",
    rawTyped.scenarios.s1b,
    false,
    [
      "Wilde Sumatraanse orang-oetans lopend in de echte jungle + rivier-tubing",
      "Hop KNO → PEN/KUL (€ 20–€ 40) verdient zich vaak terug op het ticket KUL → AMS",
      "Omzeilt e-VOA verlenging voor Esmee (90 dgn gratis Maleisië)",
    ],
    [
      "Alleen ochtendvluchten SOQ→KNO komen dezelfde dag aan (krap met 09:00-ferry)",
      "Twee verschillende landen = iets meer regelwerk (MDAC Maleisië)",
    ]
  ),
  adaptScenario(
    "1A",
    "1A · Sumatra Overland",
    "sumatra",
    rawTyped.scenarios.s1a,
    false,
    [
      "Laagste dagbudget van alle opties (€ 25–€ 35 / dag)",
      "Wilde orang-oetans in Bukit Lawang + Berastagi-vulkaan + Lake Toba voor Esmee",
      "€ 0 extra vlucht nodig voor Esmee",
    ],
    [
      "Indonesië >30 dagen = e-VOA verlenging nodig (ca. € 25)",
      "KNO → AMS duurder & langzamer dan KUL → AMS (€ 441 – € 547)",
    ]
  ),
  adaptScenario(
    "2A",
    "2A · Borneo Overland",
    "borneo",
    rawTyped.scenarios.s2a,
    false,
    [
      "Hoogste wildlife-dichtheid: orang-oetans, dwergolifanten, neusapen & krokodillen",
      "90 dagen gratis visumvrij in Maleisië (geen verlenging)",
      "Esmee kan overland door Sabah (Kundasang / Mt Kinabalu / Tip of Borneo)",
    ],
    [
      "Veel wildlife vanaf rivierbootjes (na 10 dagen Misool-boot minder echt wandelen)",
      "Duurste dagbudget (€ 35–€ 55/dag + safaripakket) en langere vluchten via SDK",
    ]
  ),
  adaptScenario(
    "2B",
    "2B · Borneo + Kuching/KL",
    "borneo",
    rawTyped.scenarios.s2b,
    false,
    [
      "Combineert Sabah-wildlife met goedkoper Schiereiland Maleisië of Bako NP (Kuching)",
      "90 dagen gratis visumvrij",
    ],
    [
      "Extra AirAsia-hop nodig (€ 20–€ 55) en 1,5 dag reizen vanaf Sorong",
    ]
  ),
  S4_THAILAND,
];

export const JUNGLE_MAIN_COMPARISON = {
  headers: ["Criterium", "Maleisië (KUL + Taman Negara)", "Sumatra (Bukit Lawang)", "Borneo / Sabah (Sepilok + Kinabatangan)", "Zuid-Thailand (Khao Sok)"],
  rows: [
    ["Heen: SOQ → … (do 4 mrt)", "€ 285 – € 328 (20–23 kg, haalt ferry)", "€ 344 – € 416 (ochtend krap!)", "€ 377 – € 428 (SDK 13:30 € 400)", "Indicatie € 284 – € 420 (live check)"],
    ["Terug: … → AMS (~11 mrt)", "€ 324 – € 333 (1 ticket, 16–18u!)", "€ 441 – € 547 (BT+TK / GA)", "€ 403 – € 469 (vanaf BKI)", "Indicatie € 260 – € 380 (live check)"],
    ["Extra vlucht Esmee (+2 wkn)", "€ 0 (bus/trein/boot)", "€ 0 overland · € 20–€ 40 hop PEN/KUL", "€ 0 overland · € 20–€ 55 hop KCH/KUL", "€ 0 (bus/boot) · € 25–€ 45 naar BKK"],
    ["Dagbudget Esmee (ex. vlucht)", "€ 28 – € 42 / dag", "€ 25 – € 40 / dag (laagst)", "€ 35 – € 55 / dag (+ pakket)", "€ 28 – € 42 / dag"],
    ["Wilde orang-oetans?", "Nee", "Ja (lopend in het bos!)", "Ja (opvang + vanaf boot)", "Nee (gibbons, apen, vogels)"],
    ["Type jungle na Misool-boot", "Oeroud bos, hiken, hangbruggen", "Steil regenwoud lopen + tubing", "Grotendeels rivierbootjes", "Kalksteen-meer, drijvende hutten & hike"],
    ["Weer begin maart", "Redelijk / wisselend", "Warme regenbuien, goed begaanbaar", "Einde regentijd, buien", "Best (droog & zonnig, 33–35°C)"],
    ["Visum NL-paspoort", "€ 0 (90 dgn gratis + MDAC)", "e-VOA verlengen >30 dgn (ca. € 25)", "€ 0 (90 dgn gratis + MDAC)", "€ 0 (30 dgn gratis + TDAC)"],
    ["Feestdag-impact (9–10 mrt)", "Eid: bussen/lodges vroeg boeken", "Eid: drukte in Noord-Sumatra", "Eid: drukte in Maleisië", "Geen Eid-spits (mijd wel noorden/rook)"],
  ],
};

export const JUNGLE_EXTRA_1WEEK = [
  {
    name: "Noord-Sulawesi (Manado: Tangkoko + Minahasa)",
    flight: "Directe vlucht SOQ → MDC (1u45, € 70–€ 120)",
    cost1w: "€ 290 – € 470 p.p. (ex. vlucht AMS)",
    note: "Snelste optie vanuit Sorong! Spookdiertjes, zwarte makaken, vulkanen en fijnere lodges. Wel minder bekend voor 2 wkn low-budget solo.",
  },
  {
    name: "Klasow Valley / Malagufuk (West-Papoea)",
    flight: "Geen extra vlucht (1,5u 4WD + 3–4 km lopen vanaf Sorong)",
    cost1w: "€ 515 – € 730 p.p. (ex. vlucht AMS)",
    note: "Puur laagland-regenwoud & paradijsvogels (4 soorten). Zeer basic, modderig, en daarna alsnog terug naar Sorong.",
  },
  {
    name: "Ambon + Seram (Manusela NP & Ora)",
    flight: "Directe vlucht SOQ → AMQ (1u15, € 60–€ 100)",
    cost1w: "€ 310 – € 450 p.p. (ex. vlucht AMS)",
    note: "Goed weer begin maart, kalksteenkliffen en papegaaien. Logistiek wat beperkter voor Esmee's soloverlenging.",
  },
];
