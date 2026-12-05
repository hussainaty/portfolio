"use client";

import Link from "next/link";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { RollingWord } from "@/components/motion/RollingWord";
import { useLanguage } from "@/components/LanguageProvider";
import { activeProjects, archivedProjects } from "@/data/projects";
import { getLocalizedProject } from "@/lib/localize-project";
import styles from "./projects-index.module.css";

export function ProjectsPageBody() {
  const { dict, lang } = useLanguage();

  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>
        {dict.work.headingLead} <RollingWord words={dict.work.rollWords} />
      </h1>
      <p className={styles.lead}>{dict.projectsPage.lead}</p>

      <ProjectsGrid projects={activeProjects} />

      <section className={styles.archive} aria-labelledby="archive-heading">
        <div className={styles.archiveLabel}>
          <h2 id="archive-heading">{dict.work.archive}</h2>
          <span>{dict.work.archiveLead}</span>
        </div>
        <ul className={styles.archiveList}>
          {archivedProjects.map((raw) => {
            const p = getLocalizedProject(raw, lang);
            return (
              <li key={p.id}>
                <Link href={`/projects/${p.slug}`} className={styles.archiveRow}>
                  <span className={styles.archiveName}>{p.name}</span>
                  <span className={styles.archiveSub}>{p.subtitle}</span>
                  <span className={`${styles.archiveYear} numeric`}>{p.year}</span>
                  <span className={styles.archiveArrow} aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
