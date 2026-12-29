const L=require('../lib.cjs'),D=require('../docs.cjs');const {h,p,callout,shell,steps}=D;const {button,buttons,link,icon}=L;const c=t=>`<code class="inline-code">${t}</code>`;
// Commands follow prisma.io/docs, TypeScript quickstart, as read on 27 December 2026
const card=(k,i,t,x)=>link(k,`${L.tile(i,' icon-tile--sm')}<span class="doc-card__text"><span class="doc-card__title">${t}</span><span class="small">${x}</span></span>`,'doc-card');
module.exports={slug:'docs',docs:1,title:'Quick start | Prisma docs',desc:'From an empty folder to a running app with a Postgres database.',body:D.layout('docs','Quick start','From an empty folder to a running app with a Postgres database.',`
${h('Introduction')}
${p('Prisma gives TypeScript developers a schema-first way to work with data. The pieces work on their own and get better together.')}
<div class="doc-cards">${card('orm','tree-structure','Prisma ORM','Type-safe queries generated from your schema.')}${card('postgres','database','Prisma Postgres','Managed Postgres with pooling included.')}${card('compute','cpu','Prisma Compute','Hosting for long-lived TypeScript processes.')}${card('mcp','plugs-connected','MCP Server','Your databases, from your AI agent.')}</div>
${h('Before you start')}
${p(`You need Node.js 22.18 or newer. Node.js 24 is recommended. The npm that comes with it is enough.`)}
${h('Create your app')}
${steps([
['Scaffold the project',p('Choose PostgreSQL, and answer No to deploying right now.')+shell({npm:'npm create prisma@latest',pnpm:'pnpm create prisma@latest',yarn:'yarn create prisma@latest',bun:'bun create prisma@latest'})],
['Create a database',p('No account needed. The command prints a connection string and a claim URL.')+shell('npx create-db@latest')+callout('Keep your database','A temporary database is deleted after 72 hours. Open the claim URL before then to move it into your account.')],
['Connect your app',p('Paste the connection string into your environment file.')+L.codeblock('.env','DATABASE_URL="<the connection string create-db printed>"',{ic:'file-text'})],
['Set up the tables',p('This applies the starter schema to your new database.')+shell('npm run db:init')],
['Run it',p('Open the URL from the terminal. Sample users are added the first time the app reads the database.')+shell('npm run dev')]])}
${h('Common questions')}
${L.accordion([
['Do I need a Prisma account?','Not to try it. A temporary database works for 72 hours without one.'],
['Can I use my own Postgres?',`Yes. Put its connection string in ${c('DATABASE_URL')} and continue from the third step.`],
['How do I change the starter model?','Edit the generated schema in your project, then apply the change with the migration scripts that came with it.']],'docs-faq')}
${h('Learn more')}
<div class="doc-cards">${card('stack','stack','Use it with Next.js','Server Components, actions and route handlers.')}${card('examples','squares-four','Examples','Ready to run projects on GitHub.')}${card('system','palette','Design system','How this site is built.')}${card('support','lifebuoy','Support','Ask the community or the team.')}</div>`,{actions:buttons([button('Open in the real docs','https://www.prisma.io/docs',{v:'secondary',i:'arrow-up-right'})]),next:['system','Design system']})};
