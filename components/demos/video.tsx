import { Wire } from "@/components/ui/wire";

export default function VideoDemo() {
  return (
    <div className="example__wide">
      <Wire
        height={180}
        boxes={[
          [80, 4, 320, 172, "glow", 10],
          [216, 68, 48, 44, "lit", 22],
        ]}
      />
    </div>
  );
}
