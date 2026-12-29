import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type DialogProps = {
  id: string;
  title: ReactNode;
  children: ReactNode;
  /** The buttons. */
  actions: ReactNode;
  shown?: boolean;
};

/** A question that has to be answered first. Built on the popover attribute, so it needs no script. */
export function Dialog({ id, title, children, actions, shown }: DialogProps) {
  return (
    <div
      className={cx("dialog", shown && "dialog--shown")}
      id={id}
      popover={shown ? undefined : ""}
      role="dialog"
      aria-labelledby={`${id}-title`}
    >
      <h3 className="heading" id={`${id}-title`}>
        {title}
      </h3>
      <p className="small">{children}</p>
      <div className="dialog__actions">{actions}</div>
    </div>
  );
}
