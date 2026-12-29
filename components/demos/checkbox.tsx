import { Checkbox } from "@/components/ui/choice";

export default function CheckboxDemo() {
  return (
    <>
      <Checkbox defaultChecked>Daily backups</Checkbox>
      <Checkbox>Query insights</Checkbox>
      <Checkbox disabled>Not on this plan</Checkbox>
    </>
  );
}
