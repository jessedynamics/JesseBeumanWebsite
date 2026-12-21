export type DetailLevel = 1 | 2 | 3 | 4;

export interface LngLat {
  lng: number;
  lat: number;
}

export interface FlightLink {
  label: string;
  url: string;
  primary?: boolean;
}

export interface FlightStepLeg {
  kind: "leg";
  dep: string;
  arr: string;
  dur: string;
  from: string;
  to: string;
  airline: string;
  fn: string;
  bag: string;
  cab: string;
}

export interface FlightStepLayover {
  kind: "layover";
  dur: string;
  layKind: "normal" | "self" | "warn";
  text: string;
}

export type FlightStep = FlightStepLeg | FlightStepLayover;

export interface FlightLegGroup {
  title: string;
  summary: string;
  arrival: string;
  duration: string;
  steps: FlightStep[];
}

export interface FlightItem {
  id: string;
  pick?: boolean;
  badge?: string;
  badgeTone?: "green" | "blue" | "amber" | "red" | "gray";
  dateLabel: string;
  depDate: string;
  depTimeSort?: string;
  airport?: string;
  airline: string;
  single: boolean;
  transferType: "single" | "self" | "mix" | "recheck";
  routeShort: string;
  retShort?: string;
  timesShort: string;
  durLabel: string;
  durMin: number;
  stops: number;
  bagLabel: string;
  bagKg: number;
  price: number;
  priceNote?: string;
  platforms: string[];
  notes: string[];
  links: FlightLink[];
  outLeg: FlightLegGroup;
  retLeg?: FlightLegGroup;
  meta?: {
    voaOk?: boolean;
    earlyRet?: boolean;
    ferryOk?: boolean;
    sameDay?: boolean;
    win?: string;
    timeBand?: string;
    retDate?: string;
  };
}

export interface FlightPickCard {
  tableKey: string;
  flightId: string;
  tag: string;
  title: string;
  meta: string;
  price: number;
}

export interface FlightTableConfig {
  key: string;
  title: string;
  subtitle: string;
  directionLabel: string;
  rows: FlightItem[];
  extraFilter?: {
    label: string;
    options: { value: string; label: string }[];
    field: "airport" | "win" | "depDate";
  };
}

export interface MapPin {
  id: string;
  label: string;
  shortLabel?: string;
  coords: LngLat;
  group: "fixed" | "open" | "samen" | "jesse" | "esmee" | "vader" | "dive" | "opt" | "archive" | "start";
  badge?: string;
  subtitle?: string;
  description?: string;
  details?: string[];
  meta?: string;
  color?: string;
}

export interface MapRoute {
  from: string;
  to: string;
  style: "solid" | "dashed" | "dotted";
  color: string;
  label?: string;
  width?: number;
}

export interface TimelinePhase {
  id: string;
  period: string;
  nights?: string;
  status: "fixed" | "partial" | "open";
  statusLabel: string;
  title: string;
  jesse: string;
  esmee: string;
  vader: string;
  summary: string;
  note?: string;
  href?: string;
}

export interface OpenDecision {
  id: string;
  priority: "hoog" | "midden" | "laag";
  title: string;
  currentState: string;
  recommendation: string;
  href: string;
  hrefLabel: string;
}

export interface DiveSchoolOption {
  name: string;
  location: string;
  agency: string;
  costCourseAndStay: string;
  totalEstimate?: string;
  bedType: string;
  availability: string;
  pick?: boolean;
  caveat?: string;
  url?: string;
}

export interface HomestayOption {
  name: string;
  area: "Kri" | "Zuid-Gam" | "Noord/Centraal-Gam" | "Waisai";
  pricePerNight2p: string;
  bathroom: string;
  diving: string;
  availability: string;
  rating?: string;
  verdict: "aanrader" | "reserve" | "optie" | "afrader";
  pros: string[];
  cons: string[];
  url?: string;
}

export interface JungleStop {
  id: string;
  pointKey: string;
  title: string;
  who: "start" | "samen" | "jesse" | "esmee" | "opt";
  whoLabel: string;
  days: string;
  budget: string;
  activities: string[];
  tip?: string;
}

export interface JungleScenario {
  id: string;
  code: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  flightTab: "kl" | "sumatra" | "borneo" | "thailand";
  recommended?: boolean;
  visaSummary: string;
  dailyBudgetEsmee: string;
  extraFlightEsmee: string;
  eidWarning: string;
  summary: string;
  pros: string[];
  cons: string[];
  stops: JungleStop[];
  routes: { from: string; to: string; style: "flight" | "land" | "opt"; color: string }[];
}

export interface ArchiveSection {
  id: string;
  tab: "raja-ampat" | "sri-lanka" | "jungle-oud" | "misool-los" | "vluchthistorie";
  date: string;
  title: string;
  whyArchived: string;
  summary: string;
  highlights: { label: string; value: string }[];
  details: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}
