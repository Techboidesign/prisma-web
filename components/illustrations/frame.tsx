import type { ReactNode } from "react";
import { cx, vars } from "@/lib/cx";
import { Icon } from "../ui/icon";

// The parts that the small product pictures are built from

type FrameProps = { title: ReactNode; children: ReactNode; icon?: string; meta?: ReactNode; className?: string };

/** A window with a title bar. Without an icon it shows the three dots. */
export function Frame({ title, children, icon, meta, className }: FrameProps) {
  return (
    <div className={cx("frame", className)}>
      <div className="frame__bar">
        {icon ? (
          <Icon name={icon} />
        ) : (
          <span className="frame__dots">
            <i />
            <i />
            <i />
          </span>
        )}
        <span>{title}</span>
        {meta && <span className="frame__meta">{meta}</span>}
      </div>
      {children}
    </div>
  );
}

/** A picture that animates while it is on screen. Decorative, so hidden from screen readers. */
export function Live({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("demo", className)} data-live="" aria-hidden="true">
      {children}
    </div>
  );
}

/** Rows that arrive one after the other. */
export function Rows({ rows, className }: { rows: ReactNode[]; className?: string }) {
  return (
    <div className={cx("rows", className)}>
      {rows.map((row, i) => (
        <div className="rows__row row-in" style={vars({ i })} key={i}>
          {row}
        </div>
      ))}
    </div>
  );
}

/** Lines of code that arrive one after the other. */
export function Lines({ lines, className }: { lines: ReactNode[]; className?: string }) {
  return (
    <div className={cx("lines", className)}>
      {lines.map((line, i) => (
        <span className="lines__line row-in" style={vars({ i })} key={i}>
          {line || " "}
        </span>
      ))}
    </div>
  );
}

type TokenProps = { kind?: "key" | "str" | "fn" | "dim" | "ok"; children: ReactNode };

/** One coloured word of code. */
export const Token = ({ kind = "key", children }: TokenProps) => <span className={`t-${kind}`}>{children}</span>;
