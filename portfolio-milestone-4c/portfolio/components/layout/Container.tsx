import styles from "./Container.module.css";

type ContainerProps = {
  children: React.ReactNode;
  /** Narrower measure for prose-heavy content (case-study body text). */
  narrow?: boolean;
  className?: string;
};

export function Container({ children, narrow, className }: ContainerProps) {
  const classes = [styles.container, narrow && styles.narrow, className].filter(Boolean).join(" ");
  return <div className={classes}>{children}</div>;
}
