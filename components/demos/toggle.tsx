import { Toggle } from "@/components/ui/choice";

export default function ToggleDemo() {
  return (
    <>
      <Toggle defaultChecked>Pause when idle</Toggle>
      <Toggle>Public access</Toggle>
    </>
  );
}
