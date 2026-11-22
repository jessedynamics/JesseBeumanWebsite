"use client";

import { useEffect, useRef, useState } from "react";
import type { FeatureClip } from "@/data/games";

export function FeatureShowcase({
  id,
  heading,
  intro,
  features,
}: {
  id?: string;
  heading: string;
  intro: string;
  features: FeatureClip[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const active = features[activeIndex];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReduced(mq.matches);
      if (mq.matches) setPaused(true);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    if (paused) {
      v.pause();
    } else {
      v.play().catch(() => {});
    }
  }, [activeIndex, paused]);

  const selectFeature = (idx: number) => {
    setActiveIndex(idx);
    setProgress(0);
    if (!reduced) setPaused(false);
  };

  const step = (delta: number) => {
    selectFeature((activeIndex + delta + features.length) % features.length);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (paused) {
      setPaused(false);
      v.play().catch(() => {});
    } else {
      setPaused(true);
      v.pause();
    }
  };

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      selectFeature((idx + 1) % features.length);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      selectFeature((idx - 1 + features.length) % features.length);
    }
  };

  return (
    <section id={id}>
      <div className="wrap">
        <div className="games-head">
          <h2>{heading}</h2>
          <p>{intro}</p>
        </div>

        <div className="showcase">
          <div className="showcase-list">
            <div className="showcase-tabs" role="tablist" aria-label={heading}>
              {features.map((feat, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={feat.id}
                    type="button"
                    role="tab"
                    id={`tab-${id ?? "feat"}-${feat.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${id ?? "feat"}`}
                    className={isSelected ? "showcase-tab active" : "showcase-tab"}
                    onClick={() => selectFeature(idx)}
                    onKeyDown={(e) => onTabKeyDown(e, idx)}
                  >
                    <span className="showcase-tab-head">
                      <strong>{feat.title}</strong>
                      <span className="showcase-arrow" aria-hidden="true">
                        {isSelected ? "Playing" : "Watch"}
                      </span>
                    </span>
                    <span className="showcase-tab-desc">{feat.summary}</span>
                  </button>
                );
              })}
            </div>

            <div className="showcase-controls">
              <div className="showcase-nav">
                <button type="button" className="btn btn-plain btn-sm" onClick={() => step(-1)} aria-label="Previous feature">
                  ← Previous
                </button>
                <span className="showcase-count" aria-live="polite">
                  {activeIndex + 1} / {features.length}
                </span>
                <button type="button" className="btn btn-plain btn-sm" onClick={() => step(1)} aria-label="Next feature">
                  Next →
                </button>
              </div>
              <button type="button" className="showcase-toggle" onClick={togglePlay}>
                {paused ? "Play clip" : "Pause"}
              </button>
            </div>
          </div>

          <div
            className="showcase-stage"
            role="tabpanel"
            id={`panel-${id ?? "feat"}`}
            aria-labelledby={`tab-${id ?? "feat"}-${active.id}`}
          >
            <div className="phone-frame">
              <div className="phone-screen">
                <video
                  ref={videoRef}
                  key={active.video}
                  src={active.video}
                  poster={active.poster}
                  autoPlay={!reduced}
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label={active.alt}
                  onTimeUpdate={(e) => {
                    const el = e.currentTarget;
                    if (el.duration) setProgress((el.currentTime / el.duration) * 100);
                  }}
                />
                {paused && (
                  <button
                    type="button"
                    className="phone-play-overlay"
                    onClick={togglePlay}
                    aria-label={`Play ${active.title} clip`}
                  >
                    Play clip
                  </button>
                )}
              </div>
              <div className="phone-bar" aria-hidden="true">
                <span className="phone-progress" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <p className="showcase-caption">{active.title}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
