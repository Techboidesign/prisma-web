import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/cx";
import type { LinkTarget } from "@/lib/links";
import { Icon } from "./icon";
import { SiteLink } from "./site-link";

type ButtonProps = {
  children: ReactNode;
  to: LinkTarget;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  /** Phosphor icon behind the label, or null for none. */
  icon?: string | null;
  /** As wide as the space around it. */
  block?: boolean;
};

export function Button({ children, to, variant = "primary", size = "md", icon = "arrow-right", block }: ButtonProps) {
  return (
    <SiteLink
      to={to}
      className={cx("button", `button--${variant}`, size === "lg" && "button--lg", block && "button--block")}
    >
      {children}
      {icon && <Icon name={icon} />}
    </SiteLink>
  );
}

type ButtonRowProps = { children: ReactNode; className?: string; style?: CSSProperties };

export function ButtonRow({ children, className, style }: ButtonRowProps) {
  return (
    <div className={cx("button-row", className)} style={style}>
      {children}
    </div>
  );
}
