import type { Project } from "@/types/project";
import type { Lang } from "./i18n";
import { projectsAr } from "@/data/projects.ar";

/**
 * Swaps a project's text fields for the Arabic version when one exists.
 * English data stays the source of truth for structure, stack and enums;
 * any missing Arabic field falls back to English rather than going blank.
 */
export function getLocalizedProject(project: Project, lang: Lang): Project {
  if (lang === "en") return project;
  const t = projectsAr[project.id];
  if (!t) return project;

  return {
    ...project,
    summary: t.summary ?? project.summary,
    subtitle: t.subtitle ?? project.subtitle,
    highlights: t.highlights ?? project.highlights,
    myRole: t.myRole ?? project.myRole,
    problem: t.problem ?? project.problem,
    solution: t.solution ?? project.solution,
    results: t.results ?? project.results,
    confidentialityNote: t.confidentialityNote ?? project.confidentialityNote,
    snapshot: project.snapshot
      ? {
          ...project.snapshot,
          projectType: t.snapshot?.projectType ?? project.snapshot.projectType,
          platform: t.snapshot?.platform ?? project.snapshot.platform,
        }
      : project.snapshot,
  };
}
