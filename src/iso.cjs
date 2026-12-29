// Isometric drawing. Everything in a picture stands on one floor plan seen from above:
// x runs to the lower right, y to the lower left, up is a negative z. (cx, cy) is where the middle of the floor sits
const L=require('./lib.cjs');const {glyph}=L;
const A=.866;
module.exports=(cx,cy=0)=>{
const at=(x,y,z=0)=>[cx+A*(x-y),cy+(x+y)/2+z].map(n=>+n.toFixed(1)).join(' ');
// A box with round corners: the outline of its sides and its top. The outline is one closed line, so nothing sticks out where two boxes meet
const box=(x,y,hx,hy,r,z,h,i,c='',extra='')=>{
const ring=[[-1,1],[1,1],[1,-1],[-1,-1]].flatMap(([sx,sy],q)=>[0,1].map(n=>{const k=.26522*r,t0=[Math.PI,Math.PI*.75][n]-q*Math.PI/2,t1=t0-Math.PI/4,p=t=>[x+sx*(hx-r)+r*Math.cos(t),y+sy*(hy-r)+r*Math.sin(t)],d=t=>[k*Math.sin(t),-k*Math.cos(t)],[a,b]=[p(t0),p(t1)],[u,v]=[d(t0),d(t1)];return {a,b,m:[a[0]+u[0],a[1]+u[1]],n:[b[0]-v[0],b[1]-v[1]]}}));
const run=(l,z)=>l.map(o=>`L${at(...o.a,z)}C${at(...o.m,z)} ${at(...o.n,z)} ${at(...o.b,z)}`).join('');
const side='M'+run(ring.slice(1,5),z).slice(1)+run([...ring.slice(5),ring[0]],z-h)+'Z',top='M'+(run(ring,z-h)+'Z').slice(1);
return `<g class="iso__part${c}" style="--i:${i}"><path class="iso__side" d="${side}"/><path class="iso__top" d="${top}"/>${extra}</g>`};
const flat=(x,y,z,body)=>`<g transform="matrix(.866 .5 -.866 .5 ${at(x,y,z)})">${body}</g>`; // lies on the floor or on a top
const wall=(x,y,z,body)=>`<g transform="matrix(.866 .5 0 1 ${at(x,y,z)})">${body}</g>`; // hangs on the side that faces the lower left
const sign=(n,x,y,z,s)=>flat(x,y,z,glyph(n,-s/2,-s/2,s,'iso__sign'));
return {at,box,flat,wall,sign}};
