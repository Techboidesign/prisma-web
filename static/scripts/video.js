/* Video: the poster is a plain link to YouTube. A click swaps in the player, so nothing
   from YouTube loads before the visitor asks for it. */
for (const link of document.querySelectorAll("[data-video]")) {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    const frame = document.createElement("iframe");
    frame.className = "video__frame";
    frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1`;
    frame.title = link.getAttribute("aria-label");
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    const box = document.createElement("div");
    box.className = "video";
    box.append(frame);
    link.replaceWith(box);
  });
}
