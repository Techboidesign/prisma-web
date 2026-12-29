const L=require('./lib.cjs'),P=require('./parts.cjs'),D=require('./docs.cjs'),Q=require('./quotes.cjs'),X=require('./pages/pricing.cjs').parts,H=require('./pages/home.cjs').parts,E=require('./pages/ecosystem.cjs').parts,CU=require('./pages/customers.cjs')[0].parts,F=require('./feed.cjs'),CA=require('./pages/careers.cjs').parts;const {button,icon,esc,art,fresh}=L;
const c=t=>`<code class="inline-code">${t}</code>`;
// The HTML shown under a demo is the demo itself, tidied: icons are shortened and tags get their own line. It can't drift from what you see
const VOID=/^<(input|img|br|hr|link|meta|path|source)\b/,INLINE=/^<\/?(a|span|b|strong|code|em|label|button|h\d|p|td|th|summary|option|svg|legend|kbd|progress)\b/;
const tidy=html=>{const t=html.replace(/<svg[\s\S]*?<\/svg>/g,'<svg…/>').replace(/ (loading|width|height)="[^"]*"/g,'').replace(/ reveal\b/g,'').match(/<[^>]+>|[^<]+/g).filter(x=>x.trim());let out=[],d=0,line='';
const flush=()=>{if(line)out.push('  '.repeat(d)+line);line=''};let open=0;
for(const x of t){const close=x.startsWith('</'),tag=x[0]==='<';if(!tag||INLINE.test(x)){line+=x.replace(/\s+/g,' ');if(tag&&!VOID.test(x)&&!x.endsWith('/>'))open+=close?-1:1;if(tag&&close&&open<=0){flush();open=0}continue}
if(VOID.test(x)&&open>0){line+=x;continue}flush();if(close)d--;out.push('  '.repeat(Math.max(0,d))+x);if(!close&&!VOID.test(x))d++}flush();return out.join('\n').replace(/<svg…\/>/g,'<svg aria-hidden="true">…</svg>')};
const code=x=>`<details class="example__code"><summary class="example__toggle">${icon('code')}HTML${icon('caret-down')}</summary>${L.codeblock('html',x,{ic:'file-html'})}</details>`;
// A demo is kept as data: the component page prints it with its HTML, the overview prints a small copy of the body
const demo=(body,src)=>({body,src:src||tidy(body)});
const wide=x=>`<div class="example__wide">${x}</div>`;
const table=(head,rows)=>`<div class="spec-wrap" tabindex="0"><table class="spec"><thead><tr>${head.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((x,i)=>i?`<td>${x}</td>`:`<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const N={home:'Home',postgres:'Postgres',orm:'ORM',compute:'Compute',mcp:'MCP',studio:'Studio',pricing:'Pricing',about:'About',careers:'Careers',support:'Support',stack:'Next.js',docs:'Docs'};
// Where a class is used is read from the built pages, not typed in. Run the build twice after moving a component
const BUILT=Object.keys(N).map(k=>{const f=__dirname+'/../dist/'+(k==='home'?'index':k)+'.html';return [k,L.fs.existsSync(f)?L.fs.readFileSync(f,'utf8'):'']});
const where=cls=>BUILT.filter(([,x])=>new RegExp(`class="([^"]* )?${cls}[ "]`).test(x)).map(([k])=>k);
// Wireframes for blocks that are as wide as the page
const wire=(w,shapes)=>`<svg class="wire" viewBox="0 0 480 ${w}" aria-hidden="true">${shapes.map(([x,y,a,b,k='',r=4])=>`<rect class="wire__box${k&&' wire__box--'+k}" x="${x}" y="${y}" width="${a}" height="${b}" rx="${r}"/>`).join('')}</svg>`;
const drawn=(w,s,src)=>demo(wide(wire(w,s)),src);
const id=(()=>{let n=0;return k=>`lib-${k}-${++n}`})();
const field=(label,ctl,extra='',f=id('f'))=>`<label class="field-label" for="${f}">${label}${ctl.replace(/^<(\w+)/,`<$1 id="${f}"`)}${extra}</label>`;
const post=(img,tag,title,by)=>`<article class="post"><img class="post__image" src="assets/img/${img}.webp" alt="" width="480" height="270" loading="lazy"><div class="post__body"><span class="tag">${tag}</span><h3 class="heading">${title}</h3><p class="note">${by}</p></div></article>`;
const logos=['Cursor','Claude','VS Code'].map(n=>`<span class="composer__tool" aria-hidden="true">${fresh(art.agents[n])}</span>`).join('');
const ask='Set up this project with a new database';

