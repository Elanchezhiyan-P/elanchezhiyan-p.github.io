import { useEffect, useRef, useState } from "react";
import type { Map as MapLibreMap, StyleSpecification } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

type MapMode = "street" | "satellite";

// City-level location only; no precise address is published.
const CENTER: [number, number] = [76.9558, 11.0168];
const ZOOM = 10.5;

const STREET_STYLE = "https://tiles.openfreemap.org/styles/liberty";

const SATELLITE_STYLE: StyleSpecification = {
  version: 8,
  sources: {
    esri: {
      type: "raster",
      tiles: [
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      ],
      tileSize: 256,
      maxzoom: 19,
      attribution:
        "Imagery &copy; Esri, Maxar, Earthstar Geographics, and the GIS User Community",
    },
    esriLabels: {
      type: "raster",
      tiles: [
        "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      ],
      tileSize: 256,
      maxzoom: 19,
    },
  },
  layers: [
    { id: "esri", type: "raster", source: "esri" },
    { id: "esri-labels", type: "raster", source: "esriLabels" },
  ],
};

const LocationMap = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const [mode, setMode] = useState<MapMode>("street");
  const modeRef = useRef<MapMode>("street");
  const [failed, setFailed] = useState(false);

  // Load MapLibre only once the map scrolls near the viewport.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    let cancelled = false;

    const start = async () => {
      try {
        const [maplibre, { default: workerUrl }] = await Promise.all([
          import("maplibre-gl"),
          // v6 ships its worker as a separate module; Vite bundles it and gives the URL.
          import("maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url"),
        ]);
        maplibre.setWorkerUrl(workerUrl);
        if (cancelled || !containerRef.current) return;
        const map = new maplibre.Map({
          container: containerRef.current,
          style: modeRef.current === "street" ? STREET_STYLE : SATELLITE_STYLE,
          center: CENTER,
          zoom: ZOOM,
          minZoom: 4,
          cooperativeGestures: true,
          attributionControl: { compact: true },
        });
        map.addControl(new maplibre.NavigationControl({ showCompass: false }), "top-right");
        // A failed tile is not fatal; only a missing style leaves the map blank.
        map.on("error", () => {
          if (!map.getStyle()) setFailed(true);
        });
        mapRef.current = map;
      } catch {
        if (!cancelled) setFailed(true);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          void start();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(wrapper);

    return () => {
      cancelled = true;
      observer.disconnect();
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  const switchMode = (next: MapMode) => {
    if (next === modeRef.current) return;
    modeRef.current = next;
    setMode(next);
    mapRef.current?.setStyle(next === "street" ? STREET_STYLE : SATELLITE_STYLE);
  };

  return (
    <div ref={wrapperRef} className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
      <div
        ref={containerRef}
        className="h-56 w-full bg-slate-100 dark:bg-slate-800"
        role="region"
        aria-label="Map of Coimbatore, Tamil Nadu, India"
      />
      {failed && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-100 text-sm text-slate-500 dark:bg-slate-800 dark:text-slate-400">
          Map could not be loaded.
        </div>
      )}
      <div
        className="absolute left-2 top-2 flex overflow-hidden rounded-md border border-slate-200 bg-white text-xs font-medium shadow-sm dark:border-slate-700 dark:bg-slate-900"
        role="group"
        aria-label="Map type"
      >
        {(["street", "satellite"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => switchMode(m)}
            aria-pressed={mode === m}
            className={`px-2.5 py-1 capitalize transition-colors ${
              mode === m
                ? "bg-blue-600 theme-green:bg-green-700 text-white"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LocationMap;
