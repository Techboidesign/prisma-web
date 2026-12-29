/* Looks: the panel that switches the homepage between visual directions. Every direction is one block in styles/looks.css.
   Runs before the first paint, so a saved choice never flashes. CSS can't remember a choice or read it from the address.
   index.html?look=dots opens a direction directly, to share it. */
{
  const root = document.documentElement;
  const DARK = ["blueprint", "dots"], FREE = ["velvet"]; // dark only, or in the light and dark theme like the current design
  const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  let own = root.dataset.theme; // the theme the visitor picked

  const apply = (look) => {
    if (!DARK.includes(root.dataset.look)) own = root.dataset.theme;
    if (DARK.includes(look) || FREE.includes(look)) root.dataset.look = look;
    else delete root.dataset.look;
    root.dataset.theme = DARK.includes(look) ? "dark" : own;
  };
  // Blueprint: the visitor's own blue and paper
  let blue = {};
  try { blue = JSON.parse(read("blueprint")) ?? {}; } catch { /* not readable: use the default */ }
  const paint = () => {
    for (const key of ["l", "h"]) if (Number.isFinite(blue[key]) && root.dataset.look === "blueprint") root.style.setProperty(`--${key}`, blue[key]); else root.style.removeProperty(`--${key}`);
    if (["dots", "none"].includes(blue.grid)) root.dataset.grid = blue.grid; else delete root.dataset.grid;
  };
  const asked = new URLSearchParams(location.search).get("look");
  apply(asked ?? read("look"));
  paint();

  document.addEventListener("DOMContentLoaded", () => {
    const inputs = [...document.querySelectorAll(".looks-list__input")];
    const now = document.querySelector(".looks__now");
    const show = () => {
      const input = inputs.find((i) => i.value === (root.dataset.look ?? "current"));
      input.checked = true;
      now.textContent = document.querySelector(`.looks-list__name--${input.value}`).textContent;
    };
    const pick = (look) => {
      // The new look has other heights. Stay at the section the visitor was looking at, to compare the same thing
      const place = [...document.querySelectorAll("main > section")].findLast((s) => s.getBoundingClientRect().top <= innerHeight / 3);
      const change = () => {
        apply(look);
        paint();
        show();
        if (scrollY > 40 && place) scrollBy({ top: place.getBoundingClientRect().top - 80, behavior: "instant" });
      };
      try { localStorage.setItem("look", look); } catch { /* private mode: the choice lasts for this page */ }
      if (asked) history.replaceState(null, "", location.pathname);
      if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(change);
      else change();
    };
    show();
    const ranges = [...document.querySelectorAll("[data-tune]")], blues = [...document.querySelectorAll("[name=blue]")], grids = [...document.querySelectorAll("[name=grid]")];
    const sync = () => {
      for (const range of ranges) if (Number.isFinite(blue[range.dataset.tune])) range.value = blue[range.dataset.tune];
      for (const input of blues) input.checked = ranges.every((range) => Number(range.value) === Number(input.dataset[range.dataset.tune]));
      for (const input of grids) input.checked = input.value === (blue.grid ?? "lines");
    };
    const tune = (change) => {
      Object.assign(blue, change);
      paint();
      sync();
      try { localStorage.setItem("blueprint", JSON.stringify(blue)); } catch { /* private mode: the colour lasts for this page */ }
    };
    sync();
    for (const range of ranges) range.addEventListener("input", () => tune({ [range.dataset.tune]: Number(range.value) }));
    for (const input of blues) input.addEventListener("change", () => tune({ l: Number(input.dataset.l), h: Number(input.dataset.h) }));
    for (const input of grids) input.addEventListener("change", () => tune({ grid: input.value }));
    for (const input of inputs) input.addEventListener("change", () => pick(input.value));
    for (const button of document.querySelectorAll("[data-look-step]")) {
      button.addEventListener("click", () => {
        const at = inputs.findIndex((i) => i.checked);
        pick(inputs[(at + Number(button.dataset.lookStep) + inputs.length) % inputs.length].value);
      });
    }
  });
}
