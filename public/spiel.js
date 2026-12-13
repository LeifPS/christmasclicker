/* Spiellogik ohne Oberfläche: Zustand, Rechnen, Kaufen, Jahreswechsel, Garten, Zauber, Speichern. */
'use strict';
const KEY='christmasclicker.v1';
const rnd=()=>Math.random();
let jetzt=()=>Date.now();
let S, R={}, dirty=true;
let HOOK={meld(){},erfolg(){},ton(){}};

function neuerStand(){
 return {v:1,g:0,ges:0,alle:0,klicks:0,runKlicks:0,handg:0,b:GEB.map(()=>0),bg:GEB.map(()=>0),up:{},ach:{},
  staub:0,staubFrei:0,himmel:{},jahr:0,merk:[],zucker:0,zuckerT:0,lvl:GEB.map(()=>0),sterne:0,flocken:0,kobolde:0,koboldListe:[],
  buffs:[],garten:{n:3,feld:{},samen:{tanne:1,mistel:1},t:0,wahl:'tanne'},mana:0,zauber:0,baum:0,pruef:null,pruefOk:{},
  start:jetzt(),runStart:jetzt(),last:jetzt(),zeit:0,langWeg:false,
  opt:{ton:true,musik:true,lautst:0.6,effekte:true,auto:true,menge:1,verkauf:false}};
}
const hat=id=>!!S.up[id];
const him=id=>!!S.himmel[id];
const pok=id=>!!S.pruefOk[id];

/* ---------- Garten-Wirkung ---------- */
function gartenWirkung(){
 const w={prod:0,klick:0,stern:0,preis:0,offline:0,zucker:0,magie:0};
 if(!hat('frei_garten')&&!him('garten1'))return w;
 for(const k in S.garten.feld){const p=S.garten.feld[k],d=PFL.find(x=>x.id===p.id);if(d&&p.a>=d.reif)for(const s in d.w)w[s]+=d.w[s];}
 return w;
}
const buffMul=k=>S.buffs.reduce((m,b)=>m*(b[k]||1),1);

