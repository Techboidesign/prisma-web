import { SegmentedControl } from "@/components/ui/tabs";

export default function SegmentedControlDemo() {
  return (
    <SegmentedControl
      name="demo-switch"
      label="Billing"
      options={[
        ["m", "Monthly"],
        ["y", "Yearly"],
      ]}
    />
  );
}
