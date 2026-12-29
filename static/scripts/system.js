/* Design system: search over every page in the side menu (⌘K, Ctrl K or /), and the menu keeps
   its place between pages. HTML has no filter for a list, and CSS can't scroll the menu. */
{
  const nav = document.querySelector(".system-nav");
  const palette = document.querySelector(".palette");
  const input = palette.querySelector(".palette__input");
  const list = palette.querySelector(".palette__list");
  const none = palette.querySelector(".palette__none");

  // The menu is the index: every result is a copy of one of its links with the group behind it
  const items = [...nav.querySelectorAll(".system-nav__link")].map((link) => {
    const group = link.closest(".system-nav__group").querySelector(".system-nav__title").firstElementChild.nextSibling.data;
    const item = document.createElement("li");
    const copy = document.createElement("a");
    const note = document.createElement("span");
    copy.className = "palette__link";
    copy.href = link.href;
    note.className = "note";
    note.textContent = group;
    copy.append(link.textContent, note);
    item.append(copy);
    list.append(item);
    return { item, copy, name: link.textContent.toLowerCase(), group: group.toLowerCase() };
  });

  let shown = [];
  let active = 0;
  const mark = (index) => {
    shown[active]?.copy.classList.remove("is-active");
    active = (index + shown.length) % (shown.length || 1);
    shown[active]?.copy.classList.add("is-active");
    shown[active]?.copy.scrollIntoView({ block: "nearest" });
  };
  const filter = () => {
    const query = input.value.trim().toLowerCase();
    const rank = ({ name, group }) => name.startsWith(query) ? 0 : name.includes(query) ? 1 : group.includes(query) ? 2 : 3;
    shown[active]?.copy.classList.remove("is-active");
    for (const entry of items) entry.item.hidden = rank(entry) === 3;
    shown = items.filter((entry) => !entry.item.hidden).sort((a, b) => rank(a) - rank(b));
    list.append(...shown.map((entry) => entry.item));
    none.hidden = shown.length > 0;
    mark(0);
  };
  const open = () => { if (palette.open) return; input.value = ""; palette.showModal(); filter(); };

  document.querySelector("[data-palette]").addEventListener("click", open);
  input.addEventListener("input", filter);
  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") { event.preventDefault(); mark(active + 1); }
    if (event.key === "ArrowUp") { event.preventDefault(); mark(active - 1); }
    if (event.key === "Enter") { event.preventDefault(); shown[active]?.copy.click(); }
  });
  palette.addEventListener("click", (event) => { if (event.target === palette || event.target.closest(".palette__link")) palette.close(); });
  document.addEventListener("keydown", (event) => {
    const typing = event.target.closest?.("input, textarea, select");
    if ((event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing)) { event.preventDefault(); open(); }
  });

  // Keep the current page in view, and stay where you were when you open the next one
  const current = nav.querySelector(".system-nav__link[aria-current]");
  const place = () => {
    const saved = sessionStorage.getItem("system-nav");
    if (saved) nav.scrollTop = Number(saved);
    if (!current) return;
    const box = nav.getBoundingClientRect();
    const row = current.getBoundingClientRect();
    if (row.top < box.top || row.bottom > box.bottom) nav.scrollTop += row.top - box.top - box.height / 2;
  };
  place();
  nav.addEventListener("toggle", place);
  nav.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    sessionStorage.setItem("system-nav", nav.scrollTop);
    if (nav.matches(":popover-open")) nav.hidePopover(); // a link to a heading on this page would leave the menu open
  });
}
