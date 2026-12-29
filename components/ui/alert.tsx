import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "./icon";

const ICONS = { success: "check-circle", warning: "warning", error: "warning-octagon" };

type AlertProps = { title: ReactNode; children: ReactNode; kind?: keyof typeof ICONS };

/** A message in the page that stays until it is solved. */
export function Alert({ title, children, kind = "success" }: AlertProps) {
  return (
    <div className={cx("alert", kind !== "success" && `alert--${kind}`)} role="status">
      <Icon name={ICONS[kind]} />
      <div>
        <p className="alert__title">{title}</p>
        <p className="small">{children}</p>
      </div>
    </div>
  );
}
