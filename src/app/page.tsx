import Link from "next/link";
import { ArrowRight, Compass, Map, Workflow } from "lucide-react";
import { themes, interventionsForTheme, projects, knowledge, valueChains } from "@/lib/data";
import { KnowledgeCard, SectionHeading } from "@/components/ui";

export default function Home() {
  const states = new Set(projects.flatMap((p) => p.states)).size;
  const latest = [...knowledge].sort((a, b) => b.year - a.year).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line grain">
        <div className="mx-auto max-w-7xl px-5 py-16 md:py-24 grid lg:grid-cols-[1.25fr_1fr] gap-12 items-center">
          <div>
            <p className="eyebrow">Strategy 2030</p>
            <h1 className="font-display text-5xl md:text-7xl leading-[1.02] mt-4">
              Making responsible business the way India does business.
            </h1>
            <p className="mt-6 text-lg text-ink-2 max-w-xl leading-relaxed">
              We work across value chains — with industry, government and civil society — on circular economy,
              inclusive growth, and environment &amp; climate.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/strategy-2030" className="inline-flex items-center gap-2 rounded-full bg-ink text-paper px-5 py-3 text-sm font-medium hover:bg-forest">
                Explore Strategy 2030 <ArrowRight size={16} />
              </Link>
              <Link href="/knowledge-hub" className="inline-flex items-center gap-2 rounded-full border border-ink px-5 py-3 text-sm font-medium hover:bg-ink hover:text-paper">
                Knowledge Hub
              </Link>
            </div>
          </div>
          <HeroRings />
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 grid grid-cols-2 md:grid-cols-4 divide-x divide-line">
          {[
            [themes.length, "Thematic areas"],
            [projects.length, "Sample projects"],
            [states, "States covered"],
            [knowledge.length, "Knowledge resources"],
          ].map(([n, l]) => (
            <div key={l} className="py-8 px-5 first:pl-0">
              <p className="font-display text-4xl md:text-5xl">{n}</p>
              <p className="text-sm text-muted mt-1">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Themes */}
      <section className="mx-auto max-w-7xl px-5 pt-20">
        <SectionHeading eyebrow="Our work" title="Three thematic areas, eleven intervention issues" />
        <div className="grid md:grid-cols-3 gap-5">
          {themes.map((t) => (
            <Link key={t.slug} href={`/themes/${t.slug}`} className="group relative rounded-3xl p-7 overflow-hidden min-h-[340px] flex flex-col" style={{ background: t.tint }}>
              <div className="absolute -right-10 -top-10 size-48 rounded-full opacity-25" style={{ background: t.color }} />
              <p className="eyebrow" style={{ color: t.color }}>Thematic area</p>
              <h3 className="font-display text-3xl mt-2 relative">{t.name}</h3>
              <p className="mt-3 text-ink-2 text-sm leading-relaxed">{t.summary}</p>
              <ul className="mt-auto pt-6 space-y-1.5 text-sm">
                {interventionsForTheme(t.slug).map((i) => (
                  <li key={i.slug} className="flex gap-2"><span style={{ color: t.color }}>—</span>{i.name}</li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold" style={{ color: t.color }}>
                Explore <ArrowRight size={15} className="group-hover:translate-x-1 transition" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Interactive modules */}
      <section className="mx-auto max-w-7xl px-5 pt-20">
        <SectionHeading eyebrow="Interactive" title="See how the work connects" />
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { href: "/strategy-2030", icon: Compass, title: "Strategy 2030 framework", body: "Move from vision and mission to thematic areas, intervention issues and the dimensions that cut across them." },
            { href: "/impact-explorer", icon: Map, title: "Impact Explorer", body: "Browse projects state by state on an interactive map of India, filtered by theme and intervention." },
            { href: "/value-chains", icon: Workflow, title: "Value Chain Explorer", body: `Follow ${valueChains.length} value chains from inputs to end of life and see challenges, actors and interventions at each stage.` },
          ].map(({ href, icon: Icon, title, body }) => (
            <Link key={href} href={href} className="group rounded-3xl border border-line bg-white/40 p-7 hover:bg-ink hover:text-paper transition-colors">
              <Icon size={28} strokeWidth={1.5} />
              <h3 className="font-display text-2xl mt-6">{title}</h3>
              <p className="mt-2 text-sm opacity-80 leading-relaxed">{body}</p>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium">Open <ArrowRight size={15} /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest */}
      <section className="mx-auto max-w-7xl px-5 pt-20">
        <SectionHeading eyebrow="Knowledge Hub" title="Latest resources" action={{ href: "/knowledge-hub", label: "View all" }} />
        <div className="grid md:grid-cols-3 gap-5">
          {latest.map((k) => <KnowledgeCard key={k.slug} k={k} />)}
        </div>
      </section>
    </>
  );
}

function HeroRings() {
  // Decorative: three thematic arcs around a centre, echoing the strategy framework.
  const arcs = [
    { c: "#B7791F", from: -90, to: 30 },
    { c: "#B4533A", from: 30, to: 150 },
    { c: "#2F7A58", from: 150, to: 270 },
  ];
  const pt = (r: number, a: number) => [200 + r * Math.cos((a * Math.PI) / 180), 200 + r * Math.sin((a * Math.PI) / 180)];
  const arc = (r: number, a0: number, a1: number) => {
    const [x0, y0] = pt(r, a0 + 3);
    const [x1, y1] = pt(r, a1 - 3);
    return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`;
  };
  return (
    <svg viewBox="0 0 400 400" className="w-full max-w-md mx-auto" aria-hidden>
      {[180, 150, 120].map((r, ri) =>
        arcs.map((a, i) => (
          <path key={`${r}-${i}`} d={arc(r, a.from, a.to)} fill="none" stroke={a.c} strokeWidth={ri === 1 ? 22 : 6} strokeLinecap="round" opacity={ri === 1 ? 0.9 : 0.35} />
        ))
      )}
      <circle cx="200" cy="200" r="82" fill="#13261F" />
      <text x="200" y="194" textAnchor="middle" fill="#F5F1E8" fontFamily="var(--font-display)" fontSize="22">Vision</text>
      <text x="200" y="220" textAnchor="middle" fill="#F5F1E8" opacity="0.6" fontSize="12" letterSpacing="2">2030</text>
    </svg>
  );
}
