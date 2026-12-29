import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "./icon";

type DropdownProps = {
  /** A button with popoverTarget={id} opens it. */
  id: string;
  children: ReactNode;
  /** Stands open in place, for a picture of it. */
  shown?: boolean;
};

/** A short list of actions. The browser closes it on Escape or on a click outside. */
export function Dropdown({ id, children, shown }: DropdownProps) {
  return (
    <div className={cx("dropdown", shown && "dropdown--shown")} id={id} popover={shown ? undefined : "auto"}>
      {children}
    </div>
  );
}

export function DropdownItem({ icon, danger, children }: { icon: string; danger?: boolean; children: ReactNode }) {
  return (
    <button className={cx("dropdown__item", danger && "dropdown__item--danger")} type="button">
      <Icon name={icon} />
      {children}
    </button>
  );
}

export const DropdownRule = () => <hr className="dropdown__rule" />;
