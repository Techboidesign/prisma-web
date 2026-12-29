import { ActionButton } from "@/components/ui/action-button";
import { Dropdown, DropdownItem, DropdownRule } from "@/components/ui/dropdown";

export default function DropdownDemo() {
  return (
    <>
      <ActionButton variant="secondary" icon="caret-down" popoverTarget="demo-dropdown">
        Actions
      </ActionButton>
      <Dropdown id="demo-dropdown">
        <DropdownItem icon="copy">Duplicate</DropdownItem>
        <DropdownItem icon="arrow-clockwise">Restore backup</DropdownItem>
        <DropdownRule />
        <DropdownItem icon="trash" danger>
          Delete
        </DropdownItem>
      </Dropdown>
    </>
  );
}
