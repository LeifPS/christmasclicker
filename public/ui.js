/* Oberfläche und Ablauf. */
'use strict';
const $=s=>document.querySelector(s);
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;return e;};
const zeitText=s=>{s=Math.max(0,s|0);const d=s/86400|0,h=s/3600%24|0,m=s/60%60|0;return d?`${d} T ${h} Std.`:h?`${h} Std. ${m} Min.`:m?`${m} Min. ${s%60} s`:`${s} s`;};
const REITER=[['baum','Christbaum'],['garten','Garten'],['magie','Nordlicht'],['himmel','Jahreswechsel'],['erfolge','Erfolge'],['werte','Statistik'],['opt','Einstellungen']];
let seite='baum',sternT=60,koboldT=60,flockeT=30,tickerT=0,autoT=0,upgSig='',letzte=performance.now(),sek=0;

/* ---------- Meldungen, Info-Kasten, Fenster ---------- */
function meld(titel,text,cls){
 const m=el('div','meldung '+(cls||''),`<b>${titel}</b>${text||''}`);const b=$('#meldungen');b.appendChild(m);
 while(b.children.length>2)b.firstChild.remove();setTimeout(()=>m.remove(),3800);
}
function fenster(html,knoepfe){
 const f=$('#fensterinhalt');f.innerHTML=html;const r=el('div','reihe');
 for(const [t,fn,cls] of knoepfe){const b=el('button','knopf '+(cls||''),t);b.onclick=()=>{$('#fenster').hidden=true;fn&&fn();};r.appendChild(b);}
 f.appendChild(r);$('#fenster').hidden=false;
}
let infoFn=null;
function infoAn(elem,fn){
 elem.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){infoFn=fn;infoMal(elem);}});
 elem.addEventListener('pointerleave',()=>{infoFn=null;$('#info').hidden=true;});
}
function infoMal(elem){
 const i=$('#info'),b=elem.getBoundingClientRect();i.innerHTML=infoFn();i.hidden=false;
 let x=b.left-262;if(x<8)x=Math.min(innerWidth-258,b.right+12);
 i.style.left=x+'px';i.style.top=Math.max(8,Math.min(innerHeight-i.offsetHeight-8,b.top))+'px';
}

/* ---------- Effekte ---------- */
function plus(x,y,text){if(!S.opt.effekte)return;const e=el('div','plus',text);e.style.left=x+'px';e.style.top=y+'px';$('#schwebend').appendChild(e);setTimeout(()=>e.remove(),1000);}
function funken(x,y,n=8){
 if(!S.opt.effekte||$('#schwebend').children.length>80)return;
 for(let i=0;i<n;i++){const f=el('div','funke');const a=Math.random()*6.28,d=40+Math.random()*80;
  f.style.cssText=`left:${x}px;top:${y}px;background:${['#ffd36b','#d8413f','#3f9a66','#fff'][i%4]};--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px`;
  $('#schwebend').appendChild(f);setTimeout(()=>f.remove(),700);}
}
function geschenkKlick(x,y){
 const v=klick();if(v>0){plus(x+(Math.random()*30-15),y-10,'+'+fmt(v));funken(x,y,5);}else plus(x,y,'Stille …');
 Klang.spiel('klick');const g=$('#geschenk');g.classList.add('druck');setTimeout(()=>g.classList.remove('druck'),70);kopf();
}

/* ---------- Sterne, Päckchen, Flocken ---------- */
function flieger(cls,html,dauer,x,y,fn){
 const b=el('button',cls,html);b.style.left=x+'px';if(y!==null)b.style.top=y+'px';document.body.appendChild(b);
 b.addEventListener('pointerdown',e=>{e.preventDefault();b.remove();fn(e);});setTimeout(()=>b.remove(),dauer*1000);return b;
}
function sternZeigen(){
 if(document.querySelector('.stern')||S.pruef==='dunkel')return;
 flieger('stern',SYM.stern,sternDauer(),20+Math.random()*(innerWidth-110),70+Math.random()*(innerHeight-200),e=>{
  const [t,x,art]=sternEffekt();Klang.spiel('stern');funken(e.clientX,e.clientY,18);meld(t,x,'gold');
  if(art==='regen')regen();alles();
 });
}
function regen(){
 for(let i=0;i<22;i++)setTimeout(()=>flieger('paeck',symGeschenk(['#d8413f','#3f9a66','#4d7ec9','#8a5fd0'][i%4],'#ffd36b'),4.5,10+Math.random()*(innerWidth-60),null,e=>{
  const v=paeckchenWert();verdiene(v);plus(e.clientX,e.clientY,'+'+fmt(v));Klang.spiel('klick');}),i*220);
}

