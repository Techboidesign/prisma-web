import { vars } from "@/lib/cx";
import { DEFAULT_TUNE, type Tune } from "./looks";

// Blueprint: lightness and hue of the paper
const BLUES = [
  { name: "Abyss", l: 0.11, h: 262 },
  { name: "Night", l: 0.16, h: 266 },
  { name: "Navy", l: 0.2, h: 254 },
  { name: "Ink", l: 0.2, h: 274 },
  { name: "Indigo", l: 0.24, h: 282 },
  { name: "Cobalt", l: 0.29, h: 266 },
];
const RANGES = [
  { key: "l", label: "Dark to light", min: 0.07, max: 0.32, step: 0.005 },
  { key: "h", label: "Blue to violet", min: 240, max: 300, step: 1 },
] as const;
const PAPERS = [
  { value: "lines", label: "Grid" },
  { value: "dots", label: "Dots" },
  { value: "none", label: "Plain" },
] as const;

export function TunePanel({ tune, onChange }: { tune: Tune; onChange: (change: Tune) => void }) {
  const { l, h, grid } = { ...DEFAULT_TUNE, ...tune };
  const current = { l, h };
  return (
    <div className="looks-tune" id="looks-tune" popover="auto">
      <fieldset>
        <legend className="looks-tune__label">Background</legend>
        <div className="looks-tune__row">
          {BLUES.map((blue) => (
            <label
              className="looks-tune__option looks-tune__option--colour"
              htmlFor={`blue-${blue.name.toLowerCase()}`}
              style={vars({ l: blue.l, h: blue.h })}
              key={blue.name}
            >
              <input
                className="looks-tune__input"
                type="radio"
                name="blue"
                id={`blue-${blue.name.toLowerCase()}`}
                data-l={blue.l}
                data-h={blue.h}
                checked={blue.l === l && blue.h === h}
                onChange={() => onChange({ l: blue.l, h: blue.h })}
              />
              {blue.name}
            </label>
          ))}
        </div>
      </fieldset>
      {RANGES.map(({ key, label, min, max, step }) => (
        <div key={key}>
          <label className="looks-tune__label" htmlFor={`tune-${key}`}>
            {label}
          </label>
          <input
            className="looks-tune__range"
            type="range"
            id={`tune-${key}`}
            min={min}
            max={max}
            step={step}
            value={current[key]}
            data-tune={key}
            onChange={(event) => onChange({ [key]: Number(event.target.value) })}
          />
        </div>
      ))}
      <fieldset>
        <legend className="looks-tune__label">Paper</legend>
        <div className="looks-tune__row looks-tune__row--grid">
          {PAPERS.map(({ value, label }) => (
            <label className="looks-tune__option" htmlFor={`grid-${value}`} key={value}>
              <input
                className="looks-tune__input"
                type="radio"
                name="grid"
                id={`grid-${value}`}
                value={value}
                checked={grid === value}
                onChange={() => onChange({ grid: value })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
