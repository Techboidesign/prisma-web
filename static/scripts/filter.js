/* Filter: shows the items of a list that match the chosen option and the words in the search field.
   CSS can match an option with :has(), but it can't search text or count what is left.
   Without this script the whole list is visible. */
for (const root of document.querySelectorAll("[data-filter]")) {
  const items = [...root.querySelectorAll("[data-tags]")].map((el) => ({ el, tags: el.dataset.tags.split(" "), text: el.textContent.toLowerCase() }));
  const sections = [...root.querySelectorAll("[data-filter-section]")];
  const search = root.querySelector("[data-filter-text]");
  const update = () => {
    const chosen = [...root.querySelectorAll(".feed__input:checked")].map((input) => input.value).filter((value) => value !== "all");
    const words = (search?.value ?? "").toLowerCase().split(/\s+/).filter(Boolean);
    let left = 0;
    for (const { el, tags, text } of items) {
      const match = chosen.every((value) => tags.includes(value)) && words.every((word) => text.includes(word));
      el.hidden = !match;
      left += match;
    }
    for (const section of sections) {
      const shown = section.querySelectorAll("[data-tags]:not([hidden])").length;
      section.hidden = shown === 0;
      const count = section.querySelector("[data-filter-count]");
      if (count) count.textContent = shown;
    }
    root.querySelector("[data-filter-none]").hidden = left > 0;
  };
  root.addEventListener("input", update);
  update(); // the browser may restore a choice after going back
}
