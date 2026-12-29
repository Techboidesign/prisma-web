import { Radio } from "@/components/ui/choice";

export default function RadioDemo() {
  return (
    <>
      <Radio name="demo-plan" defaultChecked>
        Starter
      </Radio>
      <Radio name="demo-plan">Pro</Radio>
      <Radio name="demo-plan">Business</Radio>
    </>
  );
}