/* ---------- Kopf ---------- */
function kopf(){
 $('#zahl').textContent=fmt(S.g);
 $('#rate').textContent=`${fmt(R.ps)} pro Sekunde · Klick ${fmt(R.klick)}`+(S.pruef?` · Prüfung ${fmt(S.ges)} / ${fmt(PRUEF.find(p=>p.id===S.pruef).ziel)}`:'');
 document.title=fmt(S.g)+' Geschenke · Christmas Clicker';
}
function buffsMalen(){
 const t=Date.now();
 $('#buffs').innerHTML=S.buffs.map(b=>`<span class="buff">${b.name} ${Math.ceil((b.bis-t)/1000)} s<i style="width:${Math.max(0,(b.bis-t)/(b.bis-b.von)*100)}%"></i></span>`).join('');
}
function koboldeMalen(){
 const box=$('#kobolde');
 while(box.children.length>S.koboldListe.length)box.lastChild.remove();
 while(box.children.length<S.koboldListe.length){
  const b=el('button','kobold',sv(p('M8 22l-4-14 18 10zM56 22l4-14-18 10z','#5f9fd8')+c(32,36,22,'#7fc4f2')+c(24,32,5,'#fff')+c(41,32,5,'#fff')+c(25,33,2.5,'#14204a')+c(40,33,2.5,'#14204a')+l('M22 47q10 7 20 0','#14204a')+p('M27 48l3 6 3-5z','#fff')));
  b.addEventListener('pointerdown',e=>{e.preventDefault();const k=[...box.children].indexOf(b),v=koboldTipp(k);Klang.spiel('klick');funken(e.clientX,e.clientY,6);if(v){plus(e.clientX,e.clientY,'+'+fmt(v));b.remove();}koboldeMalen();});
  box.appendChild(b);
 }
 const w=box.clientWidth,h=box.clientHeight,rad=Math.min(w,h)*.4,t=Date.now()/9000;
 [...box.children].forEach((b,i)=>{const a=i/8*6.283+t;b.style.left=(w/2+Math.cos(a)*rad)+'px';b.style.top=(h/2+Math.sin(a)*rad)+'px';b.style.opacity=.55+(S.koboldListe[i]?.hp||1)*.15;});
}

