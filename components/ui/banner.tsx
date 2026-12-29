import type { ReactNode } from "react";

/** News for everyone, above the header. */
export function Banner({ children }: { children: ReactNode }) {
  return <p className="banner">{children}</p>;
}
