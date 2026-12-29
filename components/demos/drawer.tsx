import { ActionButton } from "@/components/ui/action-button";
import { Toggle } from "@/components/ui/choice";
import { Drawer } from "@/components/ui/drawer";

export default function DrawerDemo() {
  return (
    <>
      <ActionButton variant="secondary" popoverTarget="drawer-demo">
        Open settings
      </ActionButton>
      <Drawer id="drawer-demo" title="Database settings">
        <Toggle defaultChecked>Pause when idle</Toggle>
        <Toggle>Public access</Toggle>
      </Drawer>
    </>
  );
}
