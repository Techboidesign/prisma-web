import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cx } from "@/lib/cx";
import { href, isExternal, type LinkTarget } from "@/lib/links";

export type SiteLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & { to: LinkTarget };

/** A link by name. Other sites open in a new tab. A page that is not designed yet stays visible, faded and not clickable. */
export function SiteLink({ to, className, children, ...rest }: SiteLinkProps) {
  if (to === null) {
    return (
      <span className={cx(className, "is-off")} role="link" aria-disabled="true" title="Not part of this prototype yet">
        {children}
      </span>
    );
  }
  const address = href(to);
  if (address.startsWith("/")) {
    return (
      <Link className={className} href={address} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a
      className={className}
      href={address}
      {...(isExternal(address) && { target: "_blank", rel: "noopener" })}
      {...rest}
    >
      {children}
    </a>
  );
}
