import { Icon } from "@/components/ui/icon";
import { Tabs } from "@/components/ui/tabs";
import { Sheet, type Column, type Edit } from "@/components/sections/sheet";
import { ORGANIZATIONS, PROJECTS, TEAM } from "./tables";

type Table = {
  name: string;
  total: string;
  columns: Column[];
  rows: string[][];
  edit?: Edit;
};

const TABLES: Table[] = [
  {
    name: "team_members",
    total: "400",
    columns: [
      ["name", "text", "1.1fr"],
      ["is_oncall", "bool", ".9fr"],
      ["skills", "text[]", "1.6fr"],
      ["title", "text", "1.5fr"],
      ["organization_id", "text", "1.3fr"],
    ],
    rows: TEAM,
    edit: { row: 4, column: 3, value: "Product Manager" },
  },
  {
    name: "organizations",
    total: "14",
    columns: [
      ["name", "text", "1.2fr"],
      ["tier", "text", ".8fr"],
      ["regions", "text[]", "1.8fr"],
      ["created_at", "date", "1fr"],
      ["team_members", "", "1.1fr"],
    ],
    rows: ORGANIZATIONS,
  },
  {
    name: "projects",
    total: "38",
    columns: [
      ["name", "text", "1.2fr"],
      ["status", "text", ".9fr"],
      ["priority", "text", ".9fr"],
      ["updated_at", "date", "1.1fr"],
      ["organization_id", "text", "1.3fr"],
    ],
    rows: PROJECTS,
  },
];

const Toolbar = ({ name, total }: { name: string; total: string }) => (
  <div className="sheet-bar">
    <Icon name="table" />
    <span className="sheet-bar__name">{name}</span>
    <span className="sheet-bar__tool">
      <Icon name="funnel" />
      Filter
    </span>
    <span className="sheet-bar__tool">
      <Icon name="plus" />
      Insert row
    </span>
    <span className="sheet-bar__count">{total} rows</span>
  </div>
);

export function TableTabs() {
  const tabs = TABLES.map(({ name, total, columns, rows, edit }) => ({
    label: name,
    icon: "table",
    body: (
      <div className="demo" data-live="">
        <Toolbar name={name} total={total} />
        <div className="sheet-scroll" tabIndex={0} role="group" aria-label={`Rows of ${name}`}>
          <Sheet columns={columns} rows={rows} edit={edit} />
        </div>
      </div>
    ),
  }));
  return <Tabs name="table" tabs={tabs} className="tabs--studio" />;
}
