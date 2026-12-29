// Docs layout: contents on the left, the article, and "On this page" on the right
const L=require('./lib.cjs');const {icon,link}=L;
const NAV=[['Get started',[['docs','rocket-launch','Quick start'],[null,'question','What is Prisma'],[null,'arrows-left-right','Comparisons']]],['Products',[['orm','tree-structure','Prisma ORM'],['postgres','database','Prisma Postgres'],['compute','cpu','Prisma Compute'],['mcp','plugs-connected','MCP Server']]],['Reference',[[null,'terminal-window','CLI'],[null,'code','Client API'],[null,'file-code','Schema']]]];
const slug=t=>t.toLowerCase().replace(/<[^>]+>/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const nav=cur=>NAV.map(([t,l])=>`<div class="docs-nav__group"><p class="docs-nav__title">${t}</p>${l.map(([k,i,n])=>link(k,`${icon(i)}${n}`,'docs-nav__link',k===cur?' aria-current="page"':'')).join('')}</div>`).join('');
exports.slug=slug;
exports.h=(t,l=2)=>`<h${l} class="${l===2?'heading heading--lg':'heading'} docs__heading" id="${slug(t)}">${t}</h${l}>`;
exports.layout=(cur,title,lead,body,{actions='',next}={})=>{
const toc=[...body.matchAll(/<h([23]) class="[^"]*docs__heading" id="([^"]+)">([\s\S]*?)<\/h/g)].map(m=>`<li><a class="toc__link${m[1]==='3'?' toc__link--sub':''}" href="#${m[2]}">${m[3].replace(/<[^>]+>/g,'')}</a></li>`).join('');
return `<div class="docs"><aside class="docs__side"><details class="docs-menu"><summary class="docs-menu__title">${icon('list')}Docs menu${icon('caret-down')}</summary><nav class="docs-nav" aria-label="Docs">${nav(cur)}</nav></details></aside>
<article class="docs__body"><header class="docs__head"><h1 class="title">${title}</h1><p class="copy">${lead}</p>${actions}</header>
${body}
${next?`<nav class="docs__next" aria-label="Next page">${link(next[0],`<span class="note">Next</span><span class="heading heading--sm">${next[1]}${icon('arrow-right')}</span>`,'docs__next-link')}</nav>`:''}</article>
<nav class="toc" aria-label="On this page"><p class="toc__title">${icon('text-align-left')}On this page</p><ol class="toc__list">${toc}</ol></nav></div>`};
exports.callout=(t,p,i='info')=>`<aside class="callout">${icon(i)}<div><p class="callout__title">${t}</p><p class="small">${p}</p></div></aside>`;
exports.steps=l=>`<ol class="doc-steps">${l.map(([t,b])=>`<li class="doc-steps__item"><h3 class="heading docs__heading" id="${slug(t)}">${t}</h3>${b}</li>`).join('')}</ol>`;
let n=0;
exports.shell=(cmds,file='Terminal')=>{const k='pm'+(++n);return typeof cmds==='string'?L.codeblock(file,cmds,{ic:'terminal-window'}):L.tabs(k,Object.entries(cmds).map(([label,c])=>({label,body:L.codeblock(file,c,{ic:'terminal-window'})})),' tabs--shell')};
exports.p=t=>`<p class="docs__text">${t}</p>`;
