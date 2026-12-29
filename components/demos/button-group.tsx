import { ButtonGroup } from "@/components/ui/button-group";
import { IconButton } from "@/components/ui/icon-button";

export default function ButtonGroupDemo() {
  return (
    <ButtonGroup label="View">
      <IconButton icon="list" label="List" />
      <IconButton icon="squares-four" label="Grid" />
      <IconButton icon="table" label="Table" />
    </ButtonGroup>
  );
}
