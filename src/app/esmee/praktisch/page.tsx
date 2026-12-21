"use client";

import React from "react";
import { EsmeeRegionBreak } from "@/components/esmee/EsmeeShell";
import { DetailGate } from "@/components/esmee/DetailLevelContext";
import {
  GEAR_AND_BAGGAGE,
  HOLIDAY_CALENDAR,
  INSURANCE_AUDIT,
  PARK_FEES_DETAILS,
  PRACTICAL_SUMMARY,
  PRE_TRIP_CHECKLIST,
} from "@/data/esmee/practical";

export default function PraktischPage() {
  return (
    <>
      <section className="esmee-summary-box">
        <span className="esmee-pill mark">Praktisch &amp; voorbereiding</span>
        <h1>{PRACTICAL_SUMMARY.headline}</h1>
        <div className="esmee-grid-2">
          {PRACTICAL_SUMMARY.items.map((it) => (
            <div key={it.title} className="esmee-stat">
              <strong style={{ fontFamily: "var(--display)", fontSize: "16px" }}>{it.title}</strong>
              <p className="esmee-muted" style={{ fontSize: "13.5px", marginTop: "4px" }}>{it.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="esmee-section-head">
          <h2>Feestdagenkalender voorjaar 2027</h2>
          <p className="esmee-muted">Belangrijk voor ferrytijden, Bali-overstappen en drukte in Maleisië &amp; Sumatra.</p>
        </div>
        <div className="esmee-table-wrap">
          <table className="esmee-table">
            <thead>
              <tr>
                <th>Datum</th>
                <th>Feestdag</th>
                <th>Waar</th>
                <th>Impact op onze reis</th>
              </tr>
            </thead>
            <tbody>
              {HOLIDAY_CALENDAR.map((h) => (
                <tr key={h.name} className={h.name.includes("Nyepi") || h.name.includes("Suikerfeest") ? "is-avoid" : ""}>
                  <td style={{ whiteSpace: "nowrap" }}><strong>{h.date}</strong></td>
                  <td><strong>{h.name}</strong></td>
                  <td>{h.where}</td>
                  <td>{h.impact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <div className="esmee-section-head">
          <h2>Parkgelden Raja Ampat (niet dubbel betalen!)</h2>
        </div>
        <div className="esmee-grid-2">
          {PARK_FEES_DETAILS.map((pf) => (
            <article key={pf.name} className="esmee-card-soft" style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ fontSize: "17px" }}>{pf.name}</h3>
              <span className="esmee-pill green" style={{ alignSelf: "flex-start" }}>{pf.amount}</span>
              <span className="esmee-muted" style={{ fontSize: "13px" }}>Geldigheid: {pf.validity}</span>
              <p style={{ fontSize: "14px" }}>{pf.note}</p>
            </article>
          ))}
        </div>
      </section>

      <EsmeeRegionBreak />

      <DetailGate min={2}>
        <section>
          <div className="esmee-section-head">
            <div>
              <h2>Verzekeringen: FBTO-audit &amp; duikverzekering</h2>
              <p className="esmee-muted">{INSURANCE_AUDIT.intro}</p>
            </div>
          </div>
          <div className="esmee-grid-2">
            {INSURANCE_AUDIT.findings.map((f) => (
              <div key={f.topic} className="esmee-card-soft" style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <strong style={{ fontFamily: "var(--display)", fontSize: "15.5px" }}>{f.topic}</strong>
                <p style={{ fontSize: "14px" }}>{f.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </DetailGate>

      <DetailGate min={2}>
        <section>
          <div className="esmee-section-head">
            <h2>Duikspullen, bagage &amp; gezondheid</h2>
          </div>
          <div className="esmee-grid-2">
            {GEAR_AND_BAGGAGE.map((g) => (
              <div key={g.label} className="esmee-card-soft">
                <strong style={{ fontFamily: "var(--display)", fontSize: "15.5px" }}>{g.label}</strong>
                <p className="esmee-muted" style={{ fontSize: "14px", marginTop: "4px" }}>{g.text}</p>
              </div>
            ))}
          </div>
        </section>
      </DetailGate>

      <section>
        <div className="esmee-card esmee-card-pop">
          <h2>Actie-checklist vóór vertrek</h2>
          <ul style={{ margin: "12px 0 0", paddingLeft: "20px", fontSize: "15px" }}>
            {PRE_TRIP_CHECKLIST.map((item, i) => (
              <li key={i} style={{ marginBottom: "7px" }}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
