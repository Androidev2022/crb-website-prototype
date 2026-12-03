import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { KnowledgeSearch } from "@/components/knowledge-search";

export const metadata: Metadata = { title: "Knowledge Hub" };

export default function KnowledgeHubPage() {
  return (
    <>
      <PageHero
        eyebrow="Knowledge Hub"
        title="Research, tools and insights for responsible business"
        intro="Search across reports, policy briefs, case studies, toolkits, insights and events. Filter by theme, intervention issue, value chain or year."
      />
      <section className="mx-auto max-w-7xl px-5 py-12">
        <KnowledgeSearch />
      </section>
    </>
  );
}
