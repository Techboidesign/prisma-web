// Dates are written as 2026-05-06. Noon UTC keeps the day the same in every time zone.
const format = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });

/** 6 May 2026 */
export const day = (iso: string) => format(iso, { day: "numeric", month: "short", year: "numeric" });
/** May 2026 */
export const month = (iso: string) => format(iso, { month: "long", year: "numeric" });
