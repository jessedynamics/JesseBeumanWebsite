"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, ExternalLink, Star } from "lucide-react";
import type { FlightItem, FlightLegGroup, FlightPickCard, FlightTableConfig } from "@/data/esmee/types";
import { useDetailLevel } from "./DetailLevelContext";

const FAVS_KEY = "esmee_flight_favs_v1";
const NOTES_KEY = "esmee_flight_notes_v1";

function formatEur(n: number) {
  return "€ " + n.toLocaleString("nl-NL");
}

function SkyLegCard({ legGroup }: { legGroup: FlightLegGroup }) {
  if (!legGroup || !Array.isArray(legGroup.steps)) return null;
  return (
    <div className="sky-card">
      <div className="sky-card-head">
        <span className="sky-card-dir">{legGroup.title}</span>
        <span className="sky-card-sum">{legGroup.summary}</span>
      </div>

      {legGroup.steps.map((step, i) => {
        if (step.kind === "layover") {
          const cls =
            step.layKind === "self"
              ? "sky-layover self"
              : step.layKind === "warn"
                ? "sky-layover warn"
                : "sky-layover";
          const label =
            step.layKind === "self"
              ? "SELF-TRANSFER (bagage ophalen & opnieuw inchecken)"
              : step.layKind === "warn"
                ? "LET OP OVERSTAP"
                : "Normale overstap (doorgelabeld)";
          return (
            <div key={i} className={cls}>
              <span className="sky-layover-dur">{step.dur}</span>
              <span className={`esmee-pill ${step.layKind === "self" ? "red" : step.layKind === "warn" ? "amber" : "blue"}`} style={{ fontSize: "11px" }}>
                {label}
              </span>
              <span>{step.text}</span>
            </div>
          );
        }

        const isLowBag = step.bag.includes("10 kg") || step.bag.includes("0 kg") || step.bag.toLowerCase().includes("handbagage");
        return (
          <div key={i} className="sky-leg">
            <div className="sky-times">
              <div className="sky-t-dep">{step.dep}</div>
              <div className="sky-t-dur">{step.dur}</div>
              <div className="sky-t-arr">{step.arr}</div>
            </div>
            <div>
              <div className="sky-route-ap">
                {step.from} → {step.to}
              </div>
              <div className="sky-route-al">
                {step.airline} · {step.fn}
              </div>
            </div>
            <div className="sky-bag">
              <span className="sky-bag-lbl">Bagage op deze leg</span>
              <span className={`sky-bag-kg ${isLowBag ? "warn" : ""}`}>{step.bag}</span>
              <span className="sky-bag-cab">{step.cab}</span>
            </div>
          </div>
        );
      })}

      <div className="sky-card-foot">
        <span>Totale reisduur: {legGroup.duration}</span>
        <span>Aankomst: {legGroup.arrival}</span>
      </div>
    </div>
  );
}

interface FlightExplorerProps {
  picks: FlightPickCard[];
  tables: FlightTableConfig[];
  alerts?: { tone: "blue" | "amber" | "red" | "green"; title: string; text: string }[];
  storageNamespace?: string;
}

