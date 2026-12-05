"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Marquee } from "@/components/motion/Marquee";
import { WordRise } from "@/components/motion/WordRise";
import styles from "./Practice.module.css";

/** "More than code; it has — Structure. Evidence. Intent." with a ticker. */
export function MarqueeBand() {
  const { dict } = useLanguage();
  return (
    <section className={styles.band}>
      <WordRise as="p" text={dict.marquee.lead} className={styles.bandLead} />
      <Marquee words={dict.marquee.words} className={styles.bandTicker} />
    </section>
  );
}

/** Large uppercase service rows separated by hairlines. */
export function Services() {
  const { dict } = useLanguage();
  return (
    <section className={styles.section}>
      <div className={styles.label}>{dict.services.label}</div>
      <ul className={styles.services}>
        {dict.services.items.map((item, i) => (
          <li key={item.title} className={styles.service} data-reveal="true" data-reveal-delay={i * 70}>
            <span className={styles.serviceNum}>{String(i + 1).padStart(2, "0")}</span>
            <span className={styles.serviceTitle}>{item.title}</span>
            <span className={styles.serviceDetail}>{item.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
