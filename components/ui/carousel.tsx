import type { ReactNode } from "react";

/** A few cards that do not fit side by side. It scrolls and snaps, nothing moves on its own. */
export function Carousel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="carousel" tabIndex={0} role="group" aria-label={label}>
      {children}
    </div>
  );
}
