import type { CSSProperties } from "react";

/** Joins class names and leaves out what is not set. */
export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(" ") || undefined;

/** Custom properties for the style attribute: vars({ i: 2 }) becomes --i:2. */
export const vars = (values: Record<string, string | number | undefined>) =>
  Object.fromEntries(
    Object.entries(values)
      .filter(([, value]) => value !== undefined)
      .map(([name, value]) => [`--${name}`, value]),
  ) as CSSProperties;
