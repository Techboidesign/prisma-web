/* Press: a click, a tap or the Enter key on an illustration marked data-press plays its animation once.
   :active only lasts as long as the finger is down; this has to finish after it lifts.
   The part marked data-last ends the animation. A click in the meantime does nothing, so nothing jumps. */
for (const el of document.querySelectorAll("[data-press]")) {
  el.addEventListener("click", () => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) el.classList.add("is-pressed");
  });
  el.addEventListener("animationend", (e) => { if (e.target.matches("[data-last]")) el.classList.remove("is-pressed"); });
}
