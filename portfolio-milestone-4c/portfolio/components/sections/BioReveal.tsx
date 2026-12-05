"use client";

import { useLayoutEffect, useRef } from "react";
import styles from "./About.module.css";

/**
 * Word-by-word scroll-linked opacity reveal, adapted from the reference
 * portfolio's About section (the strongest interaction idea there worth
 * carrying over). Deliberately not a clone: reuses this site's own tokens,
 * is split into its own small client island so the section heading/eyebrow
 * stay server-rendered, and defaults every word to fully visible so there's
 * no flash of dim text before JS hydrates or for reduced-motion users.
 */
export function BioReveal({ text }: { text: string }) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const words = text.split(" ");

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const spans = wordRefs.current.filter(Boolean) as HTMLSpanElement[];
    const total = spans.length;
    let raf = 0;

    const update = () => {
      raf = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const rawLead = (vh * 0.62 - rect.top) / (rect.height * 0.72);
      const lead = Math.min(1, Math.max(0, rawLead)) * (total + 8);
      spans.forEach((span, i) => {
        const opacity = 0.14 + 0.86 * Math.min(1, Math.max(0, lead - i));
        span.style.opacity = String(opacity);
      });
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // Re-runs on `text` change (language switch): the words array — and
    // every span — remounts with new content, so wordRefs.current is
    // repopulated by the ref callbacks (which run before this effect,
    // same commit) before this reads it.
  }, [text]);

  return (
    <p ref={containerRef} className={styles.bio}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          ref={(el) => {
            wordRefs.current[i] = el;
          }}
          className={styles.word}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
