"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Globe, MessageSquare, RotateCcw, Send } from "lucide-react";
import { buildTravelResearchContext } from "@/data/esmee/ai-context";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  sources?: { title: string; url: string }[];
}

const STARTER_QUESTIONS = [
  "Welke jungle past het best bij mijn 2 budgetweken?",
  "Wat moeten we regelen voor visum & Suikerfeest?",
  "Wat zijn de voor- en nadelen van Indos op Gam?",
  "Welke vluchten zijn het slimst van Sorong naar Maleisië of Sumatra?",
];

const INTERNAL_ROUTES = new Set([
  "/esmee",
  "/esmee/heenreis",
  "/esmee/raja-ampat",
  "/esmee/jungle",
  "/esmee/praktisch",
  "/esmee/archief",
]);

/** Lightweight safe formatter for bold (**text**) and clickable /esmee/... paths. */
function renderInline(line: string): React.ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*|\/esmee(?:\/[a-z-]+)?)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (INTERNAL_ROUTES.has(part)) {
      return (
        <Link key={idx} href={part} style={{ fontWeight: 700, color: "var(--action)" }}>
          {part}
        </Link>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function AnswerBody({ text }: { text: string }) {
  const lines = text.split("\n");
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyBase: number) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={`ul-${keyBase}`} style={{ margin: "6px 0", paddingLeft: "20px" }}>
        {listItems.map((item, i) => (
          <li key={i} style={{ marginBottom: "3px" }}>
            {renderInline(item)}
          </li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((raw, idx) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      flushList(idx);
      return;
    }
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      listItems.push(trimmed.slice(2));
      return;
    }
    flushList(idx);
    blocks.push(
      <p key={`p-${idx}`} style={{ margin: "5px 0" }}>
        {renderInline(trimmed)}
      </p>
    );
  });
  flushList(lines.length);

  return <div>{blocks}</div>;
}

export function TravelAskBar({ passHash }: { passHash: string }) {
  const pathname = usePathname();
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [useWebSearch, setUseWebSearch] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [collapsed, setCollapsed] = useState(false);

  const context = useMemo(() => buildTravelResearchContext(pathname || "/esmee"), [pathname]);

  async function askQuestion(rawText: string) {
    const q = rawText.trim();
    if (!q || loading) return;

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      setError("Supabase-gegevens ontbreken in deze build. Controleer NEXT_PUBLIC_SUPABASE_URL en NEXT_PUBLIC_SUPABASE_ANON_KEY.");
      return;
    }

    const nextMessages: ChatMessage[] = [...messages, { role: "user", text: q }];
    setMessages(nextMessages);
    setQuestion("");
    setError("");
    setCollapsed(false);
    setLoading(true);

    try {
      const endpoint = `${supabaseUrl.replace(/\/$/, "")}/functions/v1/esmee-ask`;
      const resp = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`,
        },
        body: JSON.stringify({
          passHash,
          messages: nextMessages.slice(-12).map((m) => ({ role: m.role, text: m.text })),
          context,
          useWebSearch,
        }),
      });

      const data = await resp.json().catch(() => null);

      if (!resp.ok) {
        if (resp.status === 404) {
          setError(
            "De Supabase Edge Function 'esmee-ask' staat nog niet live. Deploy eerst supabase/functions/esmee-ask/index.ts in Supabase en voeg de secret GEMINI_API_KEY toe."
          );
        } else {
          setError(data?.error || `Fout bij ophalen van antwoord (HTTP ${resp.status}).`);
        }
        return;
      }

      const answer = typeof data?.answer === "string" ? data.answer : "";
      const sources = Array.isArray(data?.sources) ? data.sources : [];
      if (!answer) {
        setError("Geen antwoord ontvangen van Gemini.");
        return;
      }
      setMessages((prev) => [...prev, { role: "assistant", text: answer, sources }]);
    } catch {
      setError(
        "Kan de Supabase Edge Function 'esmee-ask' nog niet bereiken. Controleer of de functie in Supabase is gedeployed en of GEMINI_API_KEY is ingesteld."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void askQuestion(question);
  }

  function handleReset() {
    setMessages([]);
    setError("");
    setQuestion("");
  }

  return (
    <section className="ask-bar" aria-label="Stel een vraag over onze reis">
      <div className="ask-bar-head">
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <span className="esmee-pill mark">
            <MessageSquare size={13} aria-hidden="true" />
            Reisassistent · Gemini
          </span>
          <strong style={{ fontFamily: "var(--display)", fontSize: "17px" }}>
            Vraag iets over onze reis
          </strong>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <label className="ask-toggle">
            <input
              type="checkbox"
              checked={useWebSearch}
              onChange={(e) => setUseWebSearch(e.target.checked)}
            />
            <Globe size={13} aria-hidden="true" />
            <span>Live Google-check</span>
          </label>
          {messages.length > 0 && (
            <>
              <button
                type="button"
                className="esmee-btn esmee-btn-sm"
                onClick={() => setCollapsed((v) => !v)}
              >
                {collapsed ? `Toon chat (${messages.length})` : "Verberg chat"}
              </button>
              <button
                type="button"
                className="esmee-btn esmee-btn-sm"
                onClick={handleReset}
                title="Gesprek wissen"
              >
                <RotateCcw size={13} aria-hidden="true" />
                Wis
              </button>
            </>
          )}
        </div>
      </div>

      <form className="ask-form" onSubmit={handleSubmit}>
        <input
          className="ask-input"
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Hey moppie, wat wil je weten?"
          aria-label="Jouw vraag over de reis"
          maxLength={2000}
          disabled={loading}
        />
        <button
          className="esmee-btn esmee-btn-main"
          type="submit"
          disabled={loading || !question.trim()}
          style={{ whiteSpace: "nowrap" }}
        >
          <Send size={15} aria-hidden="true" />
          {loading ? "Bezig..." : "Stel vraag"}
        </button>
      </form>

      {messages.length === 0 && (
        <div className="ask-chips">
          {STARTER_QUESTIONS.map((sq) => (
            <button
              key={sq}
              type="button"
              className="ask-chip"
              disabled={loading}
              onClick={() => void askQuestion(sq)}
            >
              {sq}
            </button>
          ))}
        </div>
      )}

      {error && <div className="esmee-alert red">{error}</div>}

      {messages.length > 0 && !collapsed && (
        <div className="ask-thread">
          {messages.map((m, idx) => (
            <div key={idx} className={m.role === "user" ? "ask-msg-user" : "ask-msg-ai"}>
              <div className="ask-msg-lbl">{m.role === "user" ? "Jij" : "Gemini"}</div>
              {m.role === "user" ? <p>{m.text}</p> : <AnswerBody text={m.text} />}
              {m.sources && m.sources.length > 0 && (
                <div className="ask-sources">
                  {m.sources.map((src, si) => (
                    <a
                      key={si}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="esmee-pill quiet"
                      style={{ textDecoration: "none", fontSize: "11.5px" }}
                    >
                      {src.title}
                      <ExternalLink size={11} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="ask-msg-ai">
              <div className="ask-msg-lbl">Gemini</div>
              <p className="esmee-muted">Gemini doorzoekt het reisdossier{useWebSearch ? " en kijkt eventueel even live op Google" : ""}...</p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
