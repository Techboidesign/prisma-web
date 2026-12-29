// Define, Deploy, Iterate: the three steps of prisma.io, drawn as small isometric scenes. The app is a cube, the contract a sheet, the data a database
const L=require('./lib.cjs'),iso=require('./iso.cjs');const {svg,db}=L;
const text=(x,y,t,i,c='')=>`<text class="scene__text pop${c}" style="--i:${i}" x="${x}" y="${y}">${t}</text>`;
const wire=(d,i)=>`<path class="scene__wire" pathLength="1" style="--i:${i}" d="${d}"/><path class="scene__light" pathLength="100" style="--i:${i}" d="${d}"/>`;
const num=s=>s.split(' ').map(Number);
// Lines of code on a sheet: [start, length, lit]
const code=(l,from)=>l.map(([x,y,w,lit],i)=>`<path class="scene__code${lit?' scene__code--lit':''}" pathLength="1" style="--i:${from+i}" d="M${x} ${y}h${w}"/>`).join('');

const define=(()=>{const {at,box,flat}=iso(142,96);const out=[-32,0,32],names=['ORM','Migrations','Data layer'];
return `<ellipse class="base__glow" cx="112" cy="92" rx="130" ry="62"/>`+out.map((y,i)=>{const [nx,ny]=num(at(82,y,-3));return wire(`M${at(16,y,-3)}L${at(76,y,-3)}`,9+i*2)+`<g class="pop" style="--i:${12+i*2}"><ellipse class="scene__node" cx="${nx}" cy="${ny}" rx="8" ry="4.6"/><ellipse class="scene__core blink" style="--i:${i}" cx="${nx}" cy="${ny}" rx="3" ry="1.8"/></g>`+text(nx+15,ny+4,names[i],13+i*2)}).join('')
+box(-36,0,52,50,7,0,8,0)+flat(-36,0,-8,`<text class="scene__file scene__file--small pop" style="--i:2" x="-42" y="-28">contract.prisma</text>`+code([[-40,-12,34],[2,-12,20],[-32,2,22],[-2,2,34,1],[-32,16,30],[6,16,18],[-40,30,12]],3))})();

const cube=(I,x,i,{cls='',z=0,sign='cpu',face}={})=>I.box(x,0,25,25,4,z,42,i,cls,I.sign(sign,x,0,z-42,26)+I.wall(x-17,25,z-27,face||code([[0,0,22],[0,8,30,1],[0,16,16]],i+3)));
const sheet=(I,x,i)=>I.box(x,0,17,17,3,0,5,i,'',I.flat(x,0,-5,code([[-10,-7,20],[-10,0,14],[-10,7,18]],i+1)));

const deploy=(()=>{const I=iso(180,112),[dx,dy]=num(I.at(76,0));
return I.flat(0,0,0,`<rect class="scene__region flow" x="-112" y="-54" width="224" height="108" rx="10"/><text class="scene__file pop" style="--i:14" x="-98" y="45">one region</text>`)
+wire(`M${I.at(-42,0,-3)}L${I.at(76,0,-3)}`,9)+cube(I,-70,2)+sheet(I,6,5)+db(dx,dy+6,{w:50,n:3,h:12,gap:16,from:5,lit:1})})();

// A loop without an end: the live version steps back, a new one lands with a fault, the arc brings the data over,
// the reload sign turns and the fault is gone. The last picture of a round is the first one of the next.
// Without motion it shows version one next to a sound version two
const iterate=(()=>{const I=iso(190,122),[dx,dy]=num(I.at(94,0)),[ax,ay]=num(I.at(-100,0,-46)),[bx,by]=num(I.at(-24,0,-48));const arc=`M${ax} ${ay}C${ax+8} ${ay-44} ${bx-4} ${by-52} ${bx} ${by}`;
const lines=mid=>`<path class="scene__code" d="M0 0h22M0 16h16"/><path class="scene__code scene__code--lit${mid}" d="M0 8h30"/>`;
const app=(x,i,turn,mid='',cls='')=>I.box(x,0,25,25,4,0,42,i,cls,I.flat(x,0,-42,`<g class="${turn}">${L.glyph('arrows-clockwise',-13,-13,26,'iso__sign')}</g>`)+I.wall(x-17,25,-27,lines(mid)));
const [v1x,v1y]=num(I.at(-100,25)),[v2x,v2y]=num(I.at(-24,25));
const names=(x,y,first)=>[1,2,3,0].map((n,k)=>`<text class="scene__text scene__text--mid scene__version${n?'':' scene__version--first'}" style="--k:${k}" x="${x}" y="${y}">v${first+n}</text>`).join('');
return `<g class="scene__old">${app(-100,1,'','',' iso__part--ghost')}</g>`+wire(`M${I.at(2,0,-3)}L${I.at(94,0,-3)}`,10)+`<g class="scene__leaving">${app(-24,3,'')}</g><g class="scene__new">${app(-24,3,'scene__turn',' scene__code--fault')}</g>`+sheet(I,42,6)+db(dx,dy+6,{w:46,n:3,h:11,gap:15,from:6,lit:1})
+`<path class="scene__arc" pathLength="1" d="${arc}"/><path class="scene__light scene__light--arc" pathLength="100" d="${arc}"/>`+names(v1x-6,v1y+12,1)+names(v2x-6,v2y+12,2)})();
const scene=(body,x,y,label)=>`<div class="scene" data-live>${svg(300,188,body,'',label).replace('viewBox="0 0','viewBox="'+x+' '+y)}</div>`;
module.exports=[scene(define,0,-2,'A contract that feeds the ORM, the migrations and the data layer'),scene(deploy,30,13,'An app, its contract and its database in one region'),scene(iterate,38,2,'Version one is replaced by a fixed version two, on the same database')];
