import type { ReactNode } from "react";
import { Frame, Lines, Live, Token } from "@/components/illustrations/frame";
import { highlight } from "@/components/ui/code-block";
import { Icon } from "@/components/ui/icon";
import { cx, vars } from "@/lib/cx";
import { SchemaCanvas } from "./schema-canvas";
import { Sheet } from "@/components/sections/sheet";
import { ORGANIZATIONS } from "./tables";

// Pictures for the features of Studio

type WindowProps = { title: string; icon: string; meta: string; children: ReactNode };

const Window = ({ title, icon, meta, children }: WindowProps) => (
  <Live>
    <Frame title={title} icon={icon} meta={meta}>
      {children}
    </Frame>
  </Live>
);

export const Relations = () => (
  <Window title="Relations" icon="tree-structure" meta="organizations">
    <div className="linked">
      <Sheet
        columns={[
          ["name", "text", "1.2fr"],
          ["tier", "text", ".9fr"],
          ["team_members", "", "1.1fr"],
        ]}
        rows={ORGANIZATIONS.slice(0, 3).map(([name, tier, , , members]) => [name, tier, members])}
      />
      <p className="linked__hop pop" style={vars({ i: 6 })}>
        <Icon name="arrow-elbow-down-right" />
        team_members <span className="t-dim">where organization_id is</span> org_acme
      </p>
      <Sheet
        columns={[
          ["name", "text", "1.2fr"],
          ["title", "text", "1.4fr"],
          ["is_oncall", "bool", ".8fr"],
        ]}
        rows={[
          ["Ava Patel", "Staff Engineer", "true"],
          ["Liam Chen", "Data Engineer", "false"],
          ["Maya Rodriguez", "Platform Engineer", "true"],
        ]}
      />
    </div>
  </Window>
);

export const Filtering = () => (
  <Window title="team_members" icon="funnel" meta="5 of 400 rows">
    <div className="filters">
      <span className="filters__chip pop" style={vars({ i: 1 })}>
        is_oncall <span className="t-dim">=</span> <span className="t-ok">true</span>
        <Icon name="x" />
      </span>
      <span className="filters__chip pop" style={vars({ i: 3 })}>
        skills <span className="t-dim">contains</span> <span className="t-str">postgres</span>
        <Icon name="x" />
      </span>
      <span className="filters__chip filters__chip--add">
        <Icon name="plus" />
        Filter
      </span>
      <code className="filters__sql">{highlight("WHERE joined_at > '2026-09-01'")}</code>
    </div>
    <Sheet
      columns={[
        ["name", "text", "1.1fr"],
        ["is_oncall", "bool", ".9fr"],
        ["title", "text", "1.4fr"],
      ]}
      rows={[
        ["Ava Patel", "true", "Staff Engineer"],
        ["Priya Pillai", "true", "Staff Engineer"],
        ["Ben Brooks", "true", "Staff Engineer"],
        ["Owen Owens", "true", "Data Analyst"],
        ["Aria Abbott", "true", "Data Analyst"],
      ]}
    />
  </Window>
);

export const Visualizer = () => (
  <Window title="Visualizer" icon="graph" meta="6 tables">
    <SchemaCanvas />
  </Window>
);

export function SqlEditor() {
  const query = [
    <>
      <Token>select</Token> name, title, is_oncall
    </>,
    <>
      <Token>from</Token> team_members
    </>,
    <>
      <Token>where</Token> is_oncall <Token kind="dim">=</Token> <Token>true</Token>
    </>,
    <>
      <Token>limit</Token> 4<span className="caret" />
    </>,
  ];
  return (
    <Window title="SQL" icon="terminal-window" meta="4 rows in 6ms">
      <div className="query">
        <Lines lines={query} />
        <span className="query__run">
          <Icon name="play" />
          Run <kbd>⌘ ↵</kbd>
        </span>
      </div>
      <Sheet
        columns={[
          ["name", "text", "1.1fr"],
          ["title", "text", "1.4fr"],
          ["is_oncall", "bool", ".8fr"],
        ]}
        rows={[
          ["Ava Patel", "Staff Engineer", "true"],
          ["Hazel Hayes", "Product Manager", "true"],
          ["Owen Owens", "Data Analyst", "true"],
          ["Priya Pillai", "Staff Engineer", "true"],
        ]}
      />
    </Window>
  );
}

const HISTORY: [name: string, when: string][] = [
  ["Add team skills", "2 days ago"],
  ["Split project owner", "5 days ago"],
  ["Add incidents", "9 days ago"],
  ["Initialize database", "3 weeks ago"],
];

const added = (column: string) => (
  <>
    <span className="t-ok">+ ADD COLUMN</span> {column}
  </>
);

export function MigrationDiff() {
  const sql = [
    <>
      <Token kind="dim">{"  ALTER TABLE"}</Token> team_members
    </>,
    added("skills text[]"),
    added("is_oncall boolean"),
    <>
      <span className="t-bad">- DROP COLUMN</span> tags
    </>,
  ];
  return (
    <Window title="Migrations" icon="git-branch" meta="applied">
      <div className="diff">
        <ol className="diff__list">
          {HISTORY.map(([name, when], i) => (
            <li className={cx("diff__item row-in", i === 0 && "diff__item--on")} style={vars({ i })} key={name}>
              <Icon name="git-commit" />
              <span>{name}</span>
              <span className="t-dim">{when}</span>
            </li>
          ))}
        </ol>
        <Lines lines={sql} className="diff__code" />
        <p className="diff__flag pop" style={vars({ i: 8 })}>
          <Icon name="warning" />
          Destructive: this drops a column with data
        </p>
      </div>
    </Window>
  );
}
