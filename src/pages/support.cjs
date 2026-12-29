const L=require('../lib.cjs');const {button,section,icon,link}=L;
const lk=(k,t,i)=>`<li>${link(k,`${icon(i)}${t}${k&&/^http|discord|examples|console/.test(k)?icon('arrow-up-right'):''}`,'link')}</li>`;
const c=(ic,t,p,l,cls='')=>`<article class="card${cls} reveal"><div class="card__head">${L.tile(ic)}<h2 class="heading">${t}</h2></div><p class="copy">${p}</p><ul class="link-list card__foot">${l}</ul></article>`;
module.exports={slug:'support',title:'Support | Prisma',desc:'How can we help? Docs, community channels and support tickets in one place.',scripts:['field'],body:`
<section class="section hero hero--glow">${L.field('dots')}
<div class="hero__body"><h1 class="display">How can we help?</h1><form class="search" style="--i:1" role="search" action="https://www.prisma.io/docs/search" target="_blank"><label class="visually-hidden" for="ask">Search the docs</label><input class="search__input" id="ask" type="search" name="q" placeholder="Ask anything"><button class="search__button" type="submit" aria-label="Search">${icon('magnifying-glass')}</button></form>
<a class="status status--link" style="--i:2" href="${L.URL.status}" target="_blank" rel="noopener"><span class="status__dot"></span><span class="status__label">Platform status:</span> All systems operational</a></div></section>
<section class="section section--flush" aria-label="Ways to get help"><div class="cards">
${c('gear-six','Issues and feature requests','Found a bug, or want to request something new? Let us know.',lk('https://github.com/prisma/prisma/issues/new/choose','Report a bug','bug')+lk('https://github.com/prisma/prisma/issues/new/choose','Request a new feature','plus-circle'))}
${c('chats-circle','Starter plan','Support for customers on our Starter plan is provided through our community channels.',lk('discord','Join our Discord channel','discord-logo'))}
${c('headset','Prisma support','Support for customers on our Pro or Business plan is provided through the Platform Console.',lk('console','Submit a ticket','ticket'))}
${c('question','Still need help?',"We're here to help. Response times depend on your subscription level and the volume of requests we're receiving.",lk('mailto:support@prisma.io','Write to support@prisma.io','envelope-simple'),' card--wide-8')}
${c('book-open','Learn on your own','Guides, examples and the fine print.',lk('docs','Documentation','book-open')+lk('examples','Prisma examples','squares-four')+lk(null,'Support policy','file-text'))}
</div></section>
${L.cta('Need enterprise support for our ORM?','Direct help from the people who build Prisma ORM, with agreed response times.',button('Discover enterprise support','enterprise',{i:'arrow-up-right'}))}`};
