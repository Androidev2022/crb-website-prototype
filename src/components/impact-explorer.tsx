"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { projects, themes, interventions, themeBySlug } from "@/lib/data";
import type { ThemeSlug } from "@/lib/types";
import { IndiaMap } from "./india-map";
import { stateName } from "@/lib/states";
import { ThemeChip } from "./ui";

export function ImpactExplorer() {
  const [theme, setTheme] = useState<ThemeSlug | "all">("all");
  const [intervention, setIntervention] = useState<string>("all");
  const [state, setState] = useState<string | null>(null);

  const filtered = useMemo(
    () => projects.filter((p) => (theme === "all" || p.theme === theme) && (intervention === "all" || p.interventions.includes(intervention))),
    [theme, intervention]
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    filtered.forEach((p) => p.states.forEach((s) => (c[s] = (c[s] ?? 0) + 1)));
    return c;
  }, [filtered]);

  const list = state ? filtered.filter((p) => p.states.includes(state)) : filtered;
  const color = theme === "all" ? "#1D4436" : themeBySlug(theme)!.color;
  const ivOptions = interventions.filter((i) => theme === "all" || i.theme === theme);
  const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]);

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <FilterPill on={theme === "all"} onClick={() => { setTheme("all"); setIntervention("all"); }}>All themes</FilterPill>
        {themes.map((t) => (
          <FilterPill key={t.slug} on={theme === t.slug} color={t.color} onClick={() => { setTheme(t.slug); setIntervention("all"); }}>{t.name}</FilterPill>
        ))}
        <select value={intervention} onChange={(e) => setIntervention(e.target.value)}
          className="ml-auto rounded-full border border-line bg-white/60 px-4 py-2 text-sm">
          <option value="all">All intervention issues</option>
          {ivOptions.map((i) => <option key={i.slug} value={i.slug}>{i.name}</option>)}
        </select>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-8">
        <div className="rounded-3xl border border-line bg-white/40 p-6">
          <IndiaMap values={counts} color={color} selected={state} onSelect={setState} />
          <div className="mt-4 flex items-center gap-3 text-xs text-muted">
            <span>Fewer</span>
            <div className="h-2 w-32 rounded-full" style={{ background: `linear-gradient(90deg, ${color}40, ${color})` }} />
            <span>More projects</span>
          </div>
        </div>

        <div>
          {state ? (
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">State</p>
                <h2 className="font-display text-4xl mt-1">{stateName(state)}</h2>
                <p className="text-sm text-muted mt-1">{list.length} project{list.length === 1 ? "" : "s"} matching filters</p>
              </div>
              <button onClick={() => setState(null)} className="rounded-full border border-line p-2 hover:bg-paper-2" aria-label="Clear state"><X size={16} /></button>
            </div>
          ) : (
            <div>
              <p className="eyebrow">All India</p>
              <h2 className="font-display text-4xl mt-1">{filtered.length} projects in {ranked.length} states</h2>
              <p className="text-sm text-muted mt-1">Click a state on the map to see its projects.</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {ranked.slice(0, 8).map(([id, n]) => (
                  <button key={id} onClick={() => setState(id)} className="text-xs rounded-full border border-line px-2.5 py-1 hover:border-ink">
                    {stateName(id)} <span className="text-muted">· {n}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <ul className="mt-6 space-y-3">
            {list.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="group block rounded-2xl border border-line bg-white/50 p-4 hover:bg-white">
                  <div className="flex items-center justify-between gap-2">
                    <ThemeChip theme={p.theme} small />
                    <span className="text-xs text-muted">{p.period}</span>
                  </div>
                  <p className="mt-2 font-display text-lg leading-snug flex items-center justify-between gap-2">
                    {p.title} <ArrowRight size={16} className="shrink-0 opacity-0 group-hover:opacity-100 transition" />
                  </p>
                  <p className="text-xs text-muted mt-1">{p.states.map(stateName).join(" · ")}</p>
                </Link>
              </li>
            ))}
            {list.length === 0 && <li className="text-sm text-muted">No projects match these filters.</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}

function FilterPill({ on, color, onClick, children }: { on: boolean; color?: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm border transition ${on ? "text-paper border-transparent" : "border-line hover:border-ink"}`}
      style={on ? { background: color ?? "#13261F" } : undefined}>
      {children}
    </button>
  );
}
