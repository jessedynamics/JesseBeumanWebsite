"use client";

import React, { useState } from "react";
import { ExternalLink } from "lucide-react";
import { EsmeeMap } from "@/components/esmee/EsmeeMap";
import { EsmeeRegionBreak } from "@/components/esmee/EsmeeShell";
import { FlightExplorer } from "@/components/esmee/FlightExplorer";
import { DetailGate } from "@/components/esmee/DetailLevelContext";
import { RA_FLIGHT_ALERTS, RA_FLIGHT_PICKS, RA_FLIGHT_TABLES } from "@/data/esmee/flights-raja-ampat";
import { AOW_VARIANT_COMPARE, DIVE_SCHOOLS, RA_MAP_PINS, RA_MAP_ROUTES } from "@/data/esmee/raja-ampat";

const HEEN_PINS = RA_MAP_PINS.filter((p) => ["ra-soq", "ra-waisai", "ra-sr", "ra-kri"].includes(p.id));
const HEEN_ROUTES = RA_MAP_ROUTES.filter(
  (r) => ["ra-soq", "ra-waisai", "ra-sr"].includes(r.from) && ["ra-waisai", "ra-sr", "ra-kri"].includes(r.to)
);

export default function HeenreisPage() {
  const [selectedPin, setSelectedPin] = useState<string | null>("ra-sr");

  return (
    <>
      <section className="esmee-summary-box">
        <span className="esmee-pill mark">Huidig plan · Jesse (vlucht nog niet geboekt)</span>
        <h1>Heenreis naar Sorong &amp; AOW bij Scuba Republic</h1>
        <p className="esmee-lead">
          <strong>Samenvatting &amp; aanbeveling (heenvluchten hercontrole 22 dec 2026):</strong> Scuba Republic (SSI, 20 min vanaf Waisai) is de beste keuze voor de AOW-cursus (€ 461 voor cursus + 3 nachten + boot naar Kri). Voor aankomst <strong>4–6 feb 2027</strong> is <strong>Garuda/KLM do 4 feb (€ 825, 2×23 kg, nog 2 stoelen!)</strong> of <strong>Garuda 1-stop ma 1 feb (€ 799 + € 20 Sorong)</strong> de beste 1-ticket optie; met self-transfer is <strong>Etihad + Garuda via Bali (€ 592† – € 597† Trip.com / € 650 Kiwi)</strong> nu het voordeligst.
        </p>
        <div className="esmee-stats">
          <div className="esmee-stat">
            <div className="esmee-stat-lbl">Beste 1-ticket heen</div>
            <div className="esmee-stat-val">€ 799</div>
          </div>
          <div className="esmee-stat">
            <div className="esmee-stat-lbl">Goedkoopst (self-transfer)</div>
            <div className="esmee-stat-val">€ 592</div>
          </div>
          <div className="esmee-stat">
            <div className="esmee-stat-lbl">Beste retour (12 dec)</div>
            <div className="esmee-stat-val">€ 1.135</div>
          </div>
          <div className="esmee-stat">
            <div className="esmee-stat-lbl">AOW + 3n Scuba Rep.</div>
            <div className="esmee-stat-val">€ 461</div>
          </div>
        </div>
      </section>

      <section>
        <div className="esmee-section-head">
          <div>
            <h2>Kaart: Sorong → Waisai → Scuba Republic → Kri</h2>
            <p className="esmee-muted">Ferry Waisai vaart dagelijks om 09:00 en 14:00 (±2 uur). Landt je vlucht om ±06:00, dan haal je de ochtendferry van 09:00.</p>
          </div>
        </div>
        <EsmeeMap
          pins={HEEN_PINS}
          routes={HEEN_ROUTES}
          selectedId={selectedPin}
          onSelect={setSelectedPin}
          height={340}
          title="Route heenreis"
        />
      </section>

      <section>
        <div className="esmee-section-head">
          <h2>Alle 30 onderzochte vluchten (heenvluchten bijgewerkt 22 dec 2026; retour/terug 12 dec 2026)</h2>
          <p className="esmee-muted">Klik op een rij voor het volledige Skyscanner-stappenplan per vlucht, overstap en bagage in kg.</p>
        </div>
        <FlightExplorer
          picks={RA_FLIGHT_PICKS}
          tables={RA_FLIGHT_TABLES}
          alerts={RA_FLIGHT_ALERTS}
        />
      </section>

      <EsmeeRegionBreak flip />

      <section>
        <div className="esmee-section-head">
          <div>
            <h2>Nog kiezen: aankomst 4 feb of 7 feb?</h2>
            <p className="esmee-muted">Je aangetoonde start is in beraad tussen eerder komen (+2 dagen funduiken) of rustiger starten op 7 feb.</p>
          </div>
        </div>
        <div className="esmee-table-wrap">
          <table className="esmee-table">
            <thead>
              <tr>
                {AOW_VARIANT_COMPARE.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {AOW_VARIANT_COMPARE.rows.map((row, i) => (
                <tr key={i}>
                  <td><strong>{row[0]}</strong></td>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="esmee-muted" style={{ fontSize: "12.5px", marginTop: "8px" }}>{AOW_VARIANT_COMPARE.footnote}</p>
      </section>

      <DetailGate min={2}>
        <section>
          <div className="esmee-section-head">
            <div>
              <h2>Vergelijking 9 duikscholen (AOW in Waisai / Kri)</h2>
              <p className="esmee-muted">SSI Advanced Adventurer wordt overal als gelijkwaardig aan PADI AOW erkend.</p>
            </div>
          </div>
          <div className="esmee-table-wrap">
            <table className="esmee-table">
              <thead>
                <tr>
                  <th>Duikschool</th>
                  <th>Locatie</th>
                  <th>Organisatie</th>
                  <th>Cursus + 3n + boot</th>
                  <th>Verblijf &amp; beschikbaarheid</th>
                </tr>
              </thead>
              <tbody>
                {DIVE_SCHOOLS.map((ds) => (
                  <tr key={ds.name} className={ds.pick ? "is-pick" : ds.name.includes("Yenkoranu") ? "is-avoid" : ""}>
                    <td>
                      <strong>{ds.name}</strong>
                      {ds.url && (
                        <div style={{ marginTop: "4px" }}>
                          <a href={ds.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: "12.5px", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                            Website <ExternalLink size={12} />
                          </a>
                        </div>
                      )}
                    </td>
                    <td>{ds.location}</td>
                    <td><span className="esmee-pill quiet">{ds.agency}</span></td>
                    <td><strong>{ds.costCourseAndStay}</strong></td>
                    <td>
                      <div>{ds.bedType}</div>
                      <div className="esmee-muted" style={{ fontSize: "12.5px" }}>{ds.availability}</div>
                      {ds.caveat && <div style={{ fontSize: "12.5px", color: "var(--amber)", marginTop: "3px" }}>{ds.caveat}</div>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </DetailGate>
    </>
  );
}
