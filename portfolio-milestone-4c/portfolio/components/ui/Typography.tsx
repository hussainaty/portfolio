import styles from "./Typography.module.css";

type As = "h1" | "h2" | "h3" | "h4" | "p" | "span";

type HeadingProps = {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4";
  size?: "display" | "xl" | "lg" | "md" | "sm";
  className?: string;
};

/** Semantic tag (`as`) and visual size (`size`) are independent — lets a
 *  section use an `h2` that's visually small, or vice versa, without
 *  breaking document outline for screen readers. */
export function Heading({ children, as = "h2", size = "lg", className }: HeadingProps) {
  const Tag = as as As;
  const classes = [styles.heading, styles[size], className].filter(Boolean).join(" ");
  return <Tag className={classes}>{children}</Tag>;
}

type TextProps = {
  children: React.ReactNode;
  as?: "p" | "span";
  tone?: "primary" | "secondary" | "tertiary";
  size?: "md" | "sm" | "xs";
  className?: string;
};

export function Text({ children, as = "p", tone = "secondary", size = "md", className }: TextProps) {
  const Tag = as as As;
  const classes = [styles.text, styles[`tone-${tone}`], styles[`size-${size}`], className]
    .filter(Boolean)
    .join(" ");
  return <Tag className={classes}>{children}</Tag>;
}

/** Small uppercase mono label used above headings — "01 / EXPERIENCE",
 *  "AI ENGINEERING", etc. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={[styles.eyebrow, className].filter(Boolean).join(" ")}>{children}</span>;
}
