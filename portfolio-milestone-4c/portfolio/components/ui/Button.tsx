import Link from "next/link";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "sm";

type CommonProps = {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonProps =
  | (CommonProps & {
      href: string;
      external?: boolean;
      onClick?: () => void;
    })
  | (CommonProps & {
      href?: undefined;
      type?: "button" | "submit";
      disabled?: boolean;
      onClick?: () => void;
      "aria-label"?: string;
    });

function isLinkProps(props: ButtonProps): props is Extract<ButtonProps, { href: string }> {
  return typeof props.href === "string";
}

export function Button(props: ButtonProps) {
  const { children, variant = "primary", size = "md", className } = props;
  const classes = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ");

  if (isLinkProps(props)) {
    if (props.external) {
      return (
        <a href={props.href} target="_blank" rel="noreferrer" onClick={props.onClick} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} onClick={props.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={props.onClick}
      aria-label={props["aria-label"]}
      className={classes}
    >
      {children}
    </button>
  );
}
