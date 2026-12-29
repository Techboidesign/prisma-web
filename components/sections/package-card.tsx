import type { Package } from "@/content/ecosystem";
import { BrandIcon, Icon } from "../ui/icon";
import { feedEntry, Filterable } from "./feed";

export const packageEntry = ({ name, text }: Package, kind: string) => feedEntry([kind], name, text, "Npm GitHub");

type OutLinkProps = { to: string; brand: string; label: string; name: string };

const OutLink = ({ to, brand, label, name }: OutLinkProps) => (
  <a className="package__link" href={to} target="_blank" rel="noopener" aria-label={`${name} on ${label}`}>
    <BrandIcon name={brand} />
    {label}
  </a>
);

/** A community package inside a Feed. */
export function PackageCard({ item, kind, icon }: { item: Package; kind: string; icon: string }) {
  const { name, text, repo, npm = name } = item;
  return (
    <Filterable entry={packageEntry(item, kind)} className="package">
      <h3 className="package__name">
        <Icon name={icon} />
        {name}
      </h3>
      <p className="small">{text}</p>
      <p className="package__links">
        {npm && <OutLink to={`https://www.npmjs.com/package/${npm}`} brand="Npm" label="npm" name={name} />}
        {repo && <OutLink to={`https://github.com/${repo}`} brand="Github" label="GitHub" name={name} />}
      </p>
    </Filterable>
  );
}
