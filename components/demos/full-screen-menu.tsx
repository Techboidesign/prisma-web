import { Wire } from "@/components/ui/wire";

export default function FullScreenMenuDemo() {
  return (
    <div className="example__wide">
      <Wire
        height={220}
        boxes={[
          [160, 8, 160, 204, "", 12],
          [172, 20, 40, 10, "lit"],
          [296, 20, 10, 10],
          [172, 48, 70, 10, "lit"],
          [172, 70, 66, 20],
          [242, 70, 66, 20],
          [172, 94, 66, 20],
          [242, 94, 66, 20],
          [172, 130, 80, 10],
          [172, 152, 40, 8],
          [172, 186, 66, 16],
          [242, 186, 66, 16, "lit"],
        ]}
      />
    </div>
  );
}
