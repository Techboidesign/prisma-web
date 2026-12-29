const L=require('../lib.cjs'),F=require('../feed.cjs'),P=require('../parts.cjs');const {icon,button}=L,{k}=P;
const B='https://www.prisma.io/blog/';
// Stories on prisma.io/customers: company, what stands out, title, summary (shortened), post
const S=[
['Bucket','8 people, one schema','rocket-launch','How Bucket uses Prisma ORM to make shipping feature releases faster','A small team keeps complex relations simple, and spends its time on features.','customer-bucket.html'],
['Amplication','Open source','git-branch','How Prisma helps Amplication revolutionize backend development','Generates Node.js applications, so developers skip the repetitive part.','amplication-customer-story-nmlkBNlLlxnN'],
['Formbricks','Room for growth','chart-line-up','Formbricks and Prisma Accelerate: solving scalability together','An open-source survey platform that stays fast while its audience grows.','formbricks-and-prisma-accelerate-solving-scalability-together'],
['Solin','2.5M queries a day','lightning','How Solin uses Accelerate to serve 2.5M database queries per day','A connection pool and a global cache take the pressure off the database.','how-solin-uses-prisma-accelerate-to-serve-2-5m-database-queries-per'],
['Elsevier','A new way to publish','book-open','How Elsevier piloted an innovative publication process with Prisma','A leader in scientific publishing modernises how papers come out.','elsevier-customer-story-SsAASKagMHtN'],
['Tryg','Billions of records','database','How Tryg has leveraged Prisma to democratize data','One data platform, without setting up environments by hand.','tryg-customer-story-pdmdrRhTupvd'],
['Panther','Payroll in one click','globe','How Panther champions talent over geography with Prisma','Pays remote teams around the world, compliance included.','panther-customer-story-pdmdrrhtupsl'],
['Rapha','One API for every app','device-mobile','How Prisma helps Rapha manage their mobile application data','Consistent data for cyclists, across teams and platforms.','helping-rapha-access-data-across-platforms-n3jfhtyu6rgn'],
['Grover','Many teams, one tool','users-three','How Grover moves faster with Prisma','Tech by subscription. Several teams adopted Prisma and sped up.','grover-customer-success-story-nxkWGcGNuvFd'],
['Invisible','From Sequelize to Prisma','arrows-left-right','How migrating from Sequelize to Prisma allowed Invisible to scale','A stack that keeps up with a growing company.','how-migrating-from-Sequelize-to-Prisma-allowed-Invisible-to-scale-i4pz2mwu6q'],
['Pearly','A very small team','heartbeat','How Prisma allowed Pearly to scale quickly with an ultra-lean team','Care plans for dentists, built by a handful of people.','pearly-plan-customer-success-pdmdrRhTupve'],
['Poppy','1.5M rides','car','How Poppy uses Prisma Client to ship confidently','Shared rides of every kind, in one app that ships often.','poppy-customer-success-story-swnWQcGRRvpd'],
['iopool','Under 6 months','clock','How iopool refactored their app in less than 6 months with Prisma','From an architecture that slowed them down to Lambda and PostgreSQL.','iopool-customer-success-story-uLsCWvaqzXoa']];
const story=([n,fact,ic,t,p,u],i)=>{const own=/\.html$/.test(u);return `<article class="story reveal${i?'':' story--lead'}"><div class="story__stage">${F.logo(n,i?.42:.62)}<p class="story__fact">${icon(ic)}${fact}</p></div><div class="story__body"><h${i?3:2} class="heading${i?'':' heading--lg'}"><a class="feed__link" href="${own?u:B+u}"${own?'':' target="_blank" rel="noopener"'}>${t}</a></h${i?3:2}><p class="${i?'small':'copy'}">${p}</p><p class="story__more">Read the story ${icon(own?'arrow-right':'arrow-up-right')}</p></div></article>`};
const customers={slug:'customers',title:'Customer stories | Prisma',desc:'How engineering teams use Prisma in production to ship faster.',scripts:['field'],body:`
<section class="section hero hero--glow">${L.field('streaks')}
<div class="hero__body"><p class="eyebrow">${icon('users-three')}Customer stories</p><h1 class="display" style="--i:1">Teams ship faster on Prisma</h1><p class="subtitle" style="--i:2">How engineering teams run Prisma in production, simplify their database work, and scale without slowing down.</p></div></section>
<section class="section section--flush"><h2 class="visually-hidden">All stories</h2><div class="stories">${S.map(story).join('')}</div></section>
${L.section(L.quotes(require('../quotes.cjs').home),{center:1,head:'<h2 class="title">What teams say about Prisma</h2>'})}
${L.closing('Write the next story','Start with the free ORM, and add the rest of the platform when you need it.',[button('Get started free','console'),button('See pricing','pricing',{v:'secondary',i:'tag'})],'Trusted by more than 500K developers.')}`};

