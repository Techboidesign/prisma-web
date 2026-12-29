import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/** A short label that sorts or names something. */
export function Tag({ children, tone }: { children: ReactNode; tone?: "neutral" | "solid" | "error" | "caps" }) {
  return <span className={cx("tag", tone && `tag--${tone}`)}>{children}</span>;
}
