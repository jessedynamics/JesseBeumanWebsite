"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock } from "lucide-react";
import { DetailRail } from "./DetailLevelContext";
import { TravelAskBar } from "./TravelAskBar";

const AUTH_STORAGE_KEY = "esmee_auth_v1";
const PASS_SHA256 = "f8a5da214f3f6c281e008924914e7decf9a13637737204589eed04379dc600a8";

/** Compact pure-JS SHA-256 fallback in case crypto.subtle is unavailable (e.g. non-HTTPS LAN preview). */
function fallbackHash(str: string): string {
  function rightRotate(value: number, amount: number) {
    return (value >>> amount) | (value << (32 - amount));
  }
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = "";
  const words: number[] = [];
  const asciiBitLength = str.length * 8;
  const hash: number[] = [];
  const k: number[] = [];
  let primeCounter = 0;
  const isComposite: Record<number, number> = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  let ascii = str + "\x80";
  while ((ascii.length % 64) - 56) ascii += "\x00";
  for (let i = 0; i < ascii.length; i++) {
    const j = ascii.charCodeAt(i);
    if (j >> 8) return "";
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;
  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const a = hash[0], e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash.unshift((temp1 + temp2) | 0);
      hash.pop();
      hash[4] = (hash[4] + temp1) | 0;
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? "0" : "") + b.toString(16);
    }
  }
  return result;
}

async function sha256Hex(input: string): Promise<string> {
  if (typeof window !== "undefined" && window.crypto?.subtle) {
    try {
      const enc = new TextEncoder().encode(input);
      const buf = await window.crypto.subtle.digest("SHA-256", enc);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    } catch {
      return fallbackHash(input);
    }
  }
  return fallbackHash(input);
}

const PLAN_LINKS = [
  { href: "/esmee", label: "Overzicht" },
  { href: "/esmee/heenreis", label: "Heenreis & AOW" },
  { href: "/esmee/raja-ampat", label: "Raja Ampat & Misool" },
  { href: "/esmee/jungle", label: "Jungle + 2 wkn Esmee" },
  { href: "/esmee/praktisch", label: "Praktisch" },
];

export function EsmeeRegionBreak({ flip = false }: { flip?: boolean }) {
  const d = flip
    ? "M0 20 H180 V4 H460 V20 H700 V4 H1020 V20 H1200"
    : "M0 4 H300 V20 H520 V4 H780 V20 H960 V4 H1200";
  return (
    <svg className="esmee-region-break" viewBox="0 0 1200 24" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill="none" strokeWidth="3" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function EsmeeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [checked, setChecked] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      if (sessionStorage.getItem(AUTH_STORAGE_KEY) === "1") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUnlocked(true);
      }
    } catch {
      // ignore storage errors
    }
    setChecked(true);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = input.trim();
    const digest = await sha256Hex(cleaned);
    if (digest === PASS_SHA256) {
      try {
        sessionStorage.setItem(AUTH_STORAGE_KEY, "1");
      } catch {
        // ignore storage errors
      }
      setUnlocked(true);
      setError("");
      setInput("");
    } else {
      setError("Onjuiste code. Probeer het opnieuw.");
    }
  }

  function handleLock() {
    try {
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore
    }
    setUnlocked(false);
    setInput("");
    setError("");
  }

  if (!checked) {
    return (
      <div className="esmee-app">
        <div className="esmee-gate" />
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="esmee-app">
        <div className="esmee-gate">
          <div className="esmee-gate-card">
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span className="esmee-gate-mark" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
              <div>
                <h1 style={{ fontSize: "24px" }}>Raja Ampat &amp; Azië 2027</h1>
                <span className="esmee-muted" style={{ fontSize: "13px" }}>
                  Privé-overzicht · Jesse &amp; Esmee
                </span>
              </div>
            </div>
            <p>Voer de toegangscode in om het volledige reisonderzoek te bekijken.</p>
            <form className="esmee-gate-form" onSubmit={handleSubmit}>
              <input
                className="esmee-gate-input"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                autoFocus
                placeholder="••••"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (error) setError("");
                }}
                aria-label="Toegangscode"
              />
              {error && <div className="esmee-gate-err">{error}</div>}
              <button className="esmee-btn esmee-btn-main" type="submit">
                Openen
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const normalizedPath = pathname?.replace(/\/$/, "") || "/esmee";

  return (
    <div className="esmee-app">
      <header className="esmee-header">
        <div className="esmee-header-inner">
          <Link href="/esmee" className="esmee-brand">
            <span className="esmee-brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
            Reisoverzicht 2027
          </Link>

          <nav className="esmee-nav" aria-label="Reisoverzicht navigatie">
            <div className="esmee-nav-group" aria-label="Huidig plan">
              {PLAN_LINKS.map((link) => {
                const isActive = normalizedPath === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`esmee-nav-link ${isActive ? "active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <span className="esmee-nav-sep" aria-hidden="true" />

            <Link
              href="/esmee/archief"
              className={`esmee-nav-link archive ${normalizedPath === "/esmee/archief" ? "active" : ""}`}
              aria-current={normalizedPath === "/esmee/archief" ? "page" : undefined}
            >
              Archief
            </Link>

            <button
              type="button"
              className="esmee-btn esmee-btn-sm"
              onClick={handleLock}
              title="Pagina weer vergrendelen"
            >
              <Lock size={14} aria-hidden="true" />
              Vergrendel
            </button>
          </nav>
        </div>
      </header>

      <div className="esmee-shell-grid">
        <main className="esmee-main">
          <TravelAskBar passHash={PASS_SHA256} />
          {children}
        </main>
        <DetailRail />
      </div>

      <footer className="esmee-footer">
        <div className="esmee-footer-inner">
          <span>Alle bedragen zijn in euro&apos;s (€). Peildata staan bij elk onderdeel vermeld.</span>
          <span>Privé-overzicht Jesse &amp; Esmee — niet geïndexeerd en nergens gelinkt op de website.</span>
        </div>
      </footer>
    </div>
  );
}
