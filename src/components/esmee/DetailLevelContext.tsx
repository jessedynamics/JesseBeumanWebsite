"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { DetailLevel } from "@/data/esmee/types";

const STORAGE_KEY = "esmee_detail_level_v1";

interface DetailContextValue {
  level: DetailLevel;
  setLevel: (lvl: DetailLevel) => void;
}

const DetailLevelContext = createContext<DetailContextValue>({
  level: 2,
  setLevel: () => {},
});

const LEVELS: { value: DetailLevel; label: string; desc: string }[] = [
  { value: 1, label: "Snel overzicht", desc: "Samenvatting, advies, kaart & kerncijfers" },
  { value: 2, label: "Standaard", desc: "+ tabellen, pro's/cons & vlucht-rijen" },
  { value: 3, label: "Uitgebreid", desc: "+ volledige vluchtkaarten & alternatieven" },
  { value: 4, label: "Alles + links", desc: "+ alle links, peildata & eigen notities" },
];

export function DetailLevelProvider({ children }: { children: React.ReactNode }) {
  const [level, setLevelState] = useState<DetailLevel>(2);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY));
      if (saved === 1 || saved === 2 || saved === 3 || saved === 4) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLevelState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLevel = (lvl: DetailLevel) => {
    setLevelState(lvl);
    try {
      localStorage.setItem(STORAGE_KEY, String(lvl));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <DetailLevelContext.Provider value={{ level, setLevel }}>
      {children}
    </DetailLevelContext.Provider>
  );
}

export function useDetailLevel() {
  return useContext(DetailLevelContext);
}

export function DetailGate({
  min,
  children,
}: {
  min: DetailLevel;
  children: React.ReactNode;
}) {
  const { level } = useDetailLevel();
  if (level < min) return null;
  return <>{children}</>;
}

export function DetailRail() {
  const { level, setLevel } = useDetailLevel();
  const current = LEVELS.find((l) => l.value === level) ?? LEVELS[1];

  return (
    <aside className="detail-rail" aria-label="Detailniveau instellen">
      <div className="detail-rail-head">
        <span className="detail-rail-title">Detailniveau</span>
        <span className="detail-rail-badge">
          {level}/4 · {current.label}
        </span>
      </div>

      <div className="detail-rail-mobile-row">
        <input
          className="detail-slider"
          type="range"
          min={1}
          max={4}
          step={1}
          value={level}
          aria-label="Schuif voor detailniveau"
          onChange={(e) => setLevel(Number(e.target.value) as DetailLevel)}
        />
      </div>

      <div className="detail-stops">
        {LEVELS.map((item) => (
          <button
            key={item.value}
            type="button"
            className={`detail-stop-btn ${level === item.value ? "active" : ""}`}
            onClick={() => setLevel(item.value)}
          >
            <span className="detail-stop-num">{item.value}</span>
            <span>
              <strong>{item.label}</strong>
              <br />
              <span style={{ fontSize: "12px" }}>{item.desc}</span>
            </span>
          </button>
        ))}
      </div>

      <p className="detail-rail-hint">
        Schuif opzij om razendsnel van overzicht naar alle vluchtschema&apos;s, links en notities te gaan.
      </p>
    </aside>
  );
}
