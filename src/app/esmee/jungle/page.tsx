"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EsmeeMap } from "@/components/esmee/EsmeeMap";
import { EsmeeRegionBreak } from "@/components/esmee/EsmeeShell";
import { FlightExplorer } from "@/components/esmee/FlightExplorer";
import { DetailGate } from "@/components/esmee/DetailLevelContext";
import {
  JUNGLE_EXTRA_1WEEK,
  JUNGLE_MAIN_COMPARISON,
  JUNGLE_POINTS,
  JUNGLE_SCENARIOS,
} from "@/data/esmee/jungle";
import { JUNGLE_FLIGHT_DESTS } from "@/data/esmee/flights-jungle";
import type { MapPin, MapRoute } from "@/data/esmee/types";

export default function JunglePage() {
  const [scenarioId, setScenarioId] = useState<string>("s3");
  const [activeStopId, setActiveStopId] = useState<string | null>(null);
  const [autoFollow, setAutoFollow] = useState<boolean>(true);
  const [focusSeq, setFocusSeq] = useState<number>(0);
  const [flightTab, setFlightTab] = useState<"kl" | "sumatra" | "borneo" | "thailand">("kl");

  const stopsWrapRef = useRef<HTMLDivElement | null>(null);
  const stopCardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const scenario = JUNGLE_SCENARIOS.find((s) => s.id === scenarioId) ?? JUNGLE_SCENARIOS[0];
  const activeFlightConfig = JUNGLE_FLIGHT_DESTS.find((d) => d.key === flightTab) ?? JUNGLE_FLIGHT_DESTS[0];
  const activeStop = scenario.stops.find((s) => s.id === activeStopId) ?? null;

  const { pins, routes } = useMemo(() => {
    const pMap = new Map<string, MapPin>();
    scenario.stops.forEach((st, idx) => {
      const pt = JUNGLE_POINTS[st.pointKey];
      if (!pt) return;
      pMap.set(st.pointKey, {
        id: st.pointKey,
        label: st.title,
        shortLabel: `${idx + 1}. ${pt.name.split(" ")[0]}`,
        coords: pt.coords,
        group: st.who,
        badge: st.whoLabel,
        subtitle: `${st.days} · ${st.budget}`,
        description: st.activities.join(" · "),
      });
    });
    // Keep the info bar synced with the exact active stop when a location (like KUL) is visited twice
    if (activeStop && pMap.has(activeStop.pointKey)) {
      const existing = pMap.get(activeStop.pointKey)!;
      pMap.set(activeStop.pointKey, {
        ...existing,
        label: activeStop.title,
        badge: activeStop.whoLabel,
        subtitle: `${activeStop.days} · ${activeStop.budget}`,
        description: activeStop.activities.join(" · "),
      });
    }
    const rList: MapRoute[] = scenario.routes.map((rt) => ({
      from: rt.from,
      to: rt.to,
      style: rt.style === "land" ? "solid" : "dashed",
      color: rt.color,
      width: rt.style === "land" ? 3 : 2.5,
    }));
    return { pins: Array.from(pMap.values()), routes: rList };
  }, [scenario, activeStop]);

  // Scrollytelling: follow the visible stop card and smoothly fly/zoom the sticky map along
  useEffect(() => {
    if (!autoFollow) return;
    let rafId = 0;

    const updateActiveFromScroll = () => {
      const wrap = stopsWrapRef.current;
      if (!wrap) return;
      const wrapRect = wrap.getBoundingClientRect();
      const vh = window.innerHeight;

      // Above the stops list: show full route overview
      if (wrapRect.top > vh * 0.55) {
        setActiveStopId((prev) => (prev === null ? prev : null));
        return;
      }

      // Past the stops list: keep the last visible stop or leave steady
      if (wrapRect.bottom < 100) return;

      const targetY = vh * 0.36;
      let chosenId: string | null = null;
      let bestDist = Infinity;

      for (const st of scenario.stops) {
        const el = stopCardRefs.current[st.id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= targetY && rect.bottom >= targetY) {
          chosenId = st.id;
          break;
        }
        const center = (rect.top + rect.bottom) / 2;
        const dist = Math.abs(center - targetY);
        if (dist < bestDist) {
          bestDist = dist;
          chosenId = st.id;
        }
      }

      if (chosenId) {
        setActiveStopId((prev) => (prev === chosenId ? prev : chosenId));
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveFromScroll();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [autoFollow, scenario]);

  const handleSelectScenario = (id: string) => {
    setScenarioId(id);
    setActiveStopId(null);
    setAutoFollow(true);
    setFocusSeq((n) => n + 1);
    const found = JUNGLE_SCENARIOS.find((s) => s.id === id);
    if (found) setFlightTab(found.flightTab);
  };

  const handleMapPinSelect = useCallback(
    (pinId: string) => {
      const matching = scenario.stops.find((s) => s.pointKey === pinId);
      if (!matching) return;
      setActiveStopId(matching.id);
      setFocusSeq((n) => n + 1);
      const el = stopCardRefs.current[matching.id];
      if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    },
    [scenario.stops]
  );

  const handleResetOverview = useCallback(() => {
    setActiveStopId(null);
    setFocusSeq((n) => n + 1);
  }, []);

  return (
    <>
      <section className="esmee-summary-box">
        <span className="esmee-pill mark">Open keuze · 4–11 mrt samen + ~11–25 mrt Esmee</span>
        <h1>Jungle-keuze (1 week) + 2 weken Esmee low-budget</h1>
        <p className="esmee-lead">
          <strong>Eerlijke aanbeveling:</strong> Kies <strong>Maleisië (KUL + Taman Negara)</strong> voor de goedkoopste &amp; snelste vluchten (SOQ→KUL € 328, KUL→AMS € 324 op 1 ticket) en <strong>90 dagen gratis visumvrij</strong> voor Esmee. Wil je per se <strong>wilde orang-oetans lopend in het bos</strong>? Kies dan <strong>Sumatra (Bukit Lawang, 1B)</strong> en laat Esmee doorhoppen naar Penang/KL (€ 20–€ 40). Wil je het <strong>droogste weer</strong>? Kies <strong>Zuid-Thailand (Khao Sok)</strong>.
        </p>

        <div className="esmee-stats">
          <div className="esmee-stat">
            <div className="esmee-stat-lbl">Voordeligst vliegen</div>
            <div className="esmee-stat-val">KL / Maleisië</div>
          </div>
          <div className="esmee-stat">
            <div className="esmee-stat-lbl">Beste loop-jungle</div>
            <div className="esmee-stat-val">Sumatra</div>
          </div>
          <div className="esmee-stat">
            <div className="esmee-stat-lbl">Droogste weer mrt</div>
            <div className="esmee-stat-val">Zuid-Thailand</div>
          </div>
          <div className="esmee-stat">
            <div className="esmee-stat-lbl">Laagste dagbudget</div>
            <div className="esmee-stat-val">€ 25–€ 40</div>
          </div>
        </div>
      </section>

      {/* Interactieve scenariokaart */}
      <section>
        <div className="esmee-section-head">
          <div>
            <h2>Interactieve route- &amp; scenariokaart (6 opties)</h2>
            <p className="esmee-muted">Blauw/groen = week samen · oranje = Esmee +2 weken solo · stippellijn = vlucht / optioneel.</p>
          </div>
        </div>

        <div className="esmee-tabs" style={{ marginBottom: "12px" }}>
          {JUNGLE_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              className={`esmee-btn esmee-btn-sm ${sc.id === scenario.id ? "esmee-btn-main" : ""}`}
              onClick={() => handleSelectScenario(sc.id)}
            >
              {sc.tabLabel}{sc.recommended ? " ★" : ""}
            </button>
          ))}
        </div>

        <div className="esmee-card-soft" style={{ marginBottom: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
            <div>
              <h3 style={{ fontSize: "20px" }}>{scenario.title}</h3>
              <p className="esmee-muted" style={{ fontSize: "14px" }}>{scenario.subtitle}</p>
            </div>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              <span className="esmee-pill green">Esmee: {scenario.dailyBudgetEsmee}</span>
              <span className="esmee-pill blue">Extra vlucht: {scenario.extraFlightEsmee}</span>
            </div>
          </div>
          <p style={{ fontSize: "14.5px" }}>{scenario.summary}</p>
          <div className="esmee-alert amber" style={{ fontSize: "13px" }}>
            <strong>Visum &amp; feestdagen:</strong>
            <span>{scenario.visaSummary} — {scenario.eidWarning}</span>
          </div>
        </div>

        <div className="jungle-scrolly-grid">
          <div className="jungle-map-sticky">
            <EsmeeMap
              pins={pins}
              routes={routes}
              selectedId={activeStop?.pointKey ?? null}
              onSelect={handleMapPinSelect}
              height={520}
              title={`Scenario ${scenario.code}`}
              autoZoomOnSelect={true}
              focusZoom={8.6}
              focusSeq={focusSeq}
              onResetZoom={handleResetOverview}
            />
          </div>

          <div ref={stopsWrapRef}>
            <div className="jungle-controls-row">
              <button
                type="button"
                className={`esmee-btn esmee-btn-sm ${autoFollow ? "esmee-btn-mark" : ""}`}
                onClick={() => setAutoFollow((v) => !v)}
              >
                Kaart volgt scroll: {autoFollow ? "Aan" : "Uit"}
              </button>
              <button
                type="button"
                className="esmee-btn esmee-btn-sm"
                onClick={handleResetOverview}
              >
                Hele route tonen
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {scenario.stops.map((st, idx) => {
                const isActive = activeStopId === st.id;
                const pillCls =
                  st.who === "samen" ? "blue" : st.who === "esmee" ? "mark" : st.who === "opt" ? "amber" : "quiet";
                return (
                  <button
                    key={st.id}
                    ref={(el) => {
                      stopCardRefs.current[st.id] = el;
                    }}
                    type="button"
                    onClick={() => {
                      setActiveStopId(st.id);
                      setFocusSeq((n) => n + 1);
                    }}
                    className={`jungle-stop-card ${isActive ? "is-active" : ""}`}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                      <strong style={{ fontFamily: "var(--display)", fontSize: "15.5px" }}>
                        {idx + 1}. {st.title}
                      </strong>
                      <span className={`esmee-pill ${pillCls}`} style={{ fontSize: "11px" }}>{st.whoLabel}</span>
                    </div>
                    <div className="esmee-muted" style={{ fontSize: "12.5px", marginTop: "2px" }}>
                      {st.days} · {st.budget}
                    </div>
                    <DetailGate min={2}>
                      <ul style={{ margin: "6px 0 0", paddingLeft: "18px", fontSize: "13px" }}>
                        {st.activities.map((act, i) => <li key={i}>{act}</li>)}
                      </ul>
                    </DetailGate>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <DetailGate min={2}>
          <div className="esmee-grid-2" style={{ marginTop: "14px" }}>
            <div className="esmee-alert green">
              <strong>Pluspunten scenario {scenario.code}</strong>
              <ul style={{ margin: "4px 0 0", paddingLeft: "18px", fontSize: "13.5px" }}>
                {scenario.pros.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
            <div className="esmee-alert red">
              <strong>Aandachtspunten scenario {scenario.code}</strong>
              <ul style={{ margin: "4px 0 0", paddingLeft: "18px", fontSize: "13.5px" }}>
                {scenario.cons.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
          </div>
        </DetailGate>
      </section>

      <EsmeeRegionBreak />

      {/* Vergelijkingstabel 4 hoofdopties */}
      <DetailGate min={2}>
        <section>
          <div className="esmee-section-head">
            <div>
              <h2>Alle 4 hoofdopties eerlijk naast elkaar</h2>
              <p className="esmee-muted">Heen- en terugvluchten staan overal strikt los van elkaar (niet opgeteld).</p>
            </div>
          </div>
          <div className="esmee-table-wrap">
            <table className="esmee-table">
              <thead>
                <tr>
                  {JUNGLE_MAIN_COMPARISON.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {JUNGLE_MAIN_COMPARISON.rows.map((row, idx) => (
                  <tr key={idx}>
                    <td><strong>{row[0]}</strong></td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td>{row[3]}</td>
                    <td>{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </DetailGate>

      {/* Extra 1-week opties */}
      <DetailGate min={3}>
        <section>
          <div className="esmee-section-head">
            <div>
              <h2>3 extra 1-week alternatieven vanaf Sorong</h2>
              <p className="esmee-muted">Uit het 1-week overzicht van 16 dec 2026 (vooral minder handig voor Esmee&apos;s +2 weken budgetverlenging).</p>
            </div>
          </div>
          <div className="esmee-grid-3">
            {JUNGLE_EXTRA_1WEEK.map((ex) => (
              <div key={ex.name} className="esmee-card-soft" style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <h3 style={{ fontSize: "16.5px" }}>{ex.name}</h3>
                <span className="esmee-pill blue" style={{ alignSelf: "flex-start" }}>{ex.cost1w}</span>
                <span className="esmee-muted" style={{ fontSize: "13px" }}>{ex.flight}</span>
                <p style={{ fontSize: "13.5px" }}>{ex.note}</p>
              </div>
            ))}
          </div>
        </section>
      </DetailGate>

      <EsmeeRegionBreak flip />

      {/* Vluchten per bestemming (strikt gescheiden tabellen) */}
      <section>
        <div className="esmee-section-head">
          <div>
            <h2>Vluchten per junglebestemming (kosten strikt gescheiden)</h2>
            <p className="esmee-muted">SOQ → bestemming (4 mrt) en bestemming → AMS (10–13 mrt) staan altijd los van elkaar.</p>
          </div>
        </div>

        <div className="esmee-tabs" style={{ marginBottom: "14px" }}>
          {JUNGLE_FLIGHT_DESTS.map((d) => (
            <button
              key={d.key}
              type="button"
              className={`esmee-btn esmee-btn-sm ${flightTab === d.key ? "esmee-btn-main" : ""}`}
              onClick={() => setFlightTab(d.key)}
            >
              {d.label} ({d.tables.reduce((a, t) => a + t.rows.length, 0)})
            </button>
          ))}
        </div>

        <div className="esmee-alert" style={{ marginBottom: "14px" }}>
          <strong>{activeFlightConfig.headline} · Peildatum: {activeFlightConfig.checkedDate}</strong>
          <span>{activeFlightConfig.summaryNote}</span>
        </div>

        <FlightExplorer
          picks={activeFlightConfig.picks}
          tables={activeFlightConfig.tables}
        />
      </section>
    </>
  );
}
