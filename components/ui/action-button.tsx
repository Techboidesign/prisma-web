import type { ComponentPropsWithoutRef } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "./icon";

type ActionButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary" | "ghost";
  /** Phosphor icon behind the label. */
  icon?: string;
};

/** Looks like Button, but does something on the page: opens a popover or sends a form. */
export function ActionButton({
  variant = "primary",
  icon,
  className,
  children,
  type = "button",
  ...rest
}: ActionButtonProps) {
  return (
    <button className={cx("button", `button--${variant}`, className)} type={type} {...rest}>
      {children}
      {icon && <Icon name={icon} />}
    </button>
  );
}
