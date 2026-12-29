/* Live: tells CSS when an animated block is on screen. .is-seen starts its intro and .is-live
   its loops. Both go when the block has left the screen, and the intro is wound back, so it
   plays again the next time you scroll there. CSS scroll timelines can't start a timed
   animation, and off-screen loops would drain the battery. */
if ("IntersectionObserver" in window) {
  const rewind = (el) => {
    for (const a of el.getAnimations({ subtree: true })) {
      if (a instanceof CSSAnimation && a.timeline === document.timeline && a.effect.getTiming().iterations !== Infinity) a.currentTime = 0;
    }
  };
  const watch = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting, intersectionRatio, intersectionRect, rootBounds } of entries) {
      const tall = rootBounds && intersectionRect.height > rootBounds.height * 0.3; // blocks taller than a phone never reach the ratio
      if (isIntersecting && (intersectionRatio >= 0.25 || tall)) target.classList.add("is-seen", "is-live");
      else if (!isIntersecting) {
        const played = target.classList.contains("is-seen");
        target.classList.remove("is-seen", "is-live");
        if (played) rewind(target);
      }
    }
  }, { threshold: [0, 0.1, 0.25, 0.5] });
  for (const el of document.querySelectorAll("[data-live]")) watch.observe(el);
} else {
  for (const el of document.querySelectorAll("[data-live]")) el.classList.add("is-seen", "is-live");
}
