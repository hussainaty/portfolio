"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { useTheme } from "@/components/ThemeProvider";
import { GITHUB, LINKEDIN } from "./Nav";
import Image from "next/image";
import styles from "./Footer.module.css";

const EMAIL = "hussainaty12113@gmail.com";

/** Always-dark closing band, like the reference: a giant "Let's Talk"
 *  link, contact columns on a hairline, and a full-width wordmark. */
export function Footer() {
  const { dict } = useLanguage();
  const { theme } = useTheme();
  // High-resolution marks (1475px wide) so the large footer logo stays crisp:
  // black linework on the orange band, cream linework on the black band (light theme).
  const mark = theme === "light" ? "/brand/logo-mark-cream.png" : "/brand/logo-mark-ink.png";
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const year = new Date().getFullYear();

  const copy = async () => {
    try {
      await navigator.clipboard?.writeText(EMAIL);
    } catch {
      // The address stays visible as a mailto link if the clipboard is unavailable.
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <footer id="contact" className={styles.footer}>
      <a href={`mailto:${EMAIL}`} className={styles.talk}>
        <span className={styles.talkText}>{dict.footer.letsTalk}</span>
        <svg className={styles.talkArrow} viewBox="0 0 64 64" aria-hidden="true">
          <path d="M6 32h50M36 12l20 20-20 20" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </a>

      <div className={styles.cols}>
        <div className={styles.col}>
          <span className={styles.colLabel}>{dict.footer.social}</span>
          <span className={styles.colRow}>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              {dict.linkedinLabel}
            </a>
            <a href={GITHUB} target="_blank" rel="noreferrer">
              {dict.githubLabel}
            </a>
          </span>
        </div>
        <div className={styles.col}>
          <span className={styles.colLabel}>{dict.footer.basedIn}</span>
          <span className={styles.colRow}>{dict.footer.location}</span>
        </div>
        <div className={styles.col}>
          <span className={styles.colLabel}>{dict.footer.email}</span>
          <span className={styles.colRow}>
            <a href={`mailto:${EMAIL}`} className="numeric">
              {EMAIL}
            </a>
            <button onClick={copy} className={styles.copy}>
              {copied ? dict.common.copiedEmail : dict.common.copyEmail}
            </button>
          </span>
        </div>
        <div className={styles.col}>
          <span className={styles.colLabel}>CV</span>
          <span className={styles.colRow}>
            <a href={dict.cvUrl} target="_blank" rel="noreferrer">
              {dict.nav.downloadCv}
            </a>
          </span>
        </div>
      </div>

      <div className={styles.markRow} aria-hidden="true">
        <Image src={mark} alt="" width={1475} height={1017} sizes="(max-width: 760px) 40vw, 360px" className={styles.mark} />
        <span className={styles.markText}>{dict.hero.eyebrow}</span>
      </div>

      <div className={styles.bottom}>
        <span>
          © <span className="numeric">{year}</span> {dict.hero.name} · {dict.footer.rights}
        </span>
        <a
          href="#main-content"
          className={styles.top}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          {dict.footer.backToTop}
        </a>
      </div>
    </footer>
  );
}
