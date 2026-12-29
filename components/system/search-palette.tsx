"use client";

import Link from "next/link";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cx } from "@/lib/cx";

// Search over every page of the design system: ⌘K, Ctrl K or /. HTML has no filter for a list

export type PaletteItem = { name: string; group: string; href: string };

const OpenContext = createContext(() => {});

/** Name matches come first, then names that contain the words, then whole groups. */
const rank = ({ name, group }: PaletteItem, query: string) => {
  const lower = name.toLowerCase();
  if (lower.startsWith(query)) return 0;
  if (lower.includes(query)) return 1;
  return group.toLowerCase().includes(query) ? 2 : 3;
};

type PaletteProps = { items: PaletteItem[]; searchIcon: ReactNode; children: ReactNode };

/** Holds the dialog, so any SearchButton inside can open it. */
export function SearchPalette({ items, searchIcon, children }: PaletteProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const activeLink = useRef<HTMLAnchorElement>(null);
  const [opened, setOpened] = useState(false); // the list is filled the first time it is asked for
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const words = query.trim().toLowerCase();
  const shown = opened
    ? items.filter((item) => rank(item, words) < 3).sort((a, b) => rank(a, words) - rank(b, words))
    : [];

  const open = () => {
    if (!dialog.current || dialog.current.open) return;
    setOpened(true);
    setQuery("");
    setActive(0);
    dialog.current.showModal();
  };
  const move = (index: number) => setActive((index + shown.length) % (shown.length || 1));

  // Braces: newer browsers return a promise here, which React would take for a cleanup
  useEffect(() => {
    activeLink.current?.scrollIntoView({ block: "nearest" });
  }, [active, query]);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const typing = event.target instanceof Element && event.target.closest("input, textarea, select");
      const shortcut = (event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing);
      if (!shortcut) return;
      event.preventDefault();
      open();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const onInputKeyDown = (event: KeyboardEvent) => {
    const actions: Record<string, () => void> = {
      ArrowDown: () => move(active + 1),
      ArrowUp: () => move(active - 1),
      Enter: () => activeLink.current?.click(),
    };
    if (!(event.key in actions)) return;
    event.preventDefault();
    actions[event.key]();
  };
  // A click on the backdrop lands on the dialog itself
  const onClick = ({ target }: MouseEvent) => {
    if (target === dialog.current || (target as Element).closest(".palette__link")) dialog.current?.close();
  };

  return (
    <OpenContext value={open}>
      {children}
      <dialog className="palette" aria-label="Search the design system" ref={dialog} onClick={onClick}>
        <form className="palette__form" method="dialog">
          {searchIcon}
          <input
            className="palette__input"
            type="text"
            enterKeyHint="go"
            placeholder="Search components…"
            aria-label="Search components"
            autoComplete="off"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKeyDown}
          />
          <button className="palette__close" aria-label="Close">
            <kbd>Esc</kbd>
          </button>
        </form>
        <ul className="palette__list">
          {shown.map((item, i) => (
            <li key={item.href}>
              <Link
                className={cx("palette__link", i === active && "is-active")}
                href={item.href}
                ref={i === active ? activeLink : undefined}
              >
                {item.name}
                <span className="note">{item.group}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="palette__none" role="status" hidden={!opened || shown.length > 0}>
          Nothing with that name.
        </p>
      </dialog>
    </OpenContext>
  );
}

export function SearchButton({ children }: { children: ReactNode }) {
  const open = useContext(OpenContext);
  return (
    <button className="system-bar__search" type="button" aria-label="Search components… ⌘K" onClick={open}>
      {children}
    </button>
  );
}
