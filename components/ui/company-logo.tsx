import art from "@/lib/art/art.json";
import sizes from "@/lib/art/logos.json";
import { Drawing } from "./icon";

/** A company logo as a shape, so it takes the colour of the theme. Some are pictures used as a mask, some are drawings. */
export function CompanyLogo({ name, scale = 0.42 }: { name: string; scale?: number }) {
  const key = name.toLowerCase();
  if (key in sizes) {
    const [width, height] = sizes[key as keyof typeof sizes];
    return (
      <span
        className="company-logo"
        role="img"
        aria-label={name}
        style={{
          width: Math.round(width * scale),
          aspectRatio: `${width}/${height}`,
          maskImage: `url(/img/logo-${key}.webp)`,
        }}
      />
    );
  }
  return (
    <Drawing
      source={art.companies[name as keyof typeof art.companies]}
      className={`company-logo company-logo--drawn company-logo--${key}`}
      role="img"
      aria-label={name}
    />
  );
}
