import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "./icon";

type IconButtonProps = ComponentPropsWithoutRef<"button"> & {
  icon: string;
  /** What it does, for screen readers. */
  label: string;
  /** Without a border, for rows and toolbars. */
  quiet?: boolean;
  /** Extra content, such as a tooltip. */
  children?: ReactNode;
};

export function IconButton({ icon, label, quiet, className, children, ...rest }: IconButtonProps) {
  return (
    <button
      className={cx("icon-button", quiet && "icon-button--quiet", className)}
      type="button"
      aria-label={label}
      {...rest}
    >
      <Icon name={icon} />
      {children}
    </button>
  );
}
