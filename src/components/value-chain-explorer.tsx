"use client";

import Link from "next/link";
import { useState } from "react";
import { AlertTriangle, ArrowRight, Users, Sprout, Factory, Cog, Truck, ShoppingBag, Recycle, Target, FolderOpen, BookOpen } from "lucide-react";
import { valueChains, themeBySlug, interventionBySlug, projects, knowledge } from "@/lib/data";

const stageIcon: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number }>> = {
  inputs: Sprout, production: Factory, processing: Cog, distribution: Truck, consumption: ShoppingBag, "end-of-life": Recycle,
};

const tabs = [
  { key: "challenges", label: "Sustainability challenges", icon: AlertTriangle },
  { key: "interventions", label: "CRB interventions", icon: Target },
  { key: "stakeholders", label: "Stakeholders & actors", icon: Users },
  { key: "projects", label: "Relevant projects", icon: FolderOpen },
  { key: "knowledge", label: "Research & case studies", icon: BookOpen },
] as const;

export function ValueChainExplorer() {
  const [chainSlug, setChainSlug] = useState(valueChains[0].slug);
  const [stageKey, setStageKey] = useState(valueChains[0].stages[0].key);
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("challenges");

  const chain = valueChains.find((v) => v.slug === chainSlug)!;
  const stage = chain.stages.find((s) => s.key === stageKey) ?? chain.stages[0];
  const theme = themeBySlug(chain.theme)!;
  const stageIdx = chain.stages.indexOf(stage);

  const relProjects = projects.filter((p) => p.valueChains.includes(chain.slug) && p.interventions.some((i) => stage.interventions.includes(i)));
  const relKnowledge = knowledge.filter((k) => k.valueChains.includes(chain.slug) && k.interventions.some((i) => stage.interventions.includes(i)));

  return (
    <div className="space-y-10">
      {/* Step 1 */}
      <div>
        <Step n={1} label="Choose a value chain" />
        <div className="grid md:grid-cols-3 gap-4">
          {valueChains.map((v) => {
            const t = themeBySlug(v.theme)!;
            const on = v.slug === chainSlug;
            return (
              <button key={v.slug} onClick={() => { setChainSlug(v.slug); setStageKey(v.stages[0].key); }}
                className={`text-left flex flex-col justify-start rounded-2xl p-5 border-2 transition ${on ? "shadow-sm" : "border-transparent bg-white/40 hover:bg-white/80"}`}
                style={on ? { borderColor: t.color, background: t.tint } : undefined}>
                <p className="eyebrow" style={{ color: t.color }}>{t.name}</p>
                <p className="font-display text-2xl mt-1">{v.name}</p>
                <p className="text-sm text-ink-2 mt-2 leading-relaxed">{v.summary}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2 */}
      <div>
        <Step n={2} label="Explore value chain stages" />
        <div className="rounded-3xl border border-line bg-white/40 p-6 overflow-x-auto">
          <ol className="flex items-start min-w-[720px]">
            {chain.stages.map((s, i) => {
              const Icon = stageIcon[s.key] ?? Cog;
              const on = s.key === stage.key;
              const passed = i <= stageIdx;
              return (
                <li key={s.key} className="flex-1 flex flex-col items-center relative">
                  {i > 0 && <span className="absolute top-7 right-1/2 w-full h-[3px] -z-0" style={{ background: passed ? theme.color : "#D9D1BF" }} />}
                  <button onClick={() => setStageKey(s.key)} aria-pressed={on}
                    className={`relative z-10 size-14 rounded-full grid place-items-center border-[3px] transition ${on ? "scale-110 text-white" : "bg-paper hover:scale-105"}`}
                    style={{ borderColor: passed ? theme.color : "#D9D1BF", background: on ? theme.color : undefined, color: on ? "#fff" : passed ? theme.color : "#6F7D76" }}>
                    <Icon size={22} strokeWidth={1.75} />
                  </button>
                  <span className={`mt-3 text-sm ${on ? "font-semibold" : "text-ink-2"}`}>{s.name}</span>
                </li>
              );
            })}
          </ol>
          <div className="mt-6 pt-5 border-t border-line flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <p className="font-display text-2xl">{stage.name}</p>
            <p className="text-ink-2">{stage.description}</p>
          </div>
        </div>
      </div>

      {/* Step 3 */}
      <div>
        <Step n={3} label="Explore the sustainability ecosystem" />
        <div className="grid lg:grid-cols-[260px_minmax(0,1fr)] gap-6">
          <div className="flex lg:flex-col gap-2 overflow-x-auto">
            {tabs.map(({ key, label, icon: Icon }) => (
              <button key={key} onClick={() => setTab(key)}
                className={`shrink-0 flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm text-left transition ${tab === key ? "bg-ink text-paper" : "hover:bg-paper-2"}`}>
                <Icon size={16} /> {label}
              </button>
            ))}
          </div>
          <div className="rounded-3xl bg-white/70 border border-line p-7 min-h-[260px]">
            {tab === "challenges" && (
              <ul className="grid sm:grid-cols-2 gap-3">
                {stage.challenges.map((c) => (
                  <li key={c} className="rounded-xl p-4 text-sm leading-relaxed flex gap-3" style={{ background: theme.tint }}>
                    <AlertTriangle size={16} className="shrink-0 mt-0.5" style={{ color: theme.color }} /> {c}
                  </li>
                ))}
              </ul>
            )}
            {tab === "interventions" && (
              <ul className="space-y-3">
                {stage.interventions.map((s) => {
                  const iv = interventionBySlug(s)!;
                  const t = themeBySlug(iv.theme)!;
                  return (
                    <li key={s} className="rounded-xl border border-line p-4">
                      <p className="eyebrow" style={{ color: t.color }}>{t.name}</p>
                      <p className="font-display text-lg mt-0.5">{iv.name}</p>
                      <p className="text-sm text-ink-2 mt-1">{iv.summary}</p>
                    </li>
                  );
                })}
              </ul>
            )}
            {tab === "stakeholders" && (
              <div className="flex flex-wrap gap-2">
                {stage.stakeholders.map((s) => (
                  <span key={s} className="rounded-full border border-line bg-paper px-4 py-2 text-sm flex items-center gap-2"><Users size={14} className="text-muted" />{s}</span>
                ))}
              </div>
            )}
            {tab === "projects" && <LinkList items={relProjects.map((p) => ({ key: p.slug, href: `/projects/${p.slug}`, title: p.title, meta: `${p.period} · ${p.status}` }))} empty="No projects linked to this stage yet." />}
            {tab === "knowledge" && <LinkList items={relKnowledge.map((k) => ({ key: k.slug, href: `/knowledge-hub/${k.slug}`, title: k.title, meta: `${k.type} · ${k.year}` }))} empty="No resources linked to this stage yet." />}
          </div>
        </div>
      </div>
    </div>
  );
}

function Step({ n, label }: { n: number; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="size-7 rounded-full bg-ink text-paper grid place-items-center text-xs font-semibold">{n}</span>
      <p className="font-medium">{label}</p>
    </div>
  );
}

function LinkList({ items, empty }: { items: { key: string; href: string; title: string; meta: string }[]; empty: string }) {
  if (!items.length) return <p className="text-sm text-muted">{empty}</p>;
  return (
    <ul className="divide-y divide-line">
      {items.map((it) => (
        <li key={it.key}>
          <Link href={it.href} className="flex items-center justify-between gap-4 py-3 group">
            <span><span className="font-display text-lg group-hover:underline underline-offset-4 decoration-1">{it.title}</span><span className="block text-xs text-muted">{it.meta}</span></span>
            <ArrowRight size={16} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
