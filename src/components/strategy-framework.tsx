"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, MousePointerClick } from "lucide-react";
import {
  crossCutting, interventions, operational, strategy, themes, values,
  interventionsForTheme, projectsForIntervention, projectsForTheme,
  knowledgeForIntervention, knowledgeForTheme, themeBySlug, interventionBySlug,
} from "@/lib/data";
import type { ThemeSlug } from "@/lib/types";

type Sel =
  | { kind: "core" }
  | { kind: "theme"; slug: ThemeSlug }
  | { kind: "intervention"; slug: string }
  | { kind: "dimension"; slug: string };

const SHORT: Record<string, string> = {
  "circular-apparel": "Apparel & Textiles",
  "food-loss-waste": "Food Loss & Waste",
  "circular-plastics": "Circular Plastics",
  "gender-wee": "Gender & WEE",
  "decent-work": "Decent Work",
  "ungp-bhr": "UNGPs on BHR",
  "just-transition": "Just Transition",
  "deforestation-free": "Deforestation-free",
  "regenerative-agriculture": "Regenerative Agri.",
  "business-biodiversity": "Biodiversity",
  "sme-decarbonisation": "SME Decarbonisation",
};

const C = 300; // svg centre
const rad = (a: number) => (a * Math.PI) / 180;
const pt = (r: number, a: number): [number, number] => [C + r * Math.cos(rad(a)), C + r * Math.sin(rad(a))];

function annulus(r0: number, r1: number, a0: number, a1: number, gap = 0.8) {
  const s = a0 + gap, e = a1 - gap;
  const large = e - s > 180 ? 1 : 0;
  const [x0, y0] = pt(r1, s), [x1, y1] = pt(r1, e), [x2, y2] = pt(r0, e), [x3, y3] = pt(r0, s);
  return `M${x0} ${y0} A${r1} ${r1} 0 ${large} 1 ${x1} ${y1} L${x2} ${y2} A${r0} ${r0} 0 ${large} 0 ${x3} ${y3} Z`;
}

function arcPath(r: number, a0: number, a1: number, reverse: boolean) {
  const [x0, y0] = pt(r, reverse ? a1 : a0), [x1, y1] = pt(r, reverse ? a0 : a1);
  return `M${x0} ${y0} A${r} ${r} 0 0 ${reverse ? 0 : 1} ${x1} ${y1}`;
}

