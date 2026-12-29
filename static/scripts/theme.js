/* Theme and motion choice. Runs before the first paint, so a visitor who picked
   light never sees a dark flash. CSS can't remember a choice between pages.
   Dark is the default; "system" follows the device. */
{
  const root = document.documentElement;
  const media = matchMedia("(prefers-color-scheme: light)");
  const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* private mode: the choice lasts for this page */ } };
  const apply = (mode) => { root.dataset.theme = mode === "system" ? (media.matches ? "light" : "dark") : mode; };

  let mode = read("theme-mode") || "dark";
  root.classList.add("js");
  apply(mode);
  media.addEventListener("change", () => apply(mode));

  document.addEventListener("DOMContentLoaded", () => {
    const pause = document.querySelector(".motion-toggle__input");
    pause.checked = read("motion") === "paused";
    pause.addEventListener("change", () => save("motion", pause.checked ? "paused" : "on"));

    // The design system has one button instead of the three choices in the footer
    document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
      mode = root.dataset.theme === "dark" ? "light" : "dark";
      save("theme-mode", mode);
      apply(mode);
    });

    for (const input of document.querySelectorAll(".theme-switch__input")) {
      input.checked = input.value === mode;
      input.addEventListener("change", () => { mode = input.value; save("theme-mode", mode); apply(mode); });
    }
  });
}
