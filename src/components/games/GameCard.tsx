"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { statusLabel, type Game } from "@/data/games";

export function GameCard({ game, variant }: { game: Game; variant: "featured" | "wip" }) {
  const artRef = useRef<HTMLSpanElement>(null);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const el = artRef.current;
    if (!el || !game.art || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        setFlipped(true);
        io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [game.art]);

  const inner = (
    <>
      {game.screenshot ? (
        <div className="game-shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={game.screenshot}
            alt={game.screenshotAlt ?? `${game.name} gameplay screenshot`}
            loading="lazy"
          />
        </div>
      ) : game.art ? (
        <span className="game-art" aria-hidden="true" ref={artRef}>
          {game.art.map((digit, i) => (
            <span key={i} className={flipped && i === game.art!.length - 1 ? "flip" : undefined}>
              {digit}
            </span>
          ))}
        </span>
      ) : null}

      <div className="game-copy">
        <span className="status">{statusLabel[game.status]}</span>
        <h3>{game.name}</h3>
        <p>{game.tagline}</p>
        {game.href ? <span className="more">See the game →</span> : null}
      </div>
    </>
  );

  if (game.href) {
    return (
      <Link className={variant === "featured" ? "game featured" : "game"} href={game.href}>
        {inner}
      </Link>
    );
  }
  return <div className="game wip">{inner}</div>;
}
