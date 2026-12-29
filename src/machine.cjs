// Prisma Compute as a machine, taken apart. From top to bottom: the lid, the four parts
// (AI agents, APIs, jobs and the Postgres database they share), and the board they plug into
const L=require('./lib.cjs');const {svg,mark}=L;
const CX=232,{at,box,flat,sign}=require('./iso.cjs')(CX);
const drop=(x,y,z,h)=>`<path class="illo__line illo__line--dash flow" d="M${at(x,y,z)}v${h}"/>`;
const label=(x,y,to,t,i,sub)=>{const left=to<x;return `<g class="machine__label pop${left?' machine__label--left':''}" style="--i:${i}"><path class="machine__lead" d="M${x} ${y}H${to}"/><text class="machine__name" x="${to+(left?-7:7)}" y="${y+5}">${t}</text>${sub?`<text class="machine__note" x="${to+(left?-7:7)}" y="${y+21}">${sub}</text>`:''}</g>`};
const layer=(name,n,x,attr='')=>`<g class="machine__layer machine__layer--${name}" style="--n:${n}"${attr}>${x}</g>`;
const LID=82,PARTS=208,BOARD=246,F=BOARD-9,Q=28;

// The board: a socket for each part, and the traces between them
const socket=(x,y)=>flat(x,y,F,'<rect class="machine__socket" x="-23" y="-23" width="46" height="46" rx="5"/>');
const board=layer('board',0,`<ellipse class="base__glow" cx="${CX}" cy="${BOARD+14}" rx="150" ry="70"/>`+box(0,0,64,64,12,BOARD,9,1,' iso__part--dark')
+[[-Q,-Q],[Q,-Q],[-Q,Q],[Q,Q]].map(p=>socket(...p)).join('')
+flat(0,0,F,`<path class="illo__line blink" d="M-5 -34H5M-5 -22H5M-5 22H5M-5 34H5M-34 -5V5M-22 -5V5M22 -5V5M34 -5V5"/>`));

// AI agents: a processor with pins. APIs: a box with ports. Jobs: cards in a rack. Postgres: the lit database
const G=22,pins=[-14,-5,4,13].map(p=>`<path class="illo__line" d="M${at(-Q+p,-Q+G,PARTS-3)}v7M${at(-Q+G,-Q+p,PARTS-3)}v7"/>`).join('');
const ports=[-13,0,13].map(p=>`<path class="machine__port" d="M${at(-Q+p-4,Q+G,PARTS-5)}L${at(-Q+p+4,Q+G,PARTS-5)}L${at(-Q+p+4,Q+G,PARTS-13)}L${at(-Q+p-4,Q+G,PARTS-13)}z"/>`).join('');
const legs=(x,y)=>drop(x-G,y+G,PARTS,F-PARTS)+drop(x+G,y+G,PARTS,F-PARTS)+drop(x+G,y-G,PARTS,F-PARTS);
const [,dbX,dbY]=[0,CX+.866*2*Q,PARTS];
const parts=layer('parts',1,label(CX-6,PARTS-47,96,'AI agents',11)+label(+(CX-.866*70).toFixed(1),PARTS-9,96,'APIs',12)+label(dbX,PARTS-28,352,'Prisma Postgres',13,'same region')+label(CX+14,PARTS+22,352,'Jobs',14)
+legs(-Q,-Q)+pins+box(-Q,-Q,G,G,5,PARTS,8,4)+box(-Q,-Q,16,16,4,PARTS-8,3,5,' iso__part--core')+sign('robot',-Q,-Q,PARTS-11,23)
+legs(-Q,Q)+box(-Q,Q,G,G,5,PARTS,18,6)+ports+sign('brackets-curly',-Q,Q,PARTS-18,26)
+drop(Q,Q-G,PARTS,F-PARTS)+drop(Q+G,Q-G,PARTS,F-PARTS)+L.db(dbX,dbY+3,{w:50,n:3,h:11,gap:15,from:5,lit:1})
+legs(Q,Q)+[Q-13,Q,Q+13].map((y,i)=>box(Q,y,G,3.4,1.5,PARTS,24,8+i)).join(''));
const lid=layer('lid',3,label(CX+.866*64,LID-16,352,'Prisma Compute',10)+box(0,0,64,64,12,LID,9,2,' iso__part--dark')+flat(0,0,LID-9,`<g class="machine__logo">${mark().replace('<svg ','<svg x="-21" y="-25" width="42" height="50" ')}</g>`),' data-last');
// The label lines are drawn first, so every part covers the end of its own line
// Rings around it for the press. They get fainter with the distance and are gone before the picture ends
const R=Array.from({length:10},(_,i)=>84+i*13+i*i*.6);
const waves=R.map((r,i)=>`<g transform="translate(${CX} ${BOARD}) matrix(.866 .5 -.866 .5 0 0)" opacity="${(.4*(1-i/R.length)**1.6).toFixed(3)}"><rect class="wave" style="--i:${i}" x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" rx="${Math.round(r*.21)}"/></g>`).join('');
module.exports=svg(478,324,`<g class="machine__waves">${waves}</g>`+board+parts+lid,'machine','Prisma Compute taken apart: a lid, four parts for AI agents, APIs, jobs and Prisma Postgres, and the board they share');
