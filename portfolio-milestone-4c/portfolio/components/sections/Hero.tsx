"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import { useTheme } from "@/components/ThemeProvider";
import { RollingWord } from "@/components/motion/RollingWord";
import { WordRise } from "@/components/motion/WordRise";
import styles from "./Hero.module.css";

/**
 * Work-first hero: the brand mark, one statement about what gets built,
 * and a rolling line — no oversized name. The mark drifts gently with the
 * pointer and scroll; everything else is quiet.
 */
export function Hero() {
  const { dict } = useLanguage();
  const { theme } = useTheme();
  const markRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = markRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let mx = 0;
    let my = 0;
    const apply = () => {
      raf = 0;
      const sy = Math.min(window.scrollY, 800);
      el.style.transform = `translate3d(${mx * 18}px, ${my * 14 + sy * 0.18}px, 0) rotate(${mx * 4}deg)`;
    };
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const mark = theme === "light" ? "/brand/logo-mark-light.png" : "/brand/logo-mark-dark.png";

  return (
    <header id="top" className={styles.hero}>
      <div className={styles.top}>
        <p className={styles.kicker}>
          <span className={styles.dot} aria-hidden="true" />
          {dict.hero.eyebrow} · {dict.footer.location}
        </p>
        <div ref={markRef} className={styles.markWrap} aria-hidden="true">
          <Image src={mark} alt="" width={203} height={151} priority className={styles.mark} />
        </div>
      </div>

      <h1 className={styles.srOnly}>
        {dict.hero.name} — {dict.hero.eyebrow}
      </h1>
      <WordRise as="p" text={dict.hero.statement} className={styles.statement} delay={250} step={55} />

      <div className={styles.meta}>
        <p className={styles.rollLine}>
          {dict.hero.roleLead} <RollingWord words={dict.hero.roles} className={styles.rollWord} />
        </p>
        <div className={styles.ctas}>
          <Link href="/projects" className={styles.ctaPrimary}>
            {dict.common.viewProjects} <span aria-hidden="true" className={styles.arrow}>→</span>
          </Link>
          <a href={dict.cvUrl} target="_blank" rel="noreferrer" className={styles.ctaSecondary}>
            {dict.nav.downloadCv}
          </a>
        </div>
      </div>
    </header>
  );
}
