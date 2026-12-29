/* Clip: a YouTube video that plays without sound while it is on screen, with a stop and a sound
   button. The player loads when the block arrives, not before. With reduced motion or paused
   motion nothing starts by itself: the poster waits for a click. HTML can't do this for YouTube. */
{
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const pause = document.querySelector(".motion-toggle__input");

  for (const clip of document.querySelectorAll("[data-clip]")) {
    const poster = clip.querySelector(".clip__poster");
    const bar = clip.querySelector(".clip__buttons");
    const play = clip.querySelector("[data-clip-play]");
    const sound = clip.querySelector("[data-clip-sound]");
    let frame = null, stopped = false;

    const send = (func) => frame?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args: [] }), "https://www.youtube-nocookie.com");
    const show = (on) => {
      play.classList.toggle("is-on", on);
      play.querySelector(".clip__label").textContent = on ? "Stop" : "Play";
      play.setAttribute("aria-label", on ? "Stop video" : "Play video");
    };
    const load = () => {
      if (frame) return;
      const id = clip.dataset.clip;
      frame = document.createElement("iframe");
      frame.className = "clip__frame";
      frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
      frame.title = poster.getAttribute("aria-label").replace("Play video: ", "");
      frame.allow = "autoplay; encrypted-media; picture-in-picture";
      frame.addEventListener("load", () => { poster.classList.add("is-behind"); bar.hidden = false; });
      clip.querySelector(".clip__screen").prepend(frame);
      show(true);
    };

    play.addEventListener("click", () => {
      stopped = play.classList.contains("is-on");
      send(stopped ? "pauseVideo" : "playVideo");
      show(!stopped);
    });
    sound.addEventListener("click", () => {
      const on = sound.classList.toggle("is-on");
      send(on ? "unMute" : "mute");
      sound.setAttribute("aria-label", on ? "Turn sound off" : "Turn sound on");
    });
    poster.addEventListener("click", (event) => { if (!event.metaKey && !event.ctrlKey) { event.preventDefault(); load(); } });
    pause.addEventListener("change", () => { if (pause.checked && frame) { stopped = true; send("pauseVideo"); show(false); } });

    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) { if (frame && !stopped) send("pauseVideo"); return; }
      if (frame) { if (!stopped) send("playVideo"); }
      else if (!still.matches && !pause.checked) load();
    }, { threshold: 0.35 }).observe(clip);
  }
}
