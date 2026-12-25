import { OPEN_DECISIONS, OVERVIEW_SUMMARY, TIMELINE_PHASES } from "./overview";
import { AOW_VARIANT_COMPARE, DIVE_SCHOOLS, GAM_HOMESTAYS, KRI_HOMESTAYS, MISOOL_BOAT_INFO } from "./raja-ampat";
import { JUNGLE_EXTRA_1WEEK, JUNGLE_MAIN_COMPARISON, JUNGLE_SCENARIOS } from "./jungle";
import { GEAR_AND_BAGGAGE, HOLIDAY_CALENDAR, INSURANCE_AUDIT, PARK_FEES_DETAILS, PRE_TRIP_CHECKLIST } from "./practical";
import { ARCHIVE_SECTIONS } from "./archive";
import { RA_FLIGHT_TABLES } from "./flights-raja-ampat";
import { JUNGLE_FLIGHT_DESTS } from "./flights-jungle";
import type { FlightItem } from "./types";

function compactFlight(f: FlightItem): string {
  const transfer = f.single ? "1 ticket" : "SELF-TRANSFER";
  const ret = f.retShort ? ` / terug ${f.retShort}` : "";
  return `- € ${f.price} | ${f.dateLabel} | ${f.airline} | ${f.routeShort}${ret} | ${f.durLabel} (${f.stops} stop) | ${transfer} | ${f.bagLabel}${f.pick ? " [AANRADER]" : ""}`;
}

/**
 * Compiles a clean, compact, EUR-only Dutch digest of all travel research
 * so Gemini 2.5 Flash can answer questions accurately with full context.
 */
