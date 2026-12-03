import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { StrategyFramework } from "@/components/strategy-framework";

export const metadata: Metadata = { title: "Strategy 2030" };

export default function StrategyPage() {
  return (
    <>
      <PageHero
        eyebrow="Strategy 2030"
        title="An interactive view of our strategic framework"
        intro="Explore how the vision and mission connect to three thematic areas, eleven intervention issues, two cross-cutting issues and the operational elements that make the work possible."
      />
      <section className="mx-auto max-w-7xl px-5 py-12">
        <StrategyFramework />
        <p className="mt-10 text-xs text-muted max-w-3xl">
          Structure follows Strategy 2030 (pp. 3–6, sections 5.2–5.3). The final visual arrangement is subject to CRB approval; vision, mission and value texts are placeholders.
        </p>
      </section>
    </>
  );
}
