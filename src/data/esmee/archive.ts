import type { ArchiveSection, MapPin, MapRoute } from "./types";

export const ARCHIVE_TABS = [
  { key: "raja-ampat" as const, label: "Eerdere Raja Ampat-plannen" },
  { key: "sri-lanka" as const, label: "Sri Lanka (14 dgn)" },
  { key: "jungle-oud" as const, label: "Oudere Jungle & Australië" },
  { key: "misool-los" as const, label: "Misool op eigen houtje" },
  { key: "vluchthistorie" as const, label: "Vluchthistorie (okt–nov)" },
];

export const ARCHIVE_SECTIONS: ArchiveSection[] = [
  {
    id: "arch-3p-v2",
    tab: "raja-ampat",
    date: "5 nov 2026",
    title: "3-personenplan v2 (manta-focus, 29 jan – 6 mrt)",
    whyArchived: "Vervangen door het huidige plan (jij start op 4/7 feb, Kri t/m 18 feb, Indos 18–20 feb en daarna 10-daagse Misool-boot).",
    summary: "Volledig land-based 3-personenplan gericht op zoveel mogelijk manta-duiken (vader 7 manta-dagen, jij & Esmee 12). Verving Batanta door Gam (Koridek).",
    highlights: [
      { label: "Route", value: "Waisai → Mansuar (Sawandarek) → Gam (Koridek) → Arborek → Kri" },
      { label: "Budget p.p.", value: "Jij € 4.551 · Esmee € 4.354 · Vader € 3.936" },
      { label: "Manta-dagen", value: "Vader 7 (9 duiken) · Jullie 12 (14 duiken)" },
    ],
    details: [
      "'Manta Bay' bestaat niet in Raja Ampat (dat ligt op Nusa Penida/Bali). In Raja Ampat heten de stekken Manta Sandy, Manta Ridge en Blue Magic.",
      "Sinds jan 2024 worden Manta Sandy & Manta Ridge een dag vooraf via een WhatsApp-groep van duikscholen geboekt (max. 20 duikers tegelijk).",
      "Op Arborek heeft geen enkele homestay een eigen badkamer (alle 10 gecontroleerd).",
      "Stay Raja Ampat toonde vaak veel meer vrije kamers dan Booking.com — boek homestays bij voorkeur rechtstreeks via SRA of WhatsApp.",
    ],
  },
  {
    id: "arch-3p-v1",
    tab: "raja-ampat",
    date: "5 nov 2026",
    title: "3-personenplan v1 (Batanta-variant)",
    whyArchived: "Opgevolgd door v2 (manta-focus) en daarna door het huidige plan met Misool-boot.",
    summary: "Eerste 3-personenversie met Olin Dive Center (Waisai), Napoleon Sawandarek (Mansuar), Biryei/Kandipi (Batanta) en Kalabia (Arborek).",
    highlights: [
      { label: "Budget p.p.", value: "Jij € 4.655 · Esmee € 4.231 · Vader € 3.884" },
      { label: "Knelpunt", value: "Biryei had maar 1 bungalow vrij op 19 feb; Koba-koba zat vol" },
    ],
    details: [
      "Napoleon Sawandarek op Mansuar is Adventistisch: op zaterdagen wordt daar niet gedoken.",
      "Vader had overal een eigen badkamer (ensuite).",
    ],
  },
  {
    id: "arch-6w",
    tab: "raja-ampat",
    date: "15 nov 2026",
    title: "6-weken concept (vader sluit laatste 3 weken aan)",
    whyArchived: "Omgedraaid in de definitieve planning: vader gaat nu juist aan het begin mee (29 jan – 20 feb).",
    summary: "Concept waarbij jij en Esmee eerst 3 weken alleen deden (Waisai → Arborek → Gam) en haar vader voor de laatste 2 weken Kri (+ optioneel Bali/Nyepi) aansloot.",
    highlights: [
      { label: "Duikritme vader", value: "2 duiken/dag, 6 dgn/week (±21 duiken totaal)" },
      { label: "Bali-bonus", value: "Ogoh-ogoh parade 7 mrt · Nyepi 8 mrt" },
    ],
    details: [
      "Warahnus ensuite zat toen vol 21–25 feb; Delvin was de fallback.",
      "Dit concept raadde Misool af zonder eigen boottocht.",
    ],
  },
  {
    id: "arch-oct",
    tab: "raja-ampat",
    date: "25–26 okt 2026",
    title: "Oorspronkelijk oktober-draft (v1–v3, solo Waisai + Friwen)",
    whyArchived: "Eerste verkenning van het project; alle prijzen/routes zijn later uitgebreid herzien.",
    summary: "Eerste ontwerp met 91 onderzochte duikstekken op OpenStreetMap, Waisai (Olin) + Friwen (Tarzan Diving) voor jou alleen en daarna Kri → Arborek → Gam → Misool.",
    highlights: [
      { label: "Budget (jij)", value: "€ 4.408 (doel € 5.000)" },
      { label: "Overigen", value: "€ 4.049 p.p." },
    ],
    details: [
      "In deze ronde werd ontdekt dat de publieke Misool-boot niet op donderdagen vaart (alleen ma/di-avond heen, do/vr terug).",
    ],
  },
  {
    id: "arch-father-ret",
    tab: "raja-ampat",
    date: "12 nov 2026",
    title: "Terugreis schoonvader (18–21 feb 2027, via Bali)",
    whyArchived: "Schoonvader blijft nu tot 20 feb op Indos (Gam); nog steeds bruikbaar als referentie voor de route.",
    summary: "Onderzoek voor 1 volwassene zonder self-transfers: SOQ → DPS op Garuda GA687 (€ 153) en 3 nachten Bali → AMS op Thai Airways (€ 487).",
    highlights: [
      { label: "Totaal vluchten", value: "€ 640 (geen self-transfer)" },
      { label: "Alternatieven DPS→AMS", value: "Garuda € 518 · China Airlines € 551 · Turkish € 578 · Emirates € 580" },
    ],
    details: [
      "GA687 (13:30 → 15:35) sluit aan op de 09:00-ferry Waisai → Sorong (veilige variant: dag eerder naar Sorong).",
      "20, 21 en 22 feb naar AMS kostten alle drie € 487.",
    ],
  },
  {
    id: "arch-sri-lanka",
    tab: "sri-lanka",
    date: "3 dec 2026",
    title: "Reisplan Sri Lanka (14 dagen backpack, nul stranddagen)",
    whyArchived: "Geparkeerd op 5 dec 2026 (toen Misool weer in beeld kwam en de huidige focus naar jungle + Esmee low-budget verschoof).",
    summary: "Complete 14-daagse cirkel door droog topseizoen: jungle, nevelwoud, theebergen en olifantensafari. Malariavrij en gratis ETA voor Nederlanders (sinds 25 mei 2026).",
    highlights: [
      { label: "Seizoen", value: "Droog topseizoen (west, zuid & bergen)" },
      { label: "All-in indicatie", value: "€ 1.590 – € 2.245 p.p. (€ 3.180 – € 4.490 samen)" },
      { label: "Visum", value: "ETA € 0 (gratis voor NL)" },
    ],
    details: [
      "Dag 1: Colombo (CMB) → Negombo (bijkomen, SIM, pinnen).",
      "Dag 2–4: Sigiriya / Habarana (Pidurangala € 3–€ 9, safari Hurulu/Minneriya).",
      "Dag 5–7: Knuckles Mountain Range (eco-lodge + trekking € 45–€ 75 p.p.).",
      "Dag 8: Kandy (Tempel van de Tand, voorbereiding trein).",
      "Dag 9–10: Iconische trein Kandy → Ella (Hill Country).",
      "Dag 11: Yala / Udawalawe safari.",
      "Dag 12–13: Sinharaja regenwoud (droogste maanden!).",
      "Dag 14: Galle / terugvlucht CMB → AMS (Gulf Air indicatie € 446 p.p.).",
    ],
    table: {
      headers: ["Onderdeel", "Met privéchauffeur", "Met trein & tuktuk (backpack)"],
      rows: [
        ["Vluchten heen (SOQ→CMB, 3 dec)", "€ 846 voor 2", "€ 846 voor 2"],
        ["Vluchten terug (CMB→AMS, Gulf Air)", "€ 891 voor 2", "€ 891 voor 2"],
        ["Totaal geschat (2 personen)", "ca. € 4.475", "ca. € 3.750"],
      ],
    },
  },
  {
    id: "arch-jungle-2w",
    tab: "jungle-oud",
    date: "3 dec 2026",
    title: "2-weekse jungle-vergelijking (Borneo, Sri Lanka, Thailand)",
    whyArchived: "Gebaseerd op 2 weken samen vanaf 21 feb (voor de keuze voor de 10-daagse Misool-boot).",
    summary: "Kiwi-vergelijking voor 2 personen incl. terugvlucht. Borneo/Sabah was toen de aanrader (€ 4.900 samen; € 3.850 zonder Danum Valley).",
    highlights: [
      { label: "Borneo (Sabah)", value: "ca. € 4.900 samen (Danum/Kinabatangan/Kinabalu)" },
      { label: "Sri Lanka", value: "ca. € 4.475 samen (met trein ca. € 3.750)" },
      { label: "Thailand", value: "ca. € 3.065 samen (Khao Sok, Khao Yai, Kanchanaburi)" },
    ],
    details: [
      "Ook gekeken naar Sarawak (Kuching + Mulu: € 649 heen / € 1.160 terug voor 2) en Kalimantan / Tanjung Puting (€ 628 / € 926 — afgeraden als hoofdoptie).",
      "Borneo Rainforest Lodge (Danum Valley) toonde een tijdelijke sluitingsmelding.",
    ],
  },
  {
    id: "arch-australia",
    tab: "jungle-oud",
    date: "29 nov 2026",
    title: "Australië-verkenning (laatste 2 weken)",
    whyArchived: "Afgevallen omdat Australië te duur is in vergelijking met Azië (zeker voor Esmee's budgetweken).",
    summary: "Onderzoek naar routering Sorong → Bali/Jakarta → Australië (eind feb / begin mrt).",
    highlights: [
      { label: "Beste regio's mrt", value: "ZW West-Australië, Tasmanië, Sydney/Melbourne/GOR, Adelaide + Kangaroo Island" },
      { label: "Te vermijden", value: "Tropisch noorden (regenseizoen, cyclonen, kwallen) & Uluru (extreem heet)" },
    ],
    details: [
      "Visum: gratis eVisitor 651 voor Nederlanders.",
      "Let op strenge biosecurity-controle op duikspullen (volledig droog en schoon!).",
    ],
  },
  {
    id: "arch-misool-diy",
    tab: "misool-los",
    date: "30 nov & 6 dec 2026",
    title: "Misool op eigen houtje: ferry's & homestays (o.a. Wayaplyan)",
    whyArchived: "Vervangen doordat jullie nu de 10-daagse Misool-boottocht doen (21 feb – 3 mrt).",
    summary: "Uitgezocht hoe je zonder boottocht/liveaboard naar Misool komt en waar je slaapt.",
    highlights: [
      { label: "Publieke ferry", value: "Sorong → Yellu Harbour (ma/di-nacht 23:00, 7–10u, terug do/vr)" },
      { label: "Snelboot charter", value: "4–5u privé (ca. € 740 – € 1.480 per boot)" },
      { label: "Wayaplyan 3n/4d (2 p.)", value: "€ 553 basis · € 905–€ 931 (2 tours) · € 1.107 (3 tours)" },
    ],
    details: [
      "Geen rechtstreekse publieke ferry vanuit Waisai — je moet altijd eerst terug naar Pelabuhan Rakyat Sorong.",
      "Drie verblijfsklassen: budget dorpshomestays (Harfat Jaya, WhatsApp-only), middenklasse (Nut Tonton / Wayaplyan) en luxe (Misool Eco Resort).",
      "Yapap/Dapunlol zijn online geliefder dan Harfat Jaya/Binyomat vanwege de kalksteenlagunes en over-water bungalows.",
      "Zwak punt van los verblijf: vrijwel geen volwaardige budget-duikscholen (vooral snorkelen).",
    ],
  },
  {
    id: "arch-flights-hist",
    tab: "vluchthistorie",
    date: "25 okt – 19 nov 2026",
    title: "Prijshistorie heenvluchten Amsterdam → Sorong",
    whyArchived: "Ingehaald door de 5-platform update van 12 dec 2026 (op de pagina Heenreis & AOW).",
    summary: "Prijsontwikkeling sinds eind oktober: Garuda zakte fors in december (van € 929 op 18 nov naar € 768 – € 792 op 12 dec). Frankfurt is op verzoek definitief geschrapt.",
    highlights: [
      { label: "Garuda 1-ticket", value: "Okt € 1.502 (rt) → 18 nov € 929 (ow) → 12 dec € 768 (ow)" },
      { label: "IndiGo + Lion", value: "18 nov € 728 → 19 nov € 753 → 12 dec € 640 – € 647" },
      { label: "Eindhoven (EIN)", value: "0 bruikbare opties (€ 1.432 – € 2.159 via AMS)" },
    ],
    details: [
      "Xiamen Optie A (11 nov, € 727) viel af toen de Kiwi-link bij afrekenen van € 478 naar € 654 sprong.",
      "Les uit alle rondes: Skyscanner en Trip.com houden vaker boekbare voorraad vast dan Kiwi (en Kiwi zit soms € 150–€ 670 hoger op 1-ticket opties).",
    ],
    table: {
      headers: ["Datum check", "Garuda 1-ticket (enkel)", "Goedkoopst self-transfer", "Bijzonderheden"],
      rows: [
        ["31 okt – 1 nov", "€ 943 (via DPS)", "€ 658 (Air India + GA)", "Alleen Kiwi + Google Flights"],
        ["8 – 11 nov", "€ 928 (nacht CGK)", "€ 688 – € 727 (Xiamen)", "FRA geschrapt op 11 nov"],
        ["18 – 19 nov", "€ 891 – € 929", "€ 728 – € 769 (IndiGo+Lion)", "CZ+Citilink+Lion nieuw € 575"],
        ["9 dec (5 platforms)", "€ 762 – € 773", "€ 593 (IndiGo+GA via DPS)", "Grote prijsdaling Garuda!"],
        ["12 dec (actueel)", "€ 768 – € 792", "€ 597 (IndiGo+GA) / € 647 (CZ)", "Retour Garuda € 1.197–€ 1.248"],
      ],
    },
  },
];

