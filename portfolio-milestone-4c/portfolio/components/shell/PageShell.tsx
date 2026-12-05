"use client";

import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { RevealController } from "@/components/layout/RevealController";
import { useLanguage } from "@/components/LanguageProvider";
import styles from "./PageShell.module.css";

export function PageShell({ children }: { children: React.ReactNode }) {
  const { dict } = useLanguage();

  return (
    <>
      <RevealController />
      <a href="#main-content" className={styles.skipLink}>
        {dict.common.skipToContent}
      </a>
      <Nav />
      <div className={styles.contentOffset}>
        <main id="main-content">{children}</main>
        <Footer />
      </div>
    </>
  );
}
