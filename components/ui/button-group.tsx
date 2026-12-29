import type { ReactNode } from "react";

/** Two or three actions that belong together. */
export function ButtonGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="button-group" role="group" aria-label={label}>
      {children}
    </div>
  );
}
