import { TypeTable } from "@/components/ui/type-table";

export default function TypeTableDemo() {
  return (
    <div className="example__wide">
      <TypeTable
        rows={[
          { name: "name", type: "boolean | null", description: "Shows the name next to the icon." },
          {
            name: "fn",
            type: "function",
            description: "Called with the name of the user.",
            details: [
              ["Type", <code>(name: string) =&gt; string</code>],
              ["Returns", "The user ID"],
            ],
          },
          { name: "options?", type: "Partial<object>", description: "Extra settings, all optional." },
        ]}
      />
    </div>
  );
}