export const SRI_LANKA_PINS: MapPin[] = [
  { id: "sl-cmb", label: "Colombo / Negombo", shortLabel: "Colombo", coords: { lat: 7.208, lng: 79.835 }, group: "start", subtitle: "Dag 1 (aankomst)" },
  { id: "sl-sig", label: "Sigiriya / Habarana", shortLabel: "Sigiriya", coords: { lat: 7.957, lng: 80.76 }, group: "archive", subtitle: "Dag 2–4 · Rots & olifantensafari" },
  { id: "sl-knu", label: "Knuckles Mountain Range", shortLabel: "Knuckles", coords: { lat: 7.45, lng: 80.78 }, group: "archive", subtitle: "Dag 5–7 · Ruig nevelwoud" },
  { id: "sl-kan", label: "Kandy", shortLabel: "Kandy", coords: { lat: 7.29, lng: 80.633 }, group: "archive", subtitle: "Dag 8 · Tempel & treinstation" },
  { id: "sl-ell", label: "Ella (Hill Country)", shortLabel: "Ella", coords: { lat: 6.866, lng: 81.046 }, group: "archive", subtitle: "Dag 9–10 · Theebergen & trein" },
  { id: "sl-yal", label: "Yala / Udawalawe", shortLabel: "Safari", coords: { lat: 6.372, lng: 81.519 }, group: "archive", subtitle: "Dag 11 · Safari" },
  { id: "sl-sin", label: "Sinharaja Regenwoud", shortLabel: "Sinharaja", coords: { lat: 6.405, lng: 80.42 }, group: "archive", subtitle: "Dag 12–13 · Droogste regenwoud" },
  { id: "sl-gal", label: "Galle", shortLabel: "Galle", coords: { lat: 6.032, lng: 80.217 }, group: "archive", subtitle: "Dag 14 · Terug naar CMB" },
];

