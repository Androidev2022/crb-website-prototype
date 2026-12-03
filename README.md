# CRB Website — Next.js Prototype

A clickable prototype of the new CRB website, built from the SM Solutions scoping document.
**All projects, publications, value-chain content, vision/mission and values text are sample placeholders.**

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
# or
npm run build && npm start
```

Requires Node 20+. Uses Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4.

## What's included

| Route | Workstream | Notes |
|---|---|---|
| `/` | Institutional website | Hero, stats, thematic areas, module teasers, latest resources |
| `/strategy-2030` | Strategy 2030 | Interactive radial framework: vision/mission → 3 thematic areas → 11 intervention issues, cross-cutting band, operational foundations, values. Detail panel pulls related projects and resources. |
| `/themes/[slug]` | Institutional website | Theme landing pages with interventions, projects, value chains, resources |
| `/impact-explorer` | Impact Explorer (Phase A) | India state map with project-density shading, hover tooltips, theme/intervention filters, state panels |
| `/projects/[slug]` | Impact Explorer | Project detail template with mini state map |
| `/value-chains` | Value Chain Explorer | Choose chain → step through 6 stages → challenges, interventions, stakeholders, projects, research |
| `/knowledge-hub` | Knowledge Hub | Search, faceted filters (type, theme, intervention, value chain, year), sort |
| `/knowledge-hub/[slug]` | Knowledge Hub | Resource detail template with related items |
| `/about` | Institutional website | Placeholder about, team grid, partner enquiry form |

## Structure

```
src/
  app/                 routes (server components, statically generated)
  components/          interactive modules (client components) and shared UI
  lib/types.ts         content types — mirror the planned Payload collections
  lib/data.ts          sample data + query helpers (swap for Payload Local API)
  lib/states.ts        state id → name lookup
```

## Moving to production

- **CMS:** replace `src/lib/data.ts` helpers with Payload queries. The types in `lib/types.ts` map one-to-one to collections (Themes, Interventions, Projects, ValueChains, KnowledgeItems) with relationship fields.
- **Search:** `components/knowledge-search.tsx` filters client-side; swap for a Meilisearch index with the same facets.
- **Map:** the prototype uses `@svg-maps/india`, whose boundaries are illustrative only. Production must use an official Survey of India–compliant boundary dataset (via Mapbox/Leaflet per the tech plan).
- **Fonts:** self-hosted via Fontsource (Fraunces + Instrument Sans) — placeholders until the design system is approved.
