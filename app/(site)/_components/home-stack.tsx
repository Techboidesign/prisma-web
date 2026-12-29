import { ComputeMachine } from "@/components/illustrations/compute-machine";
import { DatabaseTrio } from "@/components/illustrations/postgres";
import { Duel } from "@/components/sections/duel";
import { StackJoint, StackProduct } from "@/components/sections/stack";
import { LogoWall } from "@/components/ui/logo-wall";
import { Section } from "@/components/ui/section";

export function HomeStack() {
  return (
    <Section
      id="stack"
      className="home-stack"
      center
      topic="The stack"
      head={
        <>
          <h2 className="title">The TypeScript stack, integrated by design</h2>
          <p className="copy">
            ORM, database and hosting that work together, so your agent can build, deploy and iterate without
            coordinating between vendors.
          </p>
        </>
      }
    >
      <div className="stack">
        <div className="stack__beam" aria-hidden="true">
          <div className="stack__light" />
        </div>
        <StackProduct
          id="orm"
          tag="Type-safe data layer"
          icon="tree-structure"
          title="Prisma ORM"
          text="One schema, written in TypeScript terms. It is the contract your whole stack and your agent are built around."
          points={[
            "A small, dense schema that fits in your agent’s context",
            "Errors structured for agents as well as people",
            "Works with your favorite databases and frameworks",
            "Free and open source, trusted by 500K+ developers",
          ]}
          className="stack__art--wall"
        >
          <LogoWall />
        </StackProduct>
        <StackJoint file="contract.prisma" text="The shared contract across your stack" />
        <StackProduct
          id="postgres"
          tag="Managed database"
          icon="database"
          title="Prisma Postgres"
          text="Standard Postgres, already wired to your schema and running next to your app."
          points={[
            "Boots in single-digit milliseconds, on bare metal",
            "A preview database for every feature branch",
            "Pay per operation, with spend limits",
            "Works with any ORM, not only ours",
          ]}
        >
          <DatabaseTrio
            logo={128}
            steps={[
              ["Branch", "checkout"],
              ["Staging", "staging"],
              ["Production", "main"],
            ]}
          />
        </StackProduct>
        <StackJoint file="prisma.config.ts" text="One config, both products" />
        <StackProduct
          id="compute"
          tag="App hosting"
          icon="cpu"
          title="Prisma Compute"
          text="TypeScript hosting in the same region as your database, for APIs, jobs and AI agents."
          points={[
            "No cold starts and no execution timeouts",
            "Single-digit millisecond queries to Prisma Postgres",
            "WebSocket servers and streaming responses",
            "A preview URL for every version you deploy",
          ]}
          className="panel--machine"
          press
        >
          <ComputeMachine />
          <button className="machine__press" type="button" aria-label="Close the machine and open it again" />
        </StackProduct>
        <StackJoint
          file="npx prisma deploy"
          icon="terminal-window"
          text="One command to run, not two vendors to wire"
        />
        <Duel className="reveal" />
      </div>
    </Section>
  );
}
