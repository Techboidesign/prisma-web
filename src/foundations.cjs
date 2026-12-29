const L=require('./lib.cjs'),P=require('./parts.cjs'),D=require('./docs.cjs');const {h,p,callout}=D;const {button,buttons,icon,fs,esc}=L;
// Every value on this page is read from tokens.css while building, so the page can't drift from the code
const css=fs.readFileSync(__dirname+'/../static/styles/tokens.css','utf8').replace(/\/\*[\s\S]*?\*\//g,'');
const read=re=>{const o={};for(const m of css.match(re)[1].matchAll(/(--[\w-]+):\s*([^;]+);/g))o[m[1]]=m[2].trim();return o};
const base=read(/:root \{([\s\S]*?)\n\}/),dark=read(/:root, \[data-theme="dark"\] \{([\s\S]*?)\n\}/),light=read(/\n\[data-theme="light"\] \{([\s\S]*?)\n\}/);
const hex=(v,t)=>{const m=/^var\((--[\w-]+)\)$/.exec(v);return m?hex(t[m[1]]||base[m[1]],t):v};
const lum=x=>{const n=x.replace('#','').match(/../g).map(a=>parseInt(a,16)/255).map(a=>a<=.03928?a/12.92:((a+.055)/1.055)**2.4);return .2126*n[0]+.7152*n[1]+.0722*n[2]};
const ratio=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return ((x+.05)/(y+.05)).toFixed(1)};
const c=t=>`<code class="inline-code">${t}</code>`;
const table=(head,rows,cls='')=>`<div class="spec-wrap" tabindex="0"><table class="spec${cls}"><thead><tr>${head.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((x,i)=>i?`<td>${x}</td>`:`<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const demo=(body,code,cls='')=>`<div class="example"><div class="example__stage${cls}">${body}</div>${code?`<details class="example__code"><summary class="example__toggle">${icon('code')}HTML${icon('caret-down')}</summary>${L.codeblock('html',code.trim(),{ic:'file-html'})}</details>`:''}</div>`;
const scale=(n)=>`<div class="ramp" role="img" aria-label="${n} scale, 50 to 950">${[50,100,200,300,400,500,600,700,800,900,950].map(s=>`<span class="ramp__step" style="--swatch:var(--${n}-${s})"><span class="ramp__name">${s}</span></span>`).join('')}</div>`;
const sw=v=>`<span class="swatch" style="--swatch:${v}"></span><code>${v}</code>`;
const roles=[['--bg','Page background'],['--bg-deep','The darkest box: where you type or paste a prompt'],['--bg-neutral-weaker','Code blocks, frames, quotes'],['--bg-neutral-weak','Hover on rows'],['--bg-neutral','Secondary button'],['--fg','Text and headings'],['--fg-weak','Body copy next to a heading'],['--fg-weaker','Notes and labels'],['--stroke','Borders'],['--stroke-strong','Borders on controls'],['--accent','Links, icons, primary button'],['--on-accent','Text on the primary button'],['--accent-surface','Icon tiles, tags, glows'],['--accent-stroke','Borders on accent surfaces']];
const t=(k)=>`${c(k)}`;
// One text per page, cut at the markers below
const ALL=`
<!--cut principles-->
<ul class="ticks docs__ticks">${['Dark first. Light is a full theme, not an afterthought.','One accent per page: teal for everything, indigo only on Prisma ORM.','Borders instead of shadows, and every stroke is 1px.','CSS before JavaScript. Pages read and work without scripts.','Motion explains or guides. It is short, moves on one axis, and can be paused.','Sentence case, plain words, no emoji.'].map(x=>`<li class="ticks__item">${icon('check')}<span>${x}</span></li>`).join('')}</ul>
${callout('Where it comes from',`Colour, type and radius values are copied one to one from the Eclipse repository (${c('colors_and_type.css')}). The grid, breakpoints and motion tokens follow the Techboi web and motion rules.`)}

<!--cut colours-->
${p('Pages never use a raw colour. They use a role, and the theme decides the value.')}
${h('Scales')}
${scale('teal')}${scale('indigo')}${scale('gray')}
${h('Roles')}
${table(['Token','Use','Dark','Light'],roles.map(([k,u])=>[t(k),u,sw(hex(dark[k],dark)),sw(hex(light[k],light))]))}
${h('Contrast')}
${p('Text needs at least 4.5:1 against its background (WCAG AA). These are calculated from the tokens.')}
${table(['Text on background','Dark','Light'],[['--fg','--bg'],['--fg-weak','--bg'],['--fg-weaker','--bg'],['--accent','--bg'],['--on-accent','--accent'],['--accent','--accent-surface']].map(([a,b])=>[`${t(a)} on ${t(b)}`,ratio(hex(dark[a],dark),hex(dark[b],dark))+':1',ratio(hex(light[a],light),hex(light[b],light))+':1']))}

${h('Themes and the ORM accent')}
${p(`Two attributes on ${c('&lt;html&gt;')} change everything. ${c('data-theme')} is dark, light or system. ${c('data-product="orm"')} swaps teal for indigo, and only the Prisma ORM page sets it.`)}
<div class="theme-pair">${[['dark',''],['light',''],['dark','orm']].map(([a,b])=>`<div class="theme-pair__item" data-theme="${a}"${b?` data-product="${b}"`:''}><p class="eyebrow">${b?'Prisma ORM':'Prisma'}</p><p class="heading">${b?'Dark, ORM accent':a==='dark'?'Dark, the default':'Light'}</p><p class="small">Same markup, other values.</p>${button('Get started','#themes-and-the-orm-accent')}</div>`).join('')}</div>

<!--cut typography-->
${table(['Class','Sample','Font and size'],[['display','<span class="display spec__sample">Real Postgres</span>',`Mona Sans 900 wide, ${c('--display')}`],['title','<span class="title spec__sample">Real Postgres</span>',`Mona Sans 900 wide, ${c('--title')}`],['heading heading--lg','<span class="heading heading--lg">Real Postgres</span>','Mona Sans 700, 24px'],['heading','<span class="heading">Real Postgres</span>','Mona Sans 700, 20px'],['subtitle','<span class="subtitle">Build, test and ship faster</span>',`Inter 400, ${c('--subtitle')}`],['copy','<span class="copy">Build, test and ship faster</span>','Inter 400, 16px, 65 characters wide'],['small','<span class="small">Build, test and ship faster</span>','Inter 400, 14px'],['note','<span class="note">Free to get started</span>','Inter 400, 12px'],['eyebrow','<span class="eyebrow">Prisma Postgres</span>','Mona Sans 800 wide, 16px'],['eyebrow eyebrow--mono','<span class="eyebrow eyebrow--mono">Features</span>','JetBrains Mono 500, 12px']].map(([a,b,d])=>[c(a),b,d]))}
${p(`Display sizes grow with the screen through ${c('clamp()')}, so there is no font size inside a media query. One ${c('h1')} per page, with the ${c('display')} class.`)}

${h('Line breaks')}
${p(`No line ends on a single word. Headings and short copy use ${c('text-wrap: balance')}, longer text uses ${c('text-wrap: pretty')}, and the build ties the last two words together. Never add a ${c('br')} to fix one screen size.`)}

<!--cut spacing-->
${p(`Spacing is a 4px scale. Section padding is the fluid token ${c('--space-section')}.`)}
<div class="space-scale">${['1','2','3','4','5','6','8','10','12','16'].map(n=>`<span class="space-scale__item"><span class="space-scale__bar" style="--size:var(--space-${n})"></span><code>${n}</code><span class="note">${parseFloat(base['--space-'+n])*16}px</span></span>`).join('')}</div>
${table(['Screen','Columns','Gap','Side margin'],[['Phone, from 320px','4','16px','16px'],['Tablet, from 768px','8','24px','32px'],['Desktop, from 1024px','12','24px','32px, content stops at 1200px']])}
${p(`Every ${c('.section')} is that grid. Children span all columns unless they say otherwise, and ${c('.cards')} passes the same columns on with ${c('subgrid')}, so cards always line up with the page.`)}
<div class="grid-demo" aria-hidden="true">${'<span class="grid-demo__col"></span>'.repeat(12)}</div>

<!--cut shape-->
<div class="shape-row">${[['--radius-low','3px','Inline code'],['--radius','6px','Buttons, tags, inputs'],['--radius-high','12px','Cards, frames, video'],['--radius-full','Round','Switches']].map(([k,v,u])=>`<div class="shape-row__item"><span class="shape-row__box" style="border-radius:var(${k})"></span>${c(k)}<span class="note">${v}. ${u}.</span></div>`).join('')}</div>
${p(`${c('--line')} is 1px and is the only stroke width. Illustrations use ${c('vector-effect: non-scaling-stroke')}, so a drawing keeps 1px lines at any size.`)}

${h('Shadow, light and gradient')}
${p('Depth comes from borders and light. A shadow is only for things that float over the page.')}
<div class="shape-row">${[['Elevation','box-shadow:var(--elevation)','Dropdown, dialog, toast'],['Glow','border-color:var(--accent);box-shadow:0 0 32px -2px color-mix(in srgb,var(--accent) 60%,transparent)','The current timeline step'],['Surface','border-color:var(--accent-stroke);background:radial-gradient(120% 140% at 100% 0,var(--accent-surface),var(--bg))','Callouts, feature panels'],['Hero light','background:radial-gradient(90% 100% at 50% 0,var(--accent-surface),transparent 80%)','Top of a page']].map(([n,v,u])=>`<div class="shape-row__item"><span class="shape-row__box" style="${v}"></span><span class="small">${n}</span><span class="note">${u}.</span></div>`).join('')}</div>

<!--cut icons-->
${p(`Icons are Phosphor Regular, inline, and take the text colour. Product logos come from Simple Icons and the Figma files. Illustrations are SVG and use the same tokens, so they follow the theme and the ORM accent.`)}
${demo(['database','cpu','tree-structure','plugs-connected','rocket-launch','shield-check','lightning','robot'].map(i=>L.tile(i)).join('')+`<div class="example__wide" data-live>${P.trio()}</div>`,'<span class="icon-tile"><svg aria-hidden="true">…</svg></span>')}

<!--cut motion-->
${p('Motion that answers a click is at most 300ms. Pictures may take longer, because nobody waits for them.')}
${table(['Token','Value','Use'],[['--dur-fast','Hover, colour, copy'],['--dur','Menus, accordions, tabs'],['--dur-slow','The longest answer to a click'],['--curve-out','Anything that arrives'],['--stagger','Gap between items in a list'],['--reveal-rise','Blocks that appear on scroll'],['--illo','One part of an illustration'],['--illo-draw','A whole drawing'],['--loop-marquee','One round of a logo roll']].map(([k,u])=>[t(k),`<code>${base[k]}</code>`,u]))}
${table(['Pattern','How','Script'],[
[c('.reveal'),'Fades and rises 24px once, only for blocks below the fold','reveal.js'],
[c('data-live'),`Plays an intro when the block arrives on screen, rewinds when it leaves and plays again when you come back. Children read ${c('--intro')} and ${c('--loop')}`,'live.js'],
[c('.disc'),'Databases build disc by disc','None, CSS'],
[c('.marquee'),'The list is printed twice and moves by exactly its own width, so there is no gap. Slows to a quarter on hover and focus','roll.js'],
[c('.step'),'A step holds in the middle of the screen while its line grows, then fades','None, CSS'],
[c('data-press'),'A click closes the machine, sends a wave outwards and opens it again','press.js'],
[c('data-prism'),'The WebGL prism behind the homepage headline','prism.js'],
[c('.typed'),'Letters appear one after another. Screen readers get the full sentence','None, CSS']])}
${callout('Reduced motion and pause',`Movement only exists inside ${c('prefers-reduced-motion: no-preference')}. Without it, every picture shows its finished state. The Pause motion button in the footer stops all loops on every page (WCAG 2.2.2).`,'pause')}
<!--cut build-->${h('Files')}
<ul class="files">${[['index.html, orm.html, …',0,'file-html'],['styles',0,'folder-open'],['styles.css, loads the layers in order',1,'file-css'],['reset.css, fonts.css, tokens.css',1,'file-css'],['base.css, elements without a class',1,'file-css'],['components.css, what the pages are made of',1,'file-css'],['library.css, the rest of the Eclipse set',1,'file-css'],['illustrations.css, SVG parts and their motion',1,'file-css'],['sections.css, what only one page needs',1,'file-css'],['docs.css and system.css, the two layouts with a side menu',1,'file-css'],['utilities.css, reveal, live, off',1,'file-css'],['scripts, one small file per behaviour',0,'folder'],['assets, fonts and images',0,'folder']].map(([n,d,i])=>`<li class="files__item" style="--depth:${d}">${icon(i)}${n}</li>`).join('')}</ul>

${h('Add a page')}
<ol class="doc-steps">${[['Copy a page that is close to what you need','The header, footer and head stay as they are. Change the title and description.'],['Build it from page blocks','Hero, sections, a closing. If a block is missing, add it to components.css with tokens only.'],['Set the accent','Nothing to do, unless the page is about Prisma ORM. Then add data-product="orm" to the html element.'],['Link it','Add it to the menu and footer, and take off is-off where it was faded.'],['Check it','320, 375, 768, 1024 and 1440 pixels, dark and light, keyboard only, and with reduced motion. Then run check.sh from the web validation skill.']].map(([a,b])=>`<li class="doc-steps__item"><p class="heading heading--sm">${a}</p>${p(esc(b))}</li>`).join('')}</ol>

${h('Browser support')}
${p('The site works in current Chrome, Edge, Safari and Firefox. Scroll-driven timelines, animated accordions and page transitions are extras: a browser without them shows the finished state.')}`;
module.exports=Object.fromEntries(ALL.split('<!--cut ').slice(1).map(x=>{const k=x.indexOf('-->');return [x.slice(0,k),x.slice(k+3).trim()]}));
