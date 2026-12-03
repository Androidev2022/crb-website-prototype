import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { themes, interventionsForTheme, projectsForTheme, knowledgeForTheme, projectsForIntervention, valueChains } from "@/lib/data";
import type { ThemeSlug } from "@/lib/types";
import { KnowledgeCard, ProjectCard, SectionHeading } from "@/components/ui";

export function generateStaticParams() {
  return themes.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/themes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: themes.find((t) => t.slug === slug)?.name ?? "Theme" };
}

export default async function ThemePage({ params }: PageProps<"/themes/[slug]">) {
  const { slug } = await params;
  const t = themes.find((x) => x.slug === slug);
  if (!t) notFound();
  const ivs = interventionsForTheme(t.slug as ThemeSlug);
  const ps = projectsForTheme(t.slug);
  const ks = knowledgeForTheme(t.slug).slice(0, 3);
  const chains = valueChains.filter((v) => v.stages.some((s) => s.interventions.some((i) => ivs.some((iv) => iv.slug === i))));

  return (
    <>
      <section className="relative overflow-hidden border-b border-line" style={{ background: t.tint }}>
        <div className="absolute -right-24 -top-24 size-[420px] rounded-full opacity-20" style={{ background: t.color }} />
        <div className="relative mx-auto max-w-7xl px-5 pt-10 pb-16">
          <nav className="flex flex-wrap gap-2 text-sm">
            {themes.map((x) => (
              <Link key={x.slug} href={`/themes/${x.slug}`} className={`rounded-full px-3.5 py-1.5 border ${x.slug === t.slug ? "text-white border-transparent" : "border-ink/20 hover:border-ink"}`}
                style={x.slug === t.slug ? { background: x.color } : undefined}>{x.name}</Link>
            ))}
          </nav>
          <p className="eyebrow mt-12" style={{ color: t.color }}>Thematic area</p>
          <h1 className="font-display text-5xl md:text-7xl mt-3">{t.name}</h1>
          <p className="mt-5 max-w-2xl text-lg text-ink-2 leading-relaxed">{t.summary}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-16">
        <SectionHeading eyebrow="Intervention issues" title="What we focus on" />
        <div className="grid md:grid-cols-2 gap-px bg-line border border-line rounded-3xl overflow-hidden">
          {ivs.map((i, idx) => (
            <div key={i.slug} className="bg-paper p-7">
              <p className="font-display text-sm" style={{ color: t.color }}>0{idx + 1}</p>
              <h3 className="font-display text-2xl mt-2">{i.name}</h3>
              <p className="mt-2 text-sm text-ink-2 leading-relaxed">{i.summary}</p>
              <p className="mt-4 text-xs text-muted">{projectsForIntervention(i.slug).length} linked project{projectsForIntervention(i.slug).length === 1 ? "" : "s"}</p>
            </div>
          ))}
          {ivs.length % 2 === 1 && <div className="hidden md:block bg-paper grain" aria-hidden />}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-20">
        <SectionHeading eyebrow="Projects" title={`${ps.length} projects`} action={{ href: "/impact-explorer", label: "See on the map" }} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{ps.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      </section>

      {chains.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-20">
          <SectionHeading eyebrow="Value chains" title="Where this theme shows up" action={{ href: "/value-chains", label: "Open explorer" }} />
          <div className="flex flex-wrap gap-3">
            {chains.map((v) => <Link key={v.slug} href="/value-chains" className="rounded-full border border-ink px-5 py-2.5 text-sm hover:bg-ink hover:text-paper">{v.name}</Link>)}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 pt-20">
        <SectionHeading eyebrow="Knowledge" title="Latest on this theme" action={{ href: "/knowledge-hub", label: "Knowledge Hub" }} />
        <div className="grid md:grid-cols-3 gap-5">{ks.map((k) => <KnowledgeCard key={k.slug} k={k} />)}</div>
      </section>
    </>
  );
}
