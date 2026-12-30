import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { FieldCanvas } from "../effects/canvas";
import { ButtonRow } from "./button";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  /** Title and text above the content. */
  head?: ReactNode;
  center?: boolean;
  /** A word or two on what the section is about. Only the Grain style shows it, in place of the eyebrow. */
  topic?: string;
  /** A heading only for screen readers, when nothing visible names the section. */
  label?: string;
};

export function Section({ children, id, className, head, center, topic, label }: SectionProps) {
  return (
    <section className={cx("section", className)} id={id}>
      {label && <h2 className="visually-hidden">{label}</h2>}
      {head && (
        <header className={cx("section__head", center && "section__head--center", "reveal")} data-topic={topic}>
          {head}
        </header>
      )}
      {children}
    </section>
  );
}

type SplitProps = {
  title: ReactNode;
  text: ReactNode;
  /** The picture next to the text. */
  children: ReactNode;
  eyebrow?: ReactNode;
  /** Buttons or links under the text. */
  more?: ReactNode;
  flip?: boolean;
  id?: string;
  className?: string;
};

/** Text on one side, a picture on the other. */
export function Split({ title, text, children, eyebrow, more, flip, id, className }: SplitProps) {
  return (
    <section className={cx("section split", flip && "split--flip", className)} id={id}>
      <div className="split__text reveal">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="title">{title}</h2>
        <p className="copy">{text}</p>
        {more}
      </div>
      <div className="split__media">{children}</div>
    </section>
  );
}

type CtaProps = { title: ReactNode; text: ReactNode; children: ReactNode };

/** A floating box with one line of pitch and one button. */
export function CtaBox({
  title,
  text,
  children,
  level = 3,
  className,
}: CtaProps & { level?: 2 | 3; className?: string }) {
  const Heading = `h${level}` as const;
  return (
    <div className={cx("cta", className)}>
      <div className="cta__copy">
        <Heading className="heading heading--lg">{title}</Heading>
        <p className="copy">{text}</p>
      </div>
      {children}
    </div>
  );
}

/** The box as a band of its own between two sections. */
export function CallToAction(props: CtaProps) {
  return (
    <section className="section section--tight">
      <CtaBox {...props} level={2} className="reveal" />
    </section>
  );
}

type ClosingProps = { title: ReactNode; text: ReactNode; note: ReactNode; children: ReactNode };

/** The last block of a product page, on the grid background. The children are its buttons. */
export function Closing({ title, text, note, children }: ClosingProps) {
  return (
    <section className="section closing">
      <FieldCanvas kind="grid" edges />
      <h2 className="title reveal">{title}</h2>
      <p className="copy reveal">{text}</p>
      <ButtonRow className="button-row--center reveal">{children}</ButtonRow>
      <p className="note">{note}</p>
    </section>
  );
}
