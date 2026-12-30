/* Field: the animated backgrounds. mountField(canvas, signal) draws the kind named by the canvas's data-field.
   streaks  short dashes that drift outwards from the centre and lean away from the pointer (Home)
   grid     a square grid; cells near the pointer light up and a click sends a ring outwards
   dots     a dot matrix with a slow wave running through it (video, Support)
   code     large, faint characters; now and then one fades into another, and the ones
            near a moving pointer run through others (MCP)
   CSS can't follow the pointer cell by cell. Colours come from the tokens, so it follows the theme.
   It rests when off screen or paused, and draws one still frame with reduced motion. */
import { isStill, onMotionChange } from "../motion";

type Ctx = CanvasRenderingContext2D;
type Pointer = { x: number; y: number; on: boolean; moved: number };
type Ring = { x: number; y: number; r: number; a: number };
type Art = {
  size(w: number, h: number): void;
  draw(c: Ctx, w: number, h: number, dt: number, p: Pointer, rings: Ring[], color: string): void;
};
type Dot = { x: number; y: number; t: number; v: number; s: number };
type Spark = { x: number; y: number; t: number };
type Cell = { s: string; t: number; dim: number; next?: string };

const rgb = (value: string) => {
  const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  probe.fillStyle = value;
  probe.fillRect(0, 0, 1, 1);
  return probe.getImageData(0, 0, 1, 1).data.slice(0, 3).join(",");
};

const streaks = (): Art => {
  let dots: Dot[] = [];
  return {
    size(w, h) {
      const step = Math.max(38, Math.min(56, w / 26));
      dots = [];
      for (let y = -step; y < h + step; y += step) {
        for (let x = -step; x < w + step; x += step) {
          dots.push({
            x: x + Math.random() * step,
            y: y + Math.random() * step,
            t: Math.random(),
            v: 0.05 + Math.random() * 0.08,
            s: 0.5 + Math.random(),
          });
        }
      }
    },
    draw(c, w, h, dt, p, rings, color) {
      const cx = w / 2,
        cy = h * 0.42,
        reach = Math.hypot(w, h) / 2;
      c.lineCap = "round";
      for (const d of dots) {
        d.t = (d.t + d.v * dt) % 1;
        let x = d.x,
          y = d.y;
        const a = Math.atan2(y - cy, x - cx),
          r = Math.hypot(x - cx, y - cy);
        const drift = d.t * 46;
        x += Math.cos(a) * drift;
        y += Math.sin(a) * drift;
        let boost = 0;
        const pd = Math.hypot(x - p.x, y - p.y);
        if (p.on && pd < 190) {
          const f = (1 - pd / 190) ** 2;
          const pa = Math.atan2(y - p.y, x - p.x);
          x += Math.cos(pa) * f * 26;
          y += Math.sin(pa) * f * 26;
          boost = f;
        }
        for (const k of rings) {
          const band = Math.abs(Math.hypot(x - k.x, y - k.y) - k.r);
          if (band < 70) boost += (1 - band / 70) * k.a;
        }
        const clear = Math.min(1, Math.max(0, r / reach - 0.18) * 1.9); // keep the headline calm
        const alpha = Math.sin(d.t * Math.PI) * (0.12 + clear * 0.55 + boost * 0.7);
        if (alpha < 0.02) continue;
        const len = (2 + 9 * (r / reach)) * d.s * (1 + boost);
        c.strokeStyle = `rgba(${color},${Math.min(0.95, alpha)})`;
        c.lineWidth = 1 + d.s;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
        c.stroke();
      }
    },
  };
};

const grid = (): Art => {
  const cell = 48;
  let sparks: Spark[] = [],
    wait = 0;
  return {
    size() {
      sparks = [];
    },
    draw(c, w, h, dt, p, rings, color) {
      const ox = (w % cell) / 2;
      const box = (x: number, y: number, a: number) => {
        if (a > 0.01) {
          c.fillStyle = `rgba(${color},${Math.min(0.3, a)})`;
          c.fillRect(ox + x * cell - cell + 1, y * cell + 1, cell - 1, cell - 1);
        }
      };
      c.strokeStyle = `rgba(${color},0.09)`;
      c.lineWidth = 1;
      c.beginPath();
      for (let x = ox - cell; x <= w; x += cell) {
        c.moveTo(Math.round(x) + 0.5, 0);
        c.lineTo(Math.round(x) + 0.5, h);
      }
      for (let y = 0; y <= h; y += cell) {
        c.moveTo(0, y + 0.5);
        c.lineTo(w, y + 0.5);
      }
      c.stroke();
      wait -= dt;
      if (wait < 0) {
        wait = 0.45;
        sparks.push({ x: Math.floor(Math.random() * (w / cell + 2)), y: Math.floor(Math.random() * (h / cell)), t: 0 });
      }
      sparks = sparks.filter((s) => (s.t += dt / 3) < 1);
      for (const s of sparks) box(s.x, s.y, Math.sin(s.t * Math.PI) * 0.12);
      if (!p.on && !rings.length) return;
      for (let gy = 0; gy * cell < h; gy++) {
        for (let gx = 0; (gx - 1) * cell < w; gx++) {
          const mx = ox + gx * cell - cell / 2,
            my = gy * cell + cell / 2;
          let a = 0;
          if (p.on) a += Math.max(0, 1 - Math.hypot(mx - p.x, my - p.y) / 150) ** 2 * 0.2;
          for (const k of rings) a += Math.max(0, 1 - Math.abs(Math.hypot(mx - k.x, my - k.y) - k.r) / 64) * k.a * 0.3;
          box(gx, gy, a);
        }
      }
    },
  };
};

