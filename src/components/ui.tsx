import Link from "next/link";
import { ArrowUpRight, FileText, BookOpen, Wrench, Lightbulb, CalendarDays, ClipboardList } from "lucide-react";
import { themeBySlug, interventionBySlug } from "@/lib/data";
import type { KnowledgeItem, KnowledgeType, Project, ThemeSlug } from "@/lib/types";

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="border-b border-line grain">
      <div className="mx-auto max-w-7xl px-5 pt-14 pb-12">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="font-display text-4xl md:text-6xl mt-3 max-w-4xl leading-[1.05]">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-ink-2 leading-relaxed">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function ThemeChip({ theme, small }: { theme: ThemeSlug; small?: boolean }) {
  const t = themeBySlug(theme)!;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${small ? "text-[0.7rem] px-2 py-0.5" : "text-xs px-2.5 py-1"}`}
      style={{ background: t.tint, color: t.color }}
    >
      <span className="size-1.5 rounded-full" style={{ background: t.color }} />
      {t.name}
    </span>
  );
}

export function InterventionTag({ slug }: { slug: string }) {
  const i = interventionBySlug(slug);
  if (!i) return null;
  return <span className="text-xs border border-line rounded-full px-2.5 py-0.5 text-ink-2">{i.name}</span>;
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <Link href={`/projects/${p.slug}`} className="group block rounded-2xl border border-line bg-white/50 p-5 hover:bg-white hover:shadow-sm transition">
      <div className="flex items-center justify-between gap-3">
        <ThemeChip theme={p.theme} small />
        <span className="text-xs text-muted">{p.period} · {p.status}</span>
      </div>
      <h3 className="mt-3 font-display text-xl leading-snug group-hover:underline decoration-1 underline-offset-4">{p.title}</h3>
      <p className="mt-2 text-sm text-ink-2 leading-relaxed">{p.summary}</p>
    </Link>
  );
}

const typeIcon: Record<KnowledgeType, React.ComponentType<{ size?: number }>> = {
  Report: FileText,
  "Policy Brief": ClipboardList,
  "Case Study": BookOpen,
  Toolkit: Wrench,
  Insight: Lightbulb,
  Event: CalendarDays,
};

export function KnowledgeCard({ k }: { k: KnowledgeItem }) {
  const Icon = typeIcon[k.type];
  const t = themeBySlug(k.theme)!;
  return (
    <Link href={`/knowledge-hub/${k.slug}`} className="group flex flex-col rounded-2xl border border-line bg-white/50 overflow-hidden hover:bg-white hover:shadow-sm transition">
      <div className="h-24 relative" style={{ background: t.tint }}>
        <div className="absolute inset-0 opacity-60" style={{ backgroundImage: `repeating-linear-gradient(135deg, ${t.color}22 0 2px, transparent 2px 12px)` }} />
        <span className="absolute left-4 bottom-3 inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: t.color }}>
          <Icon size={14} /> {k.type}
        </span>
        <span className="absolute right-4 bottom-3 text-xs text-ink-2">{k.year}</span>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-display text-lg leading-snug group-hover:underline decoration-1 underline-offset-4">{k.title}</h3>
        <p className="mt-2 text-sm text-ink-2 leading-relaxed flex-1">{k.summary}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium">Read more <ArrowUpRight size={14} /></span>
      </div>
    </Link>
  );
}

export function SectionHeading({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: { href: string; label: string } }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-6">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="font-display text-3xl md:text-4xl mt-1">{title}</h2>
      </div>
      {action && (
        <Link href={action.href} className="shrink-0 text-sm font-medium inline-flex items-center gap-1 hover:underline">
          {action.label} <ArrowUpRight size={14} />
        </Link>
      )}
    </div>
  );
}
