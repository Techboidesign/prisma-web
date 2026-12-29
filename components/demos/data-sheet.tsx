import { Sheet } from "@/components/sections/sheet";

export default function DataSheetDemo() {
  return (
    <div className="example__wide">
      <div className="frame">
        <Sheet
          still
          columns={[
            ["name", "text", "1.2fr"],
            ["tier", "text", "1fr"],
            ["members", "", "1.2fr"],
          ]}
          rows={[
            ["Acme Labs", "enterprise", ">3 members"],
            ["Cinder Energy", "pro", ">7 members"],
            ["Maple Commerce", "free", ">4 members"],
          ]}
        />
      </div>
    </div>
  );
}