export const SRI_LANKA_ROUTES: MapRoute[] = [
  { from: "sl-cmb", to: "sl-sig", style: "solid", color: "#6b665c" },
  { from: "sl-sig", to: "sl-knu", style: "solid", color: "#6b665c" },
  { from: "sl-knu", to: "sl-kan", style: "solid", color: "#6b665c" },
  { from: "sl-kan", to: "sl-ell", style: "solid", color: "#2a5db0", label: "Trein" },
  { from: "sl-ell", to: "sl-yal", style: "solid", color: "#6b665c" },
  { from: "sl-yal", to: "sl-sin", style: "solid", color: "#6b665c" },
  { from: "sl-sin", to: "sl-gal", style: "solid", color: "#6b665c" },
  { from: "sl-gal", to: "sl-cmb", style: "dashed", color: "#6b665c" },
];

export const OLD_RA_PINS: MapPin[] = [
  { id: "oa-waisai", label: "Waisai (Olin / Scuba Rep.)", shortLabel: "Waisai", coords: { lat: -0.43, lng: 130.82 }, group: "start" },
  { id: "oa-friwen", label: "Friwen (okt solo-plan)", shortLabel: "Friwen", coords: { lat: -0.471, lng: 130.692 }, group: "archive" },
  { id: "oa-mansuar", label: "Mansuar (Sawandarek — v1/v2)", shortLabel: "Mansuar", coords: { lat: -0.59, lng: 130.599 }, group: "archive" },
  { id: "oa-batanta", label: "Batanta (Biryei — v1)", shortLabel: "Batanta", coords: { lat: -0.82, lng: 130.67 }, group: "archive" },
  { id: "oa-arborek", label: "Arborek (Kalabia — v1/v2/6w)", shortLabel: "Arborek", coords: { lat: -0.565, lng: 130.522 }, group: "archive" },
  { id: "oa-gam", label: "Gam (Koridek — v2)", shortLabel: "Koridek", coords: { lat: -0.505, lng: 130.64 }, group: "archive" },
  { id: "oa-kri", label: "Kri (Warahnus / Delvin)", shortLabel: "Kri", coords: { lat: -0.555, lng: 130.684 }, group: "archive" },
];
