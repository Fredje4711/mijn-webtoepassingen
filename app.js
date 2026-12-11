/* Apparaatherkenning ondersteunt de uitleg; dit is geen toegangsbeveiliging. */
function isHandheldDevice(info) {
  const ua = info.userAgent || '';
  const appleTablet = /Macintosh/i.test(ua) && info.maxTouchPoints > 1;
  if(info.mobile === true || /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || appleTablet)return true;
  if(/Windows NT|Macintosh|CrOS|X11/i.test(ua))return false;
  return Boolean(info.coarsePointer && !info.finePointer && info.smallScreen);
}
if (typeof module !== 'undefined' && module.exports) module.exports = {isHandheldDevice};
if (typeof document !== 'undefined') {
  const categories = {gezondheid:'Diabetes & gezondheid',kennis:'Leren & ontdekken',media:'Kijken & luisteren',websites:'Websites & activiteiten',hulpmiddelen:'Praktische hulpmiddelen',spellen:'Ontspanning'};
  const drawings = {gezondheid:'M12 21S3 15 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 7-9 13-9 13Z',kennis:'M4 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-3-3H4ZM13 7a3 3 0 0 1 3-3h5v14h-5a4 4 0 0 0-3 3',media:'M8 4v16l13-8Z',websites:'M3 5h18v14H3ZM3 9h18M7 7h.1M10 7h.1',hulpmiddelen:'M4 4h6v6H4ZM15 4h5v6h-5ZM4 15h6v5H4ZM15 15h2v2h3v3h-5Z',spellen:'M7 7h10l4 10-3 2-4-4h-4l-4 4-3-2ZM7 10v4M5 12h4M16 11h.1M18 13h.1'};
  const el = (tag, cls, text) => {const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
  const icon = path => {const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');const line=document.createElementNS(svg.namespaceURI,'path');line.setAttribute('d',path);svg.append(line);return svg;};
  const search=document.querySelector('#search'),category=document.querySelector('#category'),device=document.querySelector('#device'),host=document.querySelector('#cards');
  const dialog=document.querySelector('#computer-dialog'),close=document.querySelector('#dialog-close');let opener;
  function showComputerHelp(app,trigger){opener=trigger;document.querySelector('#dialog-description').textContent=app.name+' is gemaakt voor een computer met toetsenbord of geschikte bediening.';if(!dialog.open)dialog.showModal();}
  for(const [key,title] of Object.entries(categories)){const option=el('option','',title);option.value=key;category.append(option);}
  const cards=[];
  for(const app of window.CATALOGUS){
    const card=el('article','card');card.dataset.id=app.id;
    const top=el('div','card-top'),symbol=el('span','category-icon');symbol.append(icon(drawings[app.category]));top.append(symbol,el('span','category-tag',categories[app.category]));
    const title=el('h3','',app.name),description=el('p','card-description',app.description);
    const label=app.device==='computer'?'Alleen computer':app.device==='phone'?'Vooral gsm':'Gsm en computer';
    const badge=el(app.device==='computer'?'button':'span','device-tag '+app.device,label),note=el('p','device-note',app.deviceNote);
    if(app.device==='computer'){badge.type='button';badge.setAttribute('aria-label','Uitleg: '+app.name+' alleen op computer');badge.addEventListener('click',()=>showComputerHelp(app,badge));}
    card.append(top);if(app.isNew){card.classList.add('newly-added');card.append(el('span','new-tag','Nieuw toegevoegd'));}card.append(title,description,badge);if(app.deviceNote)card.append(note);
    const actions=app.links || [{label:app.actionLabel || 'Toepassing openen',url:app.url}];
    for(const action of actions){
      const link=el('a','open-link',action.label);link.href=action.url;link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label',app.links || app.actionLabel ? app.name+' — '+action.label+' — '+label : app.name+' openen — '+label);link.append(icon('M8 3h13v13H8ZM3 8h5M3 8v13h13v-5'));
      const guard=event=>{
        const handheld=isHandheldDevice({userAgent:navigator.userAgent,mobile:navigator.userAgentData?.mobile,maxTouchPoints:navigator.maxTouchPoints||0,coarsePointer:matchMedia('(pointer: coarse)').matches,finePointer:matchMedia('(any-pointer: fine)').matches,smallScreen:matchMedia('(max-width: 767px)').matches});
        if(app.device==='computer' && handheld){event.preventDefault();showComputerHelp(app,link);}
      };
      link.addEventListener('click',guard);link.addEventListener('auxclick',guard);card.append(link);
    }
    host.append(card);cards.push({card,app,search:[app.name,app.description,categories[app.category],...(app.searchTerms||[]),...(app.links||[]).map(x=>x.label)].join(' ').toLocaleLowerCase('nl')});
  }
  function filter(){const term=search.value.trim().toLocaleLowerCase('nl');let count=0;for(const c of cards){c.card.hidden=!(c.search.includes(term)&&(category.value==='all'||category.value===c.app.category)&&(device.value==='all'||device.value===c.app.device));if(!c.card.hidden)count++;}document.querySelector('#count').textContent=count+' '+(count===1?'toepassing':'toepassingen');document.querySelector('#empty').hidden=count>0;}
  search.addEventListener('input',filter);category.addEventListener('change',filter);device.addEventListener('change',filter);filter();
  close.addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>opener?.focus());
}
