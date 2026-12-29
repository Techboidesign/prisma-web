import { Steps } from "@/components/ui/steps";

export default function StepsDemo() {
  return (
    <Steps
      row
      steps={[
        { title: "Create project", done: true },
        { title: "Connect database", current: true },
        { title: "Deploy" },
      ]}
    />
  );
}
