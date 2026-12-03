"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { knowledge, themes, interventions, valueChains } from "@/lib/data";
import type { KnowledgeType } from "@/lib/types";
import { KnowledgeCard } from "./ui";

const TYPES: KnowledgeType[] = ["Report", "Policy Brief", "Case Study", "Toolkit", "Insight", "Event"];

// Client-side stand-in for Meilisearch: same facets, instant results.
export function KnowledgeSearch() {
  const [q, setQ] = useState("");
  const [types, setTypes] = useState<KnowledgeType[]>([]);
  const [theme, setTheme] = useState("all");
  const [intervention, setIntervention] = useState("all");
  const [chain, setChain] = useState("all");
  const [sort, setSort] = useState<"new" | "old" | "az">("new");

  const years = [...new Set(knowledge.map((k) => k.year))].sort((a, b) => b - a);
  const [year, setYear] = useState("all");

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const r = knowledge.filter((k) => {
      if (needle) {
        const hay = [k.title, k.summary, k.type, ...k.interventions.map((s) => interventions.find((i) => i.slug === s)?.name ?? "")].join(" ").toLowerCase();
        if (!needle.split(/\s+/).every((w) => hay.includes(w))) return false;
      }
      if (types.length && !types.includes(k.type)) return false;
      if (theme !== "all" && k.theme !== theme) return false;
      if (intervention !== "all" && !k.interventions.includes(intervention)) return false;
      if (chain !== "all" && !k.valueChains.includes(chain)) return false;
      if (year !== "all" && k.year !== Number(year)) return false;
      return true;
    });
    return r.sort((a, b) => (sort === "az" ? a.title.localeCompare(b.title) : sort === "new" ? b.year - a.year : a.year - b.year));
  }, [q, types, theme, intervention, chain, year, sort]);

  const active = types.length + [theme, intervention, chain, year].filter((x) => x !== "all").length;
  const reset = () => { setTypes([]); setTheme("all"); setIntervention("all"); setChain("all"); setYear("all"); setQ(""); };
  const typeCount = (t: KnowledgeType) => knowledge.filter((k) => k.type === t).length;

  return (
    <div className="grid lg:grid-cols-[270px_minmax(0,1fr)] gap-10">
      <aside className="space-y-7">
        <div>
          <p className="eyebrow mb-2">Type</p>
          <div className="space-y-1">
            {TYPES.map((t) => (
              <label key={t} className="flex items-center justify-between gap-2 text-sm py-1 cursor-pointer">
                <span className="flex items-center gap-2.5">
                  <input type="checkbox" className="accent-[#1D4436] size-4" checked={types.includes(t)}
                    onChange={() => setTypes((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]))} />
                  {t}
                </span>
                <span className="text-muted text-xs">{typeCount(t)}</span>
              </label>
            ))}
          </div>
        </div>
        <Select label="Thematic area" value={theme} onChange={(v) => { setTheme(v); setIntervention("all"); }} options={themes.map((t) => [t.slug, t.name])} />
        <Select label="Intervention issue" value={intervention} onChange={setIntervention}
          options={interventions.filter((i) => theme === "all" || i.theme === theme).map((i) => [i.slug, i.name])} />
        <Select label="Value chain" value={chain} onChange={setChain} options={valueChains.map((v) => [v.slug, v.name])} />
        <Select label="Year" value={year} onChange={setYear} options={years.map((y) => [String(y), String(y)])} />
        {active > 0 && <button onClick={reset} className="text-sm underline underline-offset-4">Clear all filters ({active})</button>}
      </aside>

      <div>
        <div className="relative">
          <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search reports, briefs, case studies…"
            className="w-full rounded-full border border-line bg-white/70 pl-13 pr-12 py-4 text-lg outline-none focus:border-ink" />
          {q && <button onClick={() => setQ("")} className="absolute right-4 top-1/2 -translate-y-1/2 p-1" aria-label="Clear search"><X size={18} /></button>}
        </div>
        <div className="flex items-center justify-between mt-5 mb-5">
          <p className="text-sm text-muted">{results.length} result{results.length === 1 ? "" : "s"}</p>
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="rounded-full border border-line bg-white/60 px-3 py-1.5 text-sm">
            <option value="new">Newest first</option>
            <option value="old">Oldest first</option>
            <option value="az">A–Z</option>
          </select>
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {results.map((k) => <KnowledgeCard key={k.slug} k={k} />)}
        </div>
        {results.length === 0 && (
          <div className="rounded-2xl border border-dashed border-line p-10 text-center text-muted">
            No resources match. <button onClick={reset} className="underline">Reset filters</button>
          </div>
        )}
      </div>
    </div>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[][] }) {
  return (
    <div>
      <p className="eyebrow mb-2">{label}</p>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-xl border border-line bg-white/60 px-3 py-2.5 text-sm">
        <option value="all">All</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </div>
  );
}
