import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/** The state of something that is running. Always with a word, colour is not the only signal. */
export function Badge({ children, tone }: { children: ReactNode; tone?: "good" | "warning" | "error" }) {
  return <span className={cx("badge", tone && `badge--${tone}`)}>{children}</span>;
}
