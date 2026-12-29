// A list people can filter and search: Blog, Changelog and Ecosystem share it. Works with scripts/filter.js
const L=require('./lib.cjs');const {icon}=L;
const kebab=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-');
// groups: [legend, name, [[value, label, count]]]. The first option of a group shows everything
const side=({groups,search,extra=''})=>`<div class="feed__side">${search?`<div class="search feed__search">${icon('magnifying-glass')}<label class="visually-hidden" for="feed-search">${search}</label><input class="search__input" id="feed-search" type="search" placeholder="${search}" data-filter-text></div>`:''}${groups.map(([legend,name,l])=>`<fieldset class="feed__group"><legend class="feed__legend">${legend}</legend><div class="feed__options">${l.map(([v,t,n],i)=>`<input class="feed__input" type="radio" name="${name}" id="${name}-${v}" value="${v}"${i?'':' checked'}><label class="feed__option" for="${name}-${v}">${t}<span class="feed__count">${n}</span></label>`).join('')}</div></fieldset>`).join('')}${extra}</div>`;
const none='<p class="feed__none" role="status" data-filter-none hidden>Nothing matches. Try another word, or show everything.</p>';
const feed=(o,main)=>`<div class="feed" data-filter>${side(o)}<div class="feed__main">${main}${none}</div></div>`;
// Counts per tag, for the options
const options=(all,tags,items)=>[['all',all,items.length],...tags.map(t=>[kebab(t),t,items.filter(x=>x.includes(t)).length])];
const item=({date,iso,title,href,text,tags,foot='',lit})=>`<article class="feed__item${lit?' feed__item--lit':''}" data-tags="${tags.map(kebab).join(' ')}"><time class="feed__date" datetime="${iso}">${date}</time><div class="feed__body"><h3 class="heading"><a class="feed__link" href="${href}"${/^http/.test(href)?' target="_blank" rel="noopener"':''}>${title}</a></h3><p class="copy">${text}</p><div class="feed__foot">${tags.map(t=>`<span class="tag tag--neutral">${t}</span>`).join('')}${foot}</div></div></article>`;
const day=iso=>new Date(iso+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const month=iso=>new Date(iso+'T12:00:00Z').toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'});
// A company logo as a shape, so it takes the colour of the theme
const SIZE=JSON.parse(L.fs.readFileSync(__dirname+'/assets/logos.json','utf8'));
const logo=(name,k=.42)=>{const key=name.toLowerCase(),s=SIZE[key];return s?`<span class="company-logo" role="img" aria-label="${name}" style="width:${Math.round(s[0]*k)}px;aspect-ratio:${s[0]}/${s[1]};mask-image:url(assets/img/logo-${key}.webp)"></span>`:L.fresh(L.art.companies[name]).replace('<svg aria-hidden="true" ',`<svg class="company-logo company-logo--drawn company-logo--${key}" role="img" aria-label="${name}" `)};
module.exports={feed,item,options,day,month,kebab,logo};
