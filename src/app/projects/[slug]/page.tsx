import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects, themeBySlug, valueChainBySlug, knowledge } from "@/lib/data";
import { InterventionTag, KnowledgeCard, ProjectCard, ThemeChip } from "@/components/ui";
import { IndiaMap } from "@/components/india-map";
import { stateName } from "@/lib/states";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: projects.find((p) => p.slug === slug)?.title ?? "Project" };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const t = themeBySlug(p.theme)!;
  const values = Object.fromEntries(p.states.map((s) => [s, 1]));
  const resources = knowledge.filter((k) => k.interventions.some((i) => p.interventions.includes(i))).slice(0, 3);
  const more = projects.filter((x) => x.slug !== p.slug && x.theme === p.theme).slice(0, 2);

  return (
    <article>
      <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 grid lg:grid-cols-[1.3fr_1fr] gap-12">
        <div>
          <Link href="/impact-explorer" className="inline-flex items-center gap-1.5 text-sm hover:underline"><ArrowLeft size={15} /> Impact Explorer</Link>
          <div className="mt-8 flex flex-wrap gap-2 items-center">
            <ThemeChip theme={p.theme} />
            <span className="text-xs rounded-full bg-ink text-paper px-2.5 py-1">{p.status}</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl mt-4 leading-tight">{p.title}</h1>
          <p className="mt-5 text-lg text-ink-2 leading-relaxed">{p.summary}</p>
          <dl className="mt-10 grid sm:grid-cols-2 gap-6 border-t border-line pt-8 text-sm">
            <div><dt className="eyebrow">Period</dt><dd className="mt-1">{p.period}</dd></div>
            <div><dt className="eyebrow">Partners</dt><dd className="mt-1">{p.partners.join(", ")}</dd></div>
            <div><dt className="eyebrow">States</dt><dd className="mt-1">{p.states.map(stateName).join(", ")}</dd></div>
            <div><dt className="eyebrow">Value chains</dt><dd className="mt-1">{p.valueChains.length ? p.valueChains.map((v) => valueChainBySlug(v)?.name).join(", ") : "—"}</dd></div>
          </dl>
          <div className="mt-8">
            <p className="eyebrow mb-2">Intervention issues</p>
            <div className="flex flex-wrap gap-2">{p.interventions.map((i) => <InterventionTag key={i} slug={i} />)}</div>
          </div>
        </div>
        <div className="rounded-3xl border border-line p-6" style={{ background: t.tint }}>
          <p className="eyebrow mb-3" style={{ color: t.color }}>Where this project works</p>
          <IndiaMap values={values} color={t.color} compact />
        </div>
      </div>

      {resources.length > 0 && (
        <section className="mx-auto max-w-7xl px-5">
          <p className="font-display text-3xl mb-6">Related resources</p>
          <div className="grid md:grid-cols-3 gap-5">{resources.map((k) => <KnowledgeCard key={k.slug} k={k} />)}</div>
        </section>
      )}
      {more.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-16">
          <p className="font-display text-3xl mb-6">More in {t.name}</p>
          <div className="grid md:grid-cols-2 gap-5">{more.map((x) => <ProjectCard key={x.slug} p={x} />)}</div>
        </section>
      )}
    </article>
  );
}
