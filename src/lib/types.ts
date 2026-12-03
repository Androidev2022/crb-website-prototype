// Shapes mirror the planned Payload CMS collections. In production these
// come from Payload's REST/Local API instead of src/lib/data.ts.

export type ThemeSlug = "circular-economy" | "inclusive-growth" | "environment-climate";

export interface Intervention {
  slug: string;
  name: string;
  theme: ThemeSlug;
  summary: string;
}

export interface Theme {
  slug: ThemeSlug;
  name: string;
  short: string;
  color: string; // accent used across maps and charts
  tint: string;
  summary: string;
}

export interface Dimension {
  slug: string;
  name: string;
  kind: "cross-cutting" | "operational" | "value";
  summary: string;
}

export interface Project {
  slug: string;
  title: string;
  theme: ThemeSlug;
  interventions: string[]; // intervention slugs
  states: string[]; // state ids from @svg-maps/india
  valueChains: string[];
  partners: string[];
  period: string;
  status: "Ongoing" | "Completed";
  summary: string;
}

export interface ValueChainStage {
  key: string;
  name: string;
  description: string;
  challenges: string[];
  interventions: string[]; // intervention slugs
  stakeholders: string[];
}

export interface ValueChain {
  slug: string;
  name: string;
  theme: ThemeSlug;
  summary: string;
  stages: ValueChainStage[];
}

export type KnowledgeType =
  | "Report"
  | "Policy Brief"
  | "Case Study"
  | "Toolkit"
  | "Insight"
  | "Event";

export interface KnowledgeItem {
  slug: string;
  title: string;
  type: KnowledgeType;
  theme: ThemeSlug;
  interventions: string[];
  valueChains: string[];
  year: number;
  summary: string;
}
