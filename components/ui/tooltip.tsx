import { cx } from "@/lib/cx";

/** The name of an icon. It belongs inside an element with the class "has-tooltip". */
export function Tooltip({ children, shown }: { children: string; shown?: boolean }) {
  return (
    <span className={cx("tooltip", shown && "tooltip--shown")} aria-hidden="true">
      {children}
    </span>
  );
}
