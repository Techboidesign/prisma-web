// Three visual directions for the homepage, to compare in the browser. The words and the page stay the same; styles/looks.css
// changes type, colour, layout and what happens while you scroll. This file holds the panel that switches them
const machine=require('./machine.cjs'),L=require('./lib.cjs');
const LOOKS=[
['current','Current','Mona Sans, teal on black',['#030712','#2dd4bf','#f9fafb']],
['blueprint','Blueprint','Mono on deep blue, adjustable',['#070b22','#2dd4bf','#ffffff']],
['dots','Dot matrix','Clean type, LED pixels',['#111315','#2dd4bf','#dfe3e1']],
['velvet','Velvet','Current colours, wide type',['#030712','#2dd4bf','#f9fafb']]];
exports.LOOKS=LOOKS;
exports.art=`<div class="look-art look-art--blueprint" aria-hidden="true">${machine}</div>`;
// Blueprint: lightness and hue of the paper
const BLUES=[['Abyss',.11,262],['Night',.16,266],['Navy',.2,254],['Ink',.2,274],['Indigo',.24,282],['Cobalt',.29,266]];
const range=(id,label,min,max,step,value)=>`<div><label class="looks-tune__label" for="tune-${id}">${label}</label><input class="looks-tune__range" type="range" id="tune-${id}" min="${min}" max="${max}" step="${step}" value="${value}" data-tune="${id}"></div>`;
const tune=`<div class="looks-tune" id="looks-tune" popover><fieldset><legend class="looks-tune__label">Background</legend><div class="looks-tune__row">${BLUES.map(([n,l,h])=>`<label class="looks-tune__option looks-tune__option--colour" for="blue-${n.toLowerCase()}" style="--l:${l};--h:${h}"><input class="looks-tune__input" type="radio" name="blue" id="blue-${n.toLowerCase()}" data-l="${l}" data-h="${h}"${n==='Night'?' checked':''}>${n}</label>`).join('')}</div></fieldset>
${range('l','Dark to light',.07,.32,.005,.16)}${range('h','Blue to violet',240,300,1,266)}
<fieldset><legend class="looks-tune__label">Paper</legend><div class="looks-tune__row looks-tune__row--grid">${[['lines','Grid'],['dots','Dots'],['none','Plain']].map(([v,t],i)=>`<label class="looks-tune__option" for="grid-${v}"><input class="looks-tune__input" type="radio" name="grid" id="grid-${v}" value="${v}"${i?'':' checked'}>${t}</label>`).join('')}</div></fieldset></div>`;
exports.panel=`<div class="looks"><button class="looks__step" type="button" data-look-step="-1" aria-label="Previous style">${L.icon('caret-left')}</button><button class="looks__open" type="button" popovertarget="looks"><span class="looks__label">Style</span><span class="looks__now">Current</span></button><button class="looks__step" type="button" data-look-step="1" aria-label="Next style">${L.icon('caret-right')}</button><button class="looks__step looks__tune" type="button" popovertarget="looks-tune" aria-label="Adjust Blueprint">${L.icon('sliders-horizontal')}</button></div>${tune}
<div class="looks-list" id="looks" popover><fieldset><legend class="looks-list__title">Pick a style for the homepage</legend>${LOOKS.map(([k,n,t,c],i)=>`<label class="looks-list__item" for="look-${k}"><input class="looks-list__input" type="radio" name="look" id="look-${k}" value="${k}"${i?'':' checked'}><span class="looks-list__swatch" style="background:linear-gradient(135deg,${c[0]} 50%,${c[1]} 50% 78%,${c[2]} 78%)"></span><span class="looks-list__text"><span class="looks-list__name looks-list__name--${k}">${n}</span><span class="looks-list__note">${t}</span></span></label>`).join('')}</fieldset></div>`;
