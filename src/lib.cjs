// Building blocks shared by every page. Each function returns plain HTML that uses the classes in styles/components.css.
const fs=require('fs');const PH=__dirname+'/../node_modules/@phosphor-icons/core/assets/';const si=require('simple-icons');
const art=JSON.parse(fs.readFileSync(__dirname+'/assets/art.json','utf8'));
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const used=new Set;
const icon=(n,w='regular')=>{const f=`${PH}${w}/${n}${w==='regular'?'':'-'+w}.svg`;return fs.readFileSync(f,'utf8').trim().replace('xmlns="http://www.w3.org/2000/svg" ','').replace('<svg ','<svg aria-hidden="true" ')};
const brand=n=>{const i=si['si'+n];if(!i)throw Error('no brand '+n);return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="${i.path}"/></svg>`};
const brandHex=n=>'#'+si['si'+n].hex;
let uid=0;const fresh=svg=>{const k='a'+(uid++).toString(36);return svg.replace(/ id="([^"]+)"/g,` id="${k}$1"`).replace(/url\(#([^)]+)\)/g,`url(#${k}$1)`).replace(/href="#([^"]+)"/g,`href="#${k}$1"`).replace('<svg ','<svg aria-hidden="true" ')};
const LOGO=fs.readFileSync(__dirname+'/assets/logo-dark.svg','utf8');
const MARK=LOGO.match(/ d="([^"]+)"/)[1];
const mark=(c='')=>`<svg aria-hidden="true"${c?` class="${c}"`:''} viewBox="0 0 53 64"><path fill="currentColor" fill-rule="evenodd" d="${MARK}"/></svg>`;

// Links. A null target is a page that is not designed yet: it stays visible, faded and not clickable
const URL={home:'index.html',orm:'orm.html',postgres:'postgres.html',compute:'compute.html',mcp:'mcp.html',studio:'studio.html',pricing:'pricing.html',stack:'stack.html',support:'support.html',about:'about.html',careers:'careers.html',docs:'docs.html',system:'design-system.html',blog:'blog.html',partners:'partners.html',customers:'customers.html',ecosystem:'ecosystem.html',changelog:'changelog.html',
console:'https://console.prisma.io',login:'https://console.prisma.io/login',github:'https://github.com/prisma/prisma',discord:'https://pris.ly/discord',x:'https://pris.ly/x',youtube:'https://pris.ly/youtube',enterprise:'https://www.prisma.io/enterprise',status:'https://www.prisma-status.com',playground:'https://playground.prisma.io',benchmarks:'https://benchmarks.prisma.io',examples:'https://github.com/prisma/prisma-examples',vscode:'https://marketplace.visualstudio.com/items?itemName=Prisma.prisma'};
const href=k=>/^(https?:|mailto:|#|[\w-]+\.html)/.test(k)?k:URL[k];
const link=(k,inner,cls,extra='')=>{const u=k&&href(k);return u?`<a class="${cls}" href="${u}"${/^http/.test(u)?' target="_blank" rel="noopener"':''}${extra}>${inner}</a>`:`<span class="${cls} is-off" role="link" aria-disabled="true" title="Not part of this prototype yet">${inner}</span>`};
const button=(label,k,{v='primary',i='arrow-right',lg,block}={})=>link(k,`${label}${i?icon(i):''}`,`button button--${v}${lg?' button--lg':''}${block?' button--block':''}`);
const buttons=(l,c='')=>`<div class="button-row${c}">${l.join('')}</div>`;
const tile=(i,c='')=>`<span class="icon-tile${c}">${icon(i)}</span>`;
const ticks=(l,c='')=>`<ul class="ticks${c}">${l.map(t=>`<li class="ticks__item">${icon('check')}<span>${t}</span></li>`).join('')}</ul>`;
const field=(kind,edges)=>`<canvas class="field${edges?' field--edges':''}" data-field="${kind}" aria-hidden="true"></canvas>`;

const section=(body,{id,cls='',head,center,label}={})=>`<section class="section${cls?' '+cls:''}"${id?` id="${id}"`:''}>${label?`<h2 class="visually-hidden">${label}</h2>`:''}
${head?`<header class="section__head${center?' section__head--center':''} reveal">${head}</header>`:''}${body}
</section>`;
const card=({icon:ic,title,text,tag,foot='',cls='',lvl=3})=>`<article class="card reveal${cls}"><div class="card__head">${ic?tile(ic):''}<h${lvl} class="heading">${title}</h${lvl}>${tag||''}</div><p class="small">${text}</p>${foot?`<div class="card__foot">${foot}</div>`:''}</article>`;
const cards=(l,c='')=>`<div class="cards${c}">${l.map(x=>typeof x==='string'?x:card(x)).join('')}</div>`;

// Rows of logos: repeat short lists so the row is always wider than its box and the gap stays the same
const fill=(l,n=16)=>Array.from({length:Math.ceil(n/l.length)},()=>l).flat();
const marquee=(items,{rev,speed=1,cls='',label}={})=>`<div class="marquee${rev?' marquee--reverse':''}${cls}" data-live style="--speed:${speed}"${label?` role="group" aria-label="${label}" tabindex="0"`:''}><div class="marquee__group">${items.join('')}</div><div class="marquee__group" aria-hidden="true">${items.map(s=>s.replace(/ id="[^"]*"/g,'').replace(/ tabindex="0"/g,'')).map(fresh2).join('')}</div></div>`;
const fresh2=s=>s; // ids inside logos are unique per page already, both copies may share gradients

// Logos on the wall
const WALL={replit:'Replit',postgresql:'PostgreSQL',nestjs:'NestJS',nextjs:'Next.js',planetscale:'PlanetScale',railway:'Railway',remix:'Remix',tanstack:'TanStack',sqlite:'SQLite',sqlserver:'SQL Server',supabase:'Supabase',turso:'Turso',neon:'Neon',netlify:'Netlify',openai:'OpenAI',aws:'AWS',cockroachdb:'CockroachDB',apollo:'Apollo',react:'React',github:'GitHub'};
const logoTile=(name,glyph)=>`<div class="logo-tile"><span class="logo-tile__box">${glyph}</span><span class="logo-tile__name tooltip">${name}</span></div>`;
const wallTile=k=>logoTile(WALL[k],k==='tanstack'?'<img src="assets/img/tanstack.webp" alt="" width="44" height="44" loading="lazy">':k==='github'?brand('Github'):k==='nextjs'?brand('Nextdotjs'):fresh(art.tiles[k]));
const siTile=(name,k,mono)=>logoTile(name,brand(k).replace('<svg ',`<svg ${mono?'':`style="color:${brandHex(k)}" `}`));
const roll=(tiles,o)=>marquee(fill(tiles),{...o,cls:' marquee--logos'+(o.cls||'')});
const wall=()=>{const k=Object.keys(WALL);return `<div class="logo-wall">${[k.slice(0,7),k.slice(7,14),k.slice(14)].map((r,i)=>roll(r.map(wallTile),{rev:i%2,speed:[1.1,1.3,1.2][i],label:'Supported: '+r.map(x=>WALL[x]).join(', ')})).join('')}</div>`};

// Syntax colours for short samples
const hl=s=>esc(s).replace(/(\/\/[^\n]*|^#[^\n]*)|("[^"\n]*"|'[^'\n]*'|`[^`]*`)|\b(import|from|export|const|let|async|await|function|return|default|new|type|model|datasource|generator|enum|SELECT|FROM|WHERE|ORDER BY|LIMIT|JOIN|ON|DESC|INNER|true|false)\b|(\b[a-zA-Z]\w*)(?=\()|(@@?\w+)/gm,(m,c,q,k,f,a)=>`<span class="t-${c?'dim':q?'str':k?'key':'fn'}">${m}</span>`);
const copyBtn=(text,label='Copy')=>`<button class="copy-button" type="button" data-copy="${esc(text).replace(/"/g,'&quot;').replace(/\n/g,'&#10;')}"><span class="copy-button__idle">${icon('copy')}</span><span class="copy-button__done">${icon('check')}</span>${label}</button>`;
const codeblock=(file,src,{html,ic='file-code',copy=true}={})=>`<div class="codeblock"><div class="codeblock__head">${icon(ic)}<span>${file}</span>${copy?copyBtn(src):''}</div><pre class="codeblock__code" tabindex="0"><code>${html||hl(src)}</code></pre></div>`;

const tabs=(name,list,c='')=>`<div class="tabs${c}">${list.map((t,i)=>`<input class="tabs__input" type="radio" name="${name}" id="${name}-${i}" value="${i}"${i?'':' checked'}>`).join('')}<div class="tabs__list">${list.map((t,i)=>`<label class="tabs__tab" for="${name}-${i}" data-tab="${i}">${t.icon?icon(t.icon):''}${t.label}</label>`).join('')}</div>${list.map((t,i)=>`<div class="tabs__panel" data-panel="${i}">${t.body}</div>`).join('')}</div>`;
const segmented=(name,opts,label,c='')=>`<fieldset class="switch${c}"><legend class="visually-hidden">${label}</legend>${opts.map(([v,t],i)=>`<input class="switch__input" type="radio" name="${name}" id="${name}-${v}" value="${v}"${i?'':' checked'}><label class="switch__option" for="${name}-${v}">${t}</label>`).join('')}</fieldset>`;
const accordion=(items,name,open=-1)=>`<div class="accordion-group reveal">${items.map(([q,a],i)=>`<details class="accordion" name="${name}"${i===open?' open':''}><summary class="accordion__title">${q}${icon('caret-down')}</summary><div class="accordion__body">${a}</div></details>`).join('')}</div>`;

const photo=(f,c='person__photo',s=36)=>`<img class="${c}" src="assets/img/${f}.webp" alt="" width="${s}" height="${s}" loading="lazy">`;
const person=(n,role,co,f)=>`<div class="person">${photo(f)}<div><p class="person__name">${n}</p><p class="person__role">${role}${co?` <span aria-hidden="true">|</span> <span class="person__company">${co}</span>`:''}</p></div></div>`;
const quote=([t,n,r,c,f],i=0)=>`<figure class="quote${t.length<115?' quote--narrow':t.length>185?' quote--wide':''}"><blockquote class="quote__text">${t}</blockquote><figcaption>${person(n,r,c,f)}</figcaption></figure>`;
const quotes=(l)=>{const h=Math.ceil(l.length/2);return `<div class="quote-wall">${marquee(fill(l.slice(0,h),9).map(quote),{speed:2.2,label:'What developers say'})}${marquee(fill(l.slice(h),8).map(quote),{speed:1.9,rev:1,label:'More from developers'})}</div>`};

const video=(id,title,poster)=>`<a class="video reveal" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" data-video="${id}" aria-label="Play video: ${title}"><img class="video__poster" src="assets/img/${poster}" alt="" width="1280" height="720" loading="lazy"><span class="video__play">${icon('play','fill')}</span></a>`;
// A video that plays by itself without sound. The poster stays for visitors who asked for less motion, and links to YouTube without scripts
const clip=(id,title,poster)=>`<div class="clip" data-clip="${id}"><div class="clip__screen"><a class="clip__poster" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" aria-label="Play video: ${title}"><img class="video__poster" src="assets/img/${poster}" alt="" width="1280" height="720" loading="lazy"><span class="video__play">${icon('play','fill')}</span></a></div><div class="clip__bar"><p class="clip__title">${title}</p><div class="clip__buttons" hidden><button class="clip__button" type="button" data-clip-play aria-label="Stop video"><span class="clip__on">${icon('pause','fill')}</span><span class="clip__off">${icon('play','fill')}</span><span class="clip__label">Stop</span></button><button class="clip__button" type="button" data-clip-sound aria-label="Turn sound on"><span class="clip__off">${icon('speaker-x')}</span><span class="clip__on">${icon('speaker-high')}</span></button></div></div></div>`;
const cta=(t,p,b)=>`<section class="section section--tight"><div class="cta reveal"><div class="cta__copy"><h2 class="heading heading--lg">${t}</h2><p class="copy">${p}</p></div>${b}</div></section>`;
const closing=(t,p,b,n)=>`<section class="section closing">${field('grid',1)}<h2 class="title reveal">${t}</h2><p class="copy reveal">${p}</p>${buttons(b,' button-row--center reveal')}<p class="note">${n}</p></section>`;

// Isometric database: solid discs on a glowing base, 1px strokes. x,y is the centre of the bottom.
// n discs, --i is the moment a disc lands, --n its height in the stack (used when it opens on hover)
const disc=(x,y,w,h,i,n,lit,gap=0)=>{const r=w/2,e=+(w*.19).toFixed(1),l=x-r;return `<g class="disc" style="--i:${i};--n:${n}">${lit?`<ellipse class="disc__light" cx="${x}" cy="${+(y+(gap-h)*.62).toFixed(1)}" rx="${+(r*.94).toFixed(1)}" ry="${+(e*.94).toFixed(1)}"/>`:''}<path d="M${l} ${y-h}v${h}a${r} ${e} 0 0 0 ${w} 0v${-h}"/><ellipse cx="${x}" cy="${y-h}" rx="${r}" ry="${e}"/></g>`};
const base=(x,y,r,{i=0,k=.38,lit}={})=>`<g class="base${lit?' base--lit':''}" style="--i:${i}"><ellipse class="base__glow" cx="${x}" cy="${y}" rx="${+(r*1.7).toFixed(1)}" ry="${+(r*k*1.9).toFixed(1)}"/><ellipse class="base__disc" cx="${x}" cy="${y}" rx="${r}" ry="${+(r*k).toFixed(1)}"/></g>`;
const db=(x,y,{w=64,n=3,h,gap,from=0,ground=1,lit,light=1,cls=''}={})=>{h=h||w*.2;gap=gap||w*.28;return `<g class="db${cls?' '+cls:''}">${lit?`<path class="db__beam" style="--i:${from+n+1}" d="M${x-w*.66} ${y}v${-w*1.4}h${w*1.32}v${w*1.4}z"/>`:''}${ground?base(x,y,w*.67,{i:from,lit}):''}${Array.from({length:n},(_,i)=>disc(x,+(y-i*gap).toFixed(1),w,h,from+1+i,i,light&&i,gap)).join('')}</g>`};
const svg=(w,h,body,cls='',label='')=>`<svg class="illo${cls?' '+cls:''}" viewBox="0 0 ${w} ${h}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${body}</svg>`;
const elephant=(x,y,s,c='')=>art.elephant.replace('<svg ',`<svg class="${c}" x="${x}" y="${y}" width="${s}" height="${s}" `);
const glyph=(n,x,y,s,c='')=>icon(n).replace('<svg ',`<svg class="${c}" x="${x}" y="${y}" width="${s}" height="${s}" `);
module.exports={fs,art,esc,icon,brand,brandHex,fresh,mark,LOGO,link,button,buttons,tile,ticks,field,section,card,cards,marquee,wall,wallTile,siTile,logoTile,hl,copyBtn,codeblock,tabs,segmented,accordion,photo,person,quote,quotes,video,clip,cta,closing,db,base,fill,roll,svg,elephant,glyph,URL,href};