export function FlightExplorer({
  picks,
  tables,
  alerts = [],
}: FlightExplorerProps) {
  const { level } = useDetailLevel();
  const [activeTable, setActiveTable] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [transferFilter, setTransferFilter] = useState<"all" | "single" | "self">("all");
  const [minBag, setMinBag] = useState(false);
  const [sortBy, setSortBy] = useState<"price" | "dur" | "date">("price");
  const [favOnly, setFavOnly] = useState(false);
  const [extraVal, setExtraVal] = useState<Record<string, string>>({});
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const [favs, setFavs] = useState<Record<string, boolean>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const f = localStorage.getItem(FAVS_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (f) setFavs(JSON.parse(f));
      const n = localStorage.getItem(NOTES_KEY);
      if (n) setNotes(JSON.parse(n));
    } catch {
      // ignore
    }
  }, []);

  // Automatically expand pick rows when user scrubs detail level to 3+
  useEffect(() => {
    if (level >= 3) {
      const auto: Record<string, boolean> = {};
      tables.forEach((t) =>
        t.rows.forEach((r) => {
          if (r.pick || level === 4) auto[r.id] = true;
        })
      );
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOpenIds((prev) => ({ ...prev, ...auto }));
    }
  }, [level, tables]);

  const toggleFav = (id: string) => {
    setFavs((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (!next[id]) delete next[id];
      try {
        localStorage.setItem(FAVS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const setNote = (id: string, text: string) => {
    setNotes((prev) => {
      const next = { ...prev, [id]: text };
      try {
        localStorage.setItem(NOTES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleRow = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const jumpToFlight = (tableKey: string, flightId: string) => {
    setActiveTable(tableKey);
    setOpenIds((prev) => ({ ...prev, [flightId]: true }));
    setTimeout(() => {
      const el = document.getElementById(`flight-row-${flightId}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  };

  const visibleTables = useMemo(
    () => (activeTable === "all" ? tables : tables.filter((t) => t.key === activeTable)),
    [activeTable, tables]
  );

  const totalFavs = useMemo(() => {
    const allIds = new Set(tables.flatMap((t) => t.rows.map((r) => r.id)));
    return Object.keys(favs).filter((id) => favs[id] && allIds.has(id)).length;
  }, [favs, tables]);

  function filterRows(table: FlightTableConfig): FlightItem[] {
    const q = search.trim().toLowerCase();
    const extra = extraVal[table.key] || "all";
    const list = table.rows.filter((r) => {
      if (favOnly && !favs[r.id]) return false;
      if (transferFilter === "single" && !r.single) return false;
      if (transferFilter === "self" && r.single) return false;
      if (minBag && r.bagKg < 20) return false;
      if (extra !== "all" && table.extraFilter) {
        if (table.extraFilter.field === "airport" && r.airport !== extra) return false;
        if (table.extraFilter.field === "win" && r.meta?.win !== extra) return false;
        if (table.extraFilter.field === "depDate" && r.depDate !== extra) return false;
      }
      if (q) {
        const hay = `${r.airline || ""} ${r.routeShort || ""} ${r.retShort ?? ""} ${r.dateLabel || ""} ${r.badge ?? ""} ${r.bagLabel || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (sortBy === "dur") return (a.durMin || 9999) - (b.durMin || 9999);
      if (sortBy === "date") return (a.depDate || "").localeCompare(b.depDate || "");
      return a.price - b.price;
    });
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      {/* Top recommendation pick cards (always visible even at Level 1) */}
      <div className="sky-picks-grid">
        {picks.map((p) => (
          <button
            key={p.flightId}
            type="button"
            className="sky-pick-card"
            onClick={() => jumpToFlight(p.tableKey, p.flightId)}
          >
            <div>
              <div className="sky-pick-tag">{p.tag}</div>
              <div className="sky-pick-title">{p.title}</div>
              <div className="sky-pick-meta">{p.meta}</div>
            </div>
            <div className="sky-pick-foot">
              <span className="sky-pick-price">{formatEur(p.price)}</span>
              <span className="sky-pick-cta">Bekijk schema →</span>
            </div>
          </button>
        ))}
      </div>

      {/* Key alerts */}
      {alerts.length > 0 && (
        <div className={`esmee-grid-${alerts.length >= 3 ? "3" : "2"}`}>
          {alerts.map((al, i) => (
            <div key={i} className={`esmee-alert ${al.tone === "blue" ? "" : al.tone}`}>
              <strong>{al.title}</strong>
              <span>{al.text}</span>
            </div>
          ))}
        </div>
      )}

      {/* Level 1 compact hint */}
      {level === 1 && (
        <div className="esmee-card-soft" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <span className="esmee-muted">
            Je staat op <strong>Detailniveau 1 (Snel overzicht)</strong>. Schuif de slider aan de zijkant naar 2, 3 of 4 voor alle {tables.reduce((acc, t) => acc + t.rows.length, 0)} vluchten, Skyscanner-schema&apos;s, links en notities.
          </span>
        </div>
      )}

      {/* Full tables at Level 2+ */}
      {level >= 2 && (
        <>
          <div className="esmee-tabs">
            <button
              type="button"
              className={`esmee-btn esmee-btn-sm ${activeTable === "all" ? "esmee-btn-active" : ""}`}
              onClick={() => setActiveTable("all")}
            >
              Alle tabellen ({tables.reduce((a, t) => a + t.rows.length, 0)})
            </button>
            {tables.map((t) => (
              <button
                key={t.key}
                type="button"
                className={`esmee-btn esmee-btn-sm ${activeTable === t.key ? "esmee-btn-active" : ""}`}
                onClick={() => setActiveTable(t.key)}
              >
                {t.directionLabel} ({t.rows.length})
              </button>
            ))}
          </div>

          <div className="sky-toolbar">
            <input
              className="sky-input"
              type="search"
              placeholder="Zoek maatschappij, luchthaven (CGK, KUL, DPS)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="sky-select"
              value={transferFilter}
              onChange={(e) => setTransferFilter(e.target.value as "all" | "single" | "self")}
              aria-label="Filter op overstap"
            >
              <option value="all">Alle overstappen</option>
              <option value="single">Alleen 1 ticket (geen self-transfer)</option>
              <option value="self">Alleen self-transfer / mix</option>
            </select>
            <select
              className="sky-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "price" | "dur" | "date")}
              aria-label="Sorteren"
            >
              <option value="price">Sorteer: laagste prijs</option>
              <option value="dur">Sorteer: kortste reisduur</option>
              <option value="date">Sorteer: vertrekdatum</option>
            </select>
            <button
              type="button"
              className={`esmee-btn esmee-btn-sm ${minBag ? "esmee-btn-mark" : ""}`}
              onClick={() => setMinBag((v) => !v)}
            >
              ≥ 20 kg
            </button>
            <button
              type="button"
              className={`esmee-btn esmee-btn-sm ${favOnly ? "esmee-btn-mark" : ""}`}
              onClick={() => setFavOnly((v) => !v)}
            >
              <Star size={14} fill={favOnly ? "currentColor" : "none"} /> Favorieten ({totalFavs})
            </button>
          </div>

          {visibleTables.map((table) => {
            const rows = filterRows(table);
            return (
              <div key={table.key} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", flexWrap: "wrap", gap: "8px" }}>
                  <div>
                    <h3>{table.title}</h3>
                    <p className="esmee-muted" style={{ fontSize: "13.5px" }}>{table.subtitle}</p>
                  </div>
                  {table.extraFilter && (
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className={`esmee-btn esmee-btn-sm ${(extraVal[table.key] || "all") === "all" ? "esmee-btn-active" : ""}`}
                        onClick={() => setExtraVal((p) => ({ ...p, [table.key]: "all" }))}
                      >
                        Alle
                      </button>
                      {table.extraFilter.options.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          className={`esmee-btn esmee-btn-sm ${extraVal[table.key] === opt.value ? "esmee-btn-active" : ""}`}
                          onClick={() => setExtraVal((p) => ({ ...p, [table.key]: opt.value }))}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="esmee-table-wrap">
                  <table className="esmee-table">
                    <thead>
                      <tr>
                        <th style={{ width: "34px" }}></th>
                        <th>Datum</th>
                        <th>Maatschappij &amp; route</th>
                        <th>Duur</th>
                        <th>Overstap</th>
                        <th>Bagage</th>
                        <th style={{ textAlign: "right" }}>Prijs p.p.</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.length === 0 ? (
                        <tr>
                          <td colSpan={7} style={{ textAlign: "center", padding: "24px", color: "var(--quiet)" }}>
                            Geen vluchten gevonden met deze filters.
                          </td>
                        </tr>
                      ) : (
                        rows.map((r) => {
                          const isOpen = Boolean(openIds[r.id]);
                          const isFav = Boolean(favs[r.id]);
                          return (
                            <React.Fragment key={r.id}>
                              <tr
                                id={`flight-row-${r.id}`}
                                className={`clickable ${r.pick ? "is-pick" : ""}`}
                                onClick={() => toggleRow(r.id)}
                              >
                                <td onClick={(e) => e.stopPropagation()}>
                                  <button
                                    type="button"
                                    onClick={() => toggleFav(r.id)}
                                    aria-label="Markeer als favoriet"
                                    style={{ background: "none", border: "none", cursor: "pointer", padding: "2px", color: isFav ? "#b45309" : "var(--quiet)" }}
                                  >
                                    <Star size={16} fill={isFav ? "#ffe58a" : "none"} />
                                  </button>
                                </td>
                                <td style={{ whiteSpace: "nowrap" }}>
                                  <strong>{r.dateLabel}</strong>
                                  <div className="esmee-muted" style={{ fontSize: "12px" }}>{r.timesShort}</div>
                                </td>
                                <td>
                                  <strong>{r.airline}</strong>
                                  <div className="esmee-muted" style={{ fontSize: "12.5px" }}>{r.routeShort}</div>
                                  {r.retShort && (
                                    <div className="esmee-muted" style={{ fontSize: "12px" }}>Terug: {r.retShort}</div>
                                  )}
                                  {r.badge && (
                                    <span className={`esmee-pill ${r.badgeTone || "quiet"}`} style={{ marginTop: "4px", fontSize: "11px" }}>
                                      {r.badge}
                                    </span>
                                  )}
                                </td>
                                <td style={{ whiteSpace: "nowrap" }}>
                                  <strong>{r.durLabel}</strong>
                                  <div className="esmee-muted" style={{ fontSize: "12px" }}>{r.stops} stop{r.stops === 1 ? "" : "s"}</div>
                                </td>
                                <td>
                                  {r.single ? (
                                    <span className="esmee-pill green">1 ticket</span>
                                  ) : (
                                    <span className="esmee-pill red">Self-transfer</span>
                                  )}
                                </td>
                                <td style={{ whiteSpace: "nowrap" }}>
                                  <strong style={{ color: r.bagKg <= 10 ? "var(--err)" : "var(--done-ink)" }}>
                                    {r.bagLabel}
                                  </strong>
                                </td>
                                <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                                  <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                                    <div>
                                      <strong style={{ fontSize: "16.5px", fontFamily: "var(--display)", color: r.pick ? "var(--done-ink)" : "var(--ink)" }}>
                                        {formatEur(r.price)}
                                      </strong>
                                      {r.priceNote && (
                                        <div className="esmee-muted" style={{ fontSize: "11px" }}>{r.priceNote}</div>
                                      )}
                                    </div>
                                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                  </div>
                                </td>
                              </tr>

                              {isOpen && (
                                <tr className="sky-detail-row">
                                  <td colSpan={7}>
                                    <div className="sky-detail-grid">
                                      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                                        {r.outLeg && <SkyLegCard legGroup={r.outLeg} />}
                                        {r.retLeg && <SkyLegCard legGroup={r.retLeg} />}
                                      </div>

                                      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                        {r.notes.length > 0 && (
                                          <div className="esmee-card-soft" style={{ padding: "12px 14px" }}>
                                            <strong style={{ fontFamily: "var(--display)", fontSize: "14px" }}>Details &amp; aandachtspunten</strong>
                                            <ul style={{ margin: "6px 0 0", paddingLeft: "18px", fontSize: "13px" }}>
                                              {r.notes.map((n, idx) => (
                                                <li key={idx} style={{ marginBottom: "4px" }}>{n}</li>
                                              ))}
                                            </ul>
                                          </div>
                                        )}

                                        {r.platforms.length > 0 && (
                                          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                                            {r.platforms.map((pl, idx) => (
                                              <span key={idx} className="esmee-pill quiet" style={{ fontSize: "11.5px" }}>{pl}</span>
                                            ))}
                                          </div>
                                        )}

                                        {r.links.length > 0 && (
                                          <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                                            {r.links.map((lk, idx) => (
                                              <a
                                                key={idx}
                                                href={lk.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`esmee-btn esmee-btn-sm ${lk.primary ? "esmee-btn-main" : ""}`}
                                              >
                                                {lk.label}
                                                <ExternalLink size={13} />
                                              </a>
                                            ))}
                                          </div>
                                        )}

                                        {level >= 4 && (
                                          <div>
                                            <label className="esmee-muted" style={{ fontSize: "12px", fontWeight: 600, display: "block", marginBottom: "4px" }}>
                                              Eigen notitie (lokaal opgeslagen):
                                            </label>
                                            <textarea
                                              className="sky-note-box"
                                              placeholder="Bijv. 'prijs checken bij boeken' of 'bespreken met Esmee'..."
                                              value={notes[r.id] || ""}
                                              onChange={(e) => setNote(r.id, e.target.value)}
                                            />
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  </td>
                                </tr>
                              )}
                            </React.Fragment>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}