/* ---------- Laden ---------- */
const kaufMenge=i=>S.opt.menge==='max'?Math.max(1,S.opt.verkauf?S.b[i]:maxKauf(i)):S.opt.menge;
function mengenBauen(){
 const m=$('#mengen');m.innerHTML='';
 const k=el('button',S.opt.verkauf?'an':'',S.opt.verkauf?'Verkaufen':'Kaufen');k.onclick=()=>{S.opt.verkauf=!S.opt.verkauf;mengenBauen();ladenMalen();};m.appendChild(k);
 for(const n of [1,10,100,'max']){const b=el('button',S.opt.menge===n?'an':'',n==='max'?'Max':'×'+n);b.onclick=()=>{S.opt.menge=n;mengenBauen();ladenMalen();};m.appendChild(b);}
}
const gebKnopf=[];
function ladenBauen(){
 GEB.forEach(g=>{
  const b=el('button','geb',`${SYM[g.id]}<span><b></b><small></small></span><em></em>`);
  b.onclick=()=>{const n=S.opt.menge==='max'?'max':S.opt.menge;const ok=S.opt.verkauf?verkaufe(g.i,n):kaufeGeb(g.i,n);Klang.spiel(ok?'kauf':'nein');alles();};
  infoAn(b,()=>`<b>${g.name}</b>${S.bg[g.i]||S.b[g.i]?g.text:'Noch unbekannt.'}<u>Je Stück: ${fmt(R.jeGeb[g.i])}/s</u><u>Zusammen: ${fmt(R.jeGeb[g.i]*S.b[g.i])}/s (${R.roh?(R.jeGeb[g.i]*S.b[g.i]/(R.roh*buffMul('prod'))*100).toFixed(1):0} %)</u>Geliefert: ${fmt(S.bg[g.i])}`);
  gebKnopf.push(b);$('#gebaeude').appendChild(b);
 });
}
function ladenMalen(){
 let zuletzt=-1;GEB.forEach(g=>{if(S.b[g.i]>0||S.ges>=g.preis*.5)zuletzt=g.i;});
 GEB.forEach(g=>{
  const b=gebKnopf[g.i],sichtbar=g.i<=zuletzt+2,bekannt=g.i<=zuletzt;
  b.hidden=!sichtbar;if(!sichtbar)return;
  const n=kaufMenge(g.i),v=S.opt.verkauf,preis=v?verkaufWert(g.i,n):gebPreis(g.i,n);
  b.querySelector('b').textContent=bekannt?g.name:'???';
  b.querySelector('small').textContent=(v?`+${fmt(preis)} für ${Math.min(n,S.b[g.i])}`:`${fmt(preis)}${n>1?' für '+n:''}`)+(S.lvl[g.i]?` · Stufe ${S.lvl[g.i]}`:'');
  b.querySelector('em').textContent=S.b[g.i]||'';
  b.classList.toggle('zu',v?!S.b[g.i]:preis>S.g||(S.pruef==='klein'&&S.b[g.i]>=20));b.classList.toggle('geheim',!bekannt);
 });
 upgradesMalen();
}
const UFARBE={geb:'#4d7ec9',syn:'#8a5fd0',klick2:'#e08a3c',klickp:'#e08a3c',platz:'#b5713c',chor:'#d8688f',sternup:'#c99a2e',frei:'#3f9a66'};
function upgSym(u){
 if(u.art==='geb')return SYM[GEB[u.geb].id]+`<i>${u.stufe+1}</i>`;
 if(u.art==='syn')return SYM[GEB[u.b].id]+`<i>+</i>`;
 if(u.art==='platz')return sv(c(32,32,26,'#c98a4b')+c(32,32,20,'#dba464')+[[23,24],[40,22],[33,36],[22,42],[43,40]].map(q=>c(q[0],q[1],4,['#6d3f22','#d8413f','#fff'][(q[0]+u.name.length)%3])).join(''));
 if(u.art==='chor')return sv(p('M24 12l28-6v36h-6V16L30 20v30h-6z','#ff9ac1')+`<ellipse cx="21" cy="50" rx="10" ry="8" fill="#ff9ac1"/><ellipse cx="43" cy="42" rx="10" ry="8" fill="#ff9ac1"/>`);
 if(u.art==='sternup')return SYM.stern;
 if(u.art==='frei')return sv(c(20,32,13,'#ffd36b')+c(20,32,5,'#1c2b58')+l('M33 32h25M50 32v10M58 32v8','#ffd36b',6));
 return sv(p('M18 60V34l-8-10q2-8 9-3l5 6V9q4-7 9 0v18h3V6q5-6 9 1v22h3V12q6-5 8 2v30q0 16-16 16z','#ffb869'));
}
function upgradesMalen(){
 const liste=upgSichtbar().slice(0,40),sig=liste.map(u=>u.id).join();
 const box=$('#upgrades');
 if(sig!==upgSig){
  upgSig=sig;box.innerHTML='';$('#info').hidden=true;infoFn=null;
  for(const u of liste){
   const b=el('button','upg',upgSym(u));b.style.background=UFARBE[u.art]+'55';b.dataset.id=u.id;
   const info=()=>`<b>${u.name}</b>${u.text}<u>${fmt(upgPreis(u))} Geschenke</u>`;
   const kauf=()=>{const ok=kaufeUpg(u.id);Klang.spiel(ok?'kauf':'nein');if(ok&&u.id==='frei_garten')meld('Neu: Tannengarten','Du findest ihn unter „Mehr“.','gold');if(ok&&u.id==='frei_magie')meld('Neu: Nordlicht-Magie','Du findest sie unter „Mehr“.','gold');$('#info').hidden=true;alles();};
   b.addEventListener('click',e=>{if(e.pointerType==='mouse'||e.detail===0){kauf();return;}
    fenster(`<h2>${u.name}</h2><p>${u.text}</p><p class="leise">${fmt(upgPreis(u))} Geschenke</p>`,[['Kaufen',kauf],['Zurück',null,'matt']]);});
   infoAn(b,info);box.appendChild(b);
  }
 }
 [...box.children].forEach(b=>b.classList.toggle('zu',upgPreis(UPGI[b.dataset.id])>S.g));
}

