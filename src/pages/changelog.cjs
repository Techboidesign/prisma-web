const L=require('../lib.cjs'),F=require('../feed.cjs');
// Releases of 2026 on prisma.io/changelog. Titles, dates and products are the real ones, the texts are shortened
const C='Compute',P='Postgres',O='ORM',S='Studio';
const R=[
['2026-12-25','Prisma ORM 8 is generally available',[C,O],'Ready for production on PostgreSQL, published as 8.0.1 together with the Prisma CLI.'],
['2026-12-24','Run a WebSocket server on Prisma Compute',[C],'Sockets share the port of your HTTP API. The new guide has a full server in Bun.'],
['2026-12-18','Prisma Studio shows which database you’re connected to',[C,O,S],'The name of the database now sits above the schema picker.'],
['2026-12-11','Prisma Studio is back in the Prisma CLI',[C,P,S],'One command opens your database in the browser, whether or not you use Prisma ORM.'],
['2026-12-04','Embed Prisma Studio in your product with your own branding',[C,P,O,S],'Swap our branding for yours. The core package is plain Apache 2.0.'],
['2026-12-03','Restore a Prisma Postgres database as it was before a bad migration or delete',[P],'Point-in-time recovery on every plan, from 12 hours on Free to 30 days on Business.'],
['2026-11-04','Build and deploy a Prisma app from ChatGPT',[C,P,O],'The plugin writes the data layer, creates the database and deploys the app.'],
['2026-10-30','Custom domains now work on Prisma Compute preview branches',[C,O,P],'Give a preview or staging branch its own address, in the Console or from the CLI.'],
['2026-10-23','Run your Prisma Compute app locally in the background',[C,O,P],'Start it detached, and scripts and agents carry on once every service answers.'],
['2026-10-16','New paid Prisma plans renew on the day you upgraded',[C,P,O],'Your first invoice covers a full month, and the date stays yours.'],
['2026-10-09','Prisma ORM 8 asks before a migration drops your data',[O,C,P],'Removed or renamed? It asks, because a rename keeps the rows.'],
['2026-10-02','Give your coding agent its own Prisma credential',[C,O,P],'Pause or revoke it at any time without touching your own account.'],
['2026-08-28','Prisma Compute is now generally available',[C,P],'Run production apps next to your database. Free covers a million requests a month.'],
['2026-08-02','Expression and partial indexes in Prisma 8, and any GitHub repository on Compute',[C,P,O],'Write the indexes in your schema or in TypeScript, and import a repository to deploy it.'],
['2026-07-24','Store files with Object Store buckets and see your workspace at a glance',[C,O],'S3-compatible storage that lives next to your databases and apps.'],
['2026-07-17','Use Prisma 8 with Supabase and pin Prisma Compute preview branches',[C,P,O,S],'A Supabase project works from end to end, row-level security included.'],
['2026-07-09','Learn Prisma 8 from its expanded docs and use native PostgreSQL enums',[O],'New chapters on modelling, migrations and extensions, and enums read from the database.'],
['2026-07-03','Set up Prisma 8 with new guides and debug failed Prisma Compute builds',[C,P,O],'Guides for new and existing projects, on PostgreSQL and MongoDB.'],
['2026-06-24','Manage Prisma Compute apps through the API',[C,O],'Create apps, deploy them and read their logs without the dashboard.'],
['2026-06-19','Configure Prisma Compute in TypeScript and roll back bad deploys',[C,O,S],'One typed file describes the deploy, and every earlier version is one click away.'],
['2026-06-11','Deploy TypeScript apps next to Prisma Postgres: Compute is in Public Beta',[C,O],'Hosting right beside the database, with custom domains and database branches.'],
['2026-06-05','Debug slow queries from Prisma Studio and preview migrations in Prisma 8',[S,O],'Query Insights moved into Studio, next to the data you are looking at.'],
['2026-05-19','Upgrade Node.js without Buffer deprecation warnings from Prisma ORM',[O],'The old constructor is gone, and so is the warning in your logs.'],
['2026-05-15','Browse wide tables again in Prisma Studio on Safari',[S],'Horizontal scrolling is back.'],
['2026-04-27','Catch more database driver errors in Prisma ORM',[O],'Unknown driver errors arrive as P2039 instead of ending the process.'],
['2026-04-22','Set the query plan cache size in Prisma ORM',[O],'A new parameter, plus fixes for JSON equality and Cloudflare D1.'],
['2026-04-07','Prisma ORM v7.7.0: the new prisma bootstrap command',[O,P],'The whole Prisma Postgres setup in one interactive flow.'],
['2026-03-27','Prisma ORM v7.6.0: prisma postgres link and Studio dark mode',[O,P],'Connect a project to its database from the terminal.'],
['2026-03-11','Prisma ORM v7.5.0: nested transaction savepoints and Studio updates',[O],'An inner transaction can now roll back on its own.'],
['2026-02-27','Prisma ORM v7.4.2: bug fixes and quality improvements',[O],'Fixes in the client, the driver adapters and the schema engine.'],
['2026-02-19','Prisma ORM v7.4.1: bug fixes and quality improvements',[O],'Fixes in the client, the driver adapters and the schema language.'],
['2026-02-11','Prisma ORM v7.4.0: Prisma Client query caching and partial indexes',[O],'Repeated queries skip the compiler and answer sooner.'],
['2026-01-21','Prisma ORM v7.3.0: fast and small query compilers',[O],'Choose between the fastest build and the smallest one.']];
const months=[...new Set(R.map(r=>F.month(r[0])))];
module.exports={slug:'changelog',title:'Changelog | Prisma',desc:'New features, improvements and fixes across Prisma Compute, Postgres, ORM and Studio.',scripts:['field','filter'],body:`
<section class="section hero hero--glow">${L.field('grid')}
<div class="hero__body hero__body--start"><h1 class="display">Changelog</h1><p class="subtitle" style="--i:1">New features, improvements and fixes across Compute, Postgres, ORM and Studio. A new release most weeks.</p><p class="small" style="--i:2">Latest release <strong>${F.day(R[0][0])}</strong></p></div></section>
<section class="section section--flush" aria-label="Releases">${F.feed({search:'Search releases',groups:[['Product','product',F.options('All releases',[C,P,O,S],R.map(r=>r[2]))]]},`${months.map(m=>{const l=R.filter(r=>F.month(r[0])===m);return `<section class="feed__month" data-filter-section><h2 class="feed__title">${m}<span class="tag feed__badge"><span data-filter-count>${l.length}</span><span class="visually-hidden"> listed</span></span></h2><div class="feed__line">${l.map(([d,t,tags,p])=>F.item({iso:d,date:F.day(d).replace(/ 20\d\d$/,''),title:t,href:'https://www.prisma.io/changelog/'+d,text:p,tags,lit:d===R[0][0]})).join('')}</div></section>`}).join('')}
<p class="feed__more">${L.link('https://www.prisma.io/changelog',`Releases before 2026 ${L.icon('arrow-up-right')}`,'link')}</p>`)}</section>
${L.closing('Try the latest release','Everything on this page is ready to use today.',[L.button('Get started free','console'),L.button('Read the docs','docs',{v:'secondary',i:'book-open'})],'Free to get started, no credit card needed.')}`};
