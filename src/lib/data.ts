import type {
  Dimension,
  Intervention,
  KnowledgeItem,
  Project,
  Theme,
  ThemeSlug,
  ValueChain,
} from "./types";

/*
 * PROTOTYPE DATA
 * Thematic areas, intervention issues, cross-cutting issues and operational
 * elements follow Strategy 2030 (sections 5.2–5.3). Vision/mission/values text,
 * projects, value chains and knowledge items are SAMPLE placeholders to be
 * replaced with CRB-approved content via the CMS.
 */

export const strategy = {
  vision:
    "Placeholder vision statement — replace with the approved Strategy 2030 wording (p. 3).",
  mission:
    "Placeholder mission statement — replace with the approved Strategy 2030 wording (p. 3).",
};

export const themes: Theme[] = [
  {
    slug: "circular-economy",
    name: "Circular Economy",
    short: "Circular",
    color: "#B7791F",
    tint: "#F6ECD9",
    summary:
      "Keeping materials in use for longer across apparel, food and plastics systems, and designing waste out of value chains.",
  },
  {
    slug: "inclusive-growth",
    name: "Inclusive Growth",
    short: "Inclusive",
    color: "#B4533A",
    tint: "#F5E2DC",
    summary:
      "Making business growth work for workers, women and communities through rights-respecting, fair and just practices.",
  },
  {
    slug: "environment-climate",
    name: "Environment & Climate",
    short: "Climate",
    color: "#2F7A58",
    tint: "#DDEDE4",
    summary:
      "Protecting forests, soils and biodiversity while helping enterprises of every size decarbonise.",
  },
];

export const interventions: Intervention[] = [
  { slug: "circular-apparel", name: "Circular Apparel and Textiles", theme: "circular-economy", summary: "Design, collection, sorting and recycling systems that keep textiles in circulation." },
  { slug: "food-loss-waste", name: "Food Loss and Waste", theme: "circular-economy", summary: "Reducing loss from farm to fork and recovering value from surplus and by-products." },
  { slug: "circular-plastics", name: "Circular Plastics", theme: "circular-economy", summary: "Redesign, reuse and recycling models for packaging and plastic products." },
  { slug: "gender-wee", name: "Gender and Women's Economic Empowerment", theme: "inclusive-growth", summary: "Advancing women's participation, leadership and income across value chains." },
  { slug: "decent-work", name: "Decent Work", theme: "inclusive-growth", summary: "Fair wages, safe workplaces and social protection for formal and informal workers." },
  { slug: "ungp-bhr", name: "UN Guiding Principles on Business and Human Rights", theme: "inclusive-growth", summary: "Embedding human rights due diligence in corporate policy and practice." },
  { slug: "just-transition", name: "Just Transition", theme: "inclusive-growth", summary: "Ensuring the shift to a low-carbon economy is fair to workers and communities." },
  { slug: "deforestation-free", name: "Deforestation-free Supply Chains", theme: "environment-climate", summary: "Traceability and sourcing practices that decouple commodities from forest loss." },
  { slug: "regenerative-agriculture", name: "Regenerative Agriculture", theme: "environment-climate", summary: "Farming practices that restore soil health, water and farmer resilience." },
  { slug: "business-biodiversity", name: "Business and Biodiversity", theme: "environment-climate", summary: "Helping companies assess and act on their nature-related impacts and dependencies." },
  { slug: "sme-decarbonisation", name: "SMEs and Decarbonisation", theme: "environment-climate", summary: "Practical pathways and finance for small enterprises to cut emissions." },
];

export const crossCutting: Dimension[] = [
  { slug: "sustainable-consumption", name: "Sustainable Consumption", kind: "cross-cutting", summary: "Shaping demand, consumer behaviour and procurement towards sustainable choices." },
  { slug: "sustainable-finance", name: "Sustainable Finance", kind: "cross-cutting", summary: "Mobilising capital and disclosure frameworks that reward responsible business." },
];

