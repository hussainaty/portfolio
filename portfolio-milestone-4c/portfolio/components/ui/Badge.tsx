import styles from "./Badge.module.css";

type Tone = "neutral" | "accent" | "outline";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const classes = [styles.badge, styles[tone], className].filter(Boolean).join(" ");
  return <span className={classes}>{children}</span>;
}
