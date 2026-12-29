import { vars } from "@/lib/cx";
import { Button } from "../ui/button";
import { BrandIcon, Icon } from "../ui/icon";

/** A command that types itself, letter by letter. */
function Typed({ text, from }: { text: string; from: number }) {
  return (
    <span className="typed">
      {[...text].map((letter, i) =>
        letter === " " ? (
          " "
        ) : (
          <span className="typed__bit" style={vars({ i: from + i })} key={i}>
            {letter}
          </span>
        ),
      )}
      <span className="typed__caret" style={vars({ i: from + text.length })} />
    </span>
  );
}

/** Two ways to start, right under the headline of the homepage. */
export function Launch() {
  return (
    <div className="launch" data-live="" style={vars({ i: 3 })}>
      <div className="launch__way">
        <h2 className="launch__name">
          <BrandIcon name="Github" />
          Connect a GitHub repo
        </h2>
        <p className="small">Every push goes live.</p>
        <Button to="console" variant="secondary" icon={null}>
          Install Prisma on GitHub
        </Button>
      </div>
      <div className="launch__way">
        <h2 className="launch__name">
          <Icon name="robot" />
          Deploy with your agent
        </h2>
        <p className="small">One command for app and database.</p>
        <p className="launch__shell">
          <span className="visually-hidden">npx prisma deploy</span>
          <span aria-hidden="true">
            <span className="t-ok">$</span> <Typed text="npx prisma deploy" from={14} />
          </span>
        </p>
      </div>
    </div>
  );
}
