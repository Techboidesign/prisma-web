const L=require('../lib.cjs'),P=require('../parts.cjs'),T=require('../team.cjs');const {button,section}=L;
const pic=(f,alt)=>`<img class="picture" src="assets/img/${f}.webp" alt="${alt}" width="1092" height="612" loading="lazy">`;
module.exports={slug:'about',title:'About | Prisma',desc:'Our mission is to unlock productivity for developers by bringing delightful ways to build with data.',scripts:['field'],body:`
<section class="section hero hero--glow">${L.field('dots')}
<div class="hero__body"><h1 class="display">Join Prisma</h1><p class="subtitle" style="--i:1">Our mission is to unlock productivity for developers by bringing delightful ways to build with data. Data DX is at the core of all our products.</p></div></section>
${section(L.cards([
{icon:'code',title:'Built on open source',text:'Prisma evolved from an open-source project to the <a class="link" href="orm.html">most downloaded ORM in the Node.js ecosystem</a>, powered by our commitment to improving DX and a strong community.'},
{icon:'recycle',title:'Constant support',text:'We equip developers with the right tools at every stage of development, whether they are building, fortifying, or growing their applications.'},
{icon:'cubes-three',title:'Amazing Data DX',text:'Applying Data DX principles to all our products, we create simple solutions for complex problems, making building with data more accessible, regardless of team size.'}].map(c=>({icon:c.icon==='cubes-three'?'cube':c.icon,...{title:c.title,text:c.text}}))),{cls:'section--flush',label:'What we stand for'})}
${T.photos}
${T.investors}
${P.split('Open source','The Prisma FOSS Fund','To support the OSS community and help fund the ecosystem around Prisma, we started our Free and Open Source Software (FOSS) Fund in April 2022. Each month Prisma donates a one-off amount of $500 to a selected open-source project.',pic('foss','The Prisma FOSS Fund, a network of projects around a coin'))}
${P.split('Climate change','Caring for the planet','Prisma is committed to supporting initiatives that raise awareness about and combat the effects of climate change. We will all be affected by this, and we owe it to the places, people, and wildlife of this planet to make substantial changes and reduce our impact on the climate.',pic('climate','Two hands holding a heart in front of a dotted globe'),{flip:1,cls:' section--flush'})}
${L.cta('Join the team','We’re always excited to talk to more people who share our vision to empower developers to build data-driven applications.',button('View open positions','careers.html#open-roles'))}`};
