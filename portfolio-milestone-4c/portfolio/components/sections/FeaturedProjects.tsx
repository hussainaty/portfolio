"use client";

import Link from "next/link";
import { ProjectTile } from "@/components/ui/ProjectTile";
import { useLanguage } from "@/components/LanguageProvider";
import { getLocalizedProject } from "@/lib/localize-project";
import { projects, featuredProjectSlugs } from "@/data/projects";
import styles from "./FeaturedProjects.module.css";

/** Asymmetric editorial layout: big/small pairs that alternate sides,
 *  with the small tile dropped lower so the rows never line up flat. */
const SLOTS = [styles.slotA, styles.slotB, styles.slotC, styles.slotD, styles.slotE, styles.slotF];

export function FeaturedProjects() {
  const { dict, lang } = useLanguage();
  const featured = featuredProjectSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.label}>
        <span>{dict.work.selected}</span>
        <Link href="/projects" className={styles.all}>
          {dict.work.allWork} <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className={styles.grid}>
        {featured.map((project, i) => (
          <div key={project.id} className={SLOTS[i % SLOTS.length]}>
            <ProjectTile
              project={getLocalizedProject(project, lang)}
              // Every tile keeps the covers' 16:10 shape, so no image is ever cropped.
              sizes={i % 2 ? "(max-width: 760px) 100vw, 34vw" : "(max-width: 760px) 100vw, 66vw"}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