export const operational: Dimension[] = [
  { slug: "knowledge", name: "Knowledge", kind: "operational", summary: "Research, evidence and tools that inform business and policy action." },
  { slug: "enabling-environment", name: "Enabling Environment", kind: "operational", summary: "Policy engagement and standards that make responsible business the norm." },
  { slug: "collaboration", name: "Collaboration", kind: "operational", summary: "Multi-stakeholder platforms that bring industry, government and civil society together." },
];

export const values: Dimension[] = [
  { slug: "value-1", name: "Value one", kind: "value", summary: "Placeholder — replace with Strategy 2030 values." },
  { slug: "value-2", name: "Value two", kind: "value", summary: "Placeholder — replace with Strategy 2030 values." },
  { slug: "value-3", name: "Value three", kind: "value", summary: "Placeholder — replace with Strategy 2030 values." },
  { slug: "value-4", name: "Value four", kind: "value", summary: "Placeholder — replace with Strategy 2030 values." },
];

export const projects: Project[] = [
  { slug: "textile-waste-mapping", title: "Post-consumer textile waste mapping", theme: "circular-economy", interventions: ["circular-apparel"], states: ["tn", "ka", "dl"], valueChains: ["apparel-textiles"], partners: ["Sample Brand Coalition", "Recycler Network"], period: "2024–2026", status: "Ongoing", summary: "Quantifying textile waste flows in three cities to design collection and sorting infrastructure." },
  { slug: "worker-wellbeing-garment-hubs", title: "Worker wellbeing in garment hubs", theme: "inclusive-growth", interventions: ["decent-work", "gender-wee"], states: ["tn", "ka", "hr"], valueChains: ["apparel-textiles"], partners: ["Sample Manufacturers Association"], period: "2023–2025", status: "Completed", summary: "Grievance mechanisms and women supervisor programmes across factory clusters." },
  { slug: "cold-chain-loss-reduction", title: "Cold-chain loss reduction for horticulture", theme: "circular-economy", interventions: ["food-loss-waste"], states: ["mh", "gj", "up"], valueChains: ["agri-food"], partners: ["Sample FPO Federation"], period: "2025–2027", status: "Ongoing", summary: "Piloting shared cold storage and demand forecasting with farmer producer organisations." },
  { slug: "regenerative-cotton-pilot", title: "Regenerative cotton pilot", theme: "environment-climate", interventions: ["regenerative-agriculture"], states: ["mh", "tg", "gj", "mp"], valueChains: ["apparel-textiles", "agri-food"], partners: ["Sample Fibre Initiative"], period: "2024–2027", status: "Ongoing", summary: "Soil health practices and price premiums for smallholder cotton farmers." },
  { slug: "plastic-packaging-redesign", title: "FMCG packaging redesign lab", theme: "circular-economy", interventions: ["circular-plastics"], states: ["mh", "dl", "ka"], valueChains: ["plastic-packaging"], partners: ["Sample Packaging Alliance"], period: "2023–2025", status: "Completed", summary: "Design-for-recycling guidelines tested with consumer goods companies." },
  { slug: "waste-picker-inclusion", title: "Waste picker inclusion in EPR systems", theme: "inclusive-growth", interventions: ["just-transition", "decent-work"], states: ["mh", "wb", "kl"], valueChains: ["plastic-packaging"], partners: ["Sample Urban Collective"], period: "2024–2026", status: "Ongoing", summary: "Integrating informal waste workers into extended producer responsibility value chains." },
  { slug: "sme-energy-audits", title: "Energy audits for MSME clusters", theme: "environment-climate", interventions: ["sme-decarbonisation"], states: ["gj", "pb", "tn", "up"], valueChains: [], partners: ["Sample Industry Chamber"], period: "2025–2026", status: "Ongoing", summary: "Low-cost audits and green finance linkages for foundry, ceramics and textile MSMEs." },
  { slug: "deforestation-free-soy", title: "Traceable sourcing for edible oils", theme: "environment-climate", interventions: ["deforestation-free"], states: ["mp", "mh", "rj"], valueChains: ["agri-food"], partners: ["Sample Oils Roundtable"], period: "2024–2026", status: "Ongoing", summary: "Building farm-level traceability for oilseed supply chains." },
  { slug: "hrdd-readiness", title: "Human rights due diligence readiness", theme: "inclusive-growth", interventions: ["ungp-bhr"], states: ["dl", "mh", "ka", "tn"], valueChains: [], partners: ["Sample Business Network"], period: "2022–2024", status: "Completed", summary: "Assessing listed companies' preparedness for mandatory due diligence regulation." },
  { slug: "biodiversity-disclosure", title: "Nature-related disclosure pilot", theme: "environment-climate", interventions: ["business-biodiversity"], states: ["as", "ml", "kl"], valueChains: ["agri-food"], partners: ["Sample Plantation Group"], period: "2025–2027", status: "Ongoing", summary: "Testing nature-impact assessment with plantation and agribusiness companies." },
  { slug: "women-led-food-enterprises", title: "Women-led food enterprises", theme: "inclusive-growth", interventions: ["gender-wee"], states: ["or", "jh", "br"], valueChains: ["agri-food"], partners: ["Sample Livelihoods Mission"], period: "2023–2026", status: "Ongoing", summary: "Market access and processing capacity for women's self-help group enterprises." },
  { slug: "coal-region-transition", title: "Just transition in coal regions", theme: "inclusive-growth", interventions: ["just-transition"], states: ["jh", "ct", "or"], valueChains: [], partners: ["Sample Research Partner"], period: "2024–2026", status: "Ongoing", summary: "Livelihood diversification and skilling pathways for coal-dependent districts." },
];

