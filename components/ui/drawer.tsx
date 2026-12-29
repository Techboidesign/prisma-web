import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { IconButton } from "./icon-button";

type DrawerProps = { id: string; title: ReactNode; children: ReactNode; shown?: boolean };

/** Details or settings next to the page. From the side on a desktop, from the bottom on a phone. */
export function Drawer({ id, title, children, shown }: DrawerProps) {
  return (
    <div
      className={cx("drawer", shown && "drawer--shown")}
      id={id}
      popover={shown ? undefined : ""}
      role="dialog"
      aria-labelledby={`${id}-title`}
    >
      <div className="drawer__head">
        <h3 className="heading" id={`${id}-title`}>
          {title}
        </h3>
        <IconButton icon="x" label="Close" quiet popoverTarget={id} popoverTargetAction="hide" />
      </div>
      {children}
    </div>
  );
}