/* ---------- Kern-Berechnung ---------- */
function rechne(){
 const gw=gartenWirkung();
 const nAch=Object.keys(S.ach).length;
 let stimm=nAch*0.04; if(him('chor1'))stimm*=1.25;
 let glob=1;
 for(const id in S.up){const u=UPGI[id];if(!u)continue;if(u.art==='platz')glob*=1+u.pz/100;else if(u.art==='chor')glob*=1+stimm*u.f;}
 if(him('erbe'))glob*=1+S.staub*0.01;
 if(him('prod1'))glob*=1.1;if(him('prod2'))glob*=1.15;if(him('prod3'))glob*=1.25;if(him('prod4'))glob*=1.5;if(him('prod5'))glob*=2;if(him('ende'))glob*=2;
 if(pok('klein'))glob*=1.2;
 glob*=1+gw.prod/100;
 glob*=1+S.baum*0.03;
 const anz=S.b;
 const gp=GEB.map(g=>{
  let m=1;
  for(let s=0;s<STUFEN.length;s++)if(S.up[`g_${g.id}_${s}`])m*=2;
  if(g.i===0){for(let k=0;k<3;k++)if(S.up['k_x'+k])m*=2;}
  if(pok('karg'))m*=1.2;
  m*=1+S.lvl[g.i]*0.02;
  return g.prod*m;
 });
 for(const id in S.up){const u=UPGI[id];if(u&&u.art==='syn'){gp[u.b]*=1+anz[u.a]*u.staerke/100;gp[u.a]*=1+anz[u.b]*u.staerke*0.5/100;}}
 let roh=0;const jeGeb=gp.map((p,i)=>{const x=p*glob;roh+=x*anz[i];return x;});
 const bm=buffMul('prod');
 const kob=S.koboldListe.length;
 const voll=roh*bm;
 R.glob=glob;R.jeGeb=jeGeb.map(x=>x*bm);R.roh=roh;R.ps=voll*(1-Math.min(0.5,kob*0.05));R.koboldAnteil=voll-R.ps;R.stimm=stimm;R.gw=gw;
 let k=1;for(let i=0;i<3;i++)if(S.up['k_x'+i])k*=2;
 let proz=0;for(let i=0;i<12;i++)if(S.up['k_p'+i])proz+=0.01;
 if(him('klick2'))proz+=0.02;
 let kl=k+R.ps*proz;
 if(him('klick1'))kl*=1.5;if(pok('still'))kl*=2;kl*=1+gw.klick/100;kl*=buffMul('klick');
 if(S.pruef==='still'&&S.runKlicks>=25)kl=0;
 R.klick=kl;
 let pf=1;if(him('preis1'))pf*=0.97;if(him('preis2'))pf*=0.95;if(pok('teuer'))pf*=0.96;pf*=1-Math.min(0.2,gw.preis/100);pf*=buffMul('preis');
 R.preisF=pf;
 dirty=false;
}
const wachstum=()=>S.pruef==='teuer'?1.25:1.15;
function gebPreis(i,n){ // Preis für n Stück ab Bestand
 const q=wachstum(),c=S.b[i];
 return Math.ceil(GEB[i].preis*Math.pow(q,c)*(Math.pow(q,n)-1)/(q-1)*R.preisF);
}
function maxKauf(i){
 const q=wachstum(),basis=GEB[i].preis*Math.pow(q,S.b[i])*R.preisF;
 let n=Math.floor(Math.log(S.g*(q-1)/basis+1)/Math.log(q));
 if(S.pruef==='klein')n=Math.min(n,20-S.b[i]);
 while(n>0&&gebPreis(i,n)>S.g)n--;
 return Math.max(0,n);
}
function verkaufWert(i,n){const q=wachstum(),c=S.b[i];n=Math.min(n,c);return Math.floor(GEB[i].preis*Math.pow(q,c-n)*(Math.pow(q,n)-1)/(q-1)*R.preisF*0.25);}
function kaufeGeb(i,n){
 if(n==='max'){n=maxKauf(i);if(!n)return false;}
 if(S.pruef==='klein'){n=Math.min(n,20-S.b[i]);if(n<=0)return false;}
 const p=gebPreis(i,n);if(S.g<p)return false;
 S.g-=p;S.b[i]+=n;dirty=true;rechne();return true;
}
function verkaufe(i,n){
 if(n==='max')n=S.b[i];n=Math.min(n,S.b[i]);if(!n)return false;
 S.g+=verkaufWert(i,n);S.b[i]-=n;dirty=true;rechne();return true;
}
const upgPreis=u=>Math.ceil(u.preis*(u.art==='geb'||u.art==='syn'?R.preisF:1));
function upgSichtbar(){return UPG.filter(u=>!S.up[u.id]&&!(S.pruef==='karg'&&u.art==='geb')&&u.frei(S)).sort((a,b)=>a.preis-b.preis);}
function kaufeUpg(id){
 const u=UPGI[id];if(!u||S.up[id]||!u.frei(S)||(S.pruef==='karg'&&u.art==='geb'))return false;
 const p=upgPreis(u);if(S.g<p)return false;
 S.g-=p;S.up[id]=1;dirty=true;rechne();return true;
}
function verdiene(x){S.g+=x;S.ges+=x;S.alle+=x;}
function klick(){
 if(dirty)rechne();
 const x=R.klick;verdiene(x);S.handg+=x;S.klicks++;S.runKlicks++;
 if(S.pruef==='still')dirty=true;
 return x;
}
function baumKauf(){
 if(S.baum>=BAUM.length-1)return false;const p=baumPreis(S.baum);if(S.g<p)return false;
 S.g-=p;S.baum++;dirty=true;rechne();return true;
}

