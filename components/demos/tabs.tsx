import { Tabs } from "@/components/ui/tabs";

export default function TabsDemo() {
  return (
    <div className="example__wide">
      <Tabs
        name="demo-tabs"
        tabs={[
          { label: "Manage", icon: "chart-line-up", body: <p className="docs__text example__pad">Manage panel</p> },
          { label: "Analyze", icon: "chart-bar", body: <p className="docs__text example__pad">Analyze panel</p> },
          { label: "Migrate", icon: "git-branch", body: <p className="docs__text example__pad">Migrate panel</p> },
        ]}
      />
    </div>
  );
}
