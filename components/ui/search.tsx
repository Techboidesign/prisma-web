import { Icon } from "./icon";

type SearchProps = { placeholder: string; label: string; action: string };

export function Search({ placeholder, label, action }: SearchProps) {
  return (
    <form className="search" role="search" action={action}>
      <input className="search__input" type="search" placeholder={placeholder} aria-label={label} />
      <Icon name="magnifying-glass" />
    </form>
  );
}
