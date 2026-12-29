import { DocText } from "@/components/docs/doc-content";
import { DatabaseTrio } from "@/components/illustrations/postgres";
import { IconTile } from "@/components/ui/icon";
import { Example } from "../_components/example";

export const toc: string[] = [];

const ICONS = ["database", "cpu", "tree-structure", "plugs-connected", "rocket-launch", "shield-check", "lightning", "robot"]; // prettier-ignore

export function Body() {
  return (
    <>
      <DocText>
        Icons are Phosphor Regular, inline, and take the text colour. Product logos come from Simple Icons and the Figma
        files. Illustrations are SVG and use the same tokens, so they follow the theme and the ORM accent.
      </DocText>
      <Example file="components/ui/icon.tsx" code={'<IconTile icon="database" />'}>
        {ICONS.map((icon) => (
          <IconTile icon={icon} key={icon} />
        ))}
        <div className="example__wide" data-live="">
          <DatabaseTrio />
        </div>
      </Example>
    </>
  );
}
