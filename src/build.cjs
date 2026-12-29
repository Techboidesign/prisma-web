// node build.cjs : writes one plain HTML file per page into dist/. The published pages have no framework and no dependencies.
const fs=require('fs'),path=require('path');const L=require('./lib.cjs'),C=require('./chrome.cjs'),S=require('./system.cjs');const OUT=path.join(__dirname,'../dist');
// Ties the last two words of a text together, so a line never ends on a single word where text-wrap is not supported or not enough
const tie=h=>h.replace(/([^\s<>=]{1,14}) ([^\s<>=]{1,15})(<\/(h[1-4]|p|dd|li|blockquote|figcaption)>)/g,(m,a,b,end,tag)=>a.length+b.length>(tag==='h1'||tag==='h2'?13:tag[0]==='h'?16:27)?m:`${a}&nbsp;${b}${end}`);
const only=process.argv.slice(2);
for(const f of fs.readdirSync(__dirname+'/pages')){const p=require('./pages/'+f);for(const g of [].concat(p)){if(only.length&&!only.includes(g.slug))continue;
const s=['reveal','live','roll','copy',...(g.scripts||[])];
const h=`<!doctype html>
<html lang="en" data-theme="dark"${g.orm?' data-product="orm"':''}>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${g.title}</title>
<meta name="description" content="${g.desc}">
<meta name="theme-color" content="#030712">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/mona.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="styles/styles.css">
${g.looks?'<link rel="stylesheet" href="styles/looks.css">\n':''}<script src="scripts/theme.js"></script>${g.looks?'\n<script src="scripts/looks.js"></script>':''}
${s.map(x=>`<script src="scripts/${x}.js" defer></script>`).join('\n')}
</head>
<body>
${C.sprite}
${g.system?S.shell(g):`${C.header(g.slug)}
<main id="main">
${g.body}
</main>
${C.footer(g.slug)}${g.looks?require('./looks.cjs').panel:''}`}
</body>
</html>
`;fs.writeFileSync(path.join(OUT,(g.slug==='home'?'index':g.slug)+'.html'),tie(h));console.log(g.slug,Math.round(h.length/1024)+'K')}}
