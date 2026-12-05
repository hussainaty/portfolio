import type { Project } from "@/types/project";
import { recentProjects } from "./projects-recent";

/**
 * Earlier projects. Same rule as projects-recent.ts: what it is, who it is
 * for, what it does and where it stands — not how it is built.
 * Adding a project = one object here; no component changes needed.
 */
const earlierProjects: Project[] = [
  {
    id: "enterprise-rag-system",
    slug: "enterprise-rag-system",
    name: "Enterprise RAG Platform",
    positioning: "Independent AI Engineering",
    filterTags: ["AI", "Research"],
    priority: "very-high",
    order: 5,
    subtitle: "Ask questions of your own codebase and documents",
    year: "2025 – Now",
    banner: "/projects/covers/enterprise-rag-system.png",
    summary:
      "An AI assistant that answers questions from a team's own code, documents and media — in more than one language — with answers grounded in their sources.",
    techStack: [{ label: "Platform", items: ["Python", "FastAPI", "React", "TypeScript", "Claude API", "Docker"] }],
    snapshot: {
      projectType: "AI platform",
      role: "solo",
      platform: "Web / API",
      status: "in-active-development",
      duration: "2025 – Present",
    },
    myRole: "Solo — design and engineering.",
    problem:
      "Teams lose hours searching code, docs and recordings for answers that already exist somewhere in their own material.",
    solution: "A private assistant that searches a team's own material and answers with the sources it used.",
    highlights: ["Code, documents and media in one search.", "Multilingual content.", "Answers that cite their sources."],
    results: "In active development; not yet in production.",
    showcase: { kind: "none", images: [], caption: "" },
  },
  {
    id: "sanatry",
    slug: "sanatry",
    name: "Sanatry",
    positioning: "Production Software",
    filterTags: ["Production", "Full Stack", "Enterprise", "Web"],
    priority: "high",
    order: 6,
    subtitle: "All-in-one software for learning centers",
    year: "2026",
    banner: "/projects/covers/sanatry.png",
    summary:
      "One platform for language and learning centers: students, schedules, attendance, staff, billing and finance — fully in Arabic and English.",
    techStack: [{ label: "Platform", items: ["Next.js", "Tailwind CSS", "Python", "PostgreSQL", "Docker"] }],
    snapshot: {
      projectType: "Multi-module SaaS",
      role: "founder-technical-lead",
      platform: "Web",
      status: "in-active-development",
      duration: "2026 – Present",
    },
    myRole: "Founder and technical lead — I started it and lead the team.",
    problem:
      "Learning centers run on spreadsheets, messaging apps and paper attendance, and every report is assembled by hand.",
    solution:
      "Students, courses, schedules, rooms, attendance, staff, billing and finance reports in one system that shares the same data.",
    highlights: ["Finance dashboards and payment ledger.", "Attendance and scheduling.", "Arabic and English, right-to-left and left-to-right."],
    results: "In active development, approaching launch.",
    showcase: { kind: "none", images: [], caption: "" },
  },
  {
    id: "lawsaas",
    slug: "lawsaas",
    name: "LawSaaS",
    positioning: "Commercial SaaS",
    filterTags: ["Enterprise", "Full Stack", "Web"],
    priority: "high",
    order: 8,
    subtitle: "Case management for law firms",
    year: "2026",
    banner: "/projects/covers/lawsaas.png",
    summary:
      "Case management for law firms: cases, clients, court sessions, documents, expenses and payments — with the right access for partners, associates and clients.",
    techStack: [{ label: "Platform", items: ["Next.js", "Python", "PostgreSQL"] }],
    snapshot: {
      projectType: "Legal SaaS",
      role: "collaborative",
      platform: "Web",
      status: "mvp",
    },
    myRole: "System design and quality assurance, with the engineering team.",
    problem: "Law firms juggle paper files, spreadsheets and email, with no clear record of who can see or approve what.",
    solution: "One system for the firm and its clients, where every case, document and payment has the right owner and approver.",
    highlights: ["Separate views for partners, associates and clients.", "Payments with approval.", "Arabic and English."],
    results: "MVP stage.",
    showcase: { kind: "none", images: [], caption: "" },
  },
  {
    id: "shopify-tech-mall",
    slug: "shopify-tech-mall",
    name: "Shopify Tech Mall",
    positioning: "Production Software",
    filterTags: ["Production", "Web", "Shopify"],
    priority: "high",
    order: 10,
    subtitle: "Custom storefront for an electronics shop",
    year: "2025",
    banner: "/projects/covers/shopify-tech-mall.png",
    summary: "A custom Shopify storefront theme for an electronics shop, built so the owner can rearrange the store without a developer.",
    techStack: [{ label: "Platform", items: ["Shopify", "Liquid", "JavaScript"] }],
    snapshot: {
      projectType: "E-commerce theme",
      role: "solo",
      platform: "Shopify",
      status: "production",
    },
    myRole: "Solo developer.",
    problem: "Off-the-shelf themes looked generic and were hard for the owner to adapt.",
    solution: "A custom theme with reusable sections the owner can arrange from the Shopify editor.",
    results: "In production; a motion redesign is in progress.",
    showcase: { kind: "none", images: [], caption: "" },
  },
  {
    id: "speech-to-sign-language",
    slug: "speech-to-sign-language",
    name: "Speech to Sign Language",
    positioning: "Independent AI Engineering",
    filterTags: ["AI", "NLP", "Research"],
    priority: "medium",
    order: 11,
    subtitle: "Accessibility research: speech to sign notation",
    year: "2025",
    banner: "/projects/covers/speech-to-sign-language.png",
    summary: "Research that turns spoken English into American Sign Language notation, as a step toward accessible communication.",
    techStack: [{ label: "Built with", items: ["Python", "Whisper", "spaCy"] }],
    snapshot: {
      projectType: "Accessibility research",
      role: "solo",
      platform: "Research",
      status: "completed-engineering",
      duration: "2025",
    },
    myRole: "Solo.",
    problem: "Deaf and hard-of-hearing people are often left out of spoken conversations.",
    solution: "A research prototype that converts speech into sign-language notation and measures its quality.",
    results: "Research prototype, completed.",
    showcase: { kind: "none", images: [], caption: "" },
  },
  // ---- Archive: earlier academic and team projects ----
  archive("bigdata-parking", "BigData Parking", 13, "Real-time parking analytics", "2025", "A team project analysing parking occupancy in real time for city planners.", ["Kafka", "Spark", "Oracle"], ["Academic", "Research"]),
  archive("ea-waste-routing", "EA Waste Routing", 14, "Smarter waste-collection routes", "2025", "A team project that plans shorter waste-collection routes.", ["Python", "Streamlit"], ["Academic", "Research"]),
  archive("library-management-system", "Library Management System", 15, "Desktop library management", "2024", "A team project: a desktop app for library accounts, books and loans.", ["Java"], ["Academic", "Enterprise"]),
  archive("alumni-management-system", "Alumni Management System", 16, "Alumni network platform", "2024", "A team project connecting a university with its alumni: events, mentoring and donations.", ["PHP", "MySQL", "JavaScript"], ["Academic", "Web"]),
  archive("traffic-sign-detection", "Traffic Sign Detection", 17, "Recognising road signs from images", "2025", "A team project that recognises 43 kinds of traffic signs from images.", ["Python", "PyTorch", "FastAPI"], ["AI", "Computer Vision"]),
  archive("fake-news-detection", "Fake News Detection", 18, "Spotting fake news articles", "2025", "A team project that flags likely fake news articles and shows why.", ["Python", "Streamlit"], ["AI", "NLP", "Research"]),
];

