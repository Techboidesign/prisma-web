// The small pictures on the overview. A component shows its own demo, scaled down and switched off
import type { ReactNode } from "react";
import { Icon, IconTile } from "@/components/ui/icon";
import { Ticks } from "@/components/ui/ticks";
import type { ComponentEntry } from "@/content/catalog/types";
import type { SITE_PAGES, TextPageSlug } from "@/content/design-system";
import { vars } from "@/lib/cx";

function Peek({ children, zoom = 1, width }: { children: ReactNode; zoom?: number; width?: number }) {
  return (
    <div className="peek" inert data-live="">
      <div className="peek__in" style={vars({ zoom, w: width && `${width}rem` })}>
        {children}
      </div>
    </div>
  );
}

export async function ComponentPreview({ entry }: { entry: ComponentEntry }) {
  const { scale, width, demo = entry.demo, full } = entry.preview;
  const { default: Demo } = await import(`@/components/demos/${demo}`);
  if (full) {
    return (
      <div className="peek peek--full" inert>
        <Demo />
      </div>
    );
  }
  return (
    <Peek zoom={scale} width={width}>
      <Demo />
    </Peek>
  );
}

export const PagePreview = ({ id }: { id: (typeof SITE_PAGES)[number]["id"] }) => (
  <div className="peek peek--page">
    <img className="peek__shot" src={`/img/page-${id}.webp`} alt="" width={640} height={400} loading="lazy" />
  </div>
);

const RAMPS = ["teal", "indigo", "gray"];
const STEPS = [200, 300, 400, 500, 600, 700, 800];

export const TEXT_PREVIEWS: Record<TextPageSlug, ReactNode> = {
  colours: (
    <Peek>
      <div className="peek__ramps">
        {RAMPS.map((ramp) => (
          <div className="ramp" key={ramp}>
            {STEPS.map((step) => (
              <span
                className="ramp__step ramp__step--small"
                style={vars({ swatch: `var(--color-${ramp}-${step})` })}
                key={step}
              />
            ))}
          </div>
        ))}
      </div>
    </Peek>
  ),
  typography: (
    <Peek>
      <span className="peek__aa peek__aa--display">Aa</span>
      <span className="peek__aa">Aa</span>
      <span className="peek__aa peek__aa--mono">Aa</span>
    </Peek>
  ),
  "spacing-and-grid": (
    <Peek>
      <div className="space-scale">
        {[2, 3, 4, 6, 8, 12].map((step) => (
          <span className="space-scale__bar" style={vars({ size: `calc(var(--spacing) * ${step})` })} key={step} />
        ))}
      </div>
    </Peek>
  ),
  "shape-and-light": (
    <Peek>
      {["sm", "md", "xl", "full"].map((radius) => (
        <span className="peek__shape" style={{ borderRadius: `var(--radius-${radius})` }} key={radius} />
      ))}
    </Peek>
  ),
  icons: (
    <Peek>
      {["database", "cpu", "tree-structure", "robot"].map((icon) => (
        <IconTile icon={icon} key={icon} />
      ))}
    </Peek>
  ),
  motion: (
    <Peek zoom={1} width={15}>
      <svg className="wire" viewBox="0 0 240 110" aria-hidden="true">
        <path className="peek__axis" d="M50 10v90h140" />
        <path className="peek__curve" pathLength={1} d="M50 100C62 24 92 14 190 14" />
        <circle className="peek__dot" cx="190" cy="14" r="4" />
      </svg>
    </Peek>
  ),
  principles: (
    <Peek>
      <Ticks className="ticks--small" items={["Dark first", "One accent", "CSS before JavaScript"]} />
    </Peek>
  ),
  "build-a-page": (
    <Peek zoom={0.85} width={16}>
      <ul className="files">
        {[
          ["pricing/page.tsx", 0, "file-tsx"],
          ["styles", 0, "folder-open"],
          ["theme.css", 1, "file-css"],
        ].map(([name, depth, icon]) => (
          <li className="files__item" style={vars({ depth })} key={name}>
            <Icon name={icon as string} />
            {name}
          </li>
        ))}
      </ul>
    </Peek>
  ),
};
