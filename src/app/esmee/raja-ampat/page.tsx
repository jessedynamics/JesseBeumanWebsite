"use client";

import React, { useState } from "react";
import { ExternalLink } from "lucide-react";
import { EsmeeMap } from "@/components/esmee/EsmeeMap";
import { EsmeeRegionBreak } from "@/components/esmee/EsmeeShell";
import { DetailGate } from "@/components/esmee/DetailLevelContext";
import { GAM_HOMESTAYS, KRI_HOMESTAYS, MISOOL_BOAT_INFO, RA_MAP_PINS, RA_MAP_ROUTES, RA_SUMMARY } from "@/data/esmee/raja-ampat";
import type { HomestayOption } from "@/data/esmee/types";

function HomestayGrid({ items }: { items: HomestayOption[] }) {
  return (
    <div className="esmee-grid-2">
      {items.map((hs) => {
        const pillCls =
          hs.verdict === "aanrader"
            ? "green"
            : hs.verdict === "afrader"
              ? "red"
              : hs.verdict === "reserve"
                ? "amber"
                : "quiet";
        return (
          <article key={hs.name} className="esmee-card-soft" style={{ display: "flex", flexDirection: "column", gap: "8px", background: hs.verdict === "afrader" ? "#fff4f4" : hs.verdict === "aanrader" ? "#f3fbf5" : "var(--card)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: "8px" }}>
              <div>
                <h3 style={{ fontSize: "17px" }}>{hs.name}</h3>
                <span className="esmee-muted" style={{ fontSize: "13px" }}>{hs.area} · {hs.pricePerNight2p}</span>
              </div>
              <span className={`esmee-pill ${pillCls}`}>{hs.verdict}</span>
            </div>
            <div style={{ fontSize: "13.5px" }}>
              <strong>Badkamer:</strong> {hs.bathroom}<br />
              <strong>Duiken:</strong> {hs.diving}<br />
              <strong>Beschikbaarheid:</strong> {hs.availability}
              {hs.rating && <><br /><strong>Beoordeling:</strong> {hs.rating}</>}
            </div>
            <DetailGate min={2}>
              {hs.pros.length > 0 && (
                <ul style={{ margin: "4px 0 0", paddingLeft: "18px", fontSize: "13.5px" }}>
                  {hs.pros.map((p, i) => <li key={i}>{p}</li>)}
                </ul>
              )}
              {hs.cons.length > 0 && (
                <ul style={{ margin: "4px 0 0", paddingLeft: "18px", fontSize: "13.5px", color: "#6b1515" }}>
                  {hs.cons.map((c, i) => <li key={i}>{c}</li>)}
                </ul>
              )}
            </DetailGate>
            {hs.url && (
              <DetailGate min={3}>
                <div style={{ marginTop: "auto", paddingTop: "6px" }}>
                  <a href={hs.url} target="_blank" rel="noopener noreferrer" className="esmee-btn esmee-btn-sm">
                    Bekijk op Stay Raja Ampat <ExternalLink size={13} />
                  </a>
                </div>
              </DetailGate>
            )}
          </article>
        );
      })}
    </div>
  );
}

export default function RajaAmpatPage() {
  const [selectedPin, setSelectedPin] = useState<string | null>("ra-kri");
  const [showDives, setShowDives] = useState(true);

  const visiblePins = showDives ? RA_MAP_PINS : RA_MAP_PINS.filter((p) => p.group !== "dive");

  return (
    <>
      <section className="esmee-summary-box">
        <span className="esmee-pill mark">Huidig plan · 4 feb – 3 mrt 2027</span>
        <h1>Raja Ampat: Kri, Indos (Gam) &amp; 10-daagse Misool-boot</h1>
        <p className="esmee-lead">{RA_SUMMARY.recommendation}</p>
        <div className="esmee-stats">
          <div className="esmee-stat">
            <div className="esmee-stat-lbl">Kri (samen)</div>
            <div className="esmee-stat-val">11 – 18 feb</div>
          </div>
          <div className="esmee-stat">
            <div className="esmee-stat-lbl">Indos (Zuid-Gam)</div>
            <div className="esmee-stat-val">18 – 20 feb</div>
          </div>
          <div className="esmee-stat">
            <div className="esmee-stat-lbl">Misool-boottocht</div>
            <div className="esmee-stat-val">21 feb – 3 mrt</div>
          </div>
          <div className="esmee-stat">
            <div className="esmee-stat-lbl">Duikdag-regel Kri</div>
            <div className="esmee-stat-val">Zo gesloten</div>
          </div>
        </div>
      </section>

      <section>
        <div className="esmee-section-head">
          <div>
            <h2>Kaart: verblijven &amp; top-duikstekken</h2>
            <p className="esmee-muted">Klik op een verblijf of duikstek voor vaartijd en kenmerken.</p>
          </div>
          <button
            type="button"
            className={`esmee-btn esmee-btn-sm ${showDives ? "esmee-btn-active" : ""}`}
            onClick={() => setShowDives((v) => !v)}
          >
            {showDives ? "Duikstekken verbergen" : "Duikstekken tonen"}
          </button>
        </div>
        <EsmeeMap
          pins={visiblePins}
          routes={RA_MAP_ROUTES}
          selectedId={selectedPin}
          onSelect={setSelectedPin}
          height={440}
          title="Raja Ampat & Misool"
        />
      </section>

      <section>
        <div className="esmee-section-head">
          <div>
            <h2>Kri (4–11 feb E+vader · 11–18 feb samen)</h2>
            <p className="esmee-muted">Mambetron en Lumba Lumba staan in jullie eigen notities; Warahnus en Delvin zijn de belangrijkste alternatieven.</p>
          </div>
        </div>
        <HomestayGrid items={KRI_HOMESTAYS} />
      </section>

      <EsmeeRegionBreak />

      <section>
        <div className="esmee-section-head">
          <div>
            <h2>Zuid-Gam: Indos Dive Homestay (18–20 feb)</h2>
            <p className="esmee-muted">Vergelijking van Indos met directe buren en alternatieven op Gam.</p>
          </div>
        </div>
        <div className="esmee-alert amber" style={{ marginBottom: "14px" }}>
          <strong>Belangrijke checks voor Indos (uit jullie notities &amp; reviews):</strong>
          <span>Check per WhatsApp of 3 duiken/dag haalbaar zijn, houd rekening met de langzame boot zonder schaduw (hoofdlamp mee voor het plankier &apos;s nachts!) en check of schoonvader een eigen badkamer heeft.</span>
        </div>
        <HomestayGrid items={GAM_HOMESTAYS} />
      </section>

      <EsmeeRegionBreak flip />

      <section>
        <div className="esmee-card esmee-card-pop">
          <span className="esmee-pill green">Vastgelegd · 10 dagen</span>
          <h2 style={{ marginTop: "8px" }}>Misool-boottocht ({MISOOL_BOAT_INFO.period})</h2>
          <div className="esmee-grid-2" style={{ marginTop: "14px" }}>
            <div>
              <h3>Hoogtepunten</h3>
              <ul style={{ margin: "8px 0 0", paddingLeft: "18px", fontSize: "14.5px" }}>
                {MISOOL_BOAT_INFO.highlights.map((h, i) => <li key={i} style={{ marginBottom: "6px" }}>{h}</li>)}
              </ul>
            </div>
            <div>
              <h3>Checklist vóór aan boord</h3>
              <ul style={{ margin: "8px 0 0", paddingLeft: "18px", fontSize: "14.5px" }}>
                {MISOOL_BOAT_INFO.checksBeforeBoarding.map((c, i) => <li key={i} style={{ marginBottom: "6px" }}>{c}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
