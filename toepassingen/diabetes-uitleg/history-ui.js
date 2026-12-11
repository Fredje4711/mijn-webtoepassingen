(() => {
'use strict';
const H=window.foodHistory;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bound=(s,max)=>Math.max(1,Math.min(max,Math.trunc(Number(s)||1)));
function context(params){
 const match=/^stap-(\d+)$/.exec(params.get('van')||'');
 const step=match?bound(match[1],chapter.steps.length):2;
 const panel=bound(params.get('beeld'),chapter.steps[step-1].panels.length);
 const pos=Math.max(0,Math.min(100000,Number(params.get('positie'))||0));
 return {step,panel,pos,query:`van=stap-${step}&beeld=${panel}&positie=${pos}`};
}
function returnLink(c){return `#stap-${c.step}?beeld=${c.panel}&positie=${c.pos}`;}
function refs(ids){return `<ol class="source-list">${ids.map(i=>`<li><a href="${H.sources[i].url}" target="_blank" rel="noopener noreferrer">${esc(H.sources[i].title)}</a><p>${esc(H.sources[i].scope)}</p></li>`).join('')}</ol>`;}
function graphic(card){
 const {t,box,arrow}=sceneKit;
 return `<svg viewBox="0 0 400 330" role="img" aria-labelledby="history-visual-title"><title id="history-visual-title">${esc(card.visual.join(' → '))}. Eigen verklarend schema; geen historisch document.</title><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3 0 6" fill="none" stroke="#427481" stroke-width="1.5"/></marker></defs>${card.visual.map((s,i)=>`<circle cx="35" cy="${52+i*110}" r="22" fill="#77604a"/><text x="35" y="${59+i*110}" text-anchor="middle" fill="white" class="history-number">${i+1}</text>`+box(75,18+i*110,310,69,i===1?'#f2e5cf':'#fffaf1')+t(230,60+i*110,esc(s),'history-label')+(i<2?(card.kind==='process'?arrow(230,93+i*110,230,119+i*110):`<path d="M35 ${78+i*110}v56" stroke="#b69c78" stroke-width="2"/>`):'')).join('')}</svg>`;
}
window.renderHistoryIndex=(main,params)=>{
 const c=context(params);main.innerHTML=`<div class="history-shell"><a href="${returnLink(c)}">← Naar de lichaamsuitleg · stap ${c.step}, beeld ${c.panel}</a><p class="eyebrow">De historische laag</p><h1>Geschiedenis van voeding en diabetes</h1><p class="history-lead">${H.intro}</p><section class="history-feature"><span class="badge">Volledig uitgewerkt · ${H.cards.length} delen</span><h2>${H.title}</h2><p>Van katoenzaadolie en Crisco tot Keys, Yudkin, industrie-invloed en de huidige Belgische en Amerikaanse adviezen.</p><a class="button primary" href="#geschiedenis-suiker-en-vet?deel=1&${c.query}">Open de tijdlijn →</a></section><section class="upcoming"><h2>Vervolgonderzoek</h2><p>Deze onderwerpen zijn gepland, nog niet uitgewerkt. Er zijn daarom geen links naar lege hoofdstukken.</p><ul><li>Voeding vóór 1900 en de ontwikkeling van margarine</li><li>Ontdekking van insuline en veranderingen in diabeteszorg</li><li>Van landbouwbeleid naar supermarkt en voedingsomgeving</li><li>Wereldwijde groei van diabetes: aantallen, leeftijd en meetmethoden</li><li>Belgische voedingsgewoonten door de tijd</li></ul></section><p class="caption">Broncontrole ${H.checked} · een historische broncontrole is geen onafhankelijke medische beoordeling.</p></div>`;
};
window.renderHistory=(main,params)=>{
 const c=context(params),i=bound(params.get('deel'),H.cards.length)-1,s=H.cards[i];
 const route=n=>`#geschiedenis-suiker-en-vet?deel=${n+1}&${c.query}`;
 main.innerHTML=`<div class="history-shell"><div class="course-top"><a class="return-to-lesson" href="${returnLink(c)}">← Verder met stap ${c.step}, beeld ${c.panel}</a><a href="#geschiedenis?${c.query}">Historisch overzicht</a></div><p class="eyebrow history-eyebrow">Suiker, vet en de ontwikkeling van advies</p><nav class="history-timeline" aria-label="Historische delen">${H.cards.map((a,j)=>`<a href="${route(j)}" ${j===i?'aria-current="step"':''}><span>${j+1}</span>${esc(a.year)}</a>`).join('')}</nav><div class="history-heading"><p class="part-label">Deel ${i+1} van ${H.cards.length} · ${s.year}</p><h1>${s.title}</h1></div><article class="history-grid"><div><h2 class="history-question">${s.question}</h2><p class="core">${s.answer}</p><p>${s.body}</p></div><figure class="history-figure">${graphic(s)}<figcaption>Eigen verklarend schema · geen historische afbeelding${s.kind==='process'?'': ' · verbindingslijnen bewijzen geen oorzaak'}</figcaption></figure></article><section class="evidence-grid" aria-label="Kritische beoordeling"><div class="evidence-card"><span class="evidence-label">Wat is onderbouwd?</span><p>${s.known}</p></div><div class="evidence-card boundary"><span class="evidence-label">Waar ligt de grens?</span><p>${s.limit}</p></div></section><div class="takeaway"><strong>Neem deze vraag mee</strong><p>${s.take}</p></div><details class="details-block"><summary>Bekijk de bronnen en hun beperkingen (${s.refs.length})</summary><p>Gecontroleerd op ${H.checked}. De toegang en het soort bron staan bij iedere verwijzing.</p>${refs(s.refs)}</details><nav class="lesson-nav" aria-label="Historische navigatie"><a class="button" href="${i?route(i-1):'#geschiedenis?'+c.query}">← ${i?'Vorig deel':'Overzicht'}</a><a class="button primary" href="${i<H.cards.length-1?route(i+1):returnLink(c)}">${i<H.cards.length-1?'Volgend deel →':'Verder met het lichaam →'}</a></nav><a class="return-bottom" href="${returnLink(c)}">Terug naar mijn plek: stap ${c.step}, beeld ${c.panel}</a></div>`;
};
window.enhanceLesson=(i,p)=>{
 const base=chapter.steps[i],panels=base.panels;
 const route=(step,panel)=>`#stap-${step+1}?beeld=${panel+1}`;
 document.querySelector('.part-label').textContent=`${base.part} · beeld ${p+1} van ${panels.length}`;
 const jump=document.createElement('nav');jump.className='image-jump';jump.setAttribute('aria-label','Beelden binnen deze stap');
 jump.innerHTML=panels.map((s,j)=>`<a href="${route(i,j)}" ${j===p?'aria-current="step"':''} aria-label="Beeld ${j+1}: ${esc(s.title)}">${j+1}</a>`).join('')+`<span>${panels.length===1?'Eén overzichtsbeeld':'Eén proces, in kleine beelden'}</span>`;
 document.querySelector('.lesson').before(jump);
 if(['sugarTypes','foodMatrix','sugarRoutes'].includes(panels[p].scene)){document.querySelector('.legend').insertAdjacentHTML('beforeend','<span><span class="f-icon" aria-hidden="true">F</span>Fructose</span>');}
 const next=p<panels.length-1?route(i,p+1):i<14?route(i+1,0):'#vragen';
 const prev=p?route(i,p-1):i?route(i-1,chapter.steps[i-1].panels.length-1):'#onderwerpen';
 const hint=p<panels.length-1?panels[p+1].title:i<14?chapter.steps[i+1].title:'Drie vragen zonder score';
 document.querySelector('.lesson-nav').innerHTML=`<a class="button" href="${prev}">← Vorige</a><div class="next-group"><p class="next-hint">Hierna: ${hint}</p><a class="button primary" href="${next}">${p<panels.length-1?'Volgend beeld':i<14?'Volgende stap':'Even terugblikken'} →</a></div>`;
 if(base.history){
 const aside=document.createElement('aside');aside.className='history-invitation';aside.innerHTML=`<span class="badge">Vrijblijvende historische uitstap</span><h2>Hoe veranderden onze ideeën over suiker en vet?</h2><p>Onderzoek de rol van wetenschap, industrie en voedingsbeleid. Je keert daarna terug naar ditzelfde beeld.</p><a class="button history-entry" href="#geschiedenis-suiker-en-vet?deel=1&van=stap-${i+1}&beeld=${p+1}">Ontdek de geschiedenis →</a>`;
 document.querySelector('.lesson-nav').before(aside);
 aside.querySelector('a').addEventListener('click',e=>{e.currentTarget.href=`#geschiedenis-suiker-en-vet?deel=1&van=stap-${i+1}&beeld=${p+1}&positie=${Math.round(window.scrollY)}`;});
 }
};
window.enhanceHome=()=>{
 document.querySelector('.metadata span').textContent=`15 stappen · ${chapter.imageCount} beelden`;
 const s=document.createElement('section');s.className='history-feature';s.innerHTML=`<p class="eyebrow">Ook te ontdekken</p><h2>Hoe ontstonden onze voedingsadviezen?</h2><p>Een kritische tijdlijn over suiker, vet, Crisco, onderzoek en commerciële invloed. Met bronnen én hun beperkingen.</p><a class="button" href="#geschiedenis">Geschiedenis van voeding en diabetes →</a>`;document.querySelector('.chapter-card').after(s);
};
})();
