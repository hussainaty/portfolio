import { Container } from "./Container";
import styles from "./Section.module.css";

type SectionProps = {
  children: React.ReactNode;
  id?: string;
  /** "base" = page background; "raised" = subtly elevated surface, for
   *  alternating section backgrounds down a long page (landing, case study). */
  tone?: "base" | "raised";
  /** "default" | "compact" controls vertical padding; "hero" removes the
   *  top inset entirely (hero sits directly under the fixed nav offset). */
  spacing?: "default" | "compact" | "hero";
  narrow?: boolean;
  reveal?: boolean;
  className?: string;
};

export function Section({
  children,
  id,
  tone = "base",
  spacing = "default",
  narrow,
  reveal = true,
  className,
}: SectionProps) {
  const classes = [styles.section, styles[tone], styles[spacing], className].filter(Boolean).join(" ");
  return (
    <section id={id} className={classes} data-reveal={reveal ? "true" : undefined}>
      <Container narrow={narrow}>{children}</Container>
    </section>
  );
}
