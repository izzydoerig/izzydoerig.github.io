/* =====================================================================
   APP.JS: das Programm. Hier musst du nichts ändern.
   Texte stehen in inhalt.js, Bilder in bilder.js, das Design in style.css.
   ===================================================================== */
const C=INHALT, UI=C.beschriftungen;
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const get=(o,path)=>path.split('.').reduce((a,k)=>a==null?a:a[k],o);

/* Texte in das feste Gerüst (index.html) einsetzen */
function fuellen(){
  $$('[data-t]').forEach(el=>{const v=get(C,el.dataset.t);if(v!=null)el.innerHTML=v});
  $$('[data-aria]').forEach(el=>{const v=get(C,el.dataset.aria);if(v!=null)el.setAttribute('aria-label',v)});
}

const FARBE={blau:'#9BAED6',oliv:'#9BAED6',olive:'#9BAED6',sand:'#D0C9B9',creme:'#D0C9B9',bordeaux:'#4A2019',braun:'#4A2019',rost:'#9A4A36',ziegel:'#9A4A36',grau:'#C9CBD4',aubergine:'#321F27',schwarz:'#321F27',weiss:'#F3F3EE'};
const POOL=['#9BAED6','#D0C9B9','#F3F3EE','#321F27','#4A2019','#C9CBD4','#9A4A36','#B7C3DF'];
const dunkel=h=>{const n=parseInt(h.slice(1),16);return ((n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11)<110};
function hash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let a=seed;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}


