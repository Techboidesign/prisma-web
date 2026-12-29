import { DocCards } from "@/components/docs/doc-content";

export default function DocsCardDemo() {
  return (
    <div className="example__wide">
      <DocCards
        cards={[
          ["docs", "rocket-launch", "Quick start", "Your first app in five steps."],
          ["stack", "stack", "Next.js", "Prisma in your stack."],
        ]}
      />
    </div>
  );
}
