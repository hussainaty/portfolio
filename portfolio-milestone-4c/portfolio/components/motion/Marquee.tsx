import styles from "./motion.module.css";

/**
 * Infinite horizontal ticker. The track holds the sequence twice and slides
 * by exactly one copy, so the loop has no visible seam. Direction follows
 * the document (it runs the other way under dir="rtl"); reduced motion
 * stops it via the global rule in globals.css.
 */
export function Marquee({ words, repeat = 4, className }: { words: string[]; repeat?: number; className?: string }) {
  const run = Array.from({ length: repeat }).flatMap(() => words);
  return (
    <div className={`${styles.marquee} ${className ?? ""}`}>
      <span className={styles.srOnly}>{words.join(" ")}</span>
      <div className={styles.marqueeTrack} aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className={styles.marqueeGroup}>
            {run.map((word, i) => (
              <span key={`${copy}-${i}`} className={styles.marqueeItem}>
                {word}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