const ripple = (x: number, y: number, p: Pointer, rings: Ring[], reach: number) => {
  let a = p.on ? Math.max(0, 1 - Math.hypot(x - p.x, y - p.y) / reach) ** 2 : 0;
  for (const k of rings) a += Math.max(0, 1 - Math.abs(Math.hypot(x - k.x, y - k.y) - k.r) / 60) * k.a;
  return a;
};

const dots = (): Art => {
  const cell = 26;
  let t = 0;
  return {
    size() {},
    draw(c, w, h, dt, p, rings, color) {
      t += dt;
      for (let y = cell / 2; y < h; y += cell) {
        for (let x = (w % cell) / 2; x < w; x += cell) {
          const wave =
            Math.sin(x * 0.011 + t * 0.7) + Math.sin(y * 0.017 - t * 0.5) + Math.sin((x + y) * 0.007 + t * 0.35);
          const a = 0.07 + Math.max(0, wave) * 0.13 + ripple(x, y, p, rings, 150) * 0.6;
          const s = 1 + Math.max(0, wave) * 0.6;
          c.fillStyle = `rgba(${color},${Math.min(0.85, a)})`;
          c.fillRect(x - s / 2, y - s / 2, s, s);
        }
      }
    },
  };
};

const code = (): Art => {
  const cw = 26,
    ch = 40,
    set = "0123456789012345{}[]()<>=/*$";
  const pick = () => set[Math.floor(Math.random() * set.length)];
  let cells: Cell[] = [],
    cols = 0;
  return {
    size(w, h) {
      cols = Math.ceil(w / cw);
      cells = Array.from({ length: cols * Math.ceil(h / ch) }, () => ({
        s: pick(),
        t: 1,
        dim: 0.4 + Math.random() * 0.6,
      }));
    },
    draw(c, w, h, dt, p, rings, color) {
      if (Math.random() < cells.length * dt * 0.012)
        Object.assign(cells[Math.floor(Math.random() * cells.length)], { t: 0, next: pick() });
      c.font = `20px "JetBrains Mono", monospace`;
      cells.forEach((k, i) => {
        if (k.t < 1) {
          k.t = Math.min(1, k.t + dt / 3); // one change takes three seconds: fade out, swap, fade in
          if (k.next && k.t > 0.5) {
            k.s = k.next;
            k.next = "";
          }
        }
        const x = (i % cols) * cw,
          y = Math.floor(i / cols) * ch + 26,
          near = ripple(x, y, p, rings, 220);
        if (near > 0.04 && Math.random() < near * dt * (p.moved > 0 ? 9 : 1.5)) {
          k.s = pick();
          k.next = "";
          k.t = 1;
        }
        c.fillStyle = `rgba(${color},${(0.09 * k.dim + near * 0.2) * Math.abs(Math.cos(k.t * Math.PI))})`;
        c.fillText(k.s, x, y);
      });
    },
  };
};

const kinds = { streaks, grid, dots, code };

export function mountField(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const c = canvas.getContext("2d");
  if (!c) return;
  const art = kinds[canvas.dataset.field as keyof typeof kinds]();
  const host = canvas.parentElement!;
  const p = { x: 0, y: 0, on: false, moved: 0 };
  let rings: Ring[] = [],
    color = "45,212,191",
    w = 0,
    h = 0,
    seen = false,
    frame = 0,
    last = 0;

  const paint = (dt: number) => {
    c.clearRect(0, 0, w, h);
    rings = rings.filter((k) => {
      k.r += dt * 420;
      k.a -= dt * 0.75;
      return k.a > 0;
    });
    art.draw(c, w, h, dt, p, rings, color);
    p.moved -= dt;
  };
  const tick = (now: number) => {
    paint(Math.min(0.05, (now - last) / 1000));
    last = now;
    frame = requestAnimationFrame(tick);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (seen && !isStill()) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else paint(0);
  };
  const tint = () => {
    color = rgb(getComputedStyle(canvas).getPropertyValue("--color-accent"));
  };
  const resize = () => {
    const ratio = Math.min(2, devicePixelRatio);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    art.size(w, h);
    update();
  };
  const move = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    p.x = e.clientX - r.left;
    p.y = e.clientY - r.top;
  };

  host.addEventListener(
    "pointermove",
    (e) => {
      move(e);
      p.on = e.pointerType === "mouse";
      p.moved = 0.4;
    },
    { passive: true, signal },
  );
  host.addEventListener(
    "pointerleave",
    () => {
      p.on = false;
    },
    { signal },
  );
  host.addEventListener(
    "pointerdown",
    (e) => {
      move(e);
      rings.push({ x: p.x, y: p.y, r: 0, a: 1 });
    },
    { passive: true, signal },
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
}
