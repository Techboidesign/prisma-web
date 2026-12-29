import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "./icon";

type ToastProps = {
  children: ReactNode;
  /** With an id it is a popover that a PopoverButton opens. */
  id?: string;
  /** Open in place, for pictures of it. */
  shown?: boolean;
};

export function Toast({ children, id, shown }: ToastProps) {
  return (
    <div className={cx("toast", shown && "toast--shown")} id={id} popover={id && !shown ? "" : undefined} role="status">
      <Icon name="check-circle" />
      {children}
    </div>
  );
}
