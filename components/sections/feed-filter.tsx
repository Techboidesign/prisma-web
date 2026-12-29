"use client";

import { createContext, useContext, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";

// The state of a list that can be filtered and searched. CSS can match an option with :has(), but it can't search
// text or count what is left. Without JavaScript the whole list is visible.

/** What the filter knows about one item: its tags and the words it can be found by. */
export type FeedEntry = { tags: string[]; text: string };
/** A set of options. The value "all" shows everything. */
export type FeedGroup = { legend: string; name: string; options: [value: string, label: string, count: number][] };

type Filter = { chosen: string[]; words: string[] };
const FilterContext = createContext<Filter>({ chosen: [], words: [] });

const matches = ({ tags, text }: FeedEntry, { chosen, words }: Filter) => {
  const haystack = text.toLowerCase();
  return chosen.every((value) => tags.includes(value)) && words.every((word) => haystack.includes(word));
};
const useShown = (entries: FeedEntry[]) => {
  const filter = useContext(FilterContext);
  return entries.filter((entry) => matches(entry, filter)).length;
};

function NothingFound({ entries }: { entries: FeedEntry[] }) {
  return (
    <p className="feed__none" role="status" data-filter-none="" hidden={useShown(entries) > 0}>
      Nothing matches. Try another word, or show everything.
    </p>
  );
}

export type FeedFilterProps = {
  groups: FeedGroup[];
  /** Every item of the list. */
  entries: FeedEntry[];
  /** Label of the search field. Without it there is none. */
  search?: string;
  /** Below the options. */
  extra?: ReactNode;
  children: ReactNode;
};

export function FeedFilter({
  groups,
  entries,
  search,
  searchIcon,
  extra,
  children,
}: FeedFilterProps & { searchIcon: ReactNode }) {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<Record<string, string>>({});
  const filter = {
    chosen: Object.values(picked).filter((value) => value !== "all"),
    words: query.toLowerCase().split(/\s+/).filter(Boolean),
  };

  return (
    <FilterContext value={filter}>
      <div className="feed" data-filter="">
        <div className="feed__side">
          {search && (
            <div className="search feed__search">
              {searchIcon}
              <label className="visually-hidden" htmlFor="feed-search">
                {search}
              </label>
              <input
                className="search__input"
                id="feed-search"
                type="search"
                placeholder={search}
                data-filter-text=""
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
          )}
          {groups.map(({ legend, name, options }) => (
            <fieldset className="feed__group" key={name}>
              <legend className="feed__legend">{legend}</legend>
              <div className="feed__options">
                {options.map(([value, label, count]) => (
                  <FeedOption
                    key={value}
                    name={name}
                    value={value}
                    checked={(picked[name] ?? options[0][0]) === value}
                    onChange={() => setPicked((before) => ({ ...before, [name]: value }))}
                  >
                    {label}
                    <span className="feed__count">{count}</span>
                  </FeedOption>
                ))}
              </div>
            </fieldset>
          ))}
          {extra}
        </div>
        <div className="feed__main">
          {children}
          <NothingFound entries={entries} />
        </div>
      </div>
    </FilterContext>
  );
}

type FeedOptionProps = ComponentPropsWithoutRef<"input"> & { name: string; value: string; children: ReactNode };

function FeedOption({ name, value, children, ...rest }: FeedOptionProps) {
  return (
    <>
      <input className="feed__input" type="radio" name={name} id={`${name}-${value}`} value={value} {...rest} />
      <label className="feed__option" htmlFor={`${name}-${value}`}>
        {children}
      </label>
    </>
  );
}

type FilterableProps = {
  entry: FeedEntry;
  as?: "article" | "div" | "li";
  className?: string;
  children: ReactNode;
};

/** One item of the list. It hides itself when it does not match. */
export function Filterable({ entry, as: Element = "article", className, children }: FilterableProps) {
  const filter = useContext(FilterContext);
  return (
    <Element className={className} data-tags={entry.tags.join(" ")} hidden={!matches(entry, filter)}>
      {children}
    </Element>
  );
}

/** A part of the list with its own title. It goes away when none of its items are left. */
export function FeedSection({
  entries,
  className,
  children,
}: {
  entries: FeedEntry[];
  className?: string;
  children: ReactNode;
}) {
  const shown = useShown(entries);
  return (
    <section className={className} data-filter-section="" hidden={shown === 0}>
      {children}
    </section>
  );
}

/** How many of these items are left. */
export function FeedCount({ entries }: { entries: FeedEntry[] }) {
  return <span data-filter-count="">{useShown(entries)}</span>;
}