export const valueChains: ValueChain[] = [
  {
    slug: "apparel-textiles",
    name: "Apparel & Textiles",
    theme: "circular-economy",
    summary: "From fibre to fashion to second life — one of India's largest employers and a major source of waste and emissions.",
    stages: [
      { key: "inputs", name: "Inputs", description: "Fibre cultivation and production — cotton, man-made fibres and recycled feedstock.", challenges: ["Water and pesticide intensity of conventional cotton", "Low smallholder incomes", "Limited recycled fibre supply"], interventions: ["regenerative-agriculture", "circular-apparel"], stakeholders: ["Farmers & FPOs", "Fibre producers", "Input suppliers"] },
      { key: "production", name: "Production", description: "Spinning, weaving, knitting, dyeing and finishing.", challenges: ["Chemical and effluent load", "Energy-intensive wet processing", "MSME access to clean technology"], interventions: ["sme-decarbonisation", "decent-work"], stakeholders: ["Mills", "MSME processors", "Technology providers"] },
      { key: "processing", name: "Processing", description: "Cut-make-trim and garment manufacturing.", challenges: ["Wages and working hours", "Gender-based harassment", "Cutting waste"], interventions: ["decent-work", "gender-wee", "ungp-bhr"], stakeholders: ["Garment factories", "Workers & unions", "Auditors"] },
      { key: "distribution", name: "Distribution", description: "Logistics, wholesale, retail and e-commerce.", challenges: ["Overproduction and unsold stock", "Packaging waste", "Return logistics"], interventions: ["circular-plastics", "circular-apparel"], stakeholders: ["Brands & retailers", "Logistics firms", "Marketplaces"] },
      { key: "consumption", name: "Consumption", description: "Use, care and repair by consumers.", challenges: ["Fast-fashion purchase patterns", "Short garment lifetimes"], interventions: ["circular-apparel"], stakeholders: ["Consumers", "Repair & rental services"] },
      { key: "end-of-life", name: "End of Life", description: "Collection, sorting, reuse and recycling.", challenges: ["Informal, unrecognised sorting workforce", "Mixed-fibre recyclability", "Landfilling and burning"], interventions: ["circular-apparel", "just-transition"], stakeholders: ["Waste workers", "Sorters & recyclers", "Municipal bodies"] },
    ],
  },
  {
    slug: "agri-food",
    name: "Agri-food",
    theme: "environment-climate",
    summary: "Food systems that feed the country while protecting soils, forests and the livelihoods of millions of smallholders.",
    stages: [
      { key: "inputs", name: "Inputs", description: "Seeds, soil inputs, water and land.", challenges: ["Soil degradation", "Land-use change and forest conversion"], interventions: ["regenerative-agriculture", "deforestation-free"], stakeholders: ["Farmers", "Input companies", "Extension services"] },
      { key: "production", name: "Production", description: "Cultivation and harvest.", challenges: ["Climate vulnerability", "Biodiversity loss", "Unpaid women's farm labour"], interventions: ["regenerative-agriculture", "business-biodiversity", "gender-wee"], stakeholders: ["Smallholders", "FPOs", "Plantations"] },
      { key: "processing", name: "Processing", description: "Aggregation, milling and food processing.", challenges: ["Post-harvest loss", "Energy use in processing units"], interventions: ["food-loss-waste", "sme-decarbonisation"], stakeholders: ["Processors", "Aggregators", "SHG enterprises"] },
      { key: "distribution", name: "Distribution", description: "Cold chain, transport and retail.", challenges: ["Inadequate cold storage", "Packaging waste"], interventions: ["food-loss-waste", "circular-plastics"], stakeholders: ["Cold-chain operators", "Retailers", "Quick commerce"] },
      { key: "consumption", name: "Consumption", description: "Household and institutional consumption.", challenges: ["Household food waste", "Nutrition gaps"], interventions: ["food-loss-waste"], stakeholders: ["Consumers", "Food service", "Public procurement"] },
      { key: "end-of-life", name: "End of Life", description: "Surplus redistribution, composting and bio-energy.", challenges: ["Organic waste to landfill", "Methane emissions"], interventions: ["food-loss-waste"], stakeholders: ["Food banks", "Compost & biogas operators", "Municipalities"] },
    ],
  },
  {
    slug: "plastic-packaging",
    name: "Plastic Packaging",
    theme: "circular-economy",
    summary: "Packaging that protects products without polluting — redesign, reuse and fair recycling systems.",
    stages: [
      { key: "inputs", name: "Inputs", description: "Virgin and recycled polymer supply.", challenges: ["Fossil-based feedstock", "Inconsistent recycled-content quality"], interventions: ["circular-plastics"], stakeholders: ["Polymer producers", "Recyclers"] },
      { key: "production", name: "Production", description: "Packaging conversion and design.", challenges: ["Multi-layer, non-recyclable formats"], interventions: ["circular-plastics"], stakeholders: ["Converters", "Designers", "Brand owners"] },
      { key: "processing", name: "Processing", description: "Filling and packing by brands.", challenges: ["Over-packaging", "Limited reuse formats"], interventions: ["circular-plastics"], stakeholders: ["FMCG companies", "Co-packers"] },
      { key: "distribution", name: "Distribution", description: "Retail and e-commerce delivery.", challenges: ["Secondary and tertiary packaging waste"], interventions: ["circular-plastics"], stakeholders: ["Retailers", "E-commerce platforms"] },
      { key: "consumption", name: "Consumption", description: "Use and disposal by consumers.", challenges: ["Low source segregation", "Single-use habits"], interventions: ["circular-plastics"], stakeholders: ["Consumers", "Resident associations"] },
      { key: "end-of-life", name: "End of Life", description: "Collection, recycling and EPR compliance.", challenges: ["Informal workers excluded from EPR value", "Leakage to environment"], interventions: ["just-transition", "decent-work", "circular-plastics"], stakeholders: ["Waste pickers", "PROs & recyclers", "Pollution control boards"] },
    ],
  },
];

