export type ThemeMode = "dark" | "light" | "system";

const KEY = "theme-mode";
const EVENT = "themechange";

/** Runs before the first paint, so a visitor who picked light never sees a dark flash. Dark is the default. */
export const themeScript = `{
  const root = document.documentElement;
  let mode = "dark";
  try { mode = localStorage.getItem("${KEY}") || "dark"; } catch {}
  root.classList.add("js");
  root.dataset.theme = mode === "system" ? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") : mode;
}`;

let current: ThemeMode | undefined;

export function getMode(): ThemeMode {
  if (!current) {
    try {
      current = (localStorage.getItem(KEY) as ThemeMode | null) ?? "dark";
    } catch {
      current = "dark";
    }
  }
  return current;
}

export function applyMode() {
  const root = document.documentElement;
  const mode = getMode();
  if (root.dataset.look === "blueprint" || root.dataset.look === "dots") return; // these homepage styles are dark only
  root.dataset.theme =
    mode === "system" ? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") : mode;
}

export function setMode(mode: ThemeMode) {
  current = mode;
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    // private mode: the choice lasts for this visit
  }
  applyMode();
  dispatchEvent(new Event(EVENT));
}

export function onModeChange(listener: () => void) {
  const stop = new AbortController();
  addEventListener(EVENT, listener, { signal: stop.signal });
  matchMedia("(prefers-color-scheme: light)").addEventListener(
    "change",
    () => {
      applyMode();
      listener();
    },
    { signal: stop.signal },
  );
  return () => stop.abort();
}
