"use client";

import { useLanguage } from "@/components/LanguageProvider";
import styles from "./Experience.module.css";

const STACK = ["Python", "TypeScript", "Next.js", "FastAPI", "Odoo", "Docker", "Claude Code", "Codex"];

export function Experience() {
  const { dict } = useLanguage();

  return (
    <section id="experience" className={styles.section}>
      <div className={styles.label}>{dict.experience.eyebrow}</div>
      <div className={styles.entry} data-reveal="true">
        <div className={styles.head}>
          <h3 className={styles.role}>{dict.experience.roleTitle}</h3>
          <p className={styles.company}>{dict.experience.company}</p>
          <p className={styles.period}>{dict.experience.period}</p>
        </div>
        <ul className={styles.highlights}>
          {dict.experience.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className={styles.stack}>{STACK.join(" · ")}</p>
      </div>
    </section>
  );
}
