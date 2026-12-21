"use client";

import React, { useState } from "react";
import { EsmeeMap } from "@/components/esmee/EsmeeMap";
import { DetailGate } from "@/components/esmee/DetailLevelContext";
import {
  ARCHIVE_SECTIONS,
  ARCHIVE_TABS,
  OLD_RA_PINS,
  SRI_LANKA_PINS,
  SRI_LANKA_ROUTES,
} from "@/data/esmee/archive";

type TabKey = (typeof ARCHIVE_TABS)[number]["key"];

export default function ArchiefPage() {
  const [tab, setTab] = useState<TabKey>("raja-ampat");
  const filtered = ARCHIVE_SECTIONS.filter((s) => s.tab === tab);

  return (
    <>
      <section className="esmee-card" style={{ background: "#ebe6da" }}>
        <span className="esmee-pill quiet">Archief · Niet meer het huidige plan</span>
        <h1 style={{ marginTop: "10px" }}>Eerder onderzoek &amp; geparkeerde ideeën</h1>
        <p className="esmee-lead" style={{ marginTop: "10px" }}>
          Alles in dit tabblad is eerder uitgezocht maar inmiddels vervangen of geparkeerd. Handig als naslagwerk voor prijzen, eerdere routes (zoals het 14-daagse Sri Lanka-plan) of de losse Misool-ferry.
        </p>
      </section>

      <div className="esmee-tabs">
        {ARCHIVE_TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            className={`esmee-btn esmee-btn-sm ${tab === t.key ? "esmee-btn-active" : ""}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "sri-lanka" && (
        <section>
          <EsmeeMap
            pins={SRI_LANKA_PINS}
            routes={SRI_LANKA_ROUTES}
            height={380}
            title="Archief: 14 dgn Sri Lanka"
          />
        </section>
      )}

      {tab === "raja-ampat" && (
        <section>
          <EsmeeMap
            pins={OLD_RA_PINS}
            height={340}
            title="Archief: eerdere Raja Ampat-bases"
          />
        </section>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {filtered.map((sec) => (
          <article key={sec.id} className="esmee-card-soft" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", alignItems: "start" }}>
              <div>
                <span className="esmee-muted" style={{ fontSize: "12.5px" }}>{sec.date}</span>
                <h2 style={{ fontSize: "22px", marginTop: "2px" }}>{sec.title}</h2>
              </div>
              <span className="esmee-pill quiet">Gearchiveerd</span>
            </div>

            <div className="esmee-alert" style={{ fontSize: "13.5px" }}>
              <strong>Waarom in het archief:</strong>
              <span>{sec.whyArchived}</span>
            </div>

            <p style={{ fontSize: "15px" }}>{sec.summary}</p>

            {sec.highlights.length > 0 && (
              <div className="esmee-grid-3">
                {sec.highlights.map((hl) => (
                  <div key={hl.label} className="esmee-stat">
                    <div className="esmee-stat-lbl">{hl.label}</div>
                    <div style={{ fontWeight: 700, fontSize: "14px", marginTop: "2px" }}>{hl.value}</div>
                  </div>
                ))}
              </div>
            )}

            <DetailGate min={2}>
              {sec.table && (
                <div className="esmee-table-wrap">
                  <table className="esmee-table">
                    <thead>
                      <tr>
                        {sec.table.headers.map((h) => <th key={h}>{h}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((row, ri) => (
                        <tr key={ri}>
                          {row.map((cell, ci) => <td key={ci}>{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <ul style={{ margin: "4px 0 0", paddingLeft: "18px", fontSize: "14px" }}>
                {sec.details.map((d, i) => <li key={i} style={{ marginBottom: "5px" }}>{d}</li>)}
              </ul>
            </DetailGate>
          </article>
        ))}
      </div>
    </>
  );
}
