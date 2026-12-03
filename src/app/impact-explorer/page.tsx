import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { ImpactExplorer } from "@/components/impact-explorer";

export const metadata: Metadata = { title: "Impact Explorer" };

export default function ImpactExplorerPage() {
  return (
    <>
      <PageHero
        eyebrow="Impact Explorer"
        title="Where we work, state by state"
        intro="Filter by thematic area or intervention issue, then select a state to see the projects there. Projects can span several states and themes."
      />
      <section className="mx-auto max-w-7xl px-5 py-12">
        <ImpactExplorer />
        <p className="mt-10 text-xs text-muted max-w-3xl">
          Phase A prototype with sample projects. State-wise data will be populated once CRB consolidates its project records (Phase B). Map boundaries are illustrative only; production will use an official Survey of India–compliant boundary dataset.
        </p>
      </section>
    </>
  );
}
