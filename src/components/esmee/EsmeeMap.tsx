"use client";

import React, { useEffect, useRef, useState } from "react";
import type { Map as MapLibreMap, Marker as MapLibreMarker } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { MapPin, MapRoute } from "@/data/esmee/types";

interface EsmeeMapProps {
  pins: MapPin[];
  routes?: MapRoute[];
  height?: number;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  title?: string;
}

const TOPO_TILES = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}";
const SAT_TILES = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";

function buildStyle(mode: "map" | "sat") {
  return {
    version: 8 as const,
    sources: {
      base: {
        type: "raster" as const,
        tiles: [mode === "sat" ? SAT_TILES : TOPO_TILES],
        tileSize: 256,
        attribution: "Kaart: Esri",
      },
    },
    layers: [
      {
        id: "base-layer",
        type: "raster" as const,
        source: "base",
        minzoom: 0,
        maxzoom: 19,
      },
    ],
  };
}

export function EsmeeMap({
  pins,
  routes = [],
  height = 420,
  selectedId = null,
  onSelect,
  title,
}: EsmeeMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<MapLibreMarker[]>([]);
  const maplibreModRef = useRef<typeof import("maplibre-gl") | null>(null);

  const [mode, setMode] = useState<"map" | "sat">("map");
  const [ready, setReady] = useState(false);
  const [localSelected, setLocalSelected] = useState<string | null>(selectedId);

  const activeId = selectedId ?? localSelected;
  const activePin = pins.find((p) => p.id === activeId) ?? null;

  const fitAll = () => {
    const map = mapRef.current;
    const ml = maplibreModRef.current;
    if (!map || !ml || pins.length === 0) return;
    if (pins.length === 1) {
      map.flyTo({ center: [pins[0].coords.lng, pins[0].coords.lat], zoom: 10, duration: 500 });
      return;
    }
    const bounds = new ml.LngLatBounds();
    pins.forEach((p) => bounds.extend([p.coords.lng, p.coords.lat]));
    map.fitBounds(bounds, { padding: 56, maxZoom: 11.5, duration: 550 });
  };

  // Initialize map client-side only
  useEffect(() => {
    let cancelled = false;
    async function init() {
      if (!containerRef.current || mapRef.current) return;
      const ml = await import("maplibre-gl");
      if (cancelled || !containerRef.current) return;
      maplibreModRef.current = ml;

      const center: [number, number] =
        pins.length > 0 ? [pins[0].coords.lng, pins[0].coords.lat] : [120, 0];

      const map = new ml.Map({
        container: containerRef.current,
        style: buildStyle("map"),
        center,
        zoom: 4,
        attributionControl: false,
      });

      map.addControl(new ml.AttributionControl({ compact: true }), "bottom-right");
      map.addControl(new ml.NavigationControl({ showCompass: false }), "top-left");

      map.on("load", () => {
        if (cancelled) return;
        setReady(true);
      });

      mapRef.current = map;
    }
    init();
    return () => {
      cancelled = true;
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      setReady(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Switch tile mode
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    const src = map.getSource("base") as
      | { setTiles?: (tiles: string[]) => void }
      | undefined;
    if (src && typeof src.setTiles === "function") {
      src.setTiles([mode === "sat" ? SAT_TILES : TOPO_TILES]);
    }
  }, [mode, ready]);

  // Draw routes & markers whenever pins / routes / selection change
  useEffect(() => {
    const map = mapRef.current;
    const ml = maplibreModRef.current;
    if (!map || !ml || !ready) return;

    // Clear old markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // Update route lines via GeoJSON
    const pinMap = new Map(pins.map((p) => [p.id, p]));
    const features = routes
      .map((r) => {
        const a = pinMap.get(r.from);
        const b = pinMap.get(r.to);
        if (!a || !b) return null;
        return {
          type: "Feature" as const,
          properties: {
            color: r.color,
            style: r.style,
            width: r.width ?? (r.style === "dashed" ? 2.5 : 3),
          },
          geometry: {
            type: "LineString" as const,
            coordinates: [
              [a.coords.lng, a.coords.lat],
              [b.coords.lng, b.coords.lat],
            ],
          },
        };
      })
      .filter((f): f is NonNullable<typeof f> => f !== null);

    const solidFeatures = features.filter((f) => f.properties.style === "solid");
    const dashedFeatures = features.filter((f) => f.properties.style !== "solid");

    const upsertLineLayer = (
      id: string,
      data: typeof features,
      dash?: number[]
    ) => {
      const geojson = { type: "FeatureCollection" as const, features: data };
      const existing = map.getSource(id) as
        | { setData?: (d: typeof geojson) => void }
        | undefined;
      if (existing && typeof existing.setData === "function") {
        existing.setData(geojson);
      } else {
        map.addSource(id, { type: "geojson", data: geojson });
        map.addLayer({
          id: id + "-line",
          type: "line",
          source: id,
          layout: { "line-join": "round", "line-cap": "round" },
          paint: {
            "line-color": ["get", "color"],
            "line-width": ["get", "width"],
            "line-opacity": 0.88,
            ...(dash ? { "line-dasharray": dash } : {}),
          },
        });
      }
    };

    upsertLineLayer("esmee-routes-solid", solidFeatures);
    upsertLineLayer("esmee-routes-dashed", dashedFeatures, [2.2, 2]);

    // Add interactive pin markers
    pins.forEach((pin) => {
      const el = document.createElement("button");
      el.type = "button";
      const cls = ["esmee-map-pin", pin.group];
      if (pin.id === activeId) cls.push("selected");
      el.className = cls.join(" ");
      el.textContent = pin.shortLabel || pin.label;
      el.title = pin.label;
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        setLocalSelected(pin.id);
        onSelect?.(pin.id);
        map.easeTo({ center: [pin.coords.lng, pin.coords.lat], duration: 350 });
      });

      const marker = new ml.Marker({ element: el, anchor: "center" })
        .setLngLat([pin.coords.lng, pin.coords.lat])
        .addTo(map);
      markersRef.current.push(marker);
    });
  }, [pins, routes, activeId, ready, onSelect]);

  // Refit bounds when pin set changes (e.g. switching scenario)
  const pinsSignature = pins.map((p) => p.id).join("|");
  useEffect(() => {
    if (!ready) return;
    fitAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, pinsSignature]);

  return (
    <div className="esmee-map-box">
      <div className="esmee-map-controls">
        {title && (
          <span
            className="esmee-pill"
            style={{ background: "rgba(255,255,255,0.95)", fontWeight: 700 }}
          >
            {title}
          </span>
        )}
        <div className="esmee-map-seg" role="group" aria-label="Kaartstijl">
          <button
            type="button"
            className={mode === "map" ? "active" : ""}
            onClick={() => setMode("map")}
          >
            Kaart
          </button>
          <button
            type="button"
            className={mode === "sat" ? "active" : ""}
            onClick={() => setMode("sat")}
          >
            Satelliet
          </button>
        </div>
        <button
          type="button"
          className="esmee-btn esmee-btn-sm"
          style={{ padding: "5px 10px", fontSize: "12.5px" }}
          onClick={fitAll}
        >
          Reset zoom
        </button>
      </div>

      <div ref={containerRef} className="esmee-map-canvas" style={{ height }} />

      <div className="esmee-map-info">
        {activePin ? (
          <div>
            <strong style={{ fontFamily: "var(--display)" }}>{activePin.label}</strong>
            {activePin.badge && (
              <span className="esmee-pill mark" style={{ marginLeft: "8px", fontSize: "11.5px" }}>
                {activePin.badge}
              </span>
            )}
            {activePin.subtitle && (
              <div className="esmee-muted" style={{ fontSize: "13px", marginTop: "2px" }}>
                {activePin.subtitle}
              </div>
            )}
            {activePin.description && (
              <div style={{ fontSize: "13px", marginTop: "3px" }}>{activePin.description}</div>
            )}
          </div>
        ) : (
          <span className="esmee-muted">Klik op een punt op de kaart voor details.</span>
        )}
        <span className="esmee-muted" style={{ fontSize: "12px" }}>
          {pins.length} punten
        </span>
      </div>
    </div>
  );
}