/* ---------- Platzhalterbilder (gezeichnet) ---------- */
let uid=0;
function platz(img,key){
  const id='g'+(++uid), r=rng(hash(key+(img.motiv||'')+(img.farbe||'')+(img.text||'')));
  const col=FARBE[img.farbe]||FARBE.creme, j=n=>(r()-.5)*n, pick=()=>{const p=POOL.filter(c=>c!==col);return p[Math.floor(r()*p.length)]};
  const f=n=>n.toFixed(1);
  const torn=(x,y,w,h,fill,rot)=>{const a=[];for(let i=0;i<=6;i++)a.push([x+w*i/6,y+(i%6?j(8):0)]);for(let i=1;i<=4;i++)a.push([x+w+j(5),y+h*i/4]);for(let i=6;i>=0;i--)a.push([x+w*i/6,y+h+(i%6?j(8):0)]);for(let i=3;i>=1;i--)a.push([x+j(5),y+h*i/4]);return `<polygon points="${a.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="${fill}" transform="rotate(${f(rot)} ${f(x+w/2)} ${f(y+h/2)})"/>`};
  let s='';
  switch(img.motiv){
    case 'collage':
      s=`<rect width="400" height="500" fill="${col}"/>`+torn(30+j(30),60+j(30),240,210,pick(),j(10))+torn(140+j(20),190+j(20),210,240,pick(),j(14))+torn(60,330,170,70,pick(),j(8))
        +`<circle cx="${f(250+j(60))}" cy="${f(140+j(60))}" r="${f(44+r()*20)}" fill="${pick()}"/>`+`<path d="M20 ${f(420+j(30))} C120 ${f(380+j(40))} 260 ${f(460+j(40))} 380 ${f(410+j(30))}" stroke="#321F27" stroke-width="1.6" fill="none" opacity=".7"/>`
        +torn(250,60,110,34,'#F3F3EE',-8);break;
    case 'foto':
      s=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C5CEDB"/><stop offset=".48" stop-color="#B9C0B8"/><stop offset=".62" stop-color="#A9AD9C"/><stop offset="1" stop-color="${col}"/></linearGradient><filter id="${id}b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="11"/></filter><filter id="${id}c" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2"/></filter></defs>`
        +`<rect width="400" height="500" fill="url(#${id})"/><ellipse cx="${f(200+j(80))}" cy="${f(150+j(30))}" rx="190" ry="70" fill="#F3F3EE" opacity=".5" filter="url(#${id}b)"/><rect x="-20" y="${f(250+j(30))}" width="440" height="120" fill="#8E9582" opacity=".42" filter="url(#${id}b)"/>`
        +`<g filter="url(#${id}c)" opacity=".62"><ellipse cx="${f(150+j(60))}" cy="338" rx="11" ry="26" fill="#5B5C58"/><circle cx="${f(150+j(0))}" cy="302" r="8" fill="#5B5C58"/><ellipse cx="${f(250+j(60))}" cy="344" rx="10" ry="24" fill="#5B5C58"/><circle cx="${f(250+j(0))}" cy="310" r="7" fill="#5B5C58"/></g>`
        +`<rect y="380" width="400" height="120" fill="#F3F3EE" opacity=".22" filter="url(#${id}b)"/>`;break;
    case 'typo':{
      const t=(img.text||'A'),fg=dunkel(col)?'#F3F3EE':'#321F27';
      s=`<rect width="400" height="500" fill="${col}"/><text x="200" y="${f(430+j(20))}" text-anchor="middle" font-family="Instrument Serif,Georgia,serif" font-size="540" fill="${fg}" transform="rotate(${f(j(8))} 200 300)">${t}</text><text x="22" y="34" font-family="Instrument Sans,sans-serif" font-size="13" letter-spacing="3" fill="${fg}" opacity=".8">N° ${1+Math.floor(r()*26)}</text><rect x="22" y="456" width="${f(60+r()*80)}" height="3" fill="${fg}" opacity=".7"/>`;break}
    case 'buch':{
      const lines=(x0,x1)=>{let o='';for(let i=0;i<13;i++){const y=170+i*16,w=(x1-x0)*(.55+r()*.45);o+=`<rect x="${f(x0)}" y="${y}" width="${f(w)}" height="2.5" fill="#321F27" opacity=".6"/>`}return o};
      s=`<defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect width="400" height="500" fill="${col}"/>`
        +`<polygon points="26,130 200,142 200,402 26,390" fill="#F3F3EE"/><polygon points="200,142 374,130 374,390 200,402" fill="#E9E8E0"/>`+lines(48,184)+lines(222,350)
        +`<circle cx="${f(290+j(20))}" cy="${f(232+j(10))}" r="42" fill="#9A4A36" opacity=".9"/><rect x="176" y="134" width="48" height="268" fill="url(#${id})"/>`;break}
    case 'kontakt':{
      s=`<rect width="400" height="500" fill="#321F27"/>`;
      for(let c=0;c<2;c++)for(let rw=0;rw<3;rw++){const x=26+c*186,y=36+rw*148,tone=POOL[Math.floor(r()*POOL.length)];
        s+=`<rect x="${x}" y="${y}" width="162" height="116" fill="${tone}" opacity=".85"/><circle cx="${f(x+30+r()*100)}" cy="${f(y+30+r()*50)}" r="${f(14+r()*22)}" fill="#321F27" opacity=".55"/><rect x="${x}" y="${y+84}" width="162" height="32" fill="#321F27" opacity=".35"/><text x="${x+4}" y="${y+130}" font-family="Instrument Sans,sans-serif" font-size="10" fill="#D0C9B9">${rw*2+c+1}A</text>`}
      break}
    case 'zeichnung':{
      let d='M40 380';for(let i=0;i<9;i++)d+=` Q ${f(40+i*40+j(60))} ${f(300+j(220))} ${f(80+i*40+j(20))} ${f(250+j(180))}`;
      s=`<rect width="400" height="500" fill="#F3F3EE"/><path d="${d}" stroke="${col}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M200 470 C195 380 210 300 200 210" stroke="${col}" stroke-width="2.2" fill="none"/>`;
      for(let i=0;i<7;i++){const y=420-i*38;s+=`<path d="M200 ${y} q ${f(60+j(30))} ${f(-30+j(20))} ${f(80+j(30))} ${f(-8+j(20))}" stroke="${col}" stroke-width="1.8" fill="none"/><path d="M200 ${y-14} q ${f(-60+j(30))} ${f(-30+j(20))} ${f(-80+j(30))} ${f(-8+j(20))}" stroke="${col}" stroke-width="1.8" fill="none"/>`}
      s+=`<circle cx="${f(300+j(40))}" cy="${f(110+j(20))}" r="12" fill="#9A4A36"/>`;break}
    case 'muster':{
      s=`<rect width="400" height="500" fill="${col}"/>`;const fg=dunkel(col)?'#F3F3EE':'#F3F3EE';
      if(r()>.5){for(let i=0;i<20;i++)s+=`<rect x="${i*22+j(3)}" y="0" width="${f(6+r()*8)}" height="500" fill="${fg}" opacity=".55"/>`}
      else{for(let y=0;y<14;y++)for(let x=0;x<11;x++)s+=`<circle cx="${x*38+(y%2)*19}" cy="${y*38}" r="${f(3+r()*7)}" fill="${fg}" opacity=".6"/>`}
      s+=`<circle cx="${f(200+j(80))}" cy="${f(250+j(80))}" r="${f(70+r()*30)}" fill="#321F27" opacity=".82"/>`;break}
    default:
      s=`<rect width="400" height="500" fill="${col}"/><circle cx="${f(210+j(60))}" cy="${f(240+j(60))}" r="${f(110+r()*30)}" fill="${dunkel(col)?'#F3F3EE':'#321F27'}" opacity=".16"/><rect x="${f(60+j(20))}" y="${f(320+j(20))}" width="190" height="3" fill="${dunkel(col)?'#F3F3EE':'#321F27'}" opacity=".6"/>`;
  }
  return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${img.alt||'Platzhalterbild'}">${s}<rect width="400" height="500" filter="url(#korn)" opacity=".55" style="mix-blend-mode:multiply"/></svg>`;
}

/* ---------- Bilder aus bilder.js ---------- */
function bild(key,o={}){
  const b=BILDER[key];
  if(!b){console.warn('Bild fehlt in bilder.js:',key);return `<div class="bild platz" data-platzhalter="${UI.platzhalter}" style="--f:${o.format||'4/5'}"></div>`}
  const f=o.format||b.format||'4/5', fm=o.format?o.format:(b.formatMobil||'');
  const stil=`--f:${f};${fm?`--fm:${fm};`:''}`;
  const pl=b.platzhalter||{};
  const inner=b.src
    ?`<img src="${b.src}" alt="${b.alt||''}" loading="lazy"${b.fokus?` style="object-position:${b.fokus}"`:''}>`
    :platz({...pl,alt:b.alt},pl.seed||key);
  return `<div class="bild ${b.src?'':'platz'}" data-platzhalter="${UI.platzhalter}" style="${stil}">${inner}</div>`;
}
const P=id=>C.projekte.find(p=>p.id===id);
const nr=n=>String(n).padStart(2,'0');
const reihenfolge=()=>C.portfolio.uebersicht.filter(u=>u.projekt&&P(u.projekt)).map(u=>u.projekt);
const sty=o=>Object.entries(o).filter(([,v])=>v!=null).map(([k,v])=>`${k}:${v}`).join(';');

/* =====================================================================
   BEREICHE der Seite
   ===================================================================== */
function bereichFooter(n){
  const F=C.footer;
  return `<footer class="fuss" data-bereich="footer"><span>${F.seite} ${nr(n)}</span><span class="farben" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span><span>${F.copyright}</span></footer>`;
}

/* ----- Hero + Portfolio (Seite Work) ----- */
function bereichHero(anzahl,medien){
  const H=C.hero;
  return `<section data-bereich="hero"><div class="kopfzeile">
      <h1 class="gross">${H.titel}<sup>(${nr(anzahl)})</sup></h1>
      <div class="kopf-scrap tape r" aria-hidden="true">${bild('hero.collage')}<span class="zettel">${H.zettel}</span></div>
      <p class="vorwort">${H.vorwort}</p>
      <div class="filter" role="group" aria-label="${H.filterBeschriftung}"><button aria-pressed="true" data-f="">${H.filterAlle}</button>${medien.map(m=>`<button aria-pressed="false" data-f="${m}">${m}</button>`).join('')}</div>
    </div></section>`;
}
function bereichPortfolio(){
  let k=0;
  const items=C.portfolio.uebersicht.map(u=>{
    const st=sty({'--sp':u.spalte,'--spm':u.mobil,'--vers':u.versatz,'--dr':u.drehung!=null?u.drehung+'deg':null});
    if(u.notiz)return `<div class="zw rv" style="${st}${u.oben?';align-self:start':''}"><span class="zettel">${u.notiz}</span></div>`;
    if(u.typo)return `<div class="zw typo rv" style="${st}" aria-hidden="true">${u.typo}</div>`;
    const p=P(u.projekt);if(!p)return'';k++;const v=p.vorschau;
    const art=v.zweitbildArt, hauptFormat=(BILDER[v.bild]||{}).format;
    return `<a class="vp rv" href="#projekt-${p.id}" data-medium="${p.medium.join('|')}" style="${st}">
      <div class="bw ${v.klebeband?'tape':''}">${bild(v.bild)}${v.zweitbild&&art!=='ueberlagert'?`<div class="b2">${bild(v.zweitbild,{format:hauptFormat})}</div>`:''}${v.zweitbild&&art==='ueberlagert'?`<div class="zus">${bild(v.zweitbild)}</div>`:''}</div>
      <div class="cap"><span class="nr">${nr(k)}</span><span class="tt"><h3 class="${p.stil==='schmal'?'schmal':''}">${p.titel}</h3><svg class="strich" viewBox="0 0 120 8" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M1 5 C22 1.5 40 7.5 62 4 S100 2 119 5"/></svg></span><span class="meta">${p.kategorie}, ${p.jahr}</span></div></a>`}).join('');
  return `<section data-bereich="portfolio"><div class="raster">${items}</div></section>`;
}
function ansichtWork(){
  const ids=reihenfolge(), medien=[...new Set(ids.flatMap(i=>P(i).medium))];
  return bereichHero(ids.length,medien)+bereichPortfolio()+bereichFooter(3);
}

/* ----- Projektseite ----- */
function block(b){
  const st=sty({'--sp':b.spalte||'1 / 13','--spm':b.mobil||'1 / 7','--vers':b.versatz,'--dr':b.drehung!=null?b.drehung+'deg':null,'--w':b.breite,'--js':b.ausrichtung});
  const cap=b.beschriftung?`<figcaption>${b.beschriftung}</figcaption>`:'';
  switch(b.typ){
    case 'bild': return `<figure class="bl abb rv ${b.klein?'klein':''}" style="${st};margin-bottom:0"><div class="${b.klebeband?'tape':''}">${bild(b.bild)}</div>${cap}</figure>`;
    case 'serie': return `<figure class="bl serie rv" style="${st}"><div class="reihe" style="--n:${b.bilder.length}">${b.bilder.map(k=>`<div>${bild(k)}</div>`).join('')}</div>${cap}</figure>`;
    case 'text': return `<div class="bl fliess rv" style="${st}"><p>${b.text}</p></div>`;
    case 'zitat': return `<blockquote class="bl zitat rv" style="${st};margin-block:0;margin-inline:0">${b.text}</blockquote>`;
    case 'notiz': return `<div class="bl notiz rv" style="${st}"><span class="zettel">${b.text}</span></div>`;
    case 'typo': return `<div class="bl typo rv" style="${st}" aria-hidden="true">${b.zeilen.map(z=>`<span>${z}</span>`).join('')}</div>`;
  }return'';
}
function ansichtProjekt(id){
  const p=P(id),ids=reihenfolge(),i=ids.indexOf(id),next=P(ids[(i+1)%ids.length]);
  return `<article data-bereich="projekt">
    <div class="p-kopf">
      <a class="zurueck" href="#work">${UI.zurueck}</a>
      <h1 class="p-titel ${p.stil==='serif'?'serifig':''}">${p.titel}</h1>
      <dl class="p-meta"><div><dt>${UI.nr}</dt><dd>${nr(i+1)} / ${nr(ids.length)}</dd></div><div><dt>${UI.jahr}</dt><dd>${p.jahr}</dd></div><div><dt>${UI.kategorie}</dt><dd>${p.kategorie}</dd></div><div><dt>${UI.technik}</dt><dd>${p.technik}</dd></div></dl>
      <p class="p-text">${p.text}</p>
    </div>
    <div class="blatt">${p.seiten.map(block).join('')}</div>
    <a class="weiter rv" href="#projekt-${next.id}"><small>${UI.naechste} ${nr(5+(i+1)%ids.length)}</small><b>${next.titel} →</b></a>
    ${bereichFooter(4+i)}</article>`;
}

/* ----- About ----- */
function ansichtAbout(){
  const a=C.about;
  return `<section data-bereich="about"><div class="a-raster">
    <figure class="a-portrait tape rv" style="margin-inline:0">${bild('about.portrait')}<figcaption class="mono">${a.portraitBeschriftung}</figcaption></figure>
    <div class="a-vert" aria-hidden="true">${a.senkrecht}</div>
    <div class="a-text rv"><p class="a-lead">${a.lead}</p><div class="a-bio">${a.bio.map(t=>`<p>${t}</p>`).join('')}</div><span class="sig" aria-label="${a.signatur}">${a.signatur}</span></div>
    <div class="a-felder rv"><h2>${a.felderTitel}</h2><ul>${a.felder.map(f=>`<li>${f[0]}<span>${f[1]}</span></li>`).join('')}</ul></div>
    <div class="a-notiz rv"><span class="zettel">${a.notiz}</span></div>
  </div>${bereichFooter(4+reihenfolge().length)}</section>`;
}

/* ----- Contact ----- */
function ansichtContact(){
  const c=C.contact;
  return `<section data-bereich="contact"><div class="c-raster">
    <h1 class="c-titel">${c.titel[0]} <span>${c.titel[1]}</span></h1>
    <div class="c-mail rv"><small>${c.emailLabel}</small><div class="adr" id="adr">${c.email}</div><button class="kopieren" id="kop">${UI.kopieren}</button></div>
    <svg class="c-stempel" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="kr" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0"/></defs><circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="100" cy="100" r="58" fill="none" stroke="currentColor" stroke-width="1.4"/><text><textPath href="#kr" fill="currentColor">${c.stempel}</textPath></text><text x="100" y="112" text-anchor="middle" fill="currentColor" style="font:400 46px Instrument Serif,Georgia,serif;letter-spacing:.02em">${c.stempelMitte}</text></svg>
    <ul class="c-links rv">${c.links.map(l=>`<li>${l.url?`<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`:`<span class="ohne">${l.label}</span>`}<span class="m">${l.info}</span></li>`).join('')}</ul>
  </div>${bereichFooter(5+reihenfolge().length)}</section>`;
}

/* ---------- Navigation & Seitenwechsel ---------- */
const ansicht=$('#ansicht'),blatt=$('#blatt'),reg=$('#reg');
let aktuell=null,busy=false,pending=null,io=null;
const routeAusHash=()=>{const h=location.hash.replace('#','');if(h==='about'||h==='contact')return h;if(h.startsWith('projekt-')&&P(h.slice(8)))return h;return'work'};
function rendern(route){
  aktuell=route;
  const seite=route.startsWith('projekt-')?'projekt':route;
  document.body.dataset.seite=seite;
  const n=reihenfolge().length, seiten={work:3,about:4+n,contact:5+n};
  reg.innerHTML=C.header.navigation.map(({ziel,text})=>`<a href="#${ziel}" ${(seite===ziel||(seite==='projekt'&&ziel==='work'))?'aria-current="page"':''}>${text}<i>${UI.seitenKuerzel}${nr(seiten[ziel]||0)}</i></a>`).join('');
  ansicht.innerHTML=route==='about'?ansichtAbout():route==='contact'?ansichtContact():route.startsWith('projekt-')?ansichtProjekt(route.slice(8)):ansichtWork();
  const nav=Object.fromEntries(C.header.navigation.map(x=>[x.ziel,x.text]));
  const t=route.startsWith('projekt-')?P(route.slice(8)).titel:(route==='work'?C.hero.titel:nav[route]);
  document.title=`${t} · ${C.header.name}`;
  scrollTo(0,0);
  /* Filter */
  $$('.filter button').forEach(b=>b.onclick=()=>{$$('.filter button').forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;$$('.vp').forEach(v=>v.classList.toggle('aus',!!f&&!v.dataset.medium.split('|').includes(f)))});
  /* Kopieren */
  const kop=$('#kop');if(kop)kop.onclick=async()=>{const txt=C.contact.email;try{await navigator.clipboard.writeText(txt);kop.textContent=UI.kopiert}catch(e){const r=document.createRange();r.selectNodeContents($('#adr'));const s=getSelection();s.removeAllRanges();s.addRange(r);kop.textContent=UI.markiert}setTimeout(()=>kop.textContent=UI.kopieren,2200)};
  /* Zurückhaltendes Einblenden */
  if(io)io.disconnect();
  if(!reduce&&'IntersectionObserver' in window){
    io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('vor');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
    $$('.rv').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight*.92){el.classList.add('vor');io.observe(el)}});
  }
}
async function zeige(route,anim){
  if(busy){pending=route;return}
  if(route===aktuell)return;
  busy=true;
  if(anim&&!reduce&&blatt.animate){
    await blatt.animate([{transform:'translateX(104%)'},{transform:'translateX(0)'}],{duration:460,easing:'cubic-bezier(.6,0,.4,1)',fill:'forwards'}).finished;
    rendern(route);
    await blatt.animate([{transform:'translateX(0)'},{transform:'translateX(-108%)'}],{duration:620,easing:'cubic-bezier(.25,0,.2,1)',fill:'forwards'}).finished;
    blatt.getAnimations().forEach(a=>a.cancel());
  }else rendern(route);
  busy=false;
  if(pending){const p=pending;pending=null;if(p!==aktuell)zeige(p,true)}
}
addEventListener('hashchange',()=>zeige(routeAusHash(),true));

