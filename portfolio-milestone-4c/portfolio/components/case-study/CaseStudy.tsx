"use client";

import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/project";
import { useLanguage } from "@/components/LanguageProvider";
import { getLocalizedProject } from "@/lib/localize-project";
import { WordRise } from "@/components/motion/WordRise";
import styles from "./CaseStudy.module.css";

/**
 * Editorial case study: what the project is, who it is for, what it does,
 * the highlights and where it stands. Deliberately no build details.
 */
export function CaseStudy({ project: base, next }: { project: Project; prev?: Project; next?: Project }) {
  const { dict, lang } = useLanguage();
  const cs = dict.caseStudy;
  const project = getLocalizedProject(base, lang);
  const nextProject = next ? getLocalizedProject(next, lang) : undefined;
  const s = project.snapshot;
  const stack = project.techStack.flatMap((g) => g.items);

  const meta: [string, React.ReactNode][] = [];
  if (s?.projectType) meta.push([cs.projectType, s.projectType]);
  if (s) meta.push([cs.role, cs.roleLabels[s.role]]);
  if (s?.platform) meta.push([cs.platform, s.platform]);
  if (s) meta.push([cs.status, cs.statusLabels[s.status]]);
  meta.push([cs.duration, <span className="numeric" key="y">{s?.duration ?? project.year}</span>]);
  if (s?.repository)
    meta.push([
      cs.repository,
      <a key="r" href={s.repository} target="_blank" rel="noreferrer" className={styles.link}>
        {cs.viewSource} ↗
      </a>,
    ]);

  return (
    <article className={styles.page}>
      <header className={styles.head}>
        <p className={styles.kicker}>
          <span className={styles.dot} aria-hidden="true" />
          {dict.positioning[project.positioning]} · <span className="numeric">{project.year}</span>
        </p>
        <WordRise as="h1" text={project.name} className={styles.title} step={60} />
        <p className={styles.subtitle}>{project.subtitle}</p>
      </header>

      <div className={styles.cover}>
        <Image src={project.banner} alt="" fill sizes="100vw" priority className={styles.coverImg} />
      </div>

      <section className={styles.overview}>
        <div className={styles.text} data-reveal="true">
          <p className={styles.lead}>{project.summary}</p>
          {project.problem && (
            <>
              <h2 className={styles.label}>{cs.theProblem}</h2>
              <p className={styles.body}>{project.problem}</p>
            </>
          )}
          {project.solution && (
            <>
              <h2 className={styles.label}>{cs.theSolution}</h2>
              <p className={styles.body}>{project.solution}</p>
            </>
          )}
        </div>
        <dl className={styles.meta} data-reveal="true">
          {meta.map(([k, v]) => (
            <div key={k} className={styles.metaRow}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          {project.myRole && (
            <div className={styles.metaRow}>
              <dt>{cs.myRole}</dt>
              <dd>{project.myRole}</dd>
            </div>
          )}
          <div className={styles.metaRow}>
            <dt>{cs.technologyStack}</dt>
            <dd>{stack.join(" · ")}</dd>
          </div>
        </dl>
      </section>

      {project.highlights && project.highlights.length > 0 && (
        <section className={styles.block}>
          <h2 className={styles.blockLabel}>{cs.engineeringHighlights}</h2>
          <ol className={styles.highlights}>
            {project.highlights.map((h, i) => (
              <li key={h} data-reveal="true" data-reveal-delay={i * 80}>
                <span className={`${styles.num} numeric`}>{String(i + 1).padStart(2, "0")}</span>
                <span>{h}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {project.results && (
        <section className={styles.block}>
          <h2 className={styles.blockLabel}>{cs.resultsCurrentStatus}</h2>
          <p className={styles.status} data-reveal="true">
            {project.results}
          </p>
          {project.confidentialityNote && <p className={styles.note}>{project.confidentialityNote}</p>}
        </section>
      )}

      {nextProject && (
        <Link href={`/projects/${nextProject.slug}`} className={styles.next}>
          <span className={styles.nextLabel}>{dict.common.nextProject}</span>
          <span className={styles.nextName}>
            {nextProject.name} <span className={styles.nextArrow} aria-hidden="true">→</span>
          </span>
          <span className={styles.nextThumb}>
            <Image src={nextProject.banner} alt="" fill sizes="320px" />
          </span>
        </Link>
      )}
    </article>
  );
}
