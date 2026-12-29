// One place that knows whether things may move: the visitor's device setting and the pause button on the page.
const REDUCED = "(prefers-reduced-motion: reduce)";
const EVENT = "motionchange";
const KEY = "motion";

const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

let paused: boolean | undefined; // also remembers the choice in private mode, where nothing can be stored

export const reducedMotion = () => matchMedia(REDUCED).matches;
export const isPaused = () => (paused ??= read(KEY) === "paused");
/** True when only one still frame should be drawn. */
export const isStill = () => reducedMotion() || isPaused();

export function setPaused(value: boolean) {
  paused = value;
  try {
    localStorage.setItem(KEY, value ? "paused" : "on");
  } catch {
    // private mode: the choice lasts for this visit
  }
  dispatchEvent(new Event(EVENT));
}

export function onMotionChange(listener: () => void) {
  const stop = new AbortController();
  addEventListener(EVENT, listener, { signal: stop.signal });
  matchMedia(REDUCED).addEventListener("change", listener, { signal: stop.signal });
  return () => stop.abort();
}
