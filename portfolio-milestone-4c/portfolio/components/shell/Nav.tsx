"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "./Nav.module.css";
import { useLanguage } from "@/components/LanguageProvider";
import { useTheme } from "@/components/ThemeProvider";

export const GITHUB = "https://github.com/hussainaty";
export const LINKEDIN = "https://www.linkedin.com/in/hussein-abdelaty-1476693b3/";

function Brand() {
  const { dict } = useLanguage();
  const { theme } = useTheme();
  const src = theme === "dark" ? "/brand/logo-mark-dark.png" : "/brand/logo-mark-light.png";
  return (
    <Link href="/" aria-label={dict.common.homeLabel} className={styles.brand}>
      <Image src={src} alt="" width={203} height={151} className={styles.brandMark} priority />
      <span className={styles.brandName}>{dict.hero.name}</span>
    </Link>
  );
}

function LangToggle() {
  const { lang, dict, toggleLang } = useLanguage();
  return (
    <button onClick={toggleLang} aria-label={dict.common.toggleLanguage} className={styles.utility}>
      {lang === "en" ? "العربية" : "English"}
    </button>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { dict } = useLanguage();
  return (
    <button onClick={toggleTheme} aria-label={dict.common.toggleTheme} className={styles.iconBtn}>
      {theme === "dark" ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4l1.4-1.4M18 6l1.4-1.4" strokeLinecap="round" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}

export function Nav() {
  const { dict } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const links = [
    { label: dict.nav.home, href: "/" },
    { label: dict.nav.work, href: "/projects" },
    { label: dict.nav.about, href: "/#about" },
  ];

  const isActive = (href: string) => (href === "/projects" ? pathname.startsWith("/projects") : false);

  return (
    <>
      <header className={`${styles.bar} ${scrolled ? styles.barScrolled : ""}`}>
        <div className={`${styles.brandSlot} ${styles.brandOn}`}>
          <Brand />
        </div>
        <nav className={styles.links} aria-label={dict.common.primaryNav}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={`${styles.link} ${isActive(link.href) ? styles.linkActive : ""}`}>
              {link.label}
            </Link>
          ))}
          <Link href="#contact" className={`${styles.link} ${styles.linkTalk}`}>
            {dict.nav.letsTalk}
          </Link>
          <LangToggle />
          <ThemeToggle />
        </nav>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? dict.common.closeMenu : dict.common.openMenu}
          aria-expanded={open}
          className={styles.menuBtn}
        >
          <span className={`${styles.burger} ${open ? styles.burgerOpen : ""}`} aria-hidden="true" />
        </button>
      </header>

      <div className={`${styles.sheet} ${open ? styles.sheetOpen : ""}`} aria-hidden={!open} inert={!open}>
        <nav className={styles.sheetLinks} aria-label={dict.common.primaryNav}>
          {[...links, { label: dict.nav.letsTalk, href: "#contact" }].map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={styles.sheetLink}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className={styles.sheetFoot}>
          <a href={GITHUB} target="_blank" rel="noreferrer">
            {dict.githubLabel}
          </a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer">
            {dict.linkedinLabel}
          </a>
          <LangToggle />
          <ThemeToggle />
        </div>
      </div>
    </>
  );
}
