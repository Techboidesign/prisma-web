import { Switch } from "@/components/ui/choice";

export default function SwitchDemo() {
  return (
    <>
      <Switch defaultChecked>Pause when idle</Switch>
      <Switch>Public access</Switch>
    </>
  );
}