/* ---------- Goldene Sterne ---------- */
function sternWartezeit(){ // Sekunden
 let f=1;
 if(hat('st0'))f/=2;if(hat('st4'))f/=1.25;if(him('stern1'))f/=1.1;if(pok('dunkel'))f/=1.15;f/=1+R.gw.stern/100;
 return (150+rnd()*250)*f;
}
const sternDauer=()=>13*(hat('st1')?2:1);
function buff(id,name,sek,o){
 S.buffs=S.buffs.filter(b=>b.id!==id);S.buffs.push(Object.assign({id,name,bis:jetzt()+sek*1000,von:jetzt()},o));dirty=true;rechne();
}
function sternEffekt(){
 S.sterne++;
 const lang=(hat('st2')?2:1)*(him('stern2')?1.2:1);
 const wahl=[['fest',40],['gabe',38],['finger',6],['regen',10]];
 if(him('stern3'))wahl.push(['licht',14]);
 let z=rnd()*wahl.reduce((a,w)=>a+w[1],0),e='fest';for(const w of wahl){if((z-=w[1])<0){e=w[0];break;}}
 if(e==='fest'){const s=Math.round(77*lang);buff('fest','Festrausch',s,{prod:7});return ['Festrausch!',`Produktion ×7 für ${s} Sekunden`,e];}
 if(e==='finger'){const s=Math.round(13*lang);buff('finger','Zauberfinger',s,{klick:777});return ['Zauberfinger!',`Klickkraft ×777 für ${s} Sekunden`,e];}
 if(e==='licht'){const i=rnd()*GEB.length|0,n=S.b[i];if(n>=10){const s=Math.round(30*lang),m=1+n/10;buff('licht','Lichterfest',s,{prod:m});return ['Lichterfest!',`${GEB[i].name} strahlt: ×${fmt(m)} für ${s} Sekunden`,e];}e='gabe';}
 if(e==='regen'){return ['Geschenkeregen!','Tippe die fallenden Päckchen an!',e];}
 let x=Math.min(S.g*0.15,R.ps*900)+Math.max(13,R.klick);if(hat('st3'))x*=1.5;verdiene(x);
 return ['Bescherung!',`+${fmt(x)} Geschenke`,'gabe'];
}
function paeckchenWert(){return (R.ps*20+R.klick*3+10)*(hat('st3')?1.5:1);}

/* ---------- Kobolde ---------- */
function koboldNeu(){if(hat('frei_kobold')&&S.koboldListe.length<8){S.koboldListe.push({s:0,hp:3,w:rnd()*6.28});dirty=true;return true;}return false;}
function koboldTipp(k){
 const o=S.koboldListe[k];if(!o)return null;
 if(--o.hp>0)return 0;
 const x=o.s*(him('kobold1')?1.56:1.2);S.koboldListe.splice(k,1);S.kobolde++;verdiene(x);dirty=true;rechne();return x;
}

/* ---------- Garten ---------- */
const GARTEN_SCHRITT=180; // Sekunden
const gartenOffen=()=>hat('frei_garten');
const gartenSchritt=()=>GARTEN_SCHRITT*(him('garten1')?0.75:1);
const samenPreis=id=>{const i=PFL.findIndex(p=>p.id===id);return Math.ceil(Math.max(1000*(i+1),R.roh*30*(1+i*0.6)));};
function pflanze(x,y){
 const k=x+','+y,id=S.garten.wahl;
 if(S.garten.feld[k]||!S.garten.samen[id])return false;
 const p=samenPreis(id);if(S.g<p)return false;
 S.g-=p;S.garten.feld[k]={id,a:0};dirty=true;return true;
}
function ernte(x,y){
 const k=x+','+y,p=S.garten.feld[k];if(!p)return null;
 const d=PFL.find(q=>q.id===p.id);delete S.garten.feld[k];dirty=true;
 if(p.a>=d.reif){const neu=!S.garten.samen[p.id];S.garten.samen[p.id]=1;return {reif:true,neu,d};}
 return {reif:false,d};
}
function gartenTick(){
 const n=S.garten.n,f=S.garten.feld,neu={};
 for(const k in f){const d=PFL.find(q=>q.id===f[k].id);f[k].a++;if(f[k].a>d.leben)delete f[k];}
 for(let x=0;x<n;x++)for(let y=0;y<n;y++){
  if(f[x+','+y])continue;
  const nb={};
  for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){const p=f[(x+dx)+','+(y+dy)];if(p){const d=PFL.find(q=>q.id===p.id);if(p.a>=d.reif)nb[p.id]=(nb[p.id]||0)+1;}}
  for(const d of PFL){
   if(!d.eltern)continue;const [a,b]=d.eltern;
   const ok=a===b?(nb[a]||0)>=2:(nb[a]&&nb[b]);
   if(ok&&rnd()<d.p*(him('garten1')?1.5:1)){neu[x+','+y]={id:d.id,a:0};break;}
  }
 }
 Object.assign(f,neu);dirty=true;
}
function gartenGroesser(){
 const kost=[0,0,0,1,3,6][S.garten.n]||0;
 if(S.garten.n>=6||S.zucker<kost)return false;S.zucker-=kost;S.garten.n++;return true;
}
const gartenKosten=()=>[0,0,0,1,3,6][S.garten.n];