export const knowledge: KnowledgeItem[] = [
  { slug: "state-of-textile-circularity", title: "State of Textile Circularity in India", type: "Report", theme: "circular-economy", interventions: ["circular-apparel"], valueChains: ["apparel-textiles"], year: 2026, summary: "Sample report — material flows, policy gaps and investment opportunities in textile recycling." },
  { slug: "sorting-workforce-brief", title: "Recognising the Textile Sorting Workforce", type: "Policy Brief", theme: "inclusive-growth", interventions: ["decent-work", "just-transition"], valueChains: ["apparel-textiles"], year: 2025, summary: "Sample brief — recommendations for formalising informal sorting work." },
  { slug: "cold-chain-case-study", title: "Shared Cold Storage: Lessons from Three FPOs", type: "Case Study", theme: "circular-economy", interventions: ["food-loss-waste"], valueChains: ["agri-food"], year: 2026, summary: "Sample case study — business models for farmer-owned cold chains." },
  { slug: "packaging-design-toolkit", title: "Design-for-Recycling Packaging Toolkit", type: "Toolkit", theme: "circular-economy", interventions: ["circular-plastics"], valueChains: ["plastic-packaging"], year: 2025, summary: "Sample toolkit — checklists for recyclable flexible and rigid packaging." },
  { slug: "hrdd-index", title: "Human Rights Due Diligence Readiness Index", type: "Report", theme: "inclusive-growth", interventions: ["ungp-bhr"], valueChains: [], year: 2024, summary: "Sample index — benchmarking corporate preparedness for due diligence laws." },
  { slug: "women-supervisors", title: "Why Women Supervisors Change Factory Floors", type: "Insight", theme: "inclusive-growth", interventions: ["gender-wee", "decent-work"], valueChains: ["apparel-textiles"], year: 2025, summary: "Sample article — evidence from supervisor training programmes." },
  { slug: "sme-decarb-guide", title: "A Practical Decarbonisation Guide for MSMEs", type: "Toolkit", theme: "environment-climate", interventions: ["sme-decarbonisation"], valueChains: [], year: 2026, summary: "Sample guide — step-by-step emissions reduction for small manufacturers." },
  { slug: "regen-cotton-economics", title: "The Economics of Regenerative Cotton", type: "Report", theme: "environment-climate", interventions: ["regenerative-agriculture"], valueChains: ["apparel-textiles", "agri-food"], year: 2025, summary: "Sample report — costs, yields and premiums for transitioning farmers." },
  { slug: "nature-disclosure-primer", title: "Nature-related Disclosure: A Primer for Indian Business", type: "Policy Brief", theme: "environment-climate", interventions: ["business-biodiversity"], valueChains: [], year: 2026, summary: "Sample primer — what nature disclosure frameworks mean for Indian companies." },
  { slug: "epr-inclusion-dialogue", title: "Dialogue: Inclusive EPR for Plastics", type: "Event", theme: "inclusive-growth", interventions: ["just-transition"], valueChains: ["plastic-packaging"], year: 2026, summary: "Sample event — multi-stakeholder roundtable on waste-picker inclusion." },
  { slug: "edible-oil-traceability", title: "Traceability in Edible Oil Supply Chains", type: "Case Study", theme: "environment-climate", interventions: ["deforestation-free"], valueChains: ["agri-food"], year: 2025, summary: "Sample case study — farm-level mapping for oilseed sourcing." },
  { slug: "coal-transition-pathways", title: "Pathways for a Just Transition in Coal Districts", type: "Report", theme: "inclusive-growth", interventions: ["just-transition"], valueChains: [], year: 2024, summary: "Sample report — livelihood and skilling options for coal-dependent regions." },
  { slug: "household-food-waste", title: "What Drives Household Food Waste?", type: "Insight", theme: "circular-economy", interventions: ["food-loss-waste"], valueChains: ["agri-food"], year: 2024, summary: "Sample article — survey findings on food waste behaviour in urban homes." },
  { slug: "responsible-business-forum", title: "Responsible Business Forum 2026", type: "Event", theme: "environment-climate", interventions: ["sme-decarbonisation", "business-biodiversity"], valueChains: [], year: 2026, summary: "Sample event — annual convening on business and sustainability." },
];

// ---------- helpers (would be Payload queries in production) ----------

export const themeBySlug = (s: string) => themes.find((t) => t.slug === s);
export const interventionBySlug = (s: string) => interventions.find((i) => i.slug === s);
export const interventionsForTheme = (t: ThemeSlug) => interventions.filter((i) => i.theme === t);
export const projectsForTheme = (t: ThemeSlug) => projects.filter((p) => p.theme === t);
export const projectsForIntervention = (s: string) => projects.filter((p) => p.interventions.includes(s));
export const knowledgeForTheme = (t: ThemeSlug) => knowledge.filter((k) => k.theme === t);
export const knowledgeForIntervention = (s: string) => knowledge.filter((k) => k.interventions.includes(s));
export const valueChainBySlug = (s: string) => valueChains.find((v) => v.slug === s);
