import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, Share2 } from "lucide-react";
import { knowledge, themeBySlug, valueChainBySlug } from "@/lib/data";
import { InterventionTag, KnowledgeCard, ThemeChip } from "@/components/ui";

export function generateStaticParams() {
  return knowledge.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }: PageProps<"/knowledge-hub/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: knowledge.find((k) => k.slug === slug)?.title ?? "Resource" };
}

export default async function KnowledgeItemPage({ params }: PageProps<"/knowledge-hub/[slug]">) {
  const { slug } = await params;
  const k = knowledge.find((x) => x.slug === slug);
  if (!k) notFound();
  const t = themeBySlug(k.theme)!;
  const related = knowledge.filter((x) => x.slug !== k.slug && (x.theme === k.theme || x.interventions.some((i) => k.interventions.includes(i)))).slice(0, 3);

  return (
    <article>
      <header style={{ background: t.tint }} className="border-b border-line">
        <div className="mx-auto max-w-4xl px-5 pt-10 pb-14">
          <Link href="/knowledge-hub" className="inline-flex items-center gap-1.5 text-sm hover:underline"><ArrowLeft size={15} /> Knowledge Hub</Link>
          <p className="eyebrow mt-8" style={{ color: t.color }}>{k.type} · {k.year}</p>
          <h1 className="font-display text-4xl md:text-5xl mt-3 leading-tight">{k.title}</h1>
          <p className="mt-5 text-lg text-ink-2 leading-relaxed max-w-2xl">{k.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <ThemeChip theme={k.theme} />
            {k.interventions.map((i) => <InterventionTag key={i} slug={i} />)}
          </div>
          <div className="mt-8 flex gap-3">
            <button className="inline-flex items-center gap-2 rounded-full bg-ink text-paper px-5 py-2.5 text-sm font-medium"><Download size={16} /> Download PDF</button>
            <button className="inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm font-medium"><Share2 size={16} /> Share</button>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-5 py-12 grid md:grid-cols-[1fr_220px] gap-10">
        <div className="space-y-4 text-ink-2 leading-relaxed">
          <p className="font-display text-2xl text-ink">Overview</p>
          <p>This is placeholder body content. In production, this rich-text area is authored in Payload CMS and can include headings, pull quotes, embedded charts, image galleries and downloadable attachments.</p>
          <p>Each resource is linked to thematic areas, intervention issues, value chains and projects through reusable CMS relationships, so it automatically appears in the Strategy 2030 framework, the Value Chain Explorer and the relevant theme pages.</p>
        </div>
        <aside className="text-sm space-y-4">
          <div><p className="eyebrow">Published</p><p>{k.year}</p></div>
          <div><p className="eyebrow">Format</p><p>{k.type}</p></div>
          {k.valueChains.length > 0 && (
            <div><p className="eyebrow">Value chains</p>{k.valueChains.map((v) => <p key={v}><Link className="underline" href="/value-chains">{valueChainBySlug(v)?.name}</Link></p>)}</div>
          )}
        </aside>
      </div>
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-5">
          <p className="font-display text-3xl mb-6">Related resources</p>
          <div className="grid md:grid-cols-3 gap-5">{related.map((r) => <KnowledgeCard key={r.slug} k={r} />)}</div>
        </section>
      )}
    </article>
  );
}