/* ---------- Zuckerkristalle ---------- */
const zuckerDauer=()=>20*3600*(him('zucker1')?0.75:1)/(1+(R.gw?R.gw.zucker:0)/100);
const zuckerOffen=()=>S.alle>=1e9;
function levelKauf(i){const c=S.lvl[i]+1;if(S.zucker<c||c>20)return false;S.zucker-=c;S.lvl[i]++;dirty=true;rechne();return true;}

/* ---------- Zauber ---------- */
const magieOffen=()=>hat('frei_magie');
const manaMax=()=>100;
const manaProSek=()=>0.08*(him('magie1')?1.5:1)*(1+R.gw.magie/100);
function zaubere(id){
 const z=ZAUBER.find(q=>q.id===id);if(!magieOffen()||S.mana<z.kosten)return null;
 S.mana-=z.kosten;S.zauber++;
 if(rnd()<0.12){const v=S.g*0.05;S.g-=v;return ['Fehlzünder',`Das Nordlicht flackert … ${fmt(v)} Geschenke verpuffen.`,false];}
 if(id==='gabe'){const x=Math.min(S.g*0.15+R.ps*900,R.ps*1800)+10;verdiene(x);return [z.name,`+${fmt(x)} Geschenke`,true];}
 if(id==='segen'){buff('segen','Frostsegen',60,{prod:3});return [z.name,'Produktion ×3',true];}
 if(id==='ruf'){return [z.name,'Ein Stern erscheint!',true,'stern'];}
 if(id==='hand'){let kand=GEB.filter(g=>S.b[g.i]>0&&!(S.pruef==='klein'&&S.b[g.i]>=20));if(!kand.length)kand=[GEB[0]];const g=kand[rnd()*kand.length|0];S.b[g.i]++;dirty=true;rechne();return [z.name,`1 × ${g.name} geschenkt`,true];}
 if(id==='mai'){for(let i=0;i<3;i++)gartenTick();rechne();return [z.name,'Alles sprießt.',true];}
 if(id==='spar'){buff('spar','Nikolausrabatt',90,{preis:0.9});return [z.name,'Gebäude 10 % billiger',true];}
}

/* ---------- Jahreswechsel ---------- */
const staubAus=alle=>Math.floor(Math.cbrt(alle/1e11));
const staubNeu=()=>Math.max(0,staubAus(S.alle)-S.staub);
const merkPlaetze=()=>(him('merk1')?1:0)+(him('merk2')?1:0)+(him('merk3')?1:0);
function jahreswechsel(pruefung){
 const neu=staubNeu(),a=S,n=neuerStand();
 const bleibt=['alle','klicks','handg','ach','staub','staubFrei','himmel','jahr','merk','zucker','zuckerT','lvl','sterne','flocken','kobolde','zauber','pruefOk','start','zeit','opt','langWeg'];
 for(const k of bleibt)n[k]=a[k];
 n.staub+=neu;n.staubFrei+=neu;if(neu>0)n.jahr++;
 n.garten.n=a.garten.n;n.garten.samen=a.garten.samen;n.garten.wahl=a.garten.wahl;
 n.pruef=pruefung||null;
 S=n;
 for(const id of a.merk.slice(0,merkPlaetze()))if(a.up[id])S.up[id]=1;
 if(him('baum1'))S.baum=Math.floor(a.baum/2);
 if(!pruefung){ if(him('start1'))S.b[0]=10; if(him('start2')){S.b[1]=10;S.b[2]=5;} }
 dirty=true;rechne();return neu;
}
function himmelKauf(id){
 const h=HIMMEL.find(x=>x.id===id);
 if(!h||S.himmel[id]||S.staubFrei<h.preis||(h.vor&&!S.himmel[h.vor]))return false;
 S.staubFrei-=h.preis;S.himmel[id]=1;dirty=true;rechne();return true;
}
function pruefCheck(){
 const p=PRUEF.find(x=>x.id===S.pruef);
 if(p&&S.ges>=p.ziel){S.pruefOk[p.id]=1;S.pruef=null;dirty=true;HOOK.meld('Prüfung bestanden!',p.name+': '+p.lohn,'gold');}
}

