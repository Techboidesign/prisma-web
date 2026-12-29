import { ActionButton } from "@/components/ui/action-button";
import { Switch } from "@/components/ui/choice";
import { Drawer } from "@/components/ui/drawer";

export default function DrawerDemo() {
  return (
    <>
      <ActionButton variant="secondary" popoverTarget="drawer-demo">
        Open settings
      </ActionButton>
      <Drawer id="drawer-demo" title="Database settings">
        <Switch defaultChecked>Pause when idle</Switch>
        <Switch>Public access</Switch>
      </Drawer>
    </>
  );
}