/* ---------- Seiten in der Mitte ---------- */
function reiterBauen(){
 const n=$('#reiter');n.innerHTML='';
 for(const [id,name] of REITER){
  if(id==='garten'&&!gartenOffen())continue;if(id==='magie'&&!magieOffen())continue;
  const b=el('button',seite===id?'an':'',name);b.onclick=()=>{seite=id;reiterBauen();seiteMalen(true);};n.appendChild(b);
 }
}
let seiteSig='';
function seiteMalen(neu){
 const [sig,bau]=SEITEN[seite]();
 if(!neu&&seite+sig===seiteSig)return;
 seiteSig=seite+sig;const s=$('#seite'),oben=s.scrollTop;s.innerHTML='';bau(s);s.scrollTop=neu?0:oben;
}
const knopf=(text,fn,cls,aus)=>{const b=el('button','knopf '+(cls||''),text);b.disabled=!!aus;b.onclick=()=>{fn();alles();};return b;};
const SEITEN={
 baum(){const max=S.baum>=BAUM.length-1,p=max?0:baumPreis(S.baum);
  return [S.baum+':'+(S.g>=p)+S.zucker+S.lvl.join()+S.b.map(x=>x>0?1:0).join(),s=>{
   s.append(el('h2','',`Christbaum · Stufe ${S.baum}/20`),el('div','',baumSvg(S.baum)));s.lastChild.id='baumbild';
   s.append(el('p','',`<b>${BAUM[S.baum]}</b><br><span class="leise">Jede Stufe: +3 % Produktion (jetzt +${S.baum*3} %).</span>`));
   if(!max)s.append(knopf(`Schmücken: ${BAUM[S.baum+1]} (${fmt(p)})`,()=>Klang.spiel(baumKauf()?'erfolg':'nein'),'',S.g<p));
   if(zuckerOffen()){
    s.append(el('h3','',`Zuckerkristalle: ${S.zucker}`),el('p','leise','Alle 20 Stunden wächst einer. Jede Gebäudestufe bringt +2 % für dieses Gebäude und bleibt für immer.'));
    GEB.forEach(g=>{if(!S.b[g.i]&&!S.lvl[g.i])return;const r=el('div','reihe');r.append(knopf(`Stufe ${S.lvl[g.i]+1} (${S.lvl[g.i]+1} ✦)`,()=>levelKauf(g.i),'matt',S.zucker<S.lvl[g.i]+1||S.lvl[g.i]>=20),el('span','',g.name));s.append(r);});
   }
  }];},
 garten(){const n=S.garten.n;
  return [JSON.stringify(S.garten.feld)+n+S.garten.wahl+Object.keys(S.garten.samen)+S.zucker+(S.g>=samenPreis(S.garten.wahl)),s=>{
   const w=R.gw,wt=Object.keys(w).filter(k=>w[k]).map(k=>WTEXT[k].replace('{}',fmt(w[k]))).join(', ');
   s.append(el('h2','',`Tannengarten · ${Object.keys(S.garten.samen).length}/${PFL.length} Arten`),el('p','leise',`Reife Pflanzen wirken. Nachbarn zweier reifer Pflanzen können neue Arten ergeben: Ernte sie reif, um den Samen zu behalten. Ein Schritt dauert ${zeitText(gartenSchritt())}.`),el('p','',wt?'Wirkung: '+wt:'Noch keine Wirkung.'));
   const sa=el('div','samen');for(const d of PFL){if(!S.garten.samen[d.id])continue;const b=el('button',S.garten.wahl===d.id?'an':'',symPflanze(d));b.onclick=()=>{S.garten.wahl=d.id;seiteMalen(true);};b.title=d.name;sa.append(b);}s.append(sa);
   const d=PFL.find(x=>x.id===S.garten.wahl);s.append(el('p','',`<b>${d.name}</b> · Samen ${fmt(samenPreis(d.id))}<br><span class="leise">reift nach ${d.reif}, verwelkt nach ${d.leben} Schritten · ${Object.keys(d.w).map(k=>WTEXT[k].replace('{}',d.w[k])).join(', ')}</span>`));
   const f=el('div','');f.id='feld';f.style.gridTemplateColumns=`repeat(${n},1fr)`;
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){const pf=S.garten.feld[x+','+y],pd=pf&&PFL.find(q=>q.id===pf.id),reif=pf&&pf.a>=pd.reif;
    const b=el('button','beet'+(reif?' reif':''),pf?symPflanze(pd):'');
    if(pf){b.firstChild.style.transform=`scale(${Math.min(1,.3+.7*pf.a/pd.reif)})`;b.title=`${pd.name} (${pf.a}/${pd.leben})`;}
    b.onclick=()=>{if(!S.garten.feld[x+','+y]){Klang.spiel(pflanze(x,y)?'kauf':'nein');alles();return;}
     const tun=()=>{const e=ernte(x,y);if(e&&e.neu){meld('Neue Art entdeckt!',e.d.name,'gold');Klang.spiel('erfolg');}rechne();alles();};
     if(reif)tun();else fenster(`<h2>${pd.name}</h2><p>Noch nicht reif (${pf.a}/${pd.reif}). Trotzdem ausreißen?</p>`,[['Ausreißen',tun,'rot'],['Wachsen lassen',null,'matt']]);};
    f.append(b);}
   s.append(f);
   if(n<6)s.append(knopf(`Beet vergrößern (${gartenKosten()} Zuckerkristalle)`,gartenGroesser,'matt',S.zucker<gartenKosten()));
  }];},
 magie(){return [ZAUBER.map(z=>S.mana>=z.kosten?1:0).join()+':'+(S.mana/4|0),s=>{
   s.append(el('h2','','Nordlicht-Magie'),el('div','leiste',`<i style="width:${S.mana/manaMax()*100}%"></i>`),el('p','leise',`${S.mana|0} / ${manaMax()} Energie. Jeder Zauber kann mit 12 % Wahrscheinlichkeit schiefgehen.`));
   for(const z of ZAUBER){const b=el('button','karte'+(S.mana<z.kosten?' zu':''),`<b>${z.name} · ${z.kosten}</b><span class="leise">${z.text}</span>`);
    b.onclick=()=>{const e=zaubere(z.id);if(!e){Klang.spiel('nein');return;}meld(e[0],e[1],e[2]?'gold':'');Klang.spiel(e[2]?'stern':'nein');if(e[3]==='stern')sternZeigen();alles();};s.append(b);}
  }];},
 himmel(){const neu=staubNeu(),n=Object.keys(S.himmel).length;
  return [[fmt(neu),S.staubFrei,n,S.jahr,S.pruef,S.merk.join(),Object.keys(S.up).length>0].join(),s=>{
   s.append(el('h2','','Jahreswechsel'),el('p','',`Beginne ein neues Jahr: Geschenke, Gebäude und Upgrades verschwinden. Dafür erhältst du <b>Sternenstaub</b> für dauerhafte Boni. Erfolge bleiben.`),
    el('p','',`Jetzt zu holen: <b>${fmt(neu)}</b> · verfügbar: <b>${fmt(S.staubFrei)}</b> · Jahre gefeiert: ${S.jahr}`),
    el('p','leise',`Nächstes Staubkorn bei ${fmt(Math.pow(staubAus(S.alle)+1,3)*1e11)} Geschenken insgesamt (du hast ${fmt(S.alle)}).`));
   s.append(knopf('Neues Jahr beginnen',()=>fenster(`<h2>Frohes neues Jahr?</h2><p>Du erhältst ${fmt(staubNeu())} Sternenstaub.</p>`,[['Ja, neu beginnen',()=>{jahreswechsel();upgSig='';Klang.spiel('erfolg');alles(true);},'rot'],['Noch nicht',null,'matt']]),'rot',neu<1));
   if(S.pruef)s.append(knopf('Prüfung abbrechen',()=>{jahreswechsel();upgSig='';alles(true);},'matt'));
   s.append(el('h3','','Sternenhimmel'));
   for(const h of HIMMEL){const da=S.himmel[h.id],offen=!h.vor||S.himmel[h.vor];if(!da&&!offen)continue;
    const b=el('button','karte'+(da?' da':S.staubFrei<h.preis?' zu':''),`<b>${h.name}${da?' ✓':' · '+fmt(h.preis)+' Staub'}</b><span class="leise">${h.text}</span>`);
    b.onclick=()=>{if(!da){Klang.spiel(himmelKauf(h.id)?'erfolg':'nein');alles();}};s.append(b);}
   if(merkPlaetze()){s.append(el('h3','',`Liebste Stücke (${S.merk.slice(0,merkPlaetze()).length}/${merkPlaetze()})`),el('p','leise','Diese Upgrades behältst du beim Jahreswechsel.'));
    const k=el('div','kacheln');for(const u of UPG){if(!S.up[u.id]&&!S.merk.includes(u.id))continue;if(u.art==='frei')continue;
     const b=el('button','kachel'+(S.merk.includes(u.id)?'':' zu'),upgSym(u));b.title=u.name;b.onclick=()=>{const i=S.merk.indexOf(u.id);if(i>=0)S.merk.splice(i,1);else{S.merk.push(u.id);while(S.merk.length>merkPlaetze())S.merk.shift();}meld(u.name,S.merk.includes(u.id)?'wird behalten':'wird nicht behalten');seiteMalen(true);};k.append(b);}s.append(k);}
   if(him('pruef')){s.append(el('h3','','Prüfungen'),el('p','leise','Eine Prüfung startet ein neues Jahr mit Sonderregel.'));
    for(const q of PRUEF){const ok=S.pruefOk[q.id],b=el('button','karte'+(ok?' da':''),`<b>${q.name}${ok?' ✓':S.pruef===q.id?' (läuft)':''}</b><span class="leise">${q.regel}<br>Ziel: ${fmt(q.ziel)} Geschenke · Lohn: ${q.lohn}</span>`);
     b.onclick=()=>{if(ok||S.pruef)return;fenster(`<h2>${q.name}</h2><p>${q.regel}</p><p class="leise">Dein jetziges Jahr endet dabei.</p>`,[['Starten',()=>{jahreswechsel(q.id);upgSig='';alles(true);},'rot'],['Zurück',null,'matt']]);};s.append(b);}}
  }];},
 erfolge(){const n=Object.keys(S.ach).length;return [''+n,s=>{
   s.append(el('h2','',`Erfolge ${n}/${ERF.length}`),el('p','leise',`Festtagsstimmung ${Math.round(R.stimm*100)} %. Chor-Upgrades machen daraus Produktion. Antippen zeigt die Aufgabe.`));
   const k=el('div','kacheln');
   for(const e of ERF){const da=S.ach[e.id],t=da||!e.geheim?`<b>${e.name}</b>${e.text}`:'<b>Geheim</b>Finde es selbst heraus.';
    const sym=e.id.startsWith('b_')||e.id.startsWith('p_')?SYM[e.id.split('_')[1]]:e.id[0]==='g'&&e.id[1]==='_'?symGeschenk('#8a5fd0','#fff'):e.id[0]==='s'?SYM.stern:symGeschenk('#d8413f','#ffd36b');
    const b=el('button','kachel'+(da?'':' zu'),sym);b.onclick=()=>fenster(t,[['Zurück',null,'matt']]);infoAn(b,()=>t);k.append(b);}
   s.append(k);
  }];},
 werte(){return [''+sek,s=>{
   s.append(el('h2','','Statistik'));
   const z=[['Geschenke dieses Jahr',fmt(S.ges)],['Geschenke insgesamt',fmt(S.alle)],['Pro Sekunde',fmt(R.ps)],['Pro Klick',fmt(R.klick)],['Klicks',fmt(S.klicks)],['Durch Klicken verdient',fmt(S.handg)],['Gebäude',fmt(S.b.reduce((a,b)=>a+b,0))],['Upgrades',Object.keys(S.up).length+' / '+UPG.length],['Goldene Sterne',fmt(S.sterne)],['Kobolde verscheucht',fmt(S.kobolde)],['Zauber',fmt(S.zauber)],['Sternenstaub insgesamt',fmt(S.staub)],['Spielzeit',zeitText(S.zeit)],['Dieses Jahr seit',zeitText((Date.now()-S.runStart)/1000)]];
   s.append(el('table','',z.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')));
  }];},
 opt(){return [JSON.stringify(S.opt)+him('auto'),s=>{
   s.append(el('h2','','Einstellungen'));
   const schalter=(name,k)=>{const r=el('div','reihe');r.append(knopf(`${name}: ${S.opt[k]?'an':'aus'}`,()=>{S.opt[k]=!S.opt[k];speichern();},S.opt[k]?'':'matt'));s.append(r);};
   schalter('Töne','ton');schalter('Musik','musik');schalter('Klick-Effekte und Schnee','effekte');if(him('auto'))schalter('Wichtel-Klicker','auto');
   const r=el('div','reihe','Lautstärke ');const i=el('input');i.type='range';i.min=0;i.max=1;i.step=.05;i.value=S.opt.lautst;i.oninput=()=>S.opt.lautst=+i.value;r.append(i);s.append(r);
   if(window.LGH)s.append(knopf('Spielstand-Code (Hub)',()=>window.LGH.oeffnen(),'matt'));
   s.append(el('h3','','Sichern'),el('p','leise','Das Spiel speichert alle 10 Sekunden von selbst.'));
   const t=el('textarea');t.placeholder='Spielstand-Code';s.append(t);
   const b=el('div','reihe');b.append(knopf('Code erzeugen',()=>{t.value=exportCode();t.select();navigator.clipboard&&navigator.clipboard.writeText(t.value).then(()=>meld('Kopiert','Der Code liegt in der Zwischenablage.'),()=>{});},'matt'),
    knopf('Code laden',()=>{if(importCode(t.value)){upgSig='';meld('Geladen','Dein Spielstand ist da.','gold');alles(true);}else meld('Das klappt nicht','Der Code ist ungültig.');},'matt'));
   s.append(b,el('h3','','Alles löschen'),knopf('Spielstand löschen',()=>fenster('<h2>Wirklich alles löschen?</h2><p>Auch Erfolge und Sternenstaub sind dann weg.</p>',[['Endgültig löschen',()=>{const o=S.opt;S=neuerStand();S.opt=o;rechne();speichern();upgSig='';alles(true);},'rot'],['Behalten',null,'matt']]),'rot'));
  }];}
};

const TICKER=[[0,'Ein leises Glöckchen. Irgendwo wartet Arbeit.'],[0,'Tipp: Goldene Sterne unbedingt antippen.'],[100,'Der erste Wichtel fragt nach Kakao.'],[1000,'Die Nachbarn wundern sich über das viele Geschenkpapier.'],[1e5,'Schleifenband wird an der Börse gehandelt.'],[1e7,'Santa überlegt, dich einzustellen.'],[1e9,'Kinder melden: „Zu viele Geschenke. Sehr gut.“'],[1e12,'Der Nordpol beantragt Anbauflächen.'],[1e15,'Der Mond wird als Lagerraum vorgeschlagen.'],[1e18,'Astronomen entdecken eine Schleife um den Saturn.'],[1e21,'Das Universum ist jetzt offiziell festlich.'],[0,'Rentiere fordern bessere Möhren.'],[0,'Ein Schneemann verlangt Hitzefrei. Abgelehnt.'],[0,'Der Lebkuchenmann ist wieder weggelaufen.'],[0,'Wichtel-Weisheit: Erst die Schleife, dann die Pause.']];
function tickerNeu(){const t=TICKER.filter(x=>S.ges>=x[0]);const d=new Date(),xm=new Date(d.getFullYear(),11,24),tage=Math.ceil((xm-d)/86400000);
 $('#ticker').textContent=Math.random()<.2&&tage>=0?(tage?`Noch ${tage} Mal schlafen bis Heiligabend.`:'Heute ist Heiligabend!'):t[Math.random()*t.length|0][1];}

function alles(neu){rechne();reiterBauen();ladenMalen();kopf();seiteMalen(neu);koboldeMalen();if(neu)mengenBauen();}

/* ---------- Ablauf ---------- */
function schritt(){
 const t=Date.now(),dt=Math.min((t-S.last)/1000,86400*7);
 if(dt>=60){const a=abwesenheit();if(a&&a.weg>=300)zurueck(a);}else{S.last=t;tick(Math.max(0,dt));}
}
function zurueck(a){fenster(`<h2>Willkommen zurück</h2><p>Du warst ${zeitText(a.weg)} weg. Deine Helfer haben <b>${fmt(a.x)}</b> Geschenke gepackt (${Math.round(a.q*100)} %).</p>`,[['Danke!',null]]);}
function rahmen(n){
 const dt=Math.min(.1,(n-letzte)/1000);letzte=n;
 Szene.male(dt,S,S.opt.effekte);koboldeMalen();requestAnimationFrame(rahmen);
}
function takt(){
 schritt();sek+=.1;const d=0.1;
 sternT-=d;if(sternT<=0){sternT=sternWartezeit();if(!document.hidden)sternZeigen();}
 koboldT-=d;if(koboldT<=0){koboldT=50+Math.random()*90;koboldNeu();}
 flockeT-=d;if(flockeT<=0){flockeT=25+Math.random()*40;if(!document.hidden&&S.opt.effekte)flieger('flocke','❄',11,Math.random()*(innerWidth-60),null,e=>{S.flocken++;const v=R.ps*5+R.klick*2;verdiene(v);plus(e.clientX,e.clientY,'+'+fmt(v));Klang.spiel('klick');});}
 tickerT-=d;if(tickerT<=0){tickerT=14;tickerNeu();}
 if(him('auto')&&S.opt.auto){autoT+=d*3;while(autoT>=1){autoT--;const v=R.klick;verdiene(v);S.handg+=v;}}
 Klang.musik();kopf();
}
function sekunde(){
 for(const e of pruefeErfolge().slice(-2)){meld('Erfolg: '+e.name,e.text);Klang.spiel('erfolg');}
 buffsMalen();ladenMalen();reiterBauen();
 if(!['opt','erfolge'].includes(seite)||seite==='erfolge')seiteMalen(false);
}

function start(){
 HOOK.meld=meld;
 laden();const a=abwesenheit();
 $('#geschenk').innerHTML=symGeschenk('#d8413f','#f4ead5');
 $('#geschenk').addEventListener('pointerdown',e=>{if(e.button>0)return;geschenkKlick(e.clientX,e.clientY);});
 $('#geschenk').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();const b=e.target.getBoundingClientRect();geschenkKlick(b.left+b.width/2,b.top+b.height/2);}});
 document.querySelectorAll('#unten button').forEach(b=>{b.classList.toggle('an',b.dataset.a==='klick');b.onclick=()=>{$('#app').dataset.ansicht=b.dataset.a;document.querySelectorAll('#unten button').forEach(q=>q.classList.toggle('an',q===b));alles();};});
 addEventListener('pointerdown',()=>Klang.an(),{capture:true});
 addEventListener('contextmenu',e=>{if(e.target.tagName!=='TEXTAREA')e.preventDefault();});
 addEventListener('pagehide',speichern);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){speichern();if(Klang.ctx)Klang.ctx.suspend();}else{schritt();if(Klang.ctx)Klang.ctx.resume();alles();}});
 Szene.init($('#szene'));ladenBauen();mengenBauen();sternT=sternWartezeit()*.4;
 alles(true);tickerNeu();if(a)zurueck(a);
 setInterval(takt,100);setInterval(sekunde,1000);setInterval(speichern,10000);
 requestAnimationFrame(rahmen);
}
start();