fuellen();
/* ---------- Umschlag öffnen ---------- */
const stage=$('#stage'),env=$('#env');
let offen=false;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const run=(el,kf,o)=>el.animate(kf,{fill:'forwards',...o}).finished;
function seiteZeigen(){ $('#kopf').hidden=false; document.body.classList.remove('intro'); }
async function oeffnen(){
  if(offen)return;offen=true;env.disabled=true;stage.classList.add('laeuft');
  const route=routeAusHash();
  rendern(route);seiteZeigen();
  if(reduce){stage.remove();return}
  const flap=$('#flap'),tip=$('#tip'),H=env.offsetHeight,pfade=$$('#schnur>path'),tail=$('#tail'),tailp=$('#tail path');
  /* 1 Ruck an der Schnur */
  run(env,[{transform:'translateY(0)'},{transform:'translateY(3px)'},{transform:'translateY(0)'}],{duration:380,easing:'ease-in-out'});
  await wait(220);
  /* 2 Schnur löst sich */
  pfade.slice(0,5).forEach((p,i)=>run(p,[{strokeDashoffset:0},{strokeDashoffset:100}],{duration:760,delay:i*70,easing:'cubic-bezier(.5,0,.3,1)'}));
  run(tail,[{transform:'rotate(0) translate(0,0)',opacity:1},{transform:'rotate(-14deg) translate(8px,-6px)',opacity:1,offset:.3},{transform:'rotate(26deg) translate(14px,40px)',opacity:0}],{duration:1000,delay:120,easing:'ease-in'});
  await wait(900);
  /* 3 Lasche faltet sich auf */
  setTimeout(()=>flap.classList.add('up'),560);
  run(flap,[{transform:'rotateX(0deg)'},{transform:'rotateX(95deg)',offset:.48},{transform:'rotateX(180deg)'}],{duration:1250,easing:'cubic-bezier(.45,0,.25,1)'});
  run(tip,[{transform:'rotateX(0deg)'},{transform:'rotateX(32deg)',offset:.3},{transform:'rotateX(-20deg)',offset:.68},{transform:'rotateX(4deg)',offset:.88},{transform:'rotateX(0deg)'}],{duration:1250,easing:'ease-in-out'});
  await wait(760);
  /* 4 Seiten steigen auf */
  const s1=$('.s1'),s2=$('.s2'),s3=$('#deckblatt');
  run(s1,[{transform:'rotate(-1.4deg) translateY(2%)'},{transform:'rotate(-1.4deg) translateY(-6%)'}],{duration:1100,easing:'cubic-bezier(.3,.6,.2,1)'});
  run(s2,[{transform:'rotate(.9deg) translateY(1%)'},{transform:'rotate(.9deg) translateY(-12%)'}],{duration:1100,delay:60,easing:'cubic-bezier(.3,.6,.2,1)'});
  await run(s3,[{transform:'translateY(0)'},{transform:`translateY(${-H*.56}px)`}],{duration:1150,delay:120,easing:'cubic-bezier(.3,.6,.2,1)'});
  /* 5 Deckblatt wird zur Seite */
  const r=s3.getBoundingClientRect();
  s3.getAnimations().forEach(a=>a.cancel());
  Object.assign(s3.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',margin:0,zIndex:5});
  stage.appendChild(s3);
  const sc=Math.min(innerWidth/r.width,innerHeight/r.height),dx=innerWidth/2-(r.left+r.width/2),dy=innerHeight/2-(r.top+r.height/2);
  run($('#envwrap'),[{transform:'translateY(0)',opacity:1},{transform:`translateY(${innerHeight*.16}px) scale(.96)`,opacity:0}],{duration:1100,easing:'ease-in'});
  await run(s3,[{transform:'translate(0,0) scale(1)'},{transform:`translate(${dx}px,${dy}px) scale(${sc})`}],{duration:1250,easing:'cubic-bezier(.55,0,.2,1)'});
  /* 6 Übergang ins Portfolio */
  await run(stage,[{opacity:1},{opacity:0}],{duration:800,easing:'ease-out'});
  stage.remove();
}
env.addEventListener('click',oeffnen);
$('#skip').addEventListener('click',()=>{offen=true;rendern(routeAusHash());seiteZeigen();stage.remove()});
if(location.hash&&location.hash!=='#'){offen=true;rendern(routeAusHash());seiteZeigen();stage.remove()}
else{document.body.classList.add('intro');rendern('work');$('#kopf').hidden=true}

