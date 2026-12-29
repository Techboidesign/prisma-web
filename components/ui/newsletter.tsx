import { ActionButton } from "./action-button";
import { Input } from "./field";

/** One field and one button on a line. */
export function Newsletter({ action }: { action: string }) {
  return (
    <form className="form__inline" action={action}>
      <Input type="email" placeholder="you@company.com" aria-label="Email" required />
      <ActionButton type="submit">Subscribe</ActionButton>
    </form>
  );
}
