import { IconTile } from "@/components/ui/icon";

export default function IconTileDemo() {
  return (
    <>
      <IconTile icon="database" />
      <IconTile icon="cpu" />
      <IconTile icon="tree-structure" />
      <IconTile icon="robot" />
      <IconTile icon="lightning" className="icon-tile--sm" />
    </>
  );
}
