"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EsmeeMap } from "@/components/esmee/EsmeeMap";
import { EsmeeRegionBreak } from "@/components/esmee/EsmeeShell";
import { DetailGate } from "@/components/esmee/DetailLevelContext";
import {
  OPEN_DECISIONS,
  OVERVIEW_MAP_PINS,
  OVERVIEW_MAP_ROUTES,
  OVERVIEW_SUMMARY,
  TIMELINE_PHASES,
} from "@/data/esmee/overview";
import { ARCHIVE_SECTIONS } from "@/data/esmee/archive";

export default function EsmeeOverviewPage() {
  const [selectedPin, setSelectedPin] = useState<string | null>("ov-ra");

  return (
    <>
      {/* ===== DEEL 1: HUIDIG PLAN & OPEN KEUZES ===== */}
      <section className="esmee-summary-box" aria-label="Samenvatting huidig plan">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <span className="esmee-pill mark">Deel 1 · Huidig plan &amp; open keuzes</span>
            <h1 style={{ marginTop: "10px" }}>{OVERVIEW_SUMMARY.headline}</h1>
          </div>
        </div>
        <p className="esmee-lead">{OVERVIEW_SUMMARY.subline}</p>

        <div className="esmee-stats">
          {OVERVIEW_SUMMARY.stats.map((st) => (
            <div key={st.label} className="esmee-stat">
              <div className="esmee-stat-lbl">{st.label}</div>
              <div className="esmee-stat-val">{st.value}</div>
            </div>
          ))}
        </div>
        <p className="esmee-muted" style={{ fontSize: "13px" }}>{OVERVIEW_SUMMARY.footnote}</p>
      </section>

      {/* Interactieve totaalkaart */}
      <section>
        <div className="esmee-section-head">
          <div>
            <h2>Totaalkaart: vastgelegd + jungle-opties</h2>
            <p className="esmee-muted">Blauw/donker = vastgelegd t/m 3 maart · oranje/stippellijn = open keuze vanaf 4 maart.</p>
          </div>
        </div>
        <EsmeeMap
          pins={OVERVIEW_MAP_PINS}
          routes={OVERVIEW_MAP_ROUTES}
          selectedId={selectedPin}
          onSelect={setSelectedPin}
          height={410}
          title="Overzicht 2027"
        />
      </section>

      {/* 3-personen tijdlijn matrix */}
      <section>
        <div className="esmee-section-head">
          <div>
            <h2>Wie is waar en wanneer?</h2>
            <p className="esmee-muted">Bevestigde planning van 29 januari tot ca. 25 maart 2027.</p>
          </div>
        </div>

        <div className="esmee-table-wrap">
          <table className="esmee-table">
            <thead>
              <tr>
                <th>Periode</th>
                <th>Status</th>
                <th>Jesse</th>
                <th>Esmee</th>
                <th>Schoonvader</th>
              </tr>
            </thead>
            <tbody>
              {TIMELINE_PHASES.map((ph) => {
                const pillCls =
                  ph.status === "fixed" ? "green" : ph.status === "partial" ? "amber" : "blue";
                return (
                  <tr key={ph.id} className={ph.status === "open" ? "is-pick" : ""}>
                    <td style={{ whiteSpace: "nowrap" }}>
                      <strong>{ph.period}</strong>
                      {ph.nights && <div className="esmee-muted" style={{ fontSize: "12px" }}>{ph.nights}</div>}
                    </td>
                    <td>
                      <span className={`esmee-pill ${pillCls}`}>{ph.statusLabel}</span>
                    </td>
                    <td>{ph.jesse}</td>
                    <td>{ph.esmee}</td>
                    <td>{ph.vader}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <DetailGate min={2}>
          <div className="esmee-grid-2" style={{ marginTop: "14px" }}>
            {TIMELINE_PHASES.filter((p) => p.note).map((ph) => (
              <div key={ph.id} className="esmee-alert amber">
                <strong>{ph.period} — {ph.title}</strong>
                <span>{ph.note}</span>
              </div>
            ))}
          </div>
        </DetailGate>
      </section>

      {/* Open keuzes & aanbevelingen */}
      <section>
        <div className="esmee-section-head">
          <div>
            <h2>Wat we nog moeten beslissen</h2>
            <p className="esmee-muted">Elk blok geeft direct de aanbeveling en een knop naar alle details.</p>
          </div>
        </div>

        <div className="esmee-grid-2">
          {OPEN_DECISIONS.map((dec) => (
            <article key={dec.id} className="esmee-card-soft" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                <h3 style={{ fontSize: "17.5px" }}>{dec.title}</h3>
                <span className={`esmee-pill ${dec.priority === "hoog" ? "red" : "amber"}`}>
                  {dec.priority}
                </span>
              </div>
              <p className="esmee-muted" style={{ fontSize: "14px" }}>{dec.currentState}</p>
              <DetailGate min={2}>
                <div className="esmee-alert green" style={{ fontSize: "13.5px" }}>
                  <strong>Advies:</strong>
                  <span>{dec.recommendation}</span>
                </div>
              </DetailGate>
              <div style={{ marginTop: "auto", paddingTop: "4px" }}>
                <Link href={dec.href} className="esmee-btn esmee-btn-sm esmee-btn-main">
                  {dec.hrefLabel} <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Directe ingangen naar actieve onderzoekspagina's */}
      <section>
        <div className="esmee-section-head">
          <h2>Onderdelen van het huidige plan</h2>
        </div>
        <div className="esmee-grid-4">
          {[
            { href: "/esmee/heenreis", title: "Heenreis & AOW", desc: "29 vluchten AMS ⇄ SOQ + 9 duikscholen (Scuba Republic)." },
            { href: "/esmee/raja-ampat", title: "Raja Ampat & Misool", desc: "Kri, Indos (Zuid-Gam), 10-daagse Misool-boot + duikstekken." },
            { href: "/esmee/jungle", title: "Jungle + 2 wkn Esmee", desc: "KL, Sumatra, Borneo & Thailand: kaarten, vluchten & budget." },
            { href: "/esmee/praktisch", title: "Praktisch", desc: "Visum, feestdagen 2027, FBTO/DAN-verzekering & paklijst." },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="esmee-card-soft"
              style={{ textDecoration: "none", color: "var(--ink)", display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <strong style={{ fontFamily: "var(--display)", fontSize: "18px" }}>{card.title}</strong>
              <span className="esmee-muted" style={{ fontSize: "14px" }}>{card.desc}</span>
              <span style={{ marginTop: "auto", fontWeight: 700, fontSize: "14px", color: "var(--action)" }}>
                Openen →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <EsmeeRegionBreak />

      {/* ===== DEEL 2: EERDER ONDERZOEK & ARCHIEF ===== */}
      <section aria-label="Eerder onderzoek en archief">
        <div className="esmee-card" style={{ background: "#ebe6da" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", flexWrap: "wrap", gap: "14px" }}>
            <div style={{ maxWidth: "66ch" }}>
              <span className="esmee-pill quiet">Deel 2 · Archief (niet meer het huidige plan)</span>
              <h2 style={{ marginTop: "10px" }}>Eerder onderzoek netjes bewaard</h2>
              <p className="esmee-muted" style={{ marginTop: "8px" }}>
                Alle eerdere plannen, geparkeerde ideeën (zoals het 14-daagse Sri Lanka-plan en Australië),
                de losse Misool-ferry/homestay berekeningen en de prijshistorie van vluchten staan overzichtelijk bij elkaar in het archief.
              </p>
            </div>
            <Link href="/esmee/archief" className="esmee-btn esmee-btn-main">
              Naar archief ({ARCHIVE_SECTIONS.length} onderzoeken) <ArrowRight size={15} />
            </Link>
          </div>

          <DetailGate min={2}>
            <div className="esmee-grid-3" style={{ marginTop: "16px" }}>
              {ARCHIVE_SECTIONS.slice(0, 6).map((ar) => (
                <div key={ar.id} className="esmee-card-soft" style={{ padding: "12px 14px" }}>
                  <div className="esmee-muted" style={{ fontSize: "12px" }}>{ar.date}</div>
                  <strong style={{ fontFamily: "var(--display)", fontSize: "15px" }}>{ar.title}</strong>
                  <p className="esmee-muted" style={{ fontSize: "13px", marginTop: "4px" }}>{ar.summary}</p>
                </div>
              ))}
            </div>
          </DetailGate>
        </div>
      </section>
    </>
  );
}
