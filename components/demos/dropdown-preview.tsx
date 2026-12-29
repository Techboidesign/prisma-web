import { Dropdown, DropdownItem, DropdownRule } from "@/components/ui/dropdown";

export default function DropdownPreviewDemo() {
  return (
    <Dropdown id="preview-dropdown" shown>
      <DropdownItem icon="copy">Duplicate</DropdownItem>
      <DropdownItem icon="arrow-clockwise">Restore backup</DropdownItem>
      <DropdownRule />
      <DropdownItem icon="trash" danger>
        Delete
      </DropdownItem>
    </Dropdown>
  );
}
