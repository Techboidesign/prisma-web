import { Switch } from "@/components/ui/tabs";

export default function SwitchDemo() {
  return (
    <Switch
      name="demo-switch"
      label="Billing"
      options={[
        ["m", "Monthly"],
        ["y", "Yearly"],
      ]}
    />
  );
}
