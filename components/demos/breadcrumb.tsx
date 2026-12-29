import { Breadcrumb } from "@/components/ui/breadcrumb";

export default function BreadcrumbDemo() {
  return (
    <Breadcrumb
      label="Breadcrumb example"
      items={[
        { to: "docs", label: "Docs" },
        { to: "postgres", label: "Postgres" },
        { to: "#main", label: "Quick start" },
      ]}
    />
  );
}
