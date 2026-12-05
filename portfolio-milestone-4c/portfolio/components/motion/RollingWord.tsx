"use client";

import { useEffect, useState } from "react";
import styles from "./motion.module.css";

/**
 * Cycles through words with a vertical roll: the current word slides up and
 * out while the next rises in from below. All words share one grid cell, so
 * the slot is always as wide as the longest word and nothing around it
 * jumps. Screen readers get the first word only; under reduced motion CSS turns
 * the roll into a plain cross-fade.
 */
export function RollingWord({ words, interval = 2400, className }: { words: string[]; interval?: number; className?: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
    if (words.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(timer);
  }, [words, interval]);

  const prev = (index - 1 + words.length) % words.length;

  return (
    <span className={`${styles.roll} ${className ?? ""}`}>
      <span className={styles.srOnly}>{words[0]}</span>
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden="true"
          className={`${styles.rollWord} ${i === index ? styles.rollCurrent : i === prev ? styles.rollPrev : ""}`}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
