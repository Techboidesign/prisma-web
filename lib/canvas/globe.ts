/* Globe: mountGlobe(canvas, signal) draws a turning dotted earth with Prisma regions and the traffic
   between them; region names show when the canvas has data-globe="labels". Drag to spin it. CSS can't project 3,600 points on a sphere. Colours come from the tokens.
   It rests when off screen or paused, and draws one still frame with reduced motion. */
import { isStill, onMotionChange } from "../motion";

type Vec3 = [number, number, number];
type Region = [name: string, lat: number, lon: number];

const RAD = Math.PI / 180;
const REGIONS: Region[] = [
  ["us-east-1", 38.13, -78.45],
  ["us-west-1", 37.35, -121.96],
  ["sa-east-1", -23.55, -46.63],
  ["eu-central-1", 50.11, 8.68],
  ["ap-northeast-1", 35.68, 139.69],
  ["ap-southeast-1", 1.35, 103.82],
  ["ap-southeast-2", -33.87, 151.21],
];
const ROUTES: [number, number][] = [
  [0, 1],
  [0, 3],
  [0, 2],
  [3, 5],
  [5, 4],
  [5, 6],
  [1, 4],
  [3, 0],
];
const TILT = 18 * RAD;

const vector = (lat: number, lon: number): Vec3 => {
  const a = lat * RAD,
    b = lon * RAD;
  return [Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)];
};
const turn = ([x, y, z]: Vec3, spin: number): Vec3 => {
  const a = x * Math.cos(spin) + z * Math.sin(spin),
    b = z * Math.cos(spin) - x * Math.sin(spin);
  return [a, y * Math.cos(TILT) - b * Math.sin(TILT), y * Math.sin(TILT) + b * Math.cos(TILT)];
};
const between = (p: Vec3, q: Vec3, t: number): Vec3 => {
  // along the great circle, lifted off the ground
  const v = p.map((n, i) => n + (q[i] - n) * t) as Vec3,
    len = Math.hypot(...v),
    lift = 1 + Math.sin(t * Math.PI) * 0.16;
  return v.map((n) => (n / len) * lift) as Vec3;
};

const places = REGIONS.map(([name, lat, lon]) => ({ name, v: vector(lat, lon) }));
const land = fetch("/land.json")
  .then((r): Promise<number[]> => r.json())
  .then((list) => {
    const out: Vec3[] = [];
    for (let i = 0; i < list.length; i += 2) out.push(vector(list[i], list[i + 1]));
    return out;
  })
  .catch((): Vec3[] => []);

export function mountGlobe(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const c = canvas.getContext("2d");
  if (!c) return;
  let points: Vec3[] = [],
    spin = 1.1,
    speed = 0.09,
    t = 0,
    w = 0,
    h = 0,
    seen = false,
    frame = 0,
    last = 0,
    drag: number | null = null;
  let accent = "",
    glow = "",
    text = "";

  const paint = () => {
    const r = Math.min(w, h) * 0.44,
      cx = w / 2,
      cy = h / 2;
    const at = ([x, y, z]: Vec3): Vec3 => [cx + x * r, cy - y * r, z];
    c.clearRect(0, 0, w, h);
    const shade = c.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 1.08);
    shade.addColorStop(0, "transparent");
    shade.addColorStop(0.9, `color-mix(in srgb, ${accent} 16%, transparent)`);
    shade.addColorStop(1, "transparent");
    c.fillStyle = shade;
    c.beginPath();
    c.arc(cx, cy, r * 1.08, 0, 7);
    c.fill();
    c.strokeStyle = accent;
    c.globalAlpha = 0.35;
    c.lineWidth = 1;
    c.beginPath();
    c.arc(cx, cy, r, 0, 7);
    c.stroke();

    c.fillStyle = accent;
    const dot = Math.max(1, r / 210);
    for (const p of points) {
      const [x, y, z] = at(turn(p, spin));
      if (z < -0.1) continue;
      c.globalAlpha = 0.12 + Math.max(0, z) * 0.6;
      c.fillRect(x - dot / 2, y - dot / 2, dot * (0.7 + z * 0.6), dot * (0.7 + z * 0.6));
    }

    ROUTES.forEach(([a, b], i) => {
      const go = (t * 0.22 + i * 0.37) % 1.35;
      let before: Vec3 | null = null;
      for (let s = 0; s <= 40; s++) {
        const now = at(turn(between(places[a].v, places[b].v, s / 40), spin));
        if (before && now[2] > -0.05 && before[2] > -0.05) {
          const near = Math.max(0, 1 - Math.abs(s / 40 - go) * 5);
          c.globalAlpha = 0.22 + near * 0.78;
          c.strokeStyle = near > 0.6 ? glow : accent;
          c.beginPath();
          c.moveTo(before[0], before[1]);
          c.lineTo(now[0], now[1]);
          c.stroke();
        }
        before = now;
      }
    });

    c.font = '500 11px "JetBrains Mono", monospace';
    places.forEach(({ name, v }, i) => {
      const [x, y, z] = at(turn(v, spin));
      if (z < 0.05) return;
      const beat = (t * 0.45 + i * 0.21) % 1;
      c.strokeStyle = accent;
      c.globalAlpha = (1 - beat) * z;
      c.beginPath();
      c.arc(x, y, 3 + beat * 14, 0, 7);
      c.stroke();
      c.globalAlpha = Math.min(1, z * 2);
      c.fillStyle = glow;
      c.beginPath();
      c.arc(x, y, 3, 0, 7);
      c.fill();
      if (canvas.dataset.globe === "labels" && r > 120) {
        c.fillStyle = text;
        c.fillText(name, x + 10, y + 4);
      }
    });
    c.globalAlpha = 1;
  };

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    if (drag === null) spin -= dt * speed;
    paint();
    frame = requestAnimationFrame(tick);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (seen && !isStill()) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else paint();
  };
  const tint = () => {
    const css = getComputedStyle(canvas);
    [accent, glow, text] = ["--color-accent", "--color-accent-strong", "--color-foreground-neutral-weak"].map((n) =>
      css.getPropertyValue(n),
    );
  };
  const resize = () => {
    const ratio = Math.min(2, devicePixelRatio);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    update();
  };

  canvas.addEventListener(
    "pointerdown",
    (e) => {
      drag = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    },
    { signal },
  );
  canvas.addEventListener(
    "pointermove",
    (e) => {
      if (drag === null) return;
      spin += (e.clientX - drag) * 0.006;
      drag = e.clientX;
      paint();
    },
    { signal },
  );
  for (const end of ["pointerup", "pointercancel"])
    canvas.addEventListener(
      end,
      () => {
        drag = null;
      },
      { signal },
    );
  const unsubscribe = onMotionChange(update);
  const theme = new MutationObserver(() => {
    tint();
    update();
  });
  theme.observe(document.documentElement, { attributeFilter: ["data-theme", "data-look"] });
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  const visibility = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    update();
  });
  visibility.observe(canvas);
  signal.addEventListener("abort", () => {
    theme.disconnect();
    size.disconnect();
    visibility.disconnect();
    cancelAnimationFrame(frame);
    unsubscribe();
  });
  tint();
  land.then((list) => {
    points = list;
    paint();
  });
}
