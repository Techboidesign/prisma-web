import { IconButton } from "@/components/ui/icon-button";
import { Tooltip } from "@/components/ui/tooltip";

export default function TooltipDemo() {
  return (
    <IconButton icon="copy" label="Copy" className="has-tooltip">
      <Tooltip>Copy</Tooltip>
    </IconButton>
  );
}
