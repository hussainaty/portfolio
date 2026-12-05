import type { Metadata } from "next";
import { ProjectsPageBody } from "./ProjectsPageBody";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering case studies: open agent workflows, RAG systems, ERP and bilingual production platforms.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <ProjectsPageBody />;
}
