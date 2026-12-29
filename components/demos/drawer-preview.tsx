import { Switch } from "@/components/ui/choice";
import { Drawer } from "@/components/ui/drawer";

export default function DrawerPreview() {
  return (
    <Drawer shown id="drawer-preview" title="Database settings">
      <Switch defaultChecked>Pause when idle</Switch>
      <Switch>Public access</Switch>
    </Drawer>
  );
}
