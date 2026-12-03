import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { ValueChainExplorer } from "@/components/value-chain-explorer";

export const metadata: Metadata = { title: "Value Chain Explorer" };

export default function ValueChainsPage() {
  return (
    <>
      <PageHero
        eyebrow="Value Chain Explorer"
        title="From conception to final disposal"
        intro="A value chain covers every activity that brings a product from conception through production, delivery and consumption to end of life. Pick a chain, step through its stages, and see where sustainability challenges and our interventions meet."
      />
      <section className="mx-auto max-w-7xl px-5 py-12">
        <ValueChainExplorer />
        <p className="mt-10 text-xs text-muted max-w-3xl">
          Illustrative value chains and stage content for prototype review. The number of chains and their subject-matter content are to be agreed with and validated by CRB.
        </p>
      </section>
    </>
  );
}
