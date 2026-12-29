import { Icon } from "@/components/ui/icon";
import { cx, vars } from "@/lib/cx";

// A table as Studio shows it

export type Column = [name: string, type: string, width: string];

/** The cell that is open for editing, and what has been typed into it. */
export type Edit = { row: number; column: number; value: string };

type SheetProps = {
  columns: Column[];
  rows: string[][];
  edit?: Edit;
  /** Rows that are there at once, not one after the other. */
  still?: boolean;
};

/** A value that starts with > is a link to other rows. */
function Cell({ value }: { value: string }) {
  const linked = value.startsWith(">");
  return (
    <span className={cx("sheet__cell", (linked || value === "true") && "t-ok", value === "false" && "t-dim")}>
      {linked ? (
        <>
          {value.slice(1)}
          <Icon name="arrow-right" />
        </>
      ) : (
        value || "\u00a0"
      )}
    </span>
  );
}

const EditingCell = ({ value, typed }: { value: string; typed: string }) => (
  <span className="sheet__cell sheet__cell--edit">
    <span className="sheet__value">{value}</span>
    <span className="sheet__editor pop" style={vars({ i: 9 })}>
      <span className="t-dim">type: text</span>
      <span className="sheet__input">
        {typed}
        <span className="caret" />
      </span>
      <span className="sheet__keys">
        <kbd>Enter</kbd> Save <kbd>Esc</kbd> Cancel
      </span>
    </span>
  </span>
);

export function Sheet({ columns, rows, edit, still }: SheetProps) {
  return (
    <div className="sheet" style={vars({ cols: columns.map(([, , width]) => width).join(" ") })}>
      <div className="sheet__row sheet__row--head">
        {columns.map(([name, type]) => (
          <span className="sheet__cell" key={name}>
            {name} <span className="t-dim">{type}</span>
          </span>
        ))}
      </div>
      {rows.map((cells, row) => (
        <div className={cx("sheet__row", !still && "row-in")} style={still ? undefined : vars({ i: row })} key={row}>
          {cells.map((value, column) =>
            edit?.row === row && edit.column === column ? (
              <EditingCell value={value} typed={edit.value} key={column} />
            ) : (
              <Cell value={value} key={column} />
            ),
          )}
        </div>
      ))}
    </div>
  );
}
