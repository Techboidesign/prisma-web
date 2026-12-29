import { useId, type SVGProps } from "react";
import { cx } from "@/lib/cx";
import { brand, parseSvg, phosphor, withOwnIds } from "@/lib/svg";

type IconProps = Omit<SVGProps<SVGSVGElement>, "name"> & { name: string; weight?: "regular" | "fill" | "bold" };

/** One Phosphor icon by its name on phosphoricons.com. Decorative: the text next to it says what it means. */
export function Icon({ name, weight, ...rest }: IconProps) {
  const { attributes, inner } = phosphor(name, weight);
  return <svg aria-hidden="true" {...attributes} {...rest} dangerouslySetInnerHTML={{ __html: inner }} />;
}

type BrandIconProps = { name: string; coloured?: boolean };

/** A company logo from Simple Icons, in the text colour or in the colour of the brand. */
export function BrandIcon({ name, coloured }: BrandIconProps) {
  const { path, hex } = brand(name);
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" style={coloured ? { color: `#${hex}` } : undefined}>
      <path d={path} />
    </svg>
  );
}

type DrawingProps = Omit<SVGProps<SVGSVGElement>, "ref"> & { source: string };

/** A drawing exported from Figma, stored as SVG text in lib/art. Gradients get their own ids for each copy. */
export function Drawing({ source, ...rest }: DrawingProps) {
  const key = useId().replace(/\W/g, "");
  const { attributes, inner } = parseSvg(source);
  return (
    <svg
      aria-hidden={rest.role ? undefined : "true"}
      {...attributes}
      {...rest}
      dangerouslySetInnerHTML={{ __html: withOwnIds(inner, key) }}
    />
  );
}

type DrawingPartProps = SVGProps<SVGGElement> & { markup: string; as?: "g" | "defs" };

/** A piece of a drawing, for pictures that move their pieces one by one. */
export function DrawingPart({ markup, as: Element = "g", ...rest }: DrawingPartProps) {
  return <Element {...rest} dangerouslySetInnerHTML={{ __html: markup }} />;
}

export function IconTile({ icon, className }: { icon: string; className?: string }) {
  return (
    <span className={cx("icon-tile", className)}>
      <Icon name={icon} />
    </span>
  );
}