export function StrategyFramework() {
  const [sel, setSel] = useState<Sel>({ kind: "core" });
  const [hoverTheme, setHoverTheme] = useState<ThemeSlug | null>(null);

  const layout = useMemo(() => {
    return themes.map((t, i) => {
      const a0 = -90 + i * 120, a1 = a0 + 120;
      const items = interventionsForTheme(t.slug);
      const step = 120 / items.length;
      return { t, a0, a1, items: items.map((it, j) => ({ it, a0: a0 + j * step, a1: a0 + (j + 1) * step })) };
    });
  }, []);

  const activeTheme: ThemeSlug | null =
    hoverTheme ??
    (sel.kind === "theme" ? sel.slug : sel.kind === "intervention" ? interventionBySlug(sel.slug)!.theme : null);

  const dim = (slug: ThemeSlug) => (activeTheme && activeTheme !== slug ? 0.28 : 1);

  return (
    <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-8 items-start">
      <div>
        {/* Values */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="eyebrow mr-1">Values</span>
          {values.map((v) => (
            <button key={v.slug} onClick={() => setSel({ kind: "dimension", slug: v.slug })}
              className={`text-xs rounded-full px-3 py-1 border transition ${sel.kind === "dimension" && sel.slug === v.slug ? "bg-ink text-paper border-ink" : "border-line hover:border-ink"}`}>
              {v.name}
            </button>
          ))}
        </div>

        <div className="rounded-3xl border border-line bg-white/40 p-3">
          <svg viewBox="0 0 600 600" className="w-full" role="img" aria-label="Strategy 2030 framework">
            {/* Cross-cutting outer band */}
            {crossCutting.map((d, i) => {
              const a0 = -90 + i * 180, a1 = a0 + 180;
              const on = sel.kind === "dimension" && sel.slug === d.slug;
              const reverse = i === 1 ? false : false;
              return (
                <g key={d.slug} className="cursor-pointer" onClick={() => setSel({ kind: "dimension", slug: d.slug })}>
                  <path d={annulus(262, 292, a0, a1, 0.6)} fill={on ? "#13261F" : "#E4DDCC"} className="transition-colors hover:fill-[#d6cdb8]" />
                  <path id={`cc-${i}`} d={arcPath(273, a0 + 20, a1 - 20, i === 1 ? true : reverse)} fill="none" />
                  <text fontSize="11.5" letterSpacing="2.5" fill={on ? "#F5F1E8" : "#3D4F47"} fontWeight="600" style={{ pointerEvents: "none" }}>
                    <textPath href={`#cc-${i}`} startOffset="50%" textAnchor="middle">{d.name.toUpperCase()} · CROSS-CUTTING</textPath>
                  </text>
                </g>
              );
            })}

            {layout.map(({ t, a0, a1, items }, ti) => (
              <g key={t.slug} opacity={dim(t.slug)} style={{ transition: "opacity .25s" }}
                onMouseEnter={() => setHoverTheme(t.slug)} onMouseLeave={() => setHoverTheme(null)}>
                {/* Interventions ring */}
                {items.map(({ it, a0: b0, a1: b1 }) => {
                  const on = sel.kind === "intervention" && sel.slug === it.slug;
                  const mid = (b0 + b1) / 2;
                  const flip = mid > 90 && mid < 270;
                  const [lx, ly] = pt(203, mid);
                  return (
                    <g key={it.slug} className="cursor-pointer" onClick={() => setSel({ kind: "intervention", slug: it.slug })}>
                      <path d={annulus(148, 256, b0, b1)} fill={on ? t.color : t.tint} stroke={t.color} strokeOpacity={0.35} className="transition-colors" />
                      <text x={lx} y={ly} transform={`rotate(${flip ? mid + 180 : mid} ${lx} ${ly})`} textAnchor="middle" dominantBaseline="middle"
                        fontSize="11" fontWeight="600" fill={on ? "#fff" : t.color} style={{ pointerEvents: "none" }}>
                        {SHORT[it.slug]}
                      </text>
                    </g>
                  );
                })}
                {/* Theme ring */}
                <g className="cursor-pointer" onClick={() => setSel({ kind: "theme", slug: t.slug })}>
                  <path d={annulus(92, 144, a0, a1)} fill={t.color} />
                  <path id={`th-${ti}`} d={arcPath(115, a0 + 8, a1 - 8, ti === 1)} fill="none" />
                  <text fontSize="14" fill="#fff" fontWeight="600" style={{ pointerEvents: "none" }} fontFamily="var(--font-display)">
                    <textPath href={`#th-${ti}`} startOffset="50%" textAnchor="middle">{t.name}</textPath>
                  </text>
                </g>
              </g>
            ))}

            {/* Core */}
            <g className="cursor-pointer" onClick={() => setSel({ kind: "core" })}>
              <circle cx={C} cy={C} r={86} fill={sel.kind === "core" ? "#13261F" : "#1D4436"} />
              <text x={C} y={C - 10} textAnchor="middle" fill="#F5F1E8" fontFamily="var(--font-display)" fontSize="20">Vision &amp;</text>
              <text x={C} y={C + 14} textAnchor="middle" fill="#F5F1E8" fontFamily="var(--font-display)" fontSize="20">Mission</text>
              <text x={C} y={C + 38} textAnchor="middle" fill="#F5F1E8" opacity={0.55} fontSize="10" letterSpacing="2">STRATEGY 2030</text>
            </g>
          </svg>

          {/* Operational elements as foundations */}
          <div className="grid grid-cols-3 gap-2 px-2 pb-2">
            {operational.map((d) => {
              const on = sel.kind === "dimension" && sel.slug === d.slug;
              return (
                <button key={d.slug} onClick={() => setSel({ kind: "dimension", slug: d.slug })}
                  className={`rounded-xl py-3 text-sm font-medium border transition ${on ? "bg-ink text-paper border-ink" : "border-line bg-paper hover:border-ink"}`}>
                  {d.name}
                  <span className="block text-[0.65rem] tracking-widest uppercase opacity-60 mt-0.5">Operational</span>
                </button>
              );
            })}
          </div>
        </div>
        <p className="mt-3 text-xs text-muted flex items-center gap-1.5"><MousePointerClick size={14} /> Select any ring, segment, value or foundation to explore.</p>
      </div>

      <DetailPanel sel={sel} onSelect={setSel} />
    </div>
  );
}

function DetailPanel({ sel, onSelect }: { sel: Sel; onSelect: (s: Sel) => void }) {
  let eyebrow = "", title = "", body = "", color = "#13261F";
  let related: React.ReactNode = null;

  if (sel.kind === "core") {
    eyebrow = "Strategic foundation"; title = "Vision & Mission";
    body = "";
    related = (
      <div className="space-y-5">
        <div><p className="eyebrow">Vision</p><p className="font-display text-xl mt-1 leading-snug">{strategy.vision}</p></div>
        <div><p className="eyebrow">Mission</p><p className="font-display text-xl mt-1 leading-snug">{strategy.mission}</p></div>
        <div>
          <p className="eyebrow mb-2">Thematic areas</p>
          <div className="flex flex-col gap-2">
            {themes.map((t) => (
              <button key={t.slug} onClick={() => onSelect({ kind: "theme", slug: t.slug })} className="flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium" style={{ background: t.tint, color: t.color }}>
                {t.name} <ArrowRight size={15} />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  } else if (sel.kind === "theme") {
    const t = themeBySlug(sel.slug)!;
    eyebrow = "Thematic area"; title = t.name; body = t.summary; color = t.color;
    related = (
      <>
        <List label="Intervention issues" items={interventionsForTheme(t.slug).map((i) => ({ key: i.slug, label: i.name, onClick: () => onSelect({ kind: "intervention", slug: i.slug }) }))} />
        <Counts projects={projectsForTheme(t.slug).length} knowledge={knowledgeForTheme(t.slug).length} />
        <Link href={`/themes/${t.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold mt-2" style={{ color }}>Go to {t.name} <ArrowRight size={15} /></Link>
      </>
    );
  } else if (sel.kind === "intervention") {
    const i = interventionBySlug(sel.slug)!;
    const t = themeBySlug(i.theme)!;
    eyebrow = `Intervention issue · ${t.name}`; title = i.name; body = i.summary; color = t.color;
    const ps = projectsForIntervention(i.slug), ks = knowledgeForIntervention(i.slug);
    related = (
      <>
        <List label="Related projects" items={ps.map((p) => ({ key: p.slug, label: p.title, href: `/projects/${p.slug}` }))} empty="No projects linked yet." />
        <List label="Knowledge resources" items={ks.map((k) => ({ key: k.slug, label: `${k.title}`, meta: k.type, href: `/knowledge-hub/${k.slug}` }))} empty="No resources linked yet." />
      </>
    );
  } else {
    const d = [...crossCutting, ...operational, ...values].find((x) => x.slug === sel.slug)!;
    eyebrow = d.kind === "cross-cutting" ? "Cross-cutting issue" : d.kind === "operational" ? "Operational element" : "Value";
    title = d.name; body = d.summary;
    related = d.kind !== "value" ? (
      <p className="text-sm text-ink-2">Applies across all {interventions.length} intervention issues and {themes.length} thematic areas.</p>
    ) : null;
  }

  return (
    <aside className="lg:sticky lg:top-24 rounded-3xl bg-white/70 border border-line p-7 min-h-[420px]">
      <p className="eyebrow" style={{ color }}>{eyebrow}</p>
      <h2 className="font-display text-3xl mt-2 leading-tight">{title}</h2>
      {body && <p className="mt-3 text-ink-2 leading-relaxed">{body}</p>}
      <div className="mt-6 space-y-6">{related}</div>
    </aside>
  );
}

function List({ label, items, empty }: { label: string; empty?: string; items: { key: string; label: string; meta?: string; href?: string; onClick?: () => void }[] }) {
  return (
    <div>
      <p className="eyebrow mb-2">{label}</p>
      {items.length === 0 ? <p className="text-sm text-muted">{empty}</p> : (
        <ul className="divide-y divide-line border-y border-line">
          {items.map((it) => {
            const inner = (<><span>{it.label}</span><span className="flex items-center gap-2 text-muted text-xs shrink-0">{it.meta}<ArrowRight size={14} /></span></>);
            const cls = "w-full flex items-center justify-between gap-3 py-2.5 text-sm text-left hover:text-forest";
            return <li key={it.key}>{it.href ? <Link href={it.href} className={cls}>{inner}</Link> : <button onClick={it.onClick} className={cls}>{inner}</button>}</li>;
          })}
        </ul>
      )}
    </div>
  );
}

function Counts({ projects, knowledge }: { projects: number; knowledge: number }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-xl bg-paper p-4"><p className="font-display text-3xl">{projects}</p><p className="text-xs text-muted">Projects</p></div>
      <div className="rounded-xl bg-paper p-4"><p className="font-display text-3xl">{knowledge}</p><p className="text-xs text-muted">Resources</p></div>
    </div>
  );
}
