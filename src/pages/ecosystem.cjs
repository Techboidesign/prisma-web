const L=require('../lib.cjs'),F=require('../feed.cjs');const {icon,brand,svg,button}=L;
// Packages listed on prisma.io/ecosystem: name, what it does (shortened), GitHub, npm name when it differs (0: not on npm)
const G='Generators',M='Middleware',T='Tools';
const PK=[
[G,'prisma-zod-generator','Zod schemas for every model.','omar-dulaimi/prisma-zod-generator'],
[G,'prisma-erd-generator','An entity relationship diagram of your schema.','keonik/prisma-erd-generator'],
[G,'prisma-dbml-generator','Your schema as DBML, ready to visualise.','notiz-dev/prisma-dbml-generator'],
[G,'prisma-docs-generator','An API reference made for your own schema.','pantharshit00/prisma-docs-generator'],
[G,'prisma-json-schema-generator','Your schema as JSON Schema.','valentinpalkovic/prisma-json-schema-generator'],
[G,'typegraphql-prisma','TypeGraphQL resolvers for every model.','MichalLytek/typegraphql-prisma'],
[G,'prisma-typegraphql-types-generator','TypeGraphQL classes you can edit and keep.','YassinEldeeb/prisma-tgql-types-gen'],
[G,'prisma-nestjs-graphql','Object types and inputs for NestJS GraphQL.','unlight/nestjs-graphql-prisma'],
[G,'prisma-appsync','A GraphQL API on AWS AppSync.','maoosi/prisma-appsync'],
[G,'prisma-generator-nestjs-dto','DTO and entity classes for NestJS.','vegardit/prisma-generator-nestjs-dto','@vegardit/prisma-generator-nestjs-dto'],
[G,'prisma-class-generator','Classes for DTOs, Swagger and TypeGraphQL.','kimjbstar/prisma-class-generator'],
[G,'prisma-joi-generator','Joi schemas for every model.','omar-dulaimi/prisma-joi-generator'],
[G,'prisma-yup-generator','Yup schemas for every model.','omar-dulaimi/prisma-yup-generator'],
[G,'prisma-valibot-generator','Small, tree-shakeable Valibot validators.','omar-dulaimi/prisma-valibot-generator'],
[G,'zod-prisma-gen','A simple way to Zod schemas.','enemyrr/zod-prisma-gen'],
[G,'prisma-class-validator-generator','Models with class-validator rules in place.','omar-dulaimi/prisma-class-validator-generator'],
[G,'prisma-trpc-generator','Working tRPC routers from your models.','omar-dulaimi/prisma-trpc-generator'],
[G,'prisma-trpc-shield-generator','A tRPC shield for your routers.','omar-dulaimi/prisma-trpc-shield-generator'],
[G,'prisma-json-server-generator','A JSON file you can run with json-server.','omar-dulaimi/prisma-json-server-generator'],
[G,'prisma-mongo-json-schema-generator','JSON Schema the way MongoDB accepts it.','joindeed/prisma-mongo-json-schema-generator'],
[G,'idb-client-generator','The Prisma API for IndexedDB in the browser.','prisma-idb/idb-client-generator','@prisma-idb/idb-client-generator'],
[G,'prisma-util','Split a schema over files, inherit and relate.','DavidHancu/prisma-util'],
[G,'create-prisma-generator','A starting point for your own generator.','YassinEldeeb/create-prisma-generator'],
[M,'prisma-redis-middleware','Caches queries in Redis, or in memory.','Asjas/prisma-redis-middleware'],
[M,'prisma-cache-middleware','Fewer queries, with a Redis cache in front.','rouzbehsbz/prisma-cache-middleware'],
[M,'prisma-auth','Access rules on the level of the model.','joindeed/prisma-auth','@joindeed/prisma-auth'],
[M,'prisma-slug','Slugs made from the fields you choose.','tubbo/prisma-slug'],
[M,'prisma-query-formatter','Readable queries with their values filled in.','s1owjke/prisma-query-formatter'],
[T,'zod-prisma','Zod schemas from your models.','CarterGrimmeisen/zod-prisma'],
[T,'pothos','GraphQL objects from models, without n+1 queries.','hayes/pothos',0],
[T,'adonis-prisma','Client and auth providers for AdonisJS.','wahyubucil/adonis-prisma','@wahyubucil/adonis-prisma'],
[T,'prisma-event-dispatcher','Events for the models and actions you pick.','AvantaR/prisma-event-dispatcher'],
[T,'react-admin','Admins and dashboards with little code.','marmelab/react-admin','react-admin'],
[T,'bun-mock-prisma','A type-safe mock of the client for Bun tests.','tkoehlerlg/bun-mock-prisma'],
[T,'prisma-rls','Row-level security in the client, for any database.','s1owjke/prisma-rls'],
[T,'prisma-admin','An admin panel for your models, for any framework.','gzebrowski/prisma-admin',0],
[T,'eav-to-prisma','Turns an EAV database into a clean schema.','dee-wan-cms/eav-to-prisma'],
[T,'prisma-qb','Sorting, searching and filtering without the code.',0],
[T,'prisma-sql','Faster reads through postgres.js or better-sqlite3.',0]];
const ICON={[G]:'code',[M]:'funnel',[T]:'wrench'};
const out=(u,i,t,n)=>`<a class="package__link" href="${u}" target="_blank" rel="noopener" aria-label="${n} on ${t}">${brand(i)}${t}</a>`;
const pk=([g,n,t,gh,npm])=>`<article class="package" data-tags="${F.kebab(g)}"><h3 class="package__name">${L.icon(ICON[g])}${n}</h3><p class="small">${t}</p><p class="package__links">${npm===0?'':out('https://www.npmjs.com/package/'+(npm||n),'Npm','npm',n)}${gh?out('https://github.com/'+gh,'Github','GitHub',n):''}</p></article>`;
// One schema on the left, everything the community makes from it on the right
const OUT=['Zod schemas','GraphQL API','ER diagram','tRPC routers','API docs'];
const art=svg(500,330,`<defs><linearGradient id="eco-in"><stop class="cap__to" offset="0"/><stop class="cap__from" offset="1"/></linearGradient></defs>${OUT.map((t,i)=>{const y=33+i*66;return `<path class="illo__line wipe-line" pathLength="1" style="--i:${3+i}" d="M150 165C240 165 230 ${y} 330 ${y}"/><path class="illo__line illo__line--dash flow" d="M150 165C240 165 230 ${y} 330 ${y}"/><g class="pop" style="--i:${6+i}"><rect class="illo__box" x="330" y="${y-18}" width="150" height="36" rx="6"/><text class="illo__text eco__text" x="405" y="${y+5}">${t}</text></g>`}).join('')}<g class="pop" style="--i:1"><rect class="illo__box illo__box--lit" x="10" y="141" width="150" height="48" rx="8"/><text class="illo__text illo__text--lit eco__text" x="85" y="170">schema.prisma</text></g>`,'eco','One schema that turns into Zod schemas, a GraphQL API, a diagram, tRPC routers and docs');
module.exports={parts:{sample:PK.slice(0,2).map(pk).join('')},slug:'ecosystem',title:'Ecosystem | Prisma',desc:'Generators, middleware and tools made by the Prisma community.',scripts:['field','filter'],body:`
<section class="section hero hero--glow hero--split">${L.field('dots')}
<div class="split__text hero__body hero__body--start"><h1 class="display">Made by the community, for your schema</h1><p class="subtitle" style="--i:1">${PK.length} generators, middleware and tools that build on Prisma ORM.</p>${L.buttons([button('Submit your package','https://pris.ly/submit-your-package',{lg:1,i:'arrow-up-right'}),button('Browse packages','#packages',{lg:1,v:'secondary',i:'arrow-down'})],'" style="--i:2')}</div><div class="split__media" data-live>${art}</div></section>
<section class="section section--flush" id="packages" aria-label="Packages">${F.feed({search:'Search packages',groups:[['Kind','kind',F.options('All packages',[G,M,T],PK.map(p=>[p[0]]))]]},[[G,'Turn your schema into something else'],[M,'Work between your app and your database'],[T,'Everything around it']].map(([g,t])=>`<section data-filter-section><h2 class="feed__title">${g}<span class="feed__note">${t}</span></h2><div class="packages">${PK.filter(p=>p[0]===g).map(pk).join('')}</div></section>`).join(''))}</section>
${L.cta('Need support for Prisma ORM?','Your team builds the product, and the people who make the ORM help with the rest.',button('Discover enterprise support','enterprise',{i:'arrow-up-right'}))}
${L.closing('Built something with Prisma?','Add your package to this page, so other teams can find it.',[button('Submit your package','https://pris.ly/submit-your-package',{i:'arrow-up-right'}),button('Read the docs','docs',{v:'secondary',i:'book-open'})],'Open to every package that works with Prisma.')}`};
