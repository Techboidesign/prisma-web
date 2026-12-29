import { vars } from "@/lib/cx";
import { Icon } from "./icon";

export type FileEntry = { name: string; icon: string; depth?: number };

/** A folder and what is in it. */
export function Files({ entries }: { entries: FileEntry[] }) {
  return (
    <ul className="files">
      {entries.map(({ name, icon, depth = 0 }) => (
        <li className="files__item" style={vars({ depth })} key={name}>
          <Icon name={icon} />
          {name}
        </li>
      ))}
    </ul>
  );
}
