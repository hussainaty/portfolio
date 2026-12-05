/**
 * Project data contract.
 *
 * `id`..`order` are required — enough for the Projects Index (card grid,
 * filters) to render in Phase 4. Everything from `snapshot` down is the
 * full case-study contract (Phase 5 of the build) and is optional here so
 * Foundation can be reviewed without fabricating case-study prose ahead
 * of the content-writing milestone. A project missing case-study fields
 * still renders — its case-study page falls back to hero + snapshot only
 * (see error-handling requirement: missing optional content must never
 * break the page).
 */

export type ProjectPositioning =
  | "Production Software"
  | "Commercial SaaS"
  | "Independent AI Engineering"
  | "Collaborative Engineering Projects"
  | "Client Work"
  | "Open Source"
  | "Applied Research";

export type ProjectFilterTag =
  | "Production"
  | "AI"
  | "Computer Vision"
  | "NLP"
  | "Full Stack"
  | "Enterprise"
  | "Research"
  | "Academic"
  | "Web"
  | "Shopify"
  | "Open Source"
  | "ERP";

export type ProjectStatus =
  | "production"
  | "in-active-development"
  | "mvp"
  | "completed-collaborative"
  | "completed-engineering"
  | "completed-team";

export type TeamRole = "solo" | "founder-technical-lead" | "collaborative";

export type TechGroup = {
  label: string; // e.g. "Frontend", "AI", "Infrastructure"
  items: string[];
};

export type EngineeringDecision = {
  decision: string;
  rationale: string;
};

export type TechnicalChallenge = {
  problem: string;
  solution: string;
  outcome: string;
};

export type ShowcaseKind = "design-concept" | "approved-screenshot" | "diagram-only" | "none";

export type Showcase = {
  kind: ShowcaseKind;
  images: string[]; // paths under /public/projects/<slug>/
  caption: string;
  /** Rendered as a visible label on the showcase — e.g. "UI design concept",
   *  never silently omitted for non-production visuals (no-fabrication rule). */
  disclosureLabel?: string;
};

export type ProjectSnapshot = {
  company?: string;
  industry?: string;
  projectType: string;
  role: TeamRole;
  platform: string;
  status: ProjectStatus;
  duration?: string;
  repository?: string;
  demo?: string;
};

export interface Project {
  // --- Card / index-level (required, Foundation) ---
  id: string;
  slug: string;
  name: string;
  positioning: ProjectPositioning;
  filterTags: ProjectFilterTag[];
  priority: "very-high" | "high" | "medium";
  order: number;
  banner: string; // path under /public/projects/
  summary: string; // 1–3 line hero summary
  /** One short line under the title on cards (the reference layout's muted subtitle). */
  subtitle: string;
  year: string;
  /** Older academic work: listed compactly in the archive, not in the main grid. */
  archived?: boolean;
  /** Kept in the data but not published anywhere (grid, pages, sitemap). */
  hidden?: boolean;
  techStack: TechGroup[];

  // --- Case-study level (optional until Phase 5) ---
  snapshot?: ProjectSnapshot;
  problem?: string;
  solution?: string;
  myRole?: string;
  highlights?: string[];
  showcase?: Showcase;
  results?: string;
  confidentialityNote?: string;
}
