import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import type { LinkName } from "@/lib/links";
import { Button } from "../ui/button";
import { Icon } from "../ui/icon";
import { Ticks } from "../ui/ticks";

// The stack: products, linked by the files they share

type StackProductProps = {
  id: LinkName;
  tag: string;
  icon: string;
  title: string;
  text: string;
  points: string[];
  /** The picture. */
  children: ReactNode;
  className?: string;
  /** The picture plays again on a click. */
  press?: boolean;
};

export function StackProduct({ id, tag, icon, title, text, points, children, className, press }: StackProductProps) {
  return (
    <article className="stack__item reveal" id={id}>
      <div className="stack__text">
        <span className="tag tag--caps">
          <Icon name={icon} />
          {tag}
        </span>
        <h3 className="heading heading--lg">{title}</h3>
        <p className="copy">{text}</p>
        <Ticks items={points} className="ticks--small" />
        <Button to={id} variant="secondary">
          Explore {title}
        </Button>
      </div>
      <div className={cx("stack__art", className)} data-live="" data-press={press ? "" : undefined}>
        {children}
      </div>
    </article>
  );
}

/** What connects two parts of the stack: a shared file or a command. */
export function StackJoint({ file, text, icon = "file-code" }: { file: string; text: string; icon?: string }) {
  return (
    <div className="stack__joint" data-live="">
      <div className="stack__node">
        <p className="stack__file">
          <Icon name={icon} />
          {file}
        </p>
        <p className="small">{text}</p>
      </div>
    </div>
  );
}
