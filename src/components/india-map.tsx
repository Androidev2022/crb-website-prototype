"use client";

import india from "@svg-maps/india";
import { useState } from "react";

import { stateName } from "@/lib/states";

/**
 * Prototype map using @svg-maps/india. For production, replace with an
 * official Survey of India–compliant GeoJSON (Mapbox/Leaflet per the tech plan).
 */
export function IndiaMap({
  values,
  color,
  selected,
  onSelect,
  compact,
}: {
  values: Record<string, number>;
  color: string;
  selected?: string | null;
  onSelect?: (id: string | null) => void;
  compact?: boolean;
}) {
  const [hover, setHover] = useState<{ id: string; x: number; y: number } | null>(null);
  const max = Math.max(1, ...Object.values(values));

  return (
    <div className="relative">
      <svg viewBox={india.viewBox} className="w-full h-auto" role="img" aria-label={india.label}>
        {india.locations.map((l) => {
          const v = values[l.id] ?? 0;
          const isSel = selected === l.id;
          const opacity = v ? 0.25 + 0.75 * (v / max) : 1;
          return (
            <path
              key={l.id}
              d={l.path}
              fill={v ? color : "#E7E0CF"}
              fillOpacity={v ? opacity : 1}
              stroke={isSel ? "#13261F" : "#F5F1E8"}
              strokeWidth={isSel ? 2 : 0.8}
              className={onSelect ? "cursor-pointer transition-[fill-opacity] hover:brightness-90" : ""}
              onClick={() => onSelect?.(isSel ? null : l.id)}
              onMouseMove={(e) => {
                if (compact) return;
                const box = (e.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
                setHover({ id: l.id, x: e.clientX - box.left, y: e.clientY - box.top });
              }}
              onMouseLeave={() => setHover(null)}
              tabIndex={onSelect ? 0 : -1}
              onKeyDown={(e) => { if (e.key === "Enter") onSelect?.(isSel ? null : l.id); }}
              aria-label={`${l.name}: ${v} projects`}
            />
          );
        })}
      </svg>
      {hover && (
        <div className="pointer-events-none absolute z-10 rounded-lg bg-ink text-paper text-xs px-3 py-2 shadow-lg -translate-x-1/2 -translate-y-full"
          style={{ left: hover.x, top: hover.y - 10 }}>
          <p className="font-semibold">{stateName(hover.id)}</p>
          <p className="opacity-70">{values[hover.id] ?? 0} project{(values[hover.id] ?? 0) === 1 ? "" : "s"}</p>
        </div>
      )}
    </div>
  );
}
