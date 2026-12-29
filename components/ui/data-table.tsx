import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export type DataColumn = { title: ReactNode; number?: boolean };

/** Records people scan. The first cell of each row names it, numbers stand on the right. */
export function DataTable({ columns, rows }: { columns: DataColumn[]; rows: ReactNode[][] }) {
  const cellClass = (column: number) => cx("table__cell", columns[column].number && "table__cell--number");
  return (
    <div className="table-wrap" tabIndex={0}>
      <table className="table">
        <thead className="table__head">
          <tr>
            {columns.map(({ title }, i) => (
              <th className={cellClass(i)} scope="col" key={i}>
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells], row) => (
            <tr className="table__row" key={row}>
              <th className={cellClass(0)} scope="row">
                {name}
              </th>
              {cells.map((cell, i) => (
                <td className={cellClass(i + 1)} key={i}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