function archive(
  slug: string,
  name: string,
  order: number,
  subtitle: string,
  year: string,
  summary: string,
  tech: string[],
  filterTags: Project["filterTags"]
): Project {
  return {
    id: slug,
    slug,
    name,
    positioning: "Collaborative Engineering Projects",
    filterTags,
    priority: "medium",
    order,
    subtitle,
    year,
    archived: true,
    banner: `/projects/covers/${slug}.png`,
    summary,
    techStack: [{ label: "Built with", items: tech }],
    snapshot: {
      projectType: "Academic project",
      role: "collaborative",
      platform: "—",
      status: "completed-team",
      duration: year,
    },
  };
}

/** Every project, in portfolio order (recent work first). */
export const projects: Project[] = [...recentProjects, ...earlierProjects]
  .filter((p) => !p.hidden)
  .sort((a, b) => a.order - b.order);

/** Projects shown in the main grid; archived academic work is listed separately. */
export const activeProjects = projects.filter((p) => !p.archived);
export const archivedProjects = projects.filter((p) => p.archived);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const sorted = [...projects].sort((a, b) => a.order - b.order);
  const index = sorted.findIndex((p) => p.slug === slug);
  if (index === -1) return {};
  return {
    prev: sorted[index - 1],
    next: sorted[index + 1],
  };
}

export const featuredProjectSlugs = [
  "ai-agent-skills",
  "sanatry",
  "alma-studio-platform",
  "lab4-learning-platform",
  "inventories",
  "enterprise-rag-system",
] as const;
