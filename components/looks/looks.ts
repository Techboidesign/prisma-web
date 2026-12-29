import { applyMode } from "@/lib/theme";

// Visual directions for the homepage, to compare in the browser. The words and the page stay the same;
// styles/looks.css changes type, colour, layout and what happens while you scroll.
export const LOOKS = [
  { id: "current", name: "Current", note: "Mona Sans, teal on black", colours: ["#030712", "#2dd4bf", "#f9fafb"] },
  {
    id: "blueprint",
    name: "Blueprint",
    note: "Mono on deep blue, adjustable",
    colours: ["#070b22", "#2dd4bf", "#ffffff"],
  },
  { id: "dots", name: "Dot matrix", note: "Clean type, LED pixels", colours: ["#111315", "#2dd4bf", "#dfe3e1"] },
  {
    id: "grain",
    name: "Grain",
    note: "Left and right, print textures",
    colours: ["#050a0c", "#dcebe5", "#2dd4bf"],
  },
  { id: "velvet", name: "Velvet", note: "Current colours, wide type", colours: ["#030712", "#2dd4bf", "#f9fafb"] },
] as const;
export type Look = (typeof LOOKS)[number]["id"];

const DARK_ONLY: Look[] = ["blueprint", "dots"];

/** The visitor's own blue and paper for Blueprint: lightness, hue and pattern. */
export type Tune = { l?: number; h?: number; grid?: "lines" | "dots" | "none" };
export const DEFAULT_TUNE = { l: 0.16, h: 266, grid: "lines" } as const;

const LOOK_KEY = "look";
const TUNE_KEY = "blueprint";

const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // private mode: the choice lasts for this page
  }
};

export const isLook = (value: string | null): value is Look => LOOKS.some((look) => look.id === value);

/** The address wins over the saved choice, so index.html?look=dots can be shared. */
export function savedLook(): Look {
  const look = new URLSearchParams(location.search).get("look") ?? read(LOOK_KEY);
  return isLook(look) ? look : "current";
}

export function savedTune(): Tune {
  try {
    return JSON.parse(read(TUNE_KEY) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

export const saveLook = (look: Look) => save(LOOK_KEY, look);
export const saveTune = (tune: Tune) => save(TUNE_KEY, JSON.stringify(tune));

/** Puts the look on <html>, where styles/looks.css reads it. */
export function applyLook(look: Look, tune: Tune) {
  const root = document.documentElement;
  if (look === "current") delete root.dataset.look;
  else root.dataset.look = look;
  if (DARK_ONLY.includes(look)) root.dataset.theme = "dark";
  else applyMode();

  for (const key of ["l", "h"] as const) {
    if (look === "blueprint" && Number.isFinite(tune[key])) root.style.setProperty(`--${key}`, String(tune[key]));
    else root.style.removeProperty(`--${key}`);
  }
  if (tune.grid === "dots" || tune.grid === "none") root.dataset.grid = tune.grid;
  else delete root.dataset.grid;
}

/** Takes everything off again, for the pages that have only one look. */
export function clearLook() {
  applyLook("current", {});
}

/** The same as applyLook for the saved choice, run before the first paint so it never flashes. */
export const lookScript = `{
  const root = document.documentElement;
  const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const look = new URLSearchParams(location.search).get("look") ?? read("${LOOK_KEY}");
  if (${JSON.stringify(LOOKS.slice(1).map((look) => look.id))}.includes(look)) root.dataset.look = look;
  if (${JSON.stringify(DARK_ONLY)}.includes(look)) root.dataset.theme = "dark";
  let tune = {};
  try { tune = JSON.parse(read("${TUNE_KEY}")) ?? {}; } catch {}
  if (look === "blueprint") for (const key of ["l", "h"]) if (Number.isFinite(tune[key])) root.style.setProperty("--" + key, tune[key]);
  if (tune.grid === "dots" || tune.grid === "none") root.dataset.grid = tune.grid;
}`;
