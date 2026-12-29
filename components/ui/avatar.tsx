import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

const PIXELS = { sm: 28, md: 36, lg: 48 };

type AvatarProps = { size?: keyof typeof PIXELS } & (
  | { photo: string }
  /** Initials, when there is no photo. */
  | { children: ReactNode }
);

/** A person. */
export function Avatar({ size = "md", ...props }: AvatarProps) {
  const className = cx("avatar", size !== "md" && `avatar--${size}`);
  if ("children" in props) return <span className={className}>{props.children}</span>;
  return (
    <img className={className} src={`/img/${props.photo}.webp`} alt="" width={PIXELS[size]} height={PIXELS[size]} />
  );
}

/** Overlapping avatars, with a count at the end if you give one. */
export const AvatarStack = ({ children }: { children: ReactNode }) => <span className="avatar-stack">{children}</span>;
