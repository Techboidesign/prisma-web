/* Roll: rows of logos and quotes slow down while you point at them, and speed up again after.
   Changing animation-duration in CSS makes the row jump, so this eases the playback rate instead. */
for (const roll of document.querySelectorAll(".marquee")) {
  let rate = 1, goal = 1, frame = 0;
  const step = () => {
    rate += (goal - rate) * 0.12;
    if (Math.abs(goal - rate) < 0.01) rate = goal;
    for (const group of roll.children) for (const a of group.getAnimations()) a.updatePlaybackRate(rate); // unlike playbackRate = …, this keeps the position on screen
    frame = rate === goal ? 0 : requestAnimationFrame(step);
  };
  const go = (to) => { goal = to; frame ||= requestAnimationFrame(step); };
  roll.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") go(0.25); });
  roll.addEventListener("pointerleave", () => go(1));
  roll.addEventListener("focusin", () => go(0.25));
  roll.addEventListener("focusout", () => go(1));
}
