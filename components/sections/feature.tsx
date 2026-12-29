import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type FeatureProps = {
  title: ReactNode;
  text: ReactNode;
  /** The picture. */
  children: ReactNode;
  /** Buttons or links under the text. */
  more?: ReactNode;
  className?: string;
};

export function Feature({ title, text, children, more, className }: FeatureProps) {
  return (
    <div className={cx("feature", className)}>
      <div className="feature__text">
        <h3 className="heading heading--lg">{title}</h3>
        <p className="copy">{text}</p>
        {more}
      </div>
      <div className="feature__art">{children}</div>
    </div>
  );
}
