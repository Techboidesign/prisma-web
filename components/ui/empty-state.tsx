import type { ReactNode } from "react";
import { IconTile } from "./icon";

type EmptyStateProps = {
  icon: string;
  title: ReactNode;
  children: ReactNode;
  /** The button that fills the list. */
  action: ReactNode;
};

/** A list with nothing in it yet. */
export function EmptyState({ icon, title, children, action }: EmptyStateProps) {
  return (
    <div className="empty">
      <IconTile icon={icon} />
      <h3 className="heading">{title}</h3>
      <p className="small">{children}</p>
      {action}
    </div>
  );
}