const type=(n,t,d,x='')=>`<details class="accordion"><summary class="accordion__title type-row"><code class="t-ok">${n}</code><code class="type-row__type">${t}</code>${icon('caret-down')}</summary><div class="accordion__body"><p>${d}</p>${x}</div></details>`;
const GROUPS=[
['Actions','cursor-click',[
['Button','button','e','One primary button per block, for the step you want most people to take. Text stays dark on teal. A button for a page that does not exist yet is faded and can’t be clicked.',
 demo([button('Create database','#example',{i:'database'}),button('Read the docs','#example',{v:'secondary',i:'book-open'}),button('Ghost','#example',{v:'ghost',i:0}),button('Large','#example',{lg:1}),button('Not ready',null,{v:'secondary'})].join('')),
 [['button--primary','The main step'],['button--secondary','The other step next to it'],['button--ghost','Inside cards and tables'],['button--lg','Heroes and closings'],['button--block','Full width, in pricing cards']]],
['Icon button','icon-button','e','An action people know by its picture. Always give it a name for screen readers.',
 demo(['copy:Copy','pencil-simple:Edit','trash:Delete'].map(x=>{const[i,t]=x.split(':');return `<button class="icon-button" type="button" aria-label="${t}">${icon(i)}</button>`}).join('')+`<button class="icon-button icon-button--quiet" type="button" aria-label="More">${icon('dots-three')}</button>`),[['icon-button--quiet','In rows and toolbars, where a border would be noise']]],
['Button group','button-group','e','Two or three actions that belong together.',
 demo(`<div class="button-group" role="group" aria-label="View">${['list:List','squares-four:Grid','table:Table'].map(x=>{const[i,t]=x.split(':');return `<button class="icon-button" type="button" aria-label="${t}">${icon(i)}</button>`}).join('')}</div>`)],
['Link','link','e','Links inside text and under cards. An arrow up and right means it opens another site.',
 demo(L.link('docs',`Learn more ${icon('arrow-right')}`,'link')+L.link('github',`GitHub ${icon('arrow-up-right')}`,'link'))],
['Copy button','copy-button','s','Copies the text in <code class="inline-code">data-copy</code> and confirms with a check.',demo(L.copyBtn('npx create-db@latest','Copy command'))],
]],
['Labels and people','tag',[
['Tag','tag','e','A short label that sorts or names something.',
 demo('<span class="tag">TypeScript</span><span class="tag tag--neutral">Python</span><span class="tag tag--solid">Popular</span><span class="tag tag--error">4 bills</span><span class="tag tag--caps">Run</span>'),[['tag--neutral','Not the point of the block'],['tag--solid','One highlight, such as the popular plan'],['tag--error','Something is wrong or costs extra'],['tag--caps','Product names on the homepage cards']]],
['Badge','badge','e','The state of a thing that is running.',demo('<span class="badge badge--good">Operational</span><span class="badge badge--warning">Degraded</span><span class="badge badge--error">Down</span><span class="badge">Paused</span>')],
['Icon tile','icon-tile','s','An icon with a frame, in front of a heading or in a list.',demo(['database','cpu','tree-structure','robot'].map(i=>L.tile(i)).join('')+L.tile('lightning',' icon-tile--sm')),[['icon-tile--sm','In menus and dense lists']]],
['Avatar','avatar','e','A person. Use initials when there is no photo.',demo(`<img class="avatar avatar--lg" src="assets/img/niko.webp" alt="" width="48" height="48"><img class="avatar" src="assets/img/matti.webp" alt="" width="36" height="36"><span class="avatar avatar--sm">PR</span><span class="avatar-stack">${['steven','daniel','johan'].map(n=>`<img class="avatar" src="assets/img/${n}.webp" alt="" width="36" height="36">`).join('')}<span class="avatar">+9</span></span>`)],
['Person','person','s','Photo, name and role, under a quote.',demo(L.person('Niko Guerra','Senior Backend Engineer','Lush','niko'))],
]],
['Navigation','compass',[
['Site header','site-header','s','The floating bar on every page. Panels open on hover and on keyboard focus. Resize the window: it becomes the full-screen menu below 1024px.',
 drawn(90,[[0,16,480,48,'',10],[16,33,60,14,'lit'],[110,36,40,8],[166,36,40,8],[222,36,48,8],[344,30,48,20],[400,30,64,20,'lit']],`<header class="site-header">
  <a class="site-header__logo" href="index.html" aria-label="Prisma, home">…</a>
  <nav class="site-nav" aria-label="Main">…</nav>
  <button class="site-header__toggle" type="button" popovertarget="menu" aria-label="Open menu">…</button>
</header>`)],
['Full-screen menu','menu','s','Phone and tablet. It covers the page and the page behind it does not scroll. One group is open at a time, in two columns.',
 drawn(220,[[160,8,160,204,'',12],[172,20,40,10,'lit'],[296,20,10,10],[172,48,70,10,'lit'],[172,70,66,20],[242,70,66,20],[172,94,66,20],[242,94,66,20],[172,130,80,10],[172,152,40,8],[172,186,66,16],[242,186,66,16,'lit']],`<div class="menu" id="menu" popover>
  <details class="menu__group" name="menu" open>
    <summary class="menu__title">Products …</summary>
    <div class="menu__items">…</div>
  </details>
</div>`)],
['Breadcrumb','breadcrumb','e','Where a page sits, when it is more than two levels deep.',demo(`<nav aria-label="Breadcrumb example"><ol class="breadcrumb"><li class="breadcrumb__item"><a class="breadcrumb__link" href="docs.html">Docs</a></li><li class="breadcrumb__item"><a class="breadcrumb__link" href="postgres.html">Postgres</a></li><li class="breadcrumb__item"><a class="breadcrumb__link" href="#example" aria-current="page">Quick start</a></li></ol></nav>`)],
['Tabs','tabs','e','Views of the same thing. Radio buttons underneath, so arrow keys work without a script. Up to six.',
 demo(wide(L.tabs(id('tabs'),[['Manage','chart-line-up'],['Analyze','chart-bar'],['Migrate','git-branch']].map(([x,i])=>({label:x,icon:i,body:`<p class="docs__text example__pad">${x} panel</p>`}))))),[['tabs--feature','Copy and a picture in one panel, see Feature tabs'],['tabs--shell','Package managers above a command']]],
['Switch','switch','e','Two or three choices that change what is next to it.',demo(L.segmented(id('sw'),[['m','Monthly'],['y','Yearly']],'Billing'))],
['Dropdown','dropdown','e','A short list of actions behind one button. The browser closes it on Escape or on a click outside.',
 demo(`<button class="button button--secondary" type="button" popovertarget="lib-dropdown">Actions${icon('caret-down')}</button><div class="dropdown" id="lib-dropdown" popover><button class="dropdown__item" type="button">${icon('copy')}Duplicate</button><button class="dropdown__item" type="button">${icon('arrow-clockwise')}Restore backup</button><hr class="dropdown__rule"><button class="dropdown__item dropdown__item--danger" type="button">${icon('trash')}Delete</button></div>`)],
['Pagination','pagination','e','Long lists. Show the first, the last and the ones around the current page.',
 demo(`<nav class="pagination" aria-label="Pages"><a class="pagination__link" href="#example" aria-label="Previous">${icon('caret-left')}</a>${['1','2','3'].map(n=>`<a class="pagination__link" href="#example"${n==='2'?' aria-current="page"':''}>${n}</a>`).join('')}<span class="pagination__link">…</span><a class="pagination__link" href="#example">12</a><a class="pagination__link" href="#example" aria-label="Next">${icon('caret-right')}</a></nav>`)],
['Steps','steps','e','Progress through a task with a clear end.',
 demo(`<ol class="steps steps--row">${[['Create project',1],['Connect database',0,1],['Deploy',0]].map(([t,d,n])=>`<li class="steps__item${d?' steps__item--done':''}"${n?' aria-current="step"':''}><span class="steps__mark">${d?icon('check','bold'):''}</span>${t}</li>`).join('')}</ol>`),[['steps--row','Side by side from 768px']]],
['On this page','toc','e','The list on the right of this page. The browser marks the current heading.',drawn(120,[[180,12,1,96],[196,16,90,8,'lit'],[196,38,110,8],[210,58,80,8],[210,78,96,8],[196,98,70,8]],`<nav class="toc" aria-label="On this page">
  <ol class="toc__list"><li><a class="toc__link" href="#install">Install</a></li></ol>
</nav>`)],
]],
['Forms','textbox',[
['Field','input','e','A label, a control, and one line of help or one error. The label is always visible.',
 demo(`<div class="form">${field('Project name','<input class="input" type="text" placeholder="my-app">','<span class="form__hint">Lowercase letters and dashes.</span>')}${field('Email','<input class="input" type="email" value="ada@" aria-invalid="true">',`<span class="form__error">${icon('warning-circle')}Enter a full email address.</span>`)}${field('Connection string','<input class="input input--mono" type="text" value="postgres://…" disabled>')}</div>`),[['input--mono','Keys, tokens and connection strings'],['input--area','More than one line. It grows with the text']]],
['Textarea','input--area','e','Longer answers. It grows while you type.',demo(`<div class="form">${field('What are you building?','<textarea class="input input--area" placeholder="Tell us in a sentence or two"></textarea>')}</div>`)],
['Select','select','e','One choice from a known list of up to about fifteen.',demo(`<div class="form">${field('Region','<select class="select"><option>us-east-1</option><option>eu-west-3</option><option>ap-northeast-1</option></select>')}</div>`)],
['Combobox','input','e','One choice from a long list, with typing to narrow it down.',demo(`<div class="form">${field('Framework','<input class="input" list="lib-frameworks" placeholder="Type to search">')}<datalist id="lib-frameworks"><option>Next.js<option>NestJS<option>Remix<option>TanStack<option>Express</datalist></div>`)],
['Date and file','input','e','The browser’s own pickers, in our frame. They speak every language already.',demo(`<div class="form">${field('Restore from','<input class="input" type="date">')}${field('Import a dump','<input class="input" type="file">')}</div>`)],
['Checkbox','choice__box','e','Any number of choices.',demo(['Daily backups|checked','Query insights|','Not on this plan|disabled'].map(x=>{const[t,a]=x.split('|');return `<label class="choice"><input class="choice__box" type="checkbox"${a?' '+a:''}>${t}</label>`}).join(''))],
['Radio','choice__box--radio','e','One choice, when all of them should be visible.',demo(['Starter|checked','Pro|','Business|'].map(x=>{const[t,a]=x.split('|');return `<label class="choice"><input class="choice__box choice__box--radio" type="radio" name="lib-plan"${a?' '+a:''}>${t}</label>`}).join(''))],
['Toggle','toggle','e','Something that turns on at once, without a save button.',demo('<label class="choice"><input class="toggle" type="checkbox" role="switch" checked>Pause when idle</label><label class="choice"><input class="toggle" type="checkbox" role="switch">Public access</label>')],
['Slider','range','e','A rough amount. Show the exact value next to it.',demo(`<div class="form">${field('Storage','<input class="range" type="range" value="40">')}</div>`)],
['Search','search','e','Finds things on this page or in the docs.',demo(wide(`<form class="search" role="search"><input class="search__input" type="search" placeholder="Ask anything" aria-label="Search">${icon('magnifying-glass')}</form>`).replace('<form','<form action="#search"'))],
['Prompt box','composer','s','A prompt someone can copy into their agent. It looks like the place where it ends up.',demo(wide(`<div class="composer"><p class="composer__text">${ask}</p><div class="composer__foot">${logos}${L.copyBtn(ask,'Copy prompt')}</div></div>`))],
['Newsletter','form__inline','e','One field and one button on a line.',demo(wide(`<form class="form__inline" action="#newsletter"><input class="input" type="email" placeholder="you@company.com" aria-label="Email" required><button class="button button--primary" type="submit">Subscribe</button></form>`))],
]],
['Cards','cards-three',[
['Card','card','e','One idea with a heading. Lives in a <code class="inline-code">.cards</code> grid so edges line up with the page. A card never holds another card.',
 demo(`<article class="card"><div class="card__head">${L.tile('flask')}<h3 class="heading">Dev and test</h3></div><p class="small">Schema changes reflect instantly in your code.</p></article>`),[['cards--two','Two per row on a desktop'],['card--half','One card that takes half a row']]],
['Post card','post','e','Articles, news and customer stories.',demo(wide(`<div class="carousel" tabindex="0" role="group" aria-label="Posts">${[['post1','Guide','How to use Prisma ORM with Next.js','4 min read'],['post2','Example','Next.js and Prisma Postgres auth','3 min read'],['post3','Example','Next.js and Prisma Postgres demo app','6 min read']].map(x=>post(...x)).join('')}</div>`),tidy(post('post1','Guide','How to use Prisma ORM with Next.js','4 min read')))],
['Pricing card','plan','e','A plan: who it is for, the price, one button, then what is in it.',demo(`<article class="card plan plan--popular"><div class="card__head card__head--spread"><h3 class="eyebrow eyebrow--plain">Pro</h3><span class="tag tag--solid">Popular</span></div><p class="small">For apps with real traffic.</p><p class="plan__price"><span class="plan__amount">$49</span> /month</p>${button('Choose Pro','#example',{block:1,i:0})}${L.ticks(['Unlimited databases','Daily backups'],' ticks--small plan__list')}</article>`),[['plan--popular','The one plan you recommend']]],
['Testimonial','quote','e','Someone’s own words. The text is a quiet grey and turns white on hover.',demo(L.quote(Q.home[0])),[['quote--narrow','Under 115 characters'],['quote--wide','Over 185 characters']]],
['Callout','cta','e','A floating box between sections with one line of pitch and one button. Never as wide as the page.',demo(wide(`<div class="cta"><div class="cta__copy"><h3 class="heading heading--lg">Need enterprise support?</h3><p class="copy">Direct help from the people who build Prisma ORM.</p></div>${button('Discover enterprise support','enterprise',{i:'arrow-up-right'})}</div>`))],
['Logo tile','logo-tile','s','A product we work with. The name is a tooltip, so rows can sit close together.',demo(['nextjs','react','supabase','railway'].map(L.wallTile).join(''))],
]],
['Data','table',[
['Accordion','accordion','e','Questions and answers. Native details elements with one name, so one is open at a time.',demo(wide(L.accordion([['Is Prisma ORM free?','Always. It is open source.'],['Can I change plans later?','Yes, at any time, from the Console.'],['Do you charge for egress?','Not for your database.']],id('acc'),0)))],
['Table','table','e','Records people scan. Numbers sit on the right in the code font.',
 demo(`<div class="table-wrap" tabindex="0"><table class="table"><thead class="table__head"><tr><th class="table__cell" scope="col">Database</th><th class="table__cell" scope="col">Region</th><th class="table__cell" scope="col">State</th><th class="table__cell table__cell--number" scope="col">Queries</th></tr></thead><tbody>${[['project-x','us-east-1','good','Running','132,540'],['staging','eu-west-3','good','Running','8,112'],['dev','us-east-1','','Paused','0']].map(([a,b,k,s,n])=>`<tr class="table__row"><th class="table__cell" scope="row">${a}</th><td class="table__cell">${b}</td><td class="table__cell"><span class="badge${k?' badge--'+k:''}">${s}</span></td><td class="table__cell table__cell--number">${n}</td></tr>`).join('')}</tbody></table></div>`)],
['Plan board','board','s','Plans, prices and limits in one table. A phone shows one plan at a time, picked with the switch on top. No script.',demo(wide(X.sampleBoard))],
['Price range','spread','s','Price ranges on one shared scale. Ours is lit, the others stay grey.',demo(wide(X.spread)),[['spread__row--lit','The row the page is about']]],
['Compare table','compare','s','Plans side by side. On a phone every row becomes a small list with the plan names in it.',drawn(130,[[0,8,480,24],[140,14,50,10],[230,14,50,10,'lit'],[320,14,50,10],[410,14,50,10],...[0,1,2].flatMap(i=>[[0,44+i*28,90,8],[156,42+i*28,14,12],[246,42+i*28,14,12,'lit'],[336,42+i*28,14,12],[426,42+i*28,14,12]])],`<table class="compare">
  <tr class="compare__row">
    <th class="compare__name" scope="row">Databases</th>
    <td class="compare__cell" data-label="Free">5</td>
  </tr>
</table>`)],
['Statistic','stat','e','One number worth remembering, and what it counts.',demo('<div class="stats"><p class="stat"><span class="stat__value">500K</span><span class="stat__label">Monthly active developers</span></p><p class="stat"><span class="stat__value">45k+</span><span class="stat__label">Stars on GitHub</span></p></div>')],
['Bar chart','bars','e','Compare a few values. One series is lit, the others stay grey.',demo(wide(`<figure class="bars" data-live><div class="bars__plot" role="img" aria-label="Prisma ORM is faster in four example queries">${[[30,62],[42,80],[24,55],[50,96]].map(([a,b],i)=>`<div class="bars__group"><span class="bars__bar bars__bar--lit" style="--v:${a};--i:${i*2}"></span><span class="bars__bar" style="--v:${b};--i:${i*2+1}"></span></div>`).join('')}</div><figcaption class="bars__legend"><span class="bars__key bars__key--lit">Prisma ORM</span><span class="bars__key">Other ORM</span></figcaption></figure>`))],
['Code block','codeblock','e','Text people copy.',demo(wide(L.codeblock('Terminal','npx create-db@latest',{ic:'terminal-window'})))],
['Frame','frame','s','A small picture of a product. For looking at, not for clicking.',demo(wide(P.migrations()))],
['Connection string','console-url','s','A command or address where the whole line is the copy button.',demo(P.connection())],
['Data sheet','sheet','s','Rows as Prisma Studio shows them: column types in the head, links to other tables, one cell being edited.',demo(wide(`<div class="frame"><div class="sheet" style="--cols:1.2fr 1fr 1.2fr"><div class="sheet__row sheet__row--head">${[['name','text'],['tier','text'],['members','']].map(([a,b])=>`<span class="sheet__cell">${a} <span class="t-dim">${b}</span></span>`).join('')}</div>${[['Acme Labs','enterprise','3 members'],['Cinder Energy','pro','7 members'],['Maple Commerce','free','4 members']].map(([a,b,x])=>`<div class="sheet__row"><span class="sheet__cell">${a}</span><span class="sheet__cell">${b}</span><span class="sheet__cell t-ok">${x}${icon('arrow-right')}</span></div>`).join('')}</div></div>`))],
['Files','files','e','A folder and what is in it.',demo(wide(`<ul class="files">${[['prisma',0,'folder-open'],['schema.prisma',1,'file-code'],['migrations',1,'folder'],['index.ts',0,'file-ts']].map(([n,d,i])=>`<li class="files__item" style="--depth:${d}">${icon(i)}${n}</li>`).join('')}</ul>`))],
['Tooltip','tooltip','e','The name of an icon. Never the only place for something people need.',demo(`<button class="icon-button has-tooltip" type="button" aria-label="Copy">${icon('copy')}<span class="tooltip" aria-hidden="true">Copy</span></button>`)],
]],
['Feedback','bell',[
['Alert','alert','e','A message in the page that stays until it is solved.',demo(['|check-circle|Backup restored|project-x is back to today, 04:00.',' alert--warning|warning|Close to your limit|You have used 90% of this month’s operations.',' alert--error|warning-octagon|Migration failed|The column email already exists. Nothing was changed.'].map(x=>{const[k,i,t,b]=x.split('|');return `<div class="alert${k}" role="status">${icon(i)}<div><p class="alert__title">${t}</p><p class="small">${b}</p></div></div>`}).join('')),[['alert--warning','Something needs attention soon'],['alert--error','Something did not work. Say what to do next']]],
['Banner','banner','e','News for everyone, above the header. One at a time.',demo(wide(`<p class="banner">Prisma Compute is open to everyone.${L.link('compute',`See what is new ${icon('arrow-right')}`,'link')}</p>`))],
['Toast','toast','e','Confirms something that just happened and needs no answer.',demo(`<div class="toast" role="status">${icon('check-circle')}Connection string copied</div><button class="button button--secondary" type="button" popovertarget="lib-toast">Show it in place</button><div class="toast" id="lib-toast" popover role="status">${icon('check-circle')}Connection string copied</div>`)],
['Dialog','dialog','e','A question that has to be answered first. Name the action on the button.',demo(`<button class="button button--secondary" type="button" popovertarget="lib-dialog">Delete database</button><div class="dialog" id="lib-dialog" popover role="dialog" aria-labelledby="lib-dialog-title"><h3 class="heading" id="lib-dialog-title">Delete project-x?</h3><p class="small">This removes the database and its backups. It can’t be undone.</p><div class="dialog__actions"><button class="button button--secondary" type="button" popovertarget="lib-dialog" popovertargetaction="hide">Keep it</button><button class="button button--primary" type="button" popovertarget="lib-dialog" popovertargetaction="hide">Delete database</button></div></div>`)],
['Drawer','drawer','e','Details or settings next to the page. From the side on a desktop, from the bottom on a phone.',demo(`<button class="button button--secondary" type="button" popovertarget="lib-drawer">Open settings</button><div class="drawer" id="lib-drawer" popover role="dialog" aria-labelledby="lib-drawer-title"><div class="drawer__head"><h3 class="heading" id="lib-drawer-title">Database settings</h3><button class="icon-button icon-button--quiet" type="button" popovertarget="lib-drawer" popovertargetaction="hide" aria-label="Close">${icon('x')}</button></div><label class="choice"><input class="toggle" type="checkbox" role="switch" checked>Pause when idle</label><label class="choice"><input class="toggle" type="checkbox" role="switch">Public access</label></div>`)],
['Empty state','empty','e','A list with nothing in it yet: what will be here, and how to start.',demo(`<div class="empty">${L.tile('database')}<h3 class="heading">No databases yet</h3><p class="small">Create one and it is ready in seconds.</p>${button('Create database','#example',{i:'plus'})}</div>`)],
['Spinner','spinner','e','A wait of one to ten seconds without a known end.',demo('<span class="spinner" role="status" aria-label="Loading"></span>')],
['Progress','progress','e','A wait with a known end.',demo('<progress class="progress" value="64" max="100" aria-label="Importing">64%</progress>')],
['Skeleton','skeleton','s','The shape of content that is on its way.',demo('<div class="skeleton" aria-hidden="true"><span class="skeleton__line skeleton__line--short"></span><span class="skeleton__line"></span><span class="skeleton__line"></span></div>')],
]],
['Page sections','rows',[
['Hero','hero','s','The top of a page: eyebrow, one h1, a subtitle, up to two buttons, one background. The background always fills the full width.',
 drawn(220,[[0,0,480,220,'glow',8],[205,44,70,8,'lit'],[110,64,260,20],[150,92,180,20],[140,126,200,8],[165,142,150,8],[160,170,76,24,'lit',5],[244,170,76,24,'',5]],`<section class="section hero hero--glow">
  <canvas class="field" data-field="grid" aria-hidden="true"></canvas>
  <div class="hero__body">
    <p class="eyebrow">Prisma Compute</p>
    <h1 class="display">Deploy TypeScript to production</h1>
    <p class="subtitle">Long-running processes, background jobs, APIs, AI agents.</p>
    <div class="button-row button-row--center">…</div>
  </div>
</section>`),[['hero--glow','A soft teal light from the top'],['hero--home','Homepage only, with the prism']]],
['Split','split','s','Copy on one side, a picture on the other. Alternate the sides down the page.',drawn(170,[[0,50,60,8,'lit'],[0,68,180,16],[0,94,190,8],[0,110,160,8],[0,134,80,20,'',5],[230,8,250,154,'glow',10]],`<section class="section split split--flip">
  <div class="split__text">…</div>
  <div class="split__media">…</div>
</section>`),[['split--flip','Picture first on a desktop']]],
['Feature tabs','tabs--feature','s','Several features in one panel, instead of a long row of cards.',demo(wide(L.tabs(id('ft'),[['Studio','table','Browse your data','Look at tables and edit rows in the browser.',P.studio()],['Agent','robot','Ask an agent','Create databases and run migrations in plain words.',P.agent()]].map(([l,i,t,x,a])=>({label:l,icon:i,body:P.feature(t,x,a)})),' tabs--feature')),`<div class="tabs tabs--feature">
  <input class="tabs__input" type="radio" name="uses" id="uses-0" value="0" checked>
  <div class="tabs__list"><label class="tabs__tab" for="uses-0" data-tab="0">Studio</label></div>
  <div class="tabs__panel" data-panel="0">
    <div class="feature">
      <div class="feature__text">…</div>
      <div class="feature__art">…</div>
    </div>
  </div>
</div>`)],
['Timeline','timeline','s','Three or four steps in order. A step holds still in the middle of the screen while the line runs down to the next one and lights it. The scroll position drives all of it, without a script.',
 drawn(230,[[20,0,2,230],[20,0,2,120,'lit'],[8,60,26,26,'lit',6],[60,62,120,12],[60,84,130,7],[60,98,110,7],[240,40,240,110,'glow',10],[8,196,26,26,'',6],[60,198,120,12],[240,186,240,44,'',10]],`<ol class="timeline">
  <li class="step">
    <div class="step__stick">
      <span class="step__node icon-tile">…</span>
      <div class="step__text"><h3 class="heading heading--lg">…</h3><p class="copy">…</p></div>
      <div class="step__art">…</div>
    </div>
  </li>
</ol>`),[['--travel','How far the page scrolls while a step holds'],['--rest','Space before the next step'],['--stick','Where on the screen it holds'],['--lead','How far ahead of that the line lights the next step']]],
['Logo roll','marquee','s','A row without a start or an end. Every logo is easy to read, and only the outer edges fade. Hover slows it down and lights the logo you point at.',demo(wide(L.wall()),`<div class="marquee marquee--logos" data-live style="--speed:1.2">
  <div class="marquee__group">…at least 16 logos…</div>
  <div class="marquee__group" aria-hidden="true">…the same logos…</div>
</div>`),[['marquee--logos','Tiles with a tooltip'],['marquee--names','Company names in a line'],['marquee--reverse','The other direction']]],
['Quote wall','quote-wall','s','Two rows of testimonials that move against each other, 16px apart in both directions.',demo(wide(L.quotes(Q.home)),`<div class="quote-wall">
  <div class="marquee" data-live>…quotes…</div>
  <div class="marquee marquee--reverse" data-live>…quotes…</div>
</div>`)],
['Carousel','carousel','e','A few cards that do not fit side by side. It snaps, and there is nothing to autoplay.',demo(wide(`<div class="carousel" tabindex="0" role="group" aria-label="More posts">${[['post2','Example','Next.js and Prisma Postgres auth','3 min read'],['post3','Example','Next.js and Prisma Postgres demo app','6 min read'],['post1','Guide','How to use Prisma ORM with Next.js','4 min read']].map(x=>post(...x)).join('')}</div>`),'<div class="carousel" tabindex="0" role="group" aria-label="Posts">\n  <article class="post">…</article>\n  <article class="post">…</article>\n</div>')],
['Video','video','s','A poster and a play button. The player only loads after a click.',drawn(180,[[80,4,320,172,'glow',10],[216,68,48,44,'lit',22]],`<a class="video" href="https://www.youtube.com/watch?v=…" data-video="…" aria-label="Play video: …">
  <img class="video__poster" src="assets/img/ormvideo.webp" alt="" width="1280" height="720">
  <span class="video__play">…</span>
</a>`)],
['Product stack','stack','s','Products in one column, linked by the file they share. Words on one side, a picture on the other, and the sides alternate.',demo(wide(`<div class="stack"><article class="stack__item"><div class="stack__text"><span class="tag tag--caps">${icon('tree-structure')}Data layer</span><h3 class="heading heading--lg">Prisma ORM</h3><p class="copy">The contract your whole stack is built around.</p></div><div class="stack__art">${L.svg(200,150,L.db(100,110,{w:64,n:3,lit:1}))}</div></article>${H.joint}</div>`))],
['Two ways','duel','s','The same job done twice, side by side. Ours is the lit side.',demo(wide(H.duel)),[['duel__side--lit','The side you recommend']]],
['Filtered list','feed','s','A long list with search and one set of filters. The filters stand next to the list on a desktop and above it on a phone.',demo(wide(F.feed({search:'Search posts',groups:[['Topic','sample-topic',F.options('All posts',['ORM','AI'],[['ORM'],['AI']])]]},[['2026-05-06','Data Migrations in Prisma 8','Backfill columns and move data in TypeScript.','ORM'],['2026-05-20','Agentic Engineering at Prisma','How our agents work across repositories.','AI']].map(([d,t,p,g])=>F.item({iso:d,date:F.day(d),title:t,href:'https://www.prisma.io/blog',text:p,tags:[g]})).join(''))))],
['Story card','story','s','One customer story: the logo, the fact that stands out, and the title. The whole card is the link.',demo(wide(`<div class="stories">${CU.sample}</div>`))],
['Package card','package','s','A package of the community with its links to npm and GitHub.',demo(wide(`<div class="packages">${E.sample}</div>`))],
['Silent video','clip','s','Plays without sound while it is on screen, with a stop and a sound button. With reduced motion it waits for a click.',demo(wide(L.clip('jFm41OPnOUc','Prisma’s MCP server','mcpvideo.webp')))],
['Closing','closing','s','The last block before the footer: one line, one button, one reassurance.',drawn(150,[[0,0,480,150,'glow',8],[130,34,220,18],[160,62,160,8],[160,86,76,24,'lit',5],[244,86,76,24,'',5],[190,126,100,6]],`<section class="section closing">
  <canvas class="field field--edges" data-field="grid" aria-hidden="true"></canvas>
  <h2 class="title">Ready to try Prisma?</h2>
  <p class="copy">Deploy a Postgres database instantly.</p>
  <div class="button-row button-row--center">…</div>
  <p class="note">Free to get started, no credit card needed.</p>
</section>`)],
]],
['Illustrations','shapes',[
['Database','db','s','Discs that land one by one on one glowing base. Hover opens the stack. The lit one has a beam, and there is only one per picture.',demo(`<div class="example__wide" data-live>${L.svg(420,170,L.db(80,130,{n:2,gap:20})+L.db(210,130,{n:3,gap:20,from:2})+L.db(340,130,{n:4,gap:20,from:4,lit:1}))}</div>`,`// src/lib.cjs, while building
L.db(340, 130, { n: 4, gap: 20, lit: 1 })`),[['n','Number of discs'],['lit','The one that matters: brighter base and a beam'],['ground','0 removes the base, for small ones in a group']]],
['Ways to start','launch','s','Two cards in the header of the homepage: a repo, or an agent. The command types itself.',demo(wide(H.launch))],
['Step scenes','scene','s','Small isometric scenes with one vocabulary: the app is a cube, the contract a sheet, the data a database.',demo(wide(H.scenes),'// src/steps.cjs and src/iso.cjs, while building')],
['World map','world','s','Dots for land, lines between homes, and a lit band for the time zones of the team.',demo(wide(CA.world))],
['Day line','day','s','A few moments of one day on a line. Work stays on the upper lane, life dips to the lower one.',demo(wide(CA.agenda))],
['Three databases','trio','s','Growth from left to right. They appear one after the other, joined by arrows.',demo(`<div class="example__wide" data-live>${P.trio({logo:112})}</div>`,`// src/parts.cjs, while building
P.trio({ logo: 112 })`)],
['Moving backgrounds','field','s','A canvas behind a hero or a closing, always the full width. It follows the pointer, and a click sends a ring outwards.',
 demo(wide(`<div class="field-demos">${[['streaks','Customers'],['grid','Product heroes and closings'],['dots','About, Support'],['code','MCP']].map(([k,u])=>`<div class="field-demos__item">${L.field(k)}<p class="field-demos__label"><code>${k}</code><span class="note">${u}</span></p></div>`).join('')}</div>`),'<canvas class="field" data-field="grid" aria-hidden="true"></canvas>')],
['Prism','field--prism','s','The prism from techboi.design, in Prisma teal. Drag to turn it. Homepage hero only: one strong picture per site.',
 demo(wide(`<div class="field-demos__item field-demos__item--tall"><canvas class="field field--prism" data-prism aria-hidden="true"></canvas><p class="field-demos__label"><code>data-prism</code><span class="note">Drag me</span></p></div>`),'<canvas class="field field--prism" data-prism aria-hidden="true"></canvas>')],
]],
['Documentation','book-open',[
['Docs callout','callout','s','A tip next to the text it belongs to.',demo(wide(D.callout('Want to learn more?','Callouts hold a tip next to the text it belongs to.')))],
['Type table','type-row','e','Props and options. The row shows name and type, and opens for the details.',demo(wide(`<div class="accordion-group">${type('name','boolean | null','Shows the name next to the icon.')}${type('fn','function','Called with the name of the user.','<dl class="type-facts"><dt>Type</dt><dd><code>(name: string) =&gt; string</code></dd><dt>Returns</dt><dd>The user ID</dd></dl>')}${type('options?','Partial&lt;object&gt;','Extra settings, all optional.')}</div>`))],
['Numbered guide','doc-steps','e','A task with an order, with room for text and code under every step.',demo(wide(`<ol class="doc-steps">${[['Create a database','Run one command, no account needed.'],['Connect your app','Paste the connection string.'],['Ship it','Deploy from your repo.']].map(([a,b])=>`<li class="doc-steps__item"><h3 class="heading heading--sm">${a}</h3><p class="docs__text">${b}</p></li>`).join('')}</ol>`))],
['Docs card','doc-card','e','The next page to read, with one line on what is in it.',demo(wide(`<div class="doc-cards">${[['docs','rocket-launch','Quick start','Your first app in five steps.'],['stack','stack','Next.js','Prisma in your stack.']].map(([k,i,t,x])=>L.link(k,`${L.tile(i,' icon-tile--sm')}<span class="doc-card__text"><span class="doc-card__title">${t}</span><span class="small">${x}</span></span>`,'doc-card')).join('')}</div>`))],
]],
];
module.exports={GROUPS,N,where,code,table,c};