// The page of one story. The text is a shortened version of the post on prisma.io/blog
const PARTS=[['about','The company'],['challenge','The challenge'],['why','Why Prisma'],['change','What changed'],['next','What comes next']];
const schema=P.live(P.frame('schema.prisma',P.lines([`${k('model')} User {`,`  id        String         ${k('@id','fn')}`,`  accounts  OAuthAccount[]`,`}`,``,`${k('+ model OAuthAccount {','ok')}`,`${k('+   id        String  @id','ok')}`,`${k('+   provider  String','ok')}`,`${k('+   user      User    @relation(fields: [userId], references: [id])','ok')}`,`${k('+   userId    String','ok')}`,`${k('+ }','ok')}`]),{ic:'file-code',meta:'1 migration'}));
const gain=(ic,t,p)=>`<li class="benefits__item">${L.tile(ic)}<div><h3 class="heading heading--sm">${t}</h3><p class="small">${p}</p></div></li>`;
const bucket={slug:'customer-bucket',title:'Bucket | Customer stories | Prisma',desc:'How a team of eight ships features faster with Prisma ORM.',scripts:['field'],body:`
<section class="section hero hero--glow">${L.field('streaks')}
<div class="hero__body"><nav aria-label="Breadcrumb"><ol class="breadcrumb"><li class="breadcrumb__item"><a class="breadcrumb__link" href="customers.html">Customers</a></li><li class="breadcrumb__item"><a class="breadcrumb__link" href="customer-bucket.html" aria-current="page">Bucket</a></li></ol></nav>
<h1 class="display display--story" style="--i:1">How Bucket uses Prisma ORM to make shipping feature releases faster</h1><p class="byline" style="--i:2"><img class="avatar avatar--sm" src="assets/img/author-aidan.webp" alt="" width="28" height="28">Aidan McAlister<span aria-hidden="true">|</span><time datetime="2025-06-18">18 Jun 2025</time></p>
<div class="lockup" style="--i:3">${F.logo('Bucket',.62)}<span class="lockup__line" aria-hidden="true"></span><span class="lockup__prisma" role="img" aria-label="Prisma">${require('../chrome.cjs').logo}</span></div></div></section>
<section class="section section--flush" aria-label="Story"><div class="article">
<aside class="article__side"><dl class="article__facts">${[['Product','Feature management'],['Founded in','Copenhagen'],['Team','8 people'],['Stack','Node.js, PostgreSQL'],['Uses','<a class="link" href="orm.html">Prisma ORM</a>']].map(([a,b])=>`<div class="article__fact"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><nav class="toc toc--article" aria-label="On this page"><ul class="toc__list">${PARTS.map(([id,t])=>`<li><a class="toc__link" href="#${id}">${t}</a></li>`).join('')}</ul></nav></aside>
<div class="article__text">
<p class="article__intro">Eight people, a fast-growing product and a database with many relations. Bucket needed a way to move quickly without giving up quality.</p>
<h2 class="heading heading--lg" id="about">The company</h2><p>${L.link('https://bucket.co','Bucket','link')} is feature management for product teams. It brings feature flags, user feedback and adoption numbers together, so a team can see how a feature does and improve it sooner.</p>
<h2 class="heading heading--lg" id="challenge">The challenge</h2><p>Relational data was the hard part. The team wanted queries across many tables that are easy to write, stay type-safe, and don’t hold up a release.</p>
<h2 class="heading heading--lg" id="why">Why Prisma</h2><p>Bucket’s Node.js services talk to PostgreSQL on Google Cloud. With Prisma ORM, the client is generated from the schema, types are always right, and migrations come with it.</p>
<figure class="pull"><blockquote class="pull__text">Prisma makes database management incredibly easy.</blockquote><figcaption class="byline"><span class="avatar avatar--sm" aria-hidden="true">RC</span>Ron Cohen, Co-founder &amp; CTO at Bucket</figcaption></figure>
<p>OAuth is a good example. It needed several new tables. The team described them in the schema, ran one migration, and was done.</p>
<figure class="article__figure">${schema}<figcaption class="note">An example of such a change, not Bucket’s own code.</figcaption></figure>
<h2 class="heading heading--lg" id="change">What changed</h2><ul class="benefits benefits--stack">${gain('rocket-launch','Faster development','New database structures are quick to try, because nobody adjusts tables by hand.')}${gain('tree-structure','Simpler relations','<code class="inline-code">include</code> and <code class="inline-code">select</code> cover the complex queries, with types all the way.')}${gain('users-three','One shared picture','Everyone reads the same schema, so there are fewer mistakes and less confusion.')}</ul>
<h2 class="heading heading--lg" id="next">What comes next</h2><p>Bucket looks forward to the client that is generated fully in TypeScript, and to better performance on serverless and at the edge. The team stays small, and the quality bar stays high.</p>
<p>${L.link(B+'how-bucket-uses-prisma-orm',`Read the full post on the blog ${icon('arrow-up-right')}`,'link')}</p>
</div></div></section>
${L.section(`<div class="stories">${S.slice(1,4).map((s,i)=>story(s,i+1)).join('')}</div>`,{cls:'section--flush',head:'<h2 class="title">More stories</h2>'})}
${L.closing('Ship like Bucket','Try Prisma ORM with your own database.',[button('Explore Prisma ORM','orm'),button('Read the docs','docs',{v:'secondary',i:'book-open'})],'Free and open source.')}`};
customers.parts={sample:S.slice(1,3).map((s,i)=>story(s,i+1)).join('')};
module.exports=[customers,bucket];