export function buildTravelResearchContext(currentPath?: string): string {
  const sections: string[] = [];

  sections.push(`# HUIDIGE PAGINA\n${currentPath || "/esmee"}`);

  sections.push(
    [
      "# HUIDIG PLAN & TIJDLIJN (2027)",
      OVERVIEW_SUMMARY.headline,
      OVERVIEW_SUMMARY.subline,
      ...TIMELINE_PHASES.map(
        (ph) =>
          `- ${ph.period} (${ph.statusLabel}): ${ph.title}. Jesse: ${ph.jesse}. Esmee: ${ph.esmee}. Schoonvader: ${ph.vader}. ${ph.summary}${ph.note ? " Let op: " + ph.note : ""}`
      ),
    ].join("\n")
  );

  sections.push(
    [
      "# OPEN KEUZES & AANBEVELINGEN",
      ...OPEN_DECISIONS.map(
        (d) => `- [${d.priority}] ${d.title}: ${d.currentState} Advies: ${d.recommendation} (zie ${d.href})`
      ),
    ].join("\n")
  );

  sections.push(
    [
      "# HEENREIS & DUIKSCHOLEN (AOW)",
      "Variant 4 feb vs 7 feb:",
      ...AOW_VARIANT_COMPARE.rows.map((r) => `- ${r[0]}: 7 feb = ${r[1]} | 4 feb = ${r[2]}`),
      "",
      "9 duikscholen:",
      ...DIVE_SCHOOLS.map(
        (s) =>
          `- ${s.name} (${s.location}, ${s.agency}): ${s.costCourseAndStay} | ${s.bedType} | ${s.availability}${s.caveat ? " | Let op: " + s.caveat : ""}`
      ),
    ].join("\n")
  );

  sections.push(
    [
      "# RAJA AMPAT: KRI, ZUID-GAM (INDOS) & MISOOL-BOOT",
      "Kri homestays:",
      ...KRI_HOMESTAYS.map(
        (h) =>
          `- ${h.name} [${h.verdict}]: ${h.pricePerNight2p}, badkamer: ${h.bathroom}, duiken: ${h.diving}, beschikbaar: ${h.availability}. + ${h.pros.join("; ")} - ${h.cons.join("; ")}`
      ),
      "",
      "Gam homestays (Indos gekozen 18–20 feb):",
      ...GAM_HOMESTAYS.map(
        (h) =>
          `- ${h.name} [${h.verdict}]: ${h.pricePerNight2p}, badkamer: ${h.bathroom}, duiken: ${h.diving}, beschikbaar: ${h.availability}. + ${h.pros.join("; ")} - ${h.cons.join("; ")}`
      ),
      "",
      `10-daagse Misool-boot (${MISOOL_BOAT_INFO.period}):`,
      ...MISOOL_BOAT_INFO.highlights.map((x) => `- ${x}`),
      ...MISOOL_BOAT_INFO.checksBeforeBoarding.map((x) => `- Check: ${x}`),
    ].join("\n")
  );

  sections.push(
    [
      "# JUNGLE (4–11 MRT) + ESMEE +2 WEKEN LOW-BUDGET (~11–25 MRT)",
      "Vergelijking 4 hoofdopties (" + JUNGLE_MAIN_COMPARISON.headers.slice(1).join(" | ") + "):",
      ...JUNGLE_MAIN_COMPARISON.rows.map((r) => `- ${r[0]}: KL=${r[1]} | Sumatra=${r[2]} | Borneo=${r[3]} | Thailand=${r[4]}`),
      "",
      "6 routescenario's:",
      ...JUNGLE_SCENARIOS.map(
        (sc) =>
          `- Scenario ${sc.code} (${sc.title}): ${sc.summary} Esmee budget: ${sc.dailyBudgetEsmee}, extra vlucht: ${sc.extraFlightEsmee}, visum: ${sc.visaSummary}. Plus: ${sc.pros.join("; ")}. Let op: ${sc.cons.join("; ")}. Stops: ${sc.stops.map((st) => `${st.title} (${st.days})`).join(" → ")}`
      ),
      "",
      "3 extra 1-week alternatieven:",
      ...JUNGLE_EXTRA_1WEEK.map((x) => `- ${x.name}: ${x.cost1w}, ${x.flight}. ${x.note}`),
    ].join("\n")
  );

  sections.push(
    [
      "# VLUCHTEN AMSTERDAM ⇄ SORONG (retour bijgewerkt 25 dec 2026; heenvluchten 22 dec 2026; losse terug 12 dec 2026)",
      ...RA_FLIGHT_TABLES.flatMap((t) => [
        `## ${t.title}`,
        ...t.rows.map(compactFlight),
      ]),
    ].join("\n")
  );

  sections.push(
    [
      "# VLUCHTEN JUNGLE (strikt gescheiden: SOQ → ... en ... → AMS)",
      ...JUNGLE_FLIGHT_DESTS.flatMap((d) => [
        `## ${d.label} (${d.checkedDate})`,
        d.summaryNote,
        ...d.tables.flatMap((t) => [`### ${t.title}`, ...t.rows.map(compactFlight)]),
      ]),
    ].join("\n")
  );

  sections.push(
    [
      "# PRAKTISCH, VISUM, FEESTDAGEN & VERZEKERING",
      "Feestdagen 2027:",
      ...HOLIDAY_CALENDAR.map((h) => `- ${h.date} ${h.name} (${h.where}): ${h.impact}`),
      "Parkgelden:",
      ...PARK_FEES_DETAILS.map((p) => `- ${p.name}: ${p.amount}, ${p.validity}. ${p.note}`),
      "Verzekeringen (FBTO-audit):",
      ...INSURANCE_AUDIT.findings.map((f) => `- ${f.topic}: ${f.detail}`),
      "Duikspullen & bagage:",
      ...GEAR_AND_BAGGAGE.map((g) => `- ${g.label}: ${g.text}`),
      "Checklist vóór vertrek:",
      ...PRE_TRIP_CHECKLIST.map((c) => `- ${c}`),
    ].join("\n")
  );

  sections.push(
    [
      "# [ARCHIEF — NIET MEER HUIDIG PLAN]",
      ...ARCHIVE_SECTIONS.map(
        (a) =>
          `- [${a.date}] ${a.title} (waarom archief: ${a.whyArchived}): ${a.summary} ${a.highlights.map((h) => `${h.label}=${h.value}`).join(", ")}.`
      ),
    ].join("\n")
  );

  return sections.join("\n\n");
}
