"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectFilterTag } from "@/types/project";
import { ProjectTile } from "@/components/ui/ProjectTile";
import { useLanguage } from "@/components/LanguageProvider";
import { getLocalizedProject } from "@/lib/localize-project";
import styles from "./ProjectsGrid.module.css";

const TAG_ORDER: ProjectFilterTag[] = ["AI", "Research", "Open Source", "Full Stack", "ERP", "Production", "Enterprise", "Web", "Shopify"];

/** Reference layout: the first two projects share a row, then rows of three. */
export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const { dict, lang } = useLanguage();
  const [active, setActive] = useState<ProjectFilterTag | null>(null);

  const availableTags = useMemo(() => {
    const used = new Set(projects.flatMap((p) => p.filterTags));
    return TAG_ORDER.filter((t) => used.has(t));
  }, [projects]);

  const visible = useMemo(
    () => [...projects].sort((a, b) => a.order - b.order).filter((p) => !active || p.filterTags.includes(active)),
    [projects, active]
  );

  return (
    <div>
      <div className={styles.filters} role="group" aria-label={dict.common.filterGroupLabel}>
        <button onClick={() => setActive(null)} className={styles.chip} aria-pressed={active === null}>
          {dict.common.filterAll}
        </button>
        {availableTags.map((tag) => (
          <button key={tag} onClick={() => setActive(active === tag ? null : tag)} className={styles.chip} aria-pressed={active === tag}>
            {dict.filterTags[tag]}
          </button>
        ))}
      </div>
      <div className={styles.grid} key={active ?? "all"}>
        {visible.map((project, i) => (
          <div key={project.id} className={i < 2 ? styles.half : styles.third}>
            <ProjectTile
              project={getLocalizedProject(project, lang)}
              sizes={i < 2 ? "(max-width: 760px) 100vw, 50vw" : "(max-width: 760px) 100vw, 33vw"}
              priority={i < 2}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
