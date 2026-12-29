const L=require('../lib.cjs'),F=require('../feed.cjs'),D=require('../docs.cjs'),BODY=require('../posts.cjs');const {icon,svg,glyph}=L;
// Posts of May 2026 on prisma.io/blog. Titles, dates and authors are the real ones, the summaries are shortened
const POSTS=[
['2026-05-28','postgres-bloom-index-the-overlooked-postgres-feature','Bloom Filters in Postgres: The Index Type Most Developers Overlook','One bloom index can replace a stack of B-trees on a wide table. The concept, the extension, and a benchmark to run yourself.',['Prisma Postgres'],['ankur']],
['2026-05-22','prisma-next-early-access-write-your-contract-prompt-your-agent-ship-your-app','Prisma 8 Early Access: Write Your Contract, Prompt Your Agent, Ship Your App','Describe your data layer as a contract. Migrations, type-safe queries and upgrades follow from it, so your agent can take them over.',['ORM'],['ankur','will']],
['2026-05-20','agentic-engineering-at-prisma','Agentic Engineering at Prisma','The process, the roles and the documentation that let our agents work across many repositories.',['AI'],['tyler']],
['2026-05-19','how-to-use-ai-safely-and-responsibly','How to Use AI Safely and Responsibly','Token scopes, secrets, sandboxes, prompt injection, and how to review code an assistant wrote.',['AI'],['luiz','matthias']],
['2026-05-12','your-database-might-not-be-the-bottleneck','Your Database Might Not Be the Bottleneck','Slow APIs often lose their time before Postgres is involved: in parsing, middleware and repeated work on objects.',[],['mike']],
['2026-05-11','prisma-next-roadmap-april-milestone','Prisma 8: April Milestone Complete, the Extension API Is Open','The first four extensions shipped: pgvector, arktype-json, ParadeDB and CipherStash. Outside authors can start too.',['ORM'],['will']],
['2026-05-07','prisma-next-call-for-extension-authors','Prisma 8: A Call for Extension Authors','The core knows nothing about specific databases. Postgres and vector search are extensions, on the same API that is open to you.',['ORM'],['will','ankur']],
['2026-05-06','data-migrations-in-prisma-next','Data Migrations in Prisma 8','Backfill columns and move data in TypeScript, next to the schema change that needs it.',['ORM'],['will','ankur']],
['2026-05-06','introducing-create-prisma','Introducing Create-Prisma: Start a Prisma App With One Command','A new CLI that sets up an app with a starter schema, seed data and scripts, and Prisma Postgres if you want it.',['ORM'],['aman']],
['2026-05-04','you-dont-need-redis-postgres-already-has-pub-sub','You Don’t Need Redis, Postgres Already Has Pub/Sub','LISTEN and NOTIFY are built in. Make a small real-time app with Bun, pg and Prisma Postgres.',['Education'],['ankur']]];
const WHO={ankur:'Ankur Datta',will:'Will Madden',tyler:'Tyler Hogarth',luiz:'Luiz Martins',matthias:'Matthias Oertel',mike:'Mike Hartington',aman:'Aman Varshney'};
const by=l=>`<span class="byline"><span class="avatar-stack">${l.map(k=>`<img class="avatar avatar--sm" src="assets/img/author-${k}.webp" alt="" width="28" height="28" loading="lazy">`).join('')}</span>${l.map(k=>WHO[k]).join(', ')}</span>`;
const url=s=>`blog-${BODY[s][0]}.html`;
const text=(x,y,t,i,c='',a='middle')=>`<text class="illo__text ${c} pop" style="--i:${i};text-anchor:${a}" x="${x}" y="${y}">${t}</text>`;
const line=(d,i,c='')=>`<path class="illo__line wipe-line ${c}" pathLength="1" style="--i:${i}" d="${d}"/>`;
const box=(x,y,w,t,i,lit)=>`<g class="pop" style="--i:${i}"><rect class="illo__box${lit?' illo__box--lit':''}" x="${x}" y="${y}" width="${w}" height="30" rx="6"/><text class="illo__text${lit?' illo__text--lit':''}" x="${x+w/2}" y="${y+19}">${t}</text></g>`;
// One picture per story: the contract and what follows from it, one agent for many repositories, one index for many columns
const contract=svg(520,260,`${box(36,115,150,'contract.prisma',1,1)}${[[54,'Migrations'],[115,'Type-safe queries'],[176,'Upgrades']].map(([y,t],i)=>line(`M186 130C250 130 250 ${y+15} 314 ${y+15}`,3+i*2)+box(314,y,150,t,5+i*2)).join('')}`,'','A contract that leads to migrations, type-safe queries and upgrades');
const agents=svg(400,200,`${[[70,'prisma'],[200,'studio'],[330,'docs']].map(([x,t],i)=>line(`M200 74C200 110 ${x} 100 ${x} 140`,3+i)+box(x-46,140,92,t,5+i*2)).join('')}<g class="pop" style="--i:1"><circle class="token" cx="200" cy="50" r="27"/>${glyph('robot',185,35,30,'token__icon')}</g>`,'','One agent that works in three repositories');
const BITS=[1,0,0,1,0,1,0,0,1,0,1,0];
const bloom=svg(400,200,`${[[92,'status'],[200,'city'],[308,'plan']].map(([x,t],i)=>box(x-42,26,84,t,1+i)+[0,1].map(k=>{const at=[[0,5],[3,8],[5,10]][i][k];return line(`M${x} 56C${x} 100 ${53+at*27} 96 ${53+at*27} 136`,4+i*2+k)}).join('')).join('')}${BITS.map((b,i)=>`<rect class="illo__box${b?' illo__box--lit':''} pop" style="--i:${b?9+i:1}" x="${42+i*27}" y="137" width="22" height="22" rx="4"/>`).join('')}${text(200,184,'one index, any mix of filters',20,'illo__text--lit')}`,'','Three columns that set bits in one bloom index');
const ART={'prisma-next-early-access-write-your-contract-prompt-your-agent-ship-your-app':contract,'agentic-engineering-at-prisma':agents,'postgres-bloom-index-the-overlooked-postgres-feature':bloom};
const lead=Object.keys(ART).map(s=>POSTS.find(p=>p[1]===s));
const top=([d,s,t,p,tags,w],i)=>`<article class="lead${i?'':' lead--wide'}" data-tags="${tags.map(F.kebab).join(' ')}"><div class="lead__art" data-live>${ART[s]}</div><div class="lead__body"><p class="lead__meta"><span class="tag">${tags[0]}</span><time datetime="${d}">${F.day(d)}</time></p><h3 class="heading${i?'':' heading--lg'}"><a class="feed__link" href="${url(s)}">${t}</a></h3>${i?'':`<p class="copy">${p}</p>`}${by(w)}</div></article>`;
const rest=POSTS.filter(p=>!ART[p[1]]);
const blog={slug:'blog',title:'Blog | Prisma',desc:'How we build Prisma, what we ship, and how to get more out of your database.',scripts:['field','filter'],body:`
<section class="section hero hero--glow">${L.field('grid')}
<div class="hero__body hero__body--start"><h1 class="display">Blog</h1><p class="subtitle" style="--i:1">How we build Prisma, what we ship, and how to get more out of your database.</p><p class="small" style="--i:2">Latest post <strong>${F.day(POSTS[0][0])}</strong></p></div></section>
<section class="section section--flush" aria-label="Posts">${F.feed({search:'Search the blog',groups:[['Topic','topic',F.options('All posts',['ORM','AI','Education','Prisma Postgres'],POSTS.map(p=>p[4]))]]},`
<section data-filter-section><h2 class="feed__title">Featured</h2><div class="leads">${lead.map(top).join('')}</div></section>
<section data-filter-section><h2 class="feed__title">More from May 2026</h2>${rest.map(([d,s,t,p,tags,w])=>F.item({iso:d,date:F.day(d),title:t,href:url(s),text:p,tags,foot:by(w)})).join('')}</section>`)}</section>
${L.closing('Build what you just read','Spin up a Postgres database and try it in minutes.',[L.button('Create your first database','console'),L.button('Read the docs','docs',{v:'secondary',i:'book-open'})],'Free to get started, no credit card needed.')}`};
// The page of one post, built from the blocks in src/posts.cjs
const table=(head,rows)=>`<div class="table-wrap" tabindex="0"><table class="table"><thead class="table__head"><tr>${head.map(x=>x?`<th class="table__cell" scope="col">${x}</th>`:'<td class="table__cell"></td>').join('')}</tr></thead><tbody>${rows.map(r=>`<tr class="table__row">${r.map((x,i)=>i?`<td class="table__cell">${x}</td>`:`<th class="table__cell table__cell--name" scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const block=(b,s)=>typeof b==='string'?`<p>${b}</p>`
:b.h?`<h2 class="heading heading--lg" id="${F.kebab(b.h)}">${b.h}</h2>`
:b.art?`<div class="article__art" data-live>${ART[s]}</div>`
:b.sh?D.shell(b.sh)
:b.src?L.codeblock(b.file,b.src,{ic:b.file==='Terminal'?'terminal-window':'file-code'})
:b.ul?`<ul class="article__list">${b.ul.map(t=>`<li>${t}</li>`).join('')}</ul>`
:b.head?table(b.head,b.rows)
:b.steps?`<ol class="article__steps" data-live>${b.steps.map(([ic,t],i)=>`<li class="article__step pop" style="--i:${i*2}">${L.tile(ic)}<span>${t}</span></li>`).join('')}</ol>`
:b.tags?`<p class="tag-row">${b.tags.map(t=>`<span class="tag tag--neutral">${t}</span>`).join('')}</p>`
:D.callout(b.note,b.p);
const post=([d,s,t,p,tags,w])=>{const [short,intro,body]=BODY[s],heads=body.filter(b=>b.h).map(b=>b.h);return {slug:'blog-'+short,title:`${t} | Prisma blog`,desc:p,scripts:['field'],body:`
<section class="section hero hero--glow">${L.field('grid')}
<div class="hero__body"><nav aria-label="Breadcrumb"><ol class="breadcrumb"><li class="breadcrumb__item"><a class="breadcrumb__link" href="blog.html">Blog</a></li><li class="breadcrumb__item"><a class="breadcrumb__link" href="${url(s)}" aria-current="page">${tags[0]||'Performance'}</a></li></ol></nav>
<h1 class="display display--story" style="--i:1">${t}</h1><p class="byline" style="--i:2">${by(w).replace(/^<span class="byline">|<\/span>$/g,'')}<span aria-hidden="true">|</span><time datetime="${d}">${F.day(d)}</time></p></div></section>
<section class="section section--flush" aria-label="Post"><div class="article">
<aside class="article__side"><nav class="toc toc--article" aria-label="On this page"><ul class="toc__list">${heads.map(x=>`<li><a class="toc__link" href="#${F.kebab(x)}">${x}</a></li>`).join('')}</ul></nav></aside>
<div class="article__text"><p class="article__intro">${intro}</p>
${body.map(b=>block(b,s)).join('\n')}
</div></div></section>
${L.section(`<div class="leads">${lead.filter(x=>x[1]!==s).slice(0,2).map(x=>top(x,1)).join('')}</div>`,{cls:'section--flush',head:'<h2 class="title">Keep reading</h2>'})}
${L.closing('Build what you just read','Spin up a Postgres database and try it in minutes.',[L.button('Create your first database','console'),L.button('More posts','blog.html',{v:'secondary',i:'arrow-left'})],'Free to get started, no credit card needed.')}`}};
module.exports=[blog,...POSTS.map(post)];
