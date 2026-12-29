"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { reducedMotion } from "@/lib/motion";

/** Blocks marked .reveal rise in once, the first time they scroll into view. Blocks on screen at load are never hidden.
    CSS scroll animations reverse on the way up, so they can't do "only once". */
function reveal() {
  if (reducedMotion()) return () => {};
  const step = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--stagger")) || 40;
  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, i) => {
          (target as HTMLElement).style.setProperty("--delay", `${Math.min(i, 4) * step}ms`);
          target.classList.add("is-in");
          observer.unobserve(target);
        });
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  for (const block of document.querySelectorAll(".reveal")) {
    if (block.getBoundingClientRect().top < innerHeight) continue;
    block.classList.add("is-waiting");
    observer.observe(block);
  }
  return () => observer.disconnect();
}

/** Winds the intro of a block back, so it plays again next time. Loops and scroll timelines are left alone. */
function rewind(block: Element) {
  for (const animation of block.getAnimations({ subtree: true })) {
    const once = animation.effect?.getTiming().iterations !== Infinity;
    if (animation instanceof CSSAnimation && animation.timeline === document.timeline && once)
      animation.currentTime = 0;
  }
}

/** Tells CSS when a [data-live] block is on screen: .is-seen starts its intro, .is-live its loops.
    Both go when the block has left the screen, so off-screen loops don't drain the battery. */
function live() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting, intersectionRatio, intersectionRect, rootBounds } of entries) {
        const tall = rootBounds && intersectionRect.height > rootBounds.height * 0.3; // taller than a phone: never reaches the ratio
        if (isIntersecting && (intersectionRatio >= 0.25 || tall)) target.classList.add("is-seen", "is-live");
        else if (!isIntersecting) {
          const played = target.classList.contains("is-seen");
          target.classList.remove("is-seen", "is-live");
          if (played) rewind(target);
        }
      }
    },
    { threshold: [0, 0.1, 0.25, 0.5] },
  );
  for (const block of document.querySelectorAll("[data-live]")) observer.observe(block);
  return () => observer.disconnect();
}

/** Rows of logos and quotes slow down while you point at them. Changing animation-duration in CSS makes a row jump,
    so this eases the playback rate instead. */
function slowRows() {
  const stop = new AbortController();
  const { signal } = stop;
  for (const row of document.querySelectorAll<HTMLElement>(".marquee")) {
    let rate = 1;
    let goal = 1;
    let frame = 0;
    const step = () => {
      rate += (goal - rate) * 0.12;
      if (Math.abs(goal - rate) < 0.01) rate = goal;
      for (const group of row.children) {
        for (const animation of group.getAnimations()) animation.updatePlaybackRate(rate); // keeps the position on screen
      }
      frame = rate === goal ? 0 : requestAnimationFrame(step);
    };
    const go = (to: number) => {
      goal = to;
      frame ||= requestAnimationFrame(step);
    };
    row.addEventListener("pointerenter", (event) => event.pointerType === "mouse" && go(0.25), { signal });
    row.addEventListener("pointerleave", () => go(1), { signal });
    row.addEventListener("focusin", () => go(0.25), { signal });
    row.addEventListener("focusout", () => go(1), { signal });
  }
  return () => stop.abort();
}

/** An illustration marked data-press plays its animation once on a click, a tap or Enter. The part marked data-last ends it. */
function press() {
  const stop = new AbortController();
  const { signal } = stop;
  for (const art of document.querySelectorAll("[data-press]")) {
    art.addEventListener("click", () => !reducedMotion() && art.classList.add("is-pressed"), { signal });
    art.addEventListener(
      "animationend",
      (event) => (event.target as Element).matches("[data-last]") && art.classList.remove("is-pressed"),
      { signal },
    );
  }
  return () => stop.abort();
}

/** Small effects that belong to the whole page. They start again after every change of page. */
export function PageEffects() {
  const pathname = usePathname();
  useEffect(() => {
    for (const open of document.querySelectorAll<HTMLElement>(":popover-open")) open.hidePopover(); // the phone menu
    const cleanups = [reveal(), live(), slowRows(), press()];
    return () => cleanups.forEach((stop) => stop());
  }, [pathname]);
  return null;
}
