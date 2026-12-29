import { Toggle } from "@/components/ui/choice";
import { Drawer } from "@/components/ui/drawer";

export default function DrawerPreview() {
  return (
    <Drawer shown id="drawer-preview" title="Database settings">
      <Toggle defaultChecked>Pause when idle</Toggle>
      <Toggle>Public access</Toggle>
    </Drawer>
  );
}
