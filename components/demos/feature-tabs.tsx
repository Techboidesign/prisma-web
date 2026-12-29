import { AgentChat, StudioTable } from "@/components/illustrations/product-demos";
import { Feature } from "@/components/sections/feature";
import { Tabs } from "@/components/ui/tabs";

export default function FeatureTabsDemo() {
  return (
    <div className="example__wide">
      <Tabs
        name="feature-tabs-demo"
        className="tabs--feature"
        tabs={[
          {
            label: "Studio",
            icon: "table",
            body: (
              <Feature title="Browse your data" text="Look at tables and edit rows in the browser.">
                <StudioTable />
              </Feature>
            ),
          },
          {
            label: "Agent",
            icon: "robot",
            body: (
              <Feature title="Ask an agent" text="Create databases and run migrations in plain words.">
                <AgentChat />
              </Feature>
            ),
          },
        ]}
      />
    </div>
  );
}
