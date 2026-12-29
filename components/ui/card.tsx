import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { IconTile } from "./icon";

export type CardProps = {
  title: ReactNode;
  children: ReactNode;
  icon?: string;
  tag?: ReactNode;
  footer?: ReactNode;
  /** A small screenshot under the text. */
  shot?: ReactNode;
  className?: string;
  level?: 2 | 3 | 4;
  /** Rises in the first time it scrolls into view. */
  reveal?: boolean;
};

export function Card({ title, children, icon, tag, footer, shot, className, level = 3, reveal = true }: CardProps) {
  const Heading = `h${level}` as const;
  return (
    <article className={cx("card", reveal && "reveal", className)}>
      <div className="card__head">
        {icon && <IconTile icon={icon} />}
        <Heading className="heading">{title}</Heading>
        {tag}
      </div>
      <p className="small">{children}</p>
      {footer && <div className="card__foot">{footer}</div>}
      {shot && <div className="card__shot">{shot}</div>}
    </article>
  );
}

export function CardGrid({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("cards", className)}>{children}</div>;
}
