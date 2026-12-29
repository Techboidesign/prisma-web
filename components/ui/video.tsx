"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cx } from "@/lib/cx";
import { isPaused, isStill, onMotionChange } from "@/lib/motion";

type PosterProps = { id: string; title: string; poster: string };

const Poster = ({ poster }: { poster: string }) => (
  <img className="video__poster" src={`/img/${poster}`} alt="" width={1280} height={720} loading="lazy" />
);
const opensElsewhere = (event: MouseEvent) => event.metaKey || event.ctrlKey;

/** A YouTube video behind a poster. The poster is a plain link, and nothing loads from YouTube before a click. */
export function VideoPlayer({ id, title, poster, playIcon }: PosterProps & { playIcon: ReactNode }) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <div className="video">
        <iframe
          className="video__frame"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        />
      </div>
    );
  }
  return (
    <a
      className="video reveal"
      href={`https://www.youtube.com/watch?v=${id}`}
      target="_blank"
      rel="noopener"
      aria-label={`Play video: ${title}`}
      onClick={(event) => {
        if (opensElsewhere(event)) return;
        event.preventDefault();
        setPlaying(true);
      }}
    >
      <Poster poster={poster} />
      <span className="video__play">{playIcon}</span>
    </a>
  );
}

type ClipProps = PosterProps & {
  icons: { play: ReactNode; pause: ReactNode; soundOff: ReactNode; soundOn: ReactNode };
};

/** A video that plays without sound while it is on screen. With reduced or paused motion the poster waits for a click. */
export function ClipPlayer({ id, title, poster, icons }: ClipProps) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const stopped = useRef(false); // the visitor stopped it, so scrolling back does not start it again
  const [src, setSrc] = useState<string>();
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);

  const send = (func: string) =>
    frame.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args: [] }),
      "https://www.youtube-nocookie.com",
    );
  const load = () => {
    const options = `autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&enablejsapi=1`;
    setSrc(`https://www.youtube-nocookie.com/embed/${id}?${options}&origin=${encodeURIComponent(location.origin)}`);
    setPlaying(true);
  };
  const started = useRef(load);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (frame.current) {
          if (!stopped.current) send(entry.isIntersecting ? "playVideo" : "pauseVideo");
        } else if (entry.isIntersecting && !isStill()) started.current();
      },
      { threshold: 0.35 },
    );
    observer.observe(box.current!);
    const stopListening = onMotionChange(() => {
      if (!isPaused() || !frame.current) return;
      stopped.current = true;
      send("pauseVideo");
      setPlaying(false);
    });
    return () => {
      observer.disconnect();
      stopListening();
    };
  }, []);

  return (
    <div className="clip" ref={box}>
      <div className="clip__screen">
        {src && (
          <iframe
            className="clip__frame"
            ref={frame}
            src={src}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            onLoad={() => setReady(true)}
          />
        )}
        <a
          className={cx("clip__poster", ready && "is-behind")}
          href={`https://www.youtube.com/watch?v=${id}`}
          target="_blank"
          rel="noopener"
          aria-label={`Play video: ${title}`}
          onClick={(event) => {
            if (opensElsewhere(event)) return;
            event.preventDefault();
            if (!src) load();
          }}
        >
          <Poster poster={poster} />
          <span className="video__play">{icons.play}</span>
        </a>
      </div>
      <div className="clip__bar">
        <p className="clip__title">{title}</p>
        <div className="clip__buttons" hidden={!ready}>
          <button
            className={cx("clip__button", playing && "is-on")}
            type="button"
            aria-label={playing ? "Stop video" : "Play video"}
            onClick={() => {
              stopped.current = playing;
              send(playing ? "pauseVideo" : "playVideo");
              setPlaying(!playing);
            }}
          >
            <span className="clip__on">{icons.pause}</span>
            <span className="clip__off">{icons.play}</span>
            <span className="clip__label">{playing ? "Stop" : "Play"}</span>
          </button>
          <button
            className={cx("clip__button", sound && "is-on")}
            type="button"
            aria-label={sound ? "Turn sound off" : "Turn sound on"}
            onClick={() => {
              send(sound ? "mute" : "unMute");
              setSound(!sound);
            }}
          >
            <span className="clip__off">{icons.soundOff}</span>
            <span className="clip__on">{icons.soundOn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
