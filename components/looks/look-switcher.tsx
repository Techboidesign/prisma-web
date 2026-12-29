"use client";

import { useLayoutEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { reducedMotion } from "@/lib/motion";
import { applyLook, clearLook, LOOKS, savedLook, savedTune, saveLook, saveTune, type Look, type Tune } from "./looks";
import { TunePanel } from "./tune-panel";

type Icons = { previous: ReactNode; next: ReactNode; adjust: ReactNode };

/** The floating panel that switches the homepage between looks. Leaving the page takes the look off again. */
export function LookSwitcher({ icons }: { icons: Icons }) {
  const [look, setLook] = useState<Look>("current");
  const [tune, setTune] = useState<Tune>({});

  useLayoutEffect(() => {
    const [look, tune] = [savedLook(), savedTune()];
    applyLook(look, tune);
    setLook(look);
    setTune(tune);
    return clearLook;
  }, []);

  const pick = (next: Look) => {
    // The new look has other heights. Stay at the section the visitor was looking at, to compare the same thing
    const place = [...document.querySelectorAll("main > section")].findLast(
      (section) => section.getBoundingClientRect().top <= innerHeight / 3,
    );
    const change = () => {
      applyLook(next, tune);
      flushSync(() => setLook(next));
      if (scrollY > 40 && place) scrollBy({ top: place.getBoundingClientRect().top - 80, behavior: "instant" });
    };
    saveLook(next);
    if (new URLSearchParams(location.search).has("look")) history.replaceState(null, "", location.pathname);
    if ("startViewTransition" in document && !reducedMotion()) document.startViewTransition(change);
    else change();
  };
  const step = (by: number) => {
    const at = LOOKS.findIndex(({ id }) => id === look);
    pick(LOOKS[(at + by + LOOKS.length) % LOOKS.length].id);
  };
  const adjust = (change: Tune) => {
    const next = { ...tune, ...change };
    setTune(next);
    applyLook(look, next);
    saveTune(next);
  };

  return (
    <>
      <div className="looks">
        <button
          className="looks__step"
          type="button"
          data-look-step="-1"
          aria-label="Previous style"
          onClick={() => step(-1)}
        >
          {icons.previous}
        </button>
        <button className="looks__open" type="button" popoverTarget="looks">
          <span className="looks__label">Style</span>
          <span className="looks__now">{LOOKS.find(({ id }) => id === look)!.name}</span>
        </button>
        <button
          className="looks__step"
          type="button"
          data-look-step="1"
          aria-label="Next style"
          onClick={() => step(1)}
        >
          {icons.next}
        </button>
        <button
          className="looks__step looks__tune"
          type="button"
          popoverTarget="looks-tune"
          aria-label="Adjust Blueprint"
        >
          {icons.adjust}
        </button>
      </div>
      <TunePanel tune={tune} onChange={adjust} />
      <div className="looks-list" id="looks" popover="auto">
        <fieldset>
          <legend className="looks-list__title">Pick a style for the homepage</legend>
          {LOOKS.map(({ id, name, note, colours: [paper, accent, ink] }) => (
            <label className="looks-list__item" htmlFor={`look-${id}`} key={id}>
              <input
                className="looks-list__input"
                type="radio"
                name="look"
                id={`look-${id}`}
                value={id}
                checked={look === id}
                onChange={() => pick(id)}
              />
              <span
                className="looks-list__swatch"
                style={{ background: `linear-gradient(135deg,${paper} 50%,${accent} 50% 78%,${ink} 78%)` }}
              />
              <span className="looks-list__text">
                <span className={`looks-list__name looks-list__name--${id}`}>{name}</span>
                <span className="looks-list__note">{note}</span>
              </span>
            </label>
          ))}
        </fieldset>
      </div>
    </>
  );
}
