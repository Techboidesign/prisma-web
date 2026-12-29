import { Icon } from "@/components/ui/icon";
import { Tooltip } from "@/components/ui/tooltip";

export default function TooltipPreview() {
  return (
    <>
      <Tooltip shown>Copy</Tooltip>
      <button className="icon-button" type="button">
        <Icon name="copy" />
      </button>
    </>
  );
}
