"use client";

import { Fragment, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { isPaused, onMotionChange, setPaused } from "@/lib/motion";
import { applyMode, getMode, onModeChange, setMode, type ThemeMode } from "@/lib/theme";

/** Stops every loop on the page. CSS reads the checkbox, the canvas drawings read lib/motion.ts. */
export function MotionToggle({ pause, play }: { pause: ReactNode; play: ReactNode }) {
  const paused = useSyncExternalStore(onMotionChange, isPaused, () => false);
  return (
    <>
      <input
        className="motion-toggle__input"
        type="checkbox"
        id="pause-motion"
        checked={paused}
        onChange={(event) => setPaused(event.target.checked)}
      />
      <label className="motion-toggle__label" htmlFor="pause-motion">
        <span className="motion-toggle__pause">{pause}Pause motion</span>
        <span className="motion-toggle__play">{play}Play motion</span>
      </label>
    </>
  );
}

const useMode = () => useSyncExternalStore(onModeChange, getMode, () => "dark" as ThemeMode);

/** System, light or dark. Dark is the default. */
export function ThemeSwitch({ icons }: { icons: Record<ThemeMode, ReactNode> }) {
  const mode = useMode();
  useEffect(applyMode, []);
  const options: [ThemeMode, string][] = [
    ["system", "System"],
    ["light", "Light"],
    ["dark", "Dark"],
  ];
  return (
    <fieldset className="theme-switch">
      <legend className="visually-hidden">Colour theme</legend>
      {options.map(([value, label]) => (
        <Fragment key={value}>
          <input
            className="theme-switch__input"
            type="radio"
            name="theme"
            id={`theme-${value}`}
            value={value}
            checked={value === mode}
            onChange={() => setMode(value)}
            aria-label={label}
          />
          <label className="theme-switch__option" htmlFor={`theme-${value}`}>
            {icons[value]}
          </label>
        </Fragment>
      ))}
    </fieldset>
  );
}

/** The design system has one button in place of the three choices. */
export function ThemeButton({ className, children }: { className: string; children: ReactNode }) {
  useMode();
  return (
    <button
      className={className}
      type="button"
      aria-label="Switch between dark and light"
      onClick={() => setMode(document.documentElement.dataset.theme === "dark" ? "light" : "dark")}
    >
      {children}
    </button>
  );
}
