import type { Metadata } from "next";
import Script from "next/script";
import { Host_Grotesk, JetBrains_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider, THEME_INIT_SCRIPT } from "@/components/ThemeProvider";
import { PageShell } from "@/components/shell/PageShell";
import { SITE_URL } from "@/lib/site-url";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
});

const TITLE = "Hussein Abdelaty — AI & Software Engineer";
const DESCRIPTION =
  "AI & Software Engineer in Cairo. Open agent workflows, RAG systems, ERP and bilingual production platforms — with case studies that say what is finished and what is not.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s — Hussein Abdelaty",
  },
  description: DESCRIPTION,
  authors: [{ name: "Hussein Abdelaty" }],
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Hussein Abdelaty",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${hostGrotesk.variable} ${jetbrainsMono.variable} ${plexArabic.variable}`}
      // LanguageProvider updates `lang`/`dir` and the theme-init script (and
      // ThemeProvider) updates `data-theme` on this element before/after
      // hydration based on localStorage — an intentional, expected mismatch
      // against the static server-rendered markup, not a real bug. Without
      // this, React logs a hydration warning for every returning visitor
      // whose stored language/theme differs from the server defaults.
      suppressHydrationWarning
    >
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        <ThemeProvider>
          <LanguageProvider>
            <PageShell>{children}</PageShell>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
