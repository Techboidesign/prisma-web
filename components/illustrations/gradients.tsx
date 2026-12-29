/** Gradients and masks that the illustrations share. CSS points at them by id. */
export function Gradients() {
  return (
    <svg className="sprite" aria-hidden="true">
      <defs>
        <radialGradient id="glow">
          <stop offset="0" stopOpacity=".6" />
          <stop offset=".55" stopOpacity=".22" />
          <stop offset="1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopOpacity=".55" />
          <stop offset="1" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="along">
          <stop className="sprite__ink" offset="0" stopOpacity="0" />
          <stop className="sprite__ink" offset=".7" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="across">
          <stop className="sprite__mask" offset="0" stopOpacity="0" />
          <stop className="sprite__mask" offset=".3" />
          <stop className="sprite__mask" offset=".7" />
          <stop className="sprite__mask" offset="1" stopOpacity="0" />
        </linearGradient>
        <mask id="beam-sides" maskContentUnits="objectBoundingBox">
          <rect width="1" height="1" fill="url(#across)" />
        </mask>
      </defs>
    </svg>
  );
}
