// The posts of May 2026, one entry per page. Facts, numbers and commands come from prisma.io/blog; the text is a shorter version in our own words.
// Blocks: a string is a paragraph, h a heading, code a code block, sh a command, ul a list, table a table, note a callout, art the picture of the post
const h=t=>({h:t}),code=(file,src)=>({file,src}),sh=src=>({sh:src}),ul=(...l)=>({ul:l}),table=(head,...rows)=>({head,rows}),note=(t,p)=>({note:t,p}),c=t=>`<code class="inline-code">${t}</code>`;
const ART={art:1};
module.exports={
'postgres-bloom-index-the-overlooked-postgres-feature':['bloom-index','A table with many columns and unpredictable filters usually ends up with one index per column. Postgres has had a smaller answer since version 9.6.',[ART,
h('What a bloom filter is'),
'A bloom filter remembers which items it has seen without storing them. It is a row of bits that all start at zero. Adding an item switches a few of them on, and bits are never switched off again.',
'That makes the answers lopsided. “No” is always right. “Yes” means “probably”, because other items may have switched on the same bits.',
h('How the hashing works'),
'Each item goes through several hash functions, three in our example. Every result points to one position in the row of bits. Inserting sets those positions, and a lookup checks whether all of them are set.',
h('From filter to index'),
'A bloom index keeps one small signature per table row, built from all the columns you index. A query hashes the values it filters on, scans the signatures, and checks the matching rows in the table itself.',
code('cache.sql',`CREATE EXTENSION IF NOT EXISTS bloom;

CREATE INDEX cache_bloom_idx ON cache_entries
  USING bloom (
    tenant_id, user_id, endpoint,
    locale, region, api_version
  );`),
h('Compared with a stack of B-trees'),
'We filled a cache table with 10,000 rows and ran the same lookups twice: once with six B-trees, once with a single bloom index on the same six columns.',
table(['','Six B-trees','One bloom index'],['Size','2.5x','1x'],['Indexes updated per write','6','1'],['Lookups','Fastest','Slightly slower, rows are rechecked'],['Ranges and sorting','Yes','No']),
h('When to use it'),
ul('The table is wide, and people filter on any mix of its columns.','The filters ask for exact values.','Many B-trees cost too much space or slow down writes.'),
h('When to skip it'),
ul(`You filter on one or two known columns. A B-tree is better.`,`You need ranges, prefixes, sorting or ${c('LIKE')}.`,'The table is small enough to scan.'),
note('Available on Prisma Postgres','The extension is part of Postgres itself. One statement turns it on.')]],

'prisma-next-early-access-write-your-contract-prompt-your-agent-ship-your-app':['prisma-8-early-access','Prisma 8 is open for Early Access on Postgres and MongoDB. You describe your data once, and your agent takes care of the queries, migrations and upgrades that follow.',[ART,
h('Start with one command'),
'The command sets up a project and installs a set of skills, so your agent knows Prisma from the first prompt. You learn the framework by watching it work.',
sh('npm create prisma@latest'),
h('Write the contract'),
'The contract is the one place that says what your data looks like. Queries are checked against it, and autocomplete reads from it.',
code('contract.prisma',`model Book {
  id       String   @id @default(uuid())
  title    String
  author   String
  addedAt  DateTime @default(now())
}`),
h('Let the agent write the queries'),
'Ask for the books of last week in plain words. The agent writes the query, reads the type errors, and corrects itself until it compiles. The feedback is quick because it comes from the contract, not from production.',
h('Migrations follow from the change'),
'Change the contract and Prisma plans the way there. You get a migration in TypeScript that you can read and edit, and a list of the exact operations that will run.',
sh('prisma-next migrate --db "$DATABASE_URL"'),
'On Postgres everything runs in one transaction, so a failed step undoes the rest. On MongoDB every step is safe to run again.',
h('Branches that don’t collide'),
'Migration history works like git. When two branches start from the same point, the graph shows both paths, and an agent can move its own branch on top of the other.',
h('Try it'),
'Already have a project? Add Prisma 8 to it with one command.',
sh('npx prisma@latest orm init'),
note('Not for production yet','This is an early version. For production apps, Prisma 7 is the right choice today.')]],

'agentic-engineering-at-prisma':['agentic-engineering','Our agents write a lot of code. What makes that work is everything around it: a process, a role, and documentation that both people and agents can read.',[ART,
h('Engineering, not vibe coding'),
'An engineer is part of every stage. They define the project, choose the architecture, review what comes back, and check that it does the job. Engineers direct, agents execute, engineers validate.',
'Some issues that would have cost half a day are now closed in less than an hour.',
h('Drive: the process'),
'Drive has five stages, and most of them are available as skills that an agent can run.',
{steps:[['notepad','Plan'],['terminal-window','Execute'],['magnifying-glass','Review'],['rocket-launch','Ship'],['flag-checkered','Delivery review']]},
'There are no sprints, story points or velocity charts in it.',
h('The Maker: the role'),
'A Maker is a product engineer who owns an outcome, with many agents to help. Each one looks after a lane, a clear slice of the system. The product as a whole stays with the team.',
h('Ignite: the documentation'),
'Agents only know what they can read. Ignite is one repository with the knowledge that doesn’t belong to a single codebase, in four layers.',
table(['Layer','What it answers'],['Standards','How we build'],['Technology','What exists and how it works'],['Domain','What we are building and why'],['Plans','What we do next']),
`Build steps and the ${c('AGENTS.md')} file stay in the repository they describe. Changes to Ignite go through pull requests and reviews, like code.`,
h('Early results'),
ul('Milestones that took a week are now done in a day.','Tests are designed while planning, and every requirement has one.','More projects run at the same time than we finished in the two months before.')]],

'how-to-use-ai-safely-and-responsibly':['ai-safety','An assistant that can read your files and run commands has the same access as you do. These habits keep that useful without making it dangerous.',[
h('Give out small tokens'),
'A token gives an assistant everything its owner can do. Start with read-only access, use short-lived tokens for writing, and take them back when the task is done.',
table(['Service','Give','Avoid'],['GitHub',c('repo:read'),c('admin:org')],['Database','Read-only connection','Admin rights in production'],['Cloud','A narrow role',c('*:*')],['Issue tracker','Read and comment','Workspace admin']),
h('Keep secrets out of files'),
`Agents can read your ${c('.env')} file. Keep production credentials out of it, and let a secret manager hand them to the app when it starts.`,
sh('doppler run -- npm start'),
h('Put the agent in a sandbox'),
'By default an agent sees your whole disk, including SSH keys and cloud credentials. A sandbox limits it to the project.',
table(['Sandbox','Works on','Effort'],['Claude Code sandbox','macOS, Linux, WSL2','Low'],['Claude Code on the web','Any browser','Low'],['Docker','Everywhere','Medium']),
h('Allow commands one by one'),
'Long tasks are easier when some commands need no approval. Pick those by name, and never allow everything.',
table(['Fine to allow','Never allow'],[c('npm test'),c('rm *')],[c('git diff *'),c('git push *')],[c('eslint *'),c('curl *')]),
h('Check skills before you install them'),
'Skills and MCP servers are code from other people that runs with your rights. Look at the source, the permissions and the history, pin a version, and watch for names that are almost right.',
h('Expect hidden instructions'),
'A README, an issue or a comment can contain text that is meant for your agent, not for you. Don’t let it run commands it found in files you don’t trust, and turn off the network while it explores them.',
h('Read what it wrote'),
ul('Requests to addresses you don’t know','Encoded strings and code that runs other code','Packages that have nothing to do with the task'),
note('The short version','Treat generated code like code from a stranger: review it, scan it, and test it before it ships.')]],

'your-database-might-not-be-the-bottleneck':['not-the-bottleneck','A route takes 400 ms, so everyone looks for a missing index. Often the time is gone before the first query starts.',[
h('Two versions of one app'),
'We built the same Hono app twice, with the same routes, database and ORM. One of them felt clearly slower under load. The difference was only in the work around the queries.',
h('What the slow one does'),
'It takes every request apart, copies the pieces, and throws them away. This runs for every route, even for the health check.',
code('slow.ts',`app.use(async (c, next) => {
  const clonedRequest = {
    method: c.req.method,
    path: c.req.path,
    query: c.req.query(),
  };

  JSON.parse(JSON.stringify(clonedRequest));

  await next();
});`),
h('What the fast one does'),
'It reads what a route needs, once, in the route that needs it. Shared parsing sits in small helpers instead of middleware that runs for everything.',
code('fast.ts',`appRoutes.get("/app/static", (c) => {
  const view = c.req.query("view");
  const section = c.req.query("section");

  return c.json(getStaticData({ view, section }));
});`),
h('Why it stays hidden'),
'A dashboard that reads from several tables is slow for good reasons, so nobody looks further. Cheap routes are honest. A health check has no query to blame, so its time is what your app costs on every request.',
h('What to look for'),
ul('The same URL parsed more than once','Objects copied just in case','Data turned into JSON before the framework does it again','Middleware on routes that don’t use it','Logging that makes the request wait'),
h('The database still matters'),
'Missing indexes, huge joins and loading too much are real problems. If you need a count, don’t load every record. If you need five fields, don’t fetch the whole relation.',
note('Start with the cheapest route','If your health check is slow, no index will help. Look at the app first, then at Postgres.')]],

'prisma-next-roadmap-april-milestone':['april-milestone','April was about one goal: an extension API that people outside our team can build on. It is open now, and four extensions already use it.',[
h('The first four extensions'),
table(['Extension','What it adds'],['pgvector','Vector columns and similarity search'],['arktype-json','JSON columns with a checked shape'],['ParadeDB','Full-text search indexes'],['CipherStash','Encrypted data you can still search']),
'An extension can bring its own data types, query operations and migration steps. CipherStash was built by the CipherStash team.',
h('What else landed'),
'More than 2,000 commits went into the repository in April.',
ul('<strong>Migrations</strong> can be written in TypeScript, including steps that move data.','<strong>Contracts</strong> can be written in Prisma’s own language or in TypeScript, with the same result.','<strong>Transactions</strong> work on Postgres, also for the SQL query builder.','<strong>React Server Components</strong> share one connection pool and cache their queries.','<strong>MongoDB</strong> has typed queries, real migrations and an aggregation builder.','<strong>SQLite</strong> runs as a first proof that new databases can be added.'),
h('What did not make it'),
'Streaming subscriptions moved to May. They need more work on cancelling, cleaning up, and passing changes through middleware. Supabase support depends on them.',
h('Next: an easier start'),
'May is about the first hour with Prisma 8: setting up a project, updating the database, and error messages that say what to do.',
code('Terminal',`npx prisma@latest orm init
npx prisma@latest migration plan`),
note('Expect changes','The API still moves, and updates may break things. Prisma 7 stays the choice for production.')]],

'prisma-next-call-for-extension-authors':['extension-authors','The core of Prisma 8 is small on purpose. It doesn’t know what Postgres is. Everything about a database lives in an extension, and you can write one too.',[
h('Postgres is an extension'),
'The core understands contracts, plans and the life of a query. SQL, Postgres, vectors and typed JSON are all added from outside, through one public interface. Our team uses the same one as you.',
h('What an extension can contain'),
table(['Layer','Example'],['Contract','A new column type'],['Query','A new operator'],['Runtime','Turning stored values into JavaScript, and back'],['Migration','Steps that create an index']),
'Use one layer or all four. The result is a normal npm package that people add with one line.',
code('prisma.config.ts','extensions: [pgvector],'),
h('Three to copy from'),
ul('<strong>pgvector</strong> covers three layers: a vector column, two ways to compare vectors, and the conversion to numbers.','<strong>arktype-json</strong> connects a validation library, so JSON columns have a type.','<strong>ParadeDB</strong> starts with the contract only: search indexes with twelve tokenizers.'),
h('Ideas we would love to see'),
ul('PostGIS, trigram search or partitioning','JSON columns with zod or valibot','Tracing with Sentry or OpenTelemetry','A package with the rules of your own company'),
h('What you get from us'),
'If we would install it ourselves, we write about it on the blog, share it on our channels, and list it in the coming extensions directory.',
h('The fastest way to start'),
`Clone ${c('prisma/prisma')} and point your coding agent at it. The architecture docs and the three examples give it enough to set up a package from a description.`,
note('Show us what you make',`Share it in ${c('#prisma-next')} on our Discord.`)]],

'data-migrations-in-prisma-next':['data-migrations','Adding a required column to a full table takes more than a schema change. Somebody has to fill in the old rows. In Prisma 8, that step is part of the migration.',[
h('The two ways until now'),
ul('Write the update by hand in SQL. It is in the right place, but nothing checks it.','Write a separate script. It has types, but it lives outside the migration history and breaks when a column gets a new name.'),
h('One migration, three steps'),
`Say every user needs a display name. Add the column, fill the empty rows, then make it required. The middle step is a ${c('dataTransform')} with two parts.`,
{steps:[['plus','Add the column'],['arrows-clockwise','Fill old rows'],['lock-simple','Make it required']]},
ul(`${c('check')} finds out whether there is still something to do.`,`${c('run')} makes the change, with the same typed queries as in your app.`),
h('What the database runs'),
`The file compiles to ${c('ops.json')}, a plain list of operations. Each one has a test before, the change itself, and a test after. This is the middle step.`,
code('What happens',`-- before: is there a user without a name?
SELECT "id" FROM "user" WHERE "displayName" IS NULL LIMIT 1;

-- change
UPDATE "user" SET "displayName" = 'Anonymous'
  WHERE "displayName" IS NULL;

-- after: nobody is left
SELECT NOT EXISTS (
  SELECT 1 FROM "user" WHERE "displayName" IS NULL
);`),
h('Easy to review'),
'Both files are committed, so a reviewer sees the intent and the exact SQL. The runner reads only the list and never runs your TypeScript again. A typo in a column name doesn’t compile, for you or for your agent.',
h('Every migration knows its own schema'),
'A migration carries a snapshot of the contract before and after. An old one keeps working when the schema moves on, and the runner checks that the database matches both ends.',
h('MongoDB too'),
'The same step works for documents, for example to give every product a status where it is missing.',
sh('npx prisma@latest orm init')]],

'introducing-create-prisma':['create-prisma','A schema, scripts, a seed file, a connection string, a client and a first migration. That used to be your first half hour with Prisma. Now it is one command.',[
sh('npm create prisma@stable'),
h('Pick your framework'),
'Every framework wants the Prisma files somewhere else. The command knows where they go, with nine templates to choose from.',
{tags:['Next.js','Hono','Nuxt','SvelteKit','Astro','NestJS','Elysia','TanStack Start','Turborepo']},
'You can answer the questions one by one, or give all the answers at once.',
code('Terminal',`npm create prisma@stable -- --name my-api --template hono --provider postgresql
cd my-api
npm run dev`),
h('What you get'),
ul(`A schema with a small ${c('User')} model, and data to fill it`,`Scripts to generate, migrate and seed`,`A client that is ready to import, and an ${c('.env')} file`,'An example query, so the first page shows real data'),
h('It brings a database'),
'No Postgres at hand? The command can create a Prisma Postgres database, save the connection string, run the first migration and add the sample data.',
code('Terminal',`npm create prisma@stable -- \\
  --name my-app \\
  --template next \\
  --provider postgresql \\
  --prisma-postgres`),
note('Yours for 72 hours','The database is temporary until you claim it. Claim it, and it moves to your account.'),
h('Ready for your agent and editor'),
table(['Option','What it adds'],[c('--skills'),'Prisma skills for coding agents'],[c('--mcp'),'The Prisma MCP server'],[c('--extension'),'The Prisma extension for your editor'])]],

'you-dont-need-redis-postgres-already-has-pub-sub':['postgres-pub-sub','You want one part of your app to know when something happens in another. Before you add Redis for that, look at two commands your database already has.',[
h('What pub/sub means'),
'One part publishes an event, others subscribe to it. Someone signs up, and the welcome email and the dashboard react on their own, without holding up the signup.',
h('LISTEN and NOTIFY'),
`${c('LISTEN')} subscribes a connection to a channel. ${c('NOTIFY')} sends a message to everyone who listens. A channel is only a name.`,
{steps:[['broadcast','Publish'],['database','Postgres channel'],['bell-ringing','Everyone listening']]},
code('events.sql',`LISTEN app_events;

SELECT pg_notify('app_events', 'user.created');`),
h('Try it with Bun'),
`Make a project, add ${c('pg')}, and open two connections in one script. The first listens, the second sends. The message arrives right away.`,
code('Terminal',`mkdir postgres-pubsub-demo
cd postgres-pubsub-demo
bun init -y
bun add pg
bun add -d @types/pg`),
h('Where it fits'),
ul('Refresh a dashboard when data changes','Tell a worker that there are new rows','Clear a cache in memory','Try out events before you run another service'),
h('Where it doesn’t'),
'Messages are not saved. If nobody listens, they are gone. So it is no replacement for a job queue, for retries, or for a history of events.',
note('For work you can’t lose','Write the event to a table first and send only its id. The worker reads the row, and nothing is lost if it was asleep.')]]
};
