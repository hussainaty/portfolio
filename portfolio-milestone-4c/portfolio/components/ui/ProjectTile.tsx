"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/types/project";
import { useLanguage } from "@/components/LanguageProvider";
import { CursorPill } from "@/components/motion/CursorPill";
import styles from "./ProjectTile.module.css";

/**
 * Project card in the reference layout: a large image with a clip reveal on
 * first view and a slow zoom on hover, a pointer-following "View More +"
 * pill, then title, muted subtitle, and a right-aligned "View More".
 */
export function ProjectTile({
  project,
  sizes = "(max-width: 760px) 100vw, 50vw",
  aspect = "wide",
  priority = false,
}: {
  project: Project;
  sizes?: string;
  aspect?: "wide" | "tall" | "square";
  priority?: boolean;
}) {
  const { dict } = useLanguage();
  const ref = useRef<HTMLAnchorElement | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Link ref={ref} href={`/projects/${project.slug}`} className={`${styles.tile} ${seen ? styles.seen : ""}`}>
      <div className={`${styles.media} ${styles[aspect]}`}>
        <div className={styles.imageWrap}>
          <Image
            src={project.banner}
            alt=""
            fill
            sizes={sizes}
            priority={priority}
            className={styles.image}
          />
        </div>
        {project.showcase?.kind === "design-concept" && (
          // Concept art must never pass for a screenshot of a built product.
          <span className={styles.concept}>{dict.common.conceptBadge}</span>
        )}
        <CursorPill label={dict.work.viewMore} />
      </div>
      <div className={styles.caption}>
        <div className={styles.text}>
          <h3 className={styles.title}>{project.name}</h3>
          <p className={styles.subtitle}>{project.subtitle}</p>
        </div>
        <span className={styles.more}>{dict.work.viewMore}</span>
      </div>
    </Link>
  );
}
