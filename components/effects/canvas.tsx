"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import { cx } from "@/lib/cx";

type Mount = (canvas: HTMLCanvasElement, signal: AbortSignal) => void;

/** Starts a drawing when the canvas is on the page and stops all of it when it leaves. The code loads on its own, after the page. */
function useDrawing(load: () => Promise<Mount>) {
  const ref = useRef<HTMLCanvasElement>(null);
  const loader = useRef(load);
  useEffect(() => {
    const stop = new AbortController();
    loader
      .current()
      .then((mount) => {
        if (ref.current && !stop.signal.aborted) mount(ref.current, stop.signal);
      })
      .catch(console.warn); // decoration: the page works without it
    return () => stop.abort();
  }, []);
  return ref;
}

type CanvasProps = ComponentPropsWithoutRef<"canvas">;
export type FieldKind = "streaks" | "grid" | "dots" | "code";

/** A moving background that reacts to the pointer. `edges` fades it out above and below. */
export function FieldCanvas({ kind, edges }: { kind: FieldKind; edges?: boolean }) {
  const ref = useDrawing(() => import("@/lib/canvas/field").then((m) => m.mountField));
  return <canvas ref={ref} className={cx("field", edges && "field--edges")} data-field={kind} aria-hidden="true" />;
}

/** The glass prism. `beam` sends white light through it, `glass` (0 to 1) dims it behind text. */
export function PrismCanvas({ beam, glass, className }: { beam?: boolean; glass?: number; className?: string }) {
  const ref = useDrawing(() => import("@/lib/canvas/prism").then((m) => m.mountPrism));
  return (
    <canvas
      ref={ref}
      className={cx("field field--prism", className)}
      data-prism={beam ? "beam" : ""}
      data-glass={glass}
      aria-hidden="true"
    />
  );
}

/** A turning globe with the Prisma regions. `labels` prints their names. */
export function GlobeCanvas({ labels, ...rest }: CanvasProps & { labels?: boolean }) {
  const ref = useDrawing(() => import("@/lib/canvas/globe").then((m) => m.mountGlobe));
  return <canvas ref={ref} data-globe={labels ? "labels" : ""} {...rest} />;
}
