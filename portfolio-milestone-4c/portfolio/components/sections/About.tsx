"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { BioReveal } from "./BioReveal";
import styles from "./About.module.css";

export function About() {
  const { dict } = useLanguage();

  return (
    <section id="about" className={styles.section}>
      <div className={styles.label}>{dict.about.eyebrow}</div>
      <div className={styles.grid}>
        <h2 className={styles.heading} data-reveal="true">
          {dict.about.heading}
        </h2>
        <BioReveal text={dict.about.bio} />
      </div>
    </section>
  );
}
