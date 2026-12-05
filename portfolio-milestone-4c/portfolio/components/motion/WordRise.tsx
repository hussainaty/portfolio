"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import styles from "./motion.module.css";

/**
 * Splits text into words that each rise out of a clipped line when the
 * element first enters view, with a short stagger. Splits on spaces, never
 * on letters, so connected Arabic script stays intact.
 */
export function WordRise({
  text,
  as: Tag = "p",
  className,
  delay = 0,
  step = 40,
}: {
  text: string;
  as?: "p" | "h1" | "h2" | "h3" | "span";
  className?: string;
  delay?: number;
  step?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <Tag
      ref={ref as never}
      className={`${className ?? ""} ${shown ? styles.riseOn : ""}`}
      aria-label={text}
    >
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className={styles.riseMask} aria-hidden="true">
            <span className={styles.riseWord} style={{ transitionDelay: `${delay + i * step}ms` }}>
              {word}
            </span>
          </span>
          {/* The space lives outside the clipped box, where it can't collapse. */}
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