/* ---------- Zeit ---------- */
function tick(dt){
 const t=jetzt();
 const n=S.buffs.length;S.buffs=S.buffs.filter(b=>b.bis>t);if(n!==S.buffs.length)dirty=true;
 if(dirty)rechne();
 verdiene(R.ps*dt);
 for(let i=0;i<GEB.length;i++)S.bg[i]+=R.jeGeb[i]*S.b[i]*dt;
 if(S.koboldListe.length){const je=R.koboldAnteil*dt/S.koboldListe.length;for(const k of S.koboldListe)k.s+=je;}
 S.zeit+=dt;
 if(magieOffen())S.mana=Math.min(manaMax(),S.mana+manaProSek()*dt);
 if(zuckerOffen()){
  if(!S.zuckerT)S.zuckerT=t;
  const d=zuckerDauer()*1000,k=Math.floor((t-S.zuckerT)/d);
  if(k>0){S.zucker+=Math.min(k,10);S.zuckerT+=k*d;HOOK.meld('Zuckerkristall gewachsen',`Du hast jetzt ${S.zucker}. Damit verbesserst du Gebäude.`,'gold');}
 }
 if(gartenOffen()){
  if(!S.garten.t)S.garten.t=t;
  let k=Math.floor((t-S.garten.t)/(gartenSchritt()*1000));
  if(k>0){S.garten.t+=k*gartenSchritt()*1000;k=Math.min(k,200);while(k--)gartenTick();}
 }
}
function pruefeErfolge(){
 const neu=[];
 for(const e of ERF)if(!S.ach[e.id]&&e.test(S,R)){S.ach[e.id]=1;neu.push(e);}
 if(neu.length){dirty=true;rechne();}
 pruefCheck();return neu;
}
function abwesenheit(){
 const t=jetzt(),weg=Math.max(0,(t-S.last)/1000);S.last=t;
 if(weg<60)return null;
 if(weg>=8*3600)S.langWeg=true;
 S.buffs=S.buffs.filter(b=>b.bis>t);rechne();
 const max=(him('off3')?7:2)*86400;
 let q=him('off2')?0.9:him('off1')?0.5:0.2;q=Math.min(1,q+R.gw.offline/100);
 const fest=buffMul('prod'),ps=R.roh;
 const x=ps*Math.min(weg,max)*q;verdiene(x);
 if(magieOffen())S.mana=Math.min(manaMax(),S.mana+manaProSek()*weg);
 return x>0?{weg,x,q}:null;
}

/* ---------- Speichern ---------- */
function mische(n,d){
 for(const k in d){
  if(!(k in n))continue;
  if(Array.isArray(n[k])&&['b','bg','lvl'].includes(k))n[k]=n[k].map((v,i)=>Number.isFinite(d[k][i])?d[k][i]:v);
  else if(k==='garten'||k==='opt')Object.assign(n[k],d[k]);
  else if(typeof n[k]==='number'){if(Number.isFinite(d[k]))n[k]=d[k];}
  else n[k]=d[k];
 }
 return n;
}
function laden(){
 S=neuerStand();
 try{const t=localStorage.getItem(KEY);if(t)S=mische(neuerStand(),JSON.parse(t));}
 catch(e){try{localStorage.setItem(KEY+'.kaputt',localStorage.getItem(KEY));}catch(_){}}
 dirty=true;rechne();
}
function speichern(){S.last=jetzt();try{localStorage.setItem(KEY,JSON.stringify(S));return true;}catch(e){return false;}}
const exportCode=()=>{speichern();return btoa(unescape(encodeURIComponent(JSON.stringify(S))));};
function importCode(c){
 try{const d=JSON.parse(decodeURIComponent(escape(atob(c.trim()))));if(!d||d.v!==1||!Array.isArray(d.b))return false;
  S=mische(neuerStand(),d);S.last=jetzt();dirty=true;rechne();speichern();return true;}catch(e){return false;}
}
