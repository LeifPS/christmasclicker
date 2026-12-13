/* Winternacht im Hintergrund, Gebäude-Symbole, Schnee, Klang. */
'use strict';
/* ---------- Symbole (eigene SVG, 64×64) ---------- */
const sv=b=>`<svg viewBox="0 0 64 64" aria-hidden="true">${b}</svg>`;
const r=(x,y,w,h,f,rx=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
const c=(x,y,rr,f)=>`<circle cx="${x}" cy="${y}" r="${rr}" fill="${f}"/>`;
const p=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const l=(d,s,w=3)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const SYM={
 wichtel:sv(c(32,38,14,'#f2c9a0')+p('M16 32Q28 4 50 10L46 32Z','#c93b3b')+r(15,28,34,7,'#fff',4)+c(51,11,5,'#fff')+c(27,40,2.4,'#2a2030')+c(38,40,2.4,'#2a2030')+l('M27 47q5 4 11 0','#8a3b32',2.5)+p('M18 40l-10-6 10 14zM46 40l10-6-10 14z','#f2c9a0')+p('M22 54h20l6 8H16z','#3f8f5f')),
 schneemann:sv(c(32,46,16,'#eef6ff')+c(32,23,12,'#fff')+r(20,11,24,4,'#26324a')+r(25,1,14,11,'#26324a')+c(28,21,2,'#222')+c(36,21,2,'#222')+p('M32 24l13 4-13 2z','#f08a2e')+l('M22 34q10 6 20 0','#c93b3b',5)+c(32,45,2,'#222')+c(32,52,2,'#222')+l('M16 42L4 32M48 42L60 32','#7a5335')),
 ofen:sv(r(9,14,46,46,'#9a4b36',5)+r(14,8,36,8,'#6d3426')+r(17,27,30,24,'#2b1a16',8)+p('M32 48c-9-5-13-9-13-14 0-6 9-7 13-1 4-6 13-5 13 1 0 5-4 9-13 14z','#e2a057')+l('M25 34h2M38 34h2M29 40q3 3 7 0','#fff',2)+c(18,20,2.5,'#ffd36b')+c(46,20,2.5,'#ffd36b')),
 schlitten:sv(p('M8 26h10l6 12h24V24h8v20q0 6-8 6H22q-8 0-10-10z','#c93b3b')+l('M10 58h40q9 0 9-9M20 50v8M44 50v8','#ffd36b',3.5)+r(27,26,11,12,'#3f8f5f')+r(37,29,10,9,'#4d7ec9')+l('M32 26v12','#ffd36b',2)),
 werkstatt:sv(p('M6 30L32 8l26 22z','#4d7ec9')+r(11,30,42,28,'#c98a4b',1)+r(26,40,13,18,'#6d3f22')+r(15,36,9,9,'#ffd36b')+r(42,36,8,9,'#ffd36b')+l('M5 31L32 8l27 23','#fff',5)+c(36,49,1.6,'#ffd36b')),
 zucker:sv(l('M24 58V20a10 10 0 0 1 20 0v6','#fff',10)+`<path d="M24 58V20a10 10 0 0 1 20 0v6" fill="none" stroke="#d8413f" stroke-width="10" stroke-dasharray="6 7"/>`),
 markt:sv(r(10,30,44,28,'#8a5a36')+p('M5 30l8-18h38l8 18z','#c93b3b')+p('M18 12l-3 18h9l1-18zM39 12l1 18h9l-3-18z','#fff')+r(10,42,44,5,'#5d3a20')+c(20,39,4,'#ffd36b')+c(32,39,4,'#3f8f5f')+c(44,39,4,'#4d7ec9')),
 eisbahn:sv(`<ellipse cx="32" cy="46" rx="28" ry="13" fill="#9fd8ff"/>`+l('M14 46q10-8 18 0t18 0','#fff',2)+p('M22 12h11v14l14 5q4 6-2 8H22z','#fff')+l('M20 44h28M26 39v5M41 39v5','#c6d4e8',3)+l('M33 18h-6M33 24h-6','#c93b3b',2)),
 glocke:sv(p('M14 46q8-4 8-20a10 10 0 0 1 20 0q0 16 8 20z','#e8c35a')+r(11,45,42,6,'#c99a2e',3)+c(32,55,5,'#c99a2e')+c(32,13,4,'#c99a2e')+l('M27 24q-1 10-4 16','#fff3c4')+p('M18 10q8-8 14 3-9 3-14-3zM46 10q-8-8-14 3 9 3 14-3z','#3f8f5f')),
 post:sv(r(8,18,48,34,'#f4ead5',3)+l('M9 20l23 19 23-19','#c9b48a')+c(32,40,8,'#c93b3b')+p('M32 34l2 4 4 .5-3 3 1 4.500-4-2.500-4 2.500 1-4.500-3-3 4-.5z','#ffd36b')),
 kristall:sv(p('M32 4l13 18-6 36H25l-6-36z','#9fd8ff')+p('M32 4l5 20-5 34-7 0-6-36z','#d6f1ff')+p('M12 32l9 6 2 20H14L8 44zM52 28l-9 9-2 21h9l7-17z','#6fb4e8')),
 zug:sv(r(8,24,30,24,'#2f6f4f')+r(36,12,20,36,'#c93b3b')+r(40,18,12,11,'#ffd36b')+r(12,12,9,14,'#26324a')+r(5,46,54,6,'#26324a')+c(16,55,6,'#e8c35a')+c(32,55,6,'#e8c35a')+c(49,55,6,'#e8c35a')+c(15,7,4,'#dfe8f5')+c(22,4,3,'#dfe8f5')),
 schloss:sv(r(16,28,32,30,'#bfe3ff')+r(6,20,13,38,'#9fd0f5')+r(45,20,13,38,'#9fd0f5')+p('M5 20l7.500-17L20 20zM44 20l7.500-17L59 20zM20 28l12-18 12 18z','#5f8fd0')+p('M25 58V46a7 7 0 0 1 14 0v12z','#2b4a7a')+r(10,28,5,8,'#fff6c9')+r(49,28,5,8,'#fff6c9')),
 nordlicht:sv(l('M6 44q10-34 22-14t30-18','#6ff2c4',7)+l('M8 54q14-28 26-12t24-14','#8f7bff',6)+l('M14 60q12-14 22-6t18-8','#4dc3ff',5)+c(50,44,2,'#fff')+c(16,14,2,'#fff')),
 portal:sv(r(8,10,48,50,'#8a4a3a')+r(4,8,56,9,'#e9ddc7')+p('M18 58V36a14 14 0 0 1 28 0v22z','#1c1030')+`<ellipse cx="32" cy="42" rx="10" ry="14" fill="#8f7bff"/><ellipse cx="32" cy="43" rx="5" ry="9" fill="#e6dcff"/>`+l('M10 30h8M46 30h8M10 46h6M48 46h6','#6d3426',2)),
 stern:sv(p('M32 3l8 19 21 2-16 14 5 21-18-11-18 11 5-21L3 24l21-2z','#ffd36b')+p('M32 12l4 14 14 3-12 7 2 14-8-10z','#fff3c4')),
 zeit:sv(r(10,6,44,52,'#c93b3b',5)+r(16,13,13,13,'#f4ead5')+r(35,13,13,13,'#3f8f5f')+r(16,31,13,13,'#3f8f5f')+r(35,31,13,13,'#f4ead5')+c(32,51,4,'#ffd36b')+l('M20 17h4v6M39 36h5l-4 6','#8a2b2b',2)),
 traum:sv(c(22,36,13,'#cdb8ff')+c(36,28,15,'#e2d6ff')+c(46,39,11,'#cdb8ff')+r(18,36,32,14,'#cdb8ff',7)+p('M16 6a11 11 0 1 0 10 16A9 9 0 0 1 16 6z','#ffe79a')+c(50,10,2.500,'#fff')+c(32,58,3,'#fff')+c(46,56,2,'#fff'))
};
function symGeschenk(a,b){return sv(r(10,28,44,30,a)+r(6,18,52,13,a,3)+r(28,18,8,40,b,0)+l('M32 18q-18-4-12-12t12 12q6-20 14-10t-14 10','#ffd36b',4)+`<rect x="6" y="28" width="52" height="3" fill="#0003"/>`);}
const symPflanze=d=>sv([
 p('M32 6l18 24h-9l14 20H9l14-20h-9z',d.f)+r(28,50,8,10,'#6d3f22'),
 l('M32 58V16M32 40Q14 38 12 22M32 34q18-2 20-18',d.f,5)+c(20,30,5,'#fff')+c(44,26,5,'#fff'),
 c(32,32,19,d.f)+c(25,34,6,'#d8413f')+c(38,28,6,'#d8413f')+c(36,42,6,'#d8413f')+r(29,49,6,11,'#6d3f22'),
 [0,60,120,180,240,300].map(a=>`<ellipse cx="32" cy="17" rx="8" ry="15" fill="${d.f}" transform="rotate(${a} 32 32)"/>`).join('')+c(32,32,7,'#ffd36b'),
 r(27,30,10,28,'#f0e0c8')+p('M8 34q4-28 24-28t24 28z',d.f)+c(22,24,4,'#fff')+c(40,20,3,'#fff'),
 l('M20 60V20a7 7 0 0 1 14 0M40 60V28a6 6 0 0 1 12 0',d.f,8)][d.form]);

/* ---------- Hintergrund-Szene ---------- */
const Szene={
 init(cv){
  this.cv=cv;this.x=cv.getContext('2d');this.flocken=[];this.t=0;this.bilder={};
  for(const k in SYM){const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(SYM[k].replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"'));this.bilder[k]=im;}
  addEventListener('resize',()=>this.gross());this.gross();
 },
 gross(){
  const d=Math.min(2,devicePixelRatio||1),w=innerWidth,h=innerHeight;
  this.w=w;this.h=h;this.cv.width=w*d;this.cv.height=h*d;this.x.setTransform(d,0,0,d,0,0);
  this.flocken=Array.from({length:Math.min(170,w*h/6000|0)},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2.2+.6,v:Math.random()*28+12,p:Math.random()*7}));
  this.sterne=Array.from({length:110},(_,i)=>({x:(i*137.5%100)/100*w,y:(i*61.8%100)/100*h*.6,r:(i%7?0.8:1.6),p:i}));
 },
 berg(y,amp,farbe,ph){
  const x=this.x,w=this.w;x.fillStyle=farbe;x.beginPath();x.moveTo(0,this.h);
  for(let i=0;i<=w+20;i+=20)x.lineTo(i,y+Math.sin(i/190+ph)*amp+Math.sin(i/67+ph*3)*amp*.3);
  x.lineTo(w,this.h);x.fill();
 },
 tanne(px,py,s){const x=this.x;x.fillStyle='#0d2a33';for(let k=0;k<3;k++){const b=s*(1-k*.22),y=py-k*s*.55;x.beginPath();x.moveTo(px-b*.7,y);x.lineTo(px,y-b);x.lineTo(px+b*.7,y);x.fill();}},
 male(dt,S,schnee){
  const x=this.x,w=this.w,h=this.h;this.t+=dt;const t=this.t;
  const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#070d24');g.addColorStop(.55,'#16285a');g.addColorStop(1,'#2d4a7c');
  x.fillStyle=g;x.fillRect(0,0,w,h);
  for(const s of this.sterne){x.globalAlpha=.45+.45*Math.sin(t*1.3+s.p);x.fillStyle='#fff';x.fillRect(s.x,s.y,s.r,s.r);}
  x.globalAlpha=1;
  // Nordlicht
  if(S.up.frei_magie||S.b[13]>0||S.himmel.ende){
   x.globalCompositeOperation='lighter';
   for(let k=0;k<3;k++){x.strokeStyle=S.himmel.ende?['#ffcf5c','#ff9d5c','#fff0b0'][k]:['#2fe6a8','#6a7bff','#32c5ff'][k];x.globalAlpha=.07;
    for(const br of [50,28,12]){x.lineWidth=br;x.beginPath();for(let i=-30;i<=w+30;i+=30)x.lineTo(i,h*(.13+k*.06)+Math.sin(i/230+t*.22+k*2)*44+Math.sin(i/80-t*.3)*12);x.stroke();}}
   x.globalCompositeOperation='source-over';x.globalAlpha=1;
  }
  // Mond
  const mx=w*.82,my=h*.14,mg=x.createRadialGradient(mx,my,10,mx,my,110);mg.addColorStop(0,'#fff6d8');mg.addColorStop(.2,'#fff0c0');mg.addColorStop(.23,'#fff0c040');mg.addColorStop(1,'#fff0c000');
  x.fillStyle=mg;x.beginPath();x.arc(mx,my,110,0,7);x.fill();
  this.berg(h*.66,42,'#1d3466',1);
  this.berg(h*.75,30,'#8ea6cf',4);
  for(let i=0;i<w/70;i++)this.tanne(i*70+(i*29%40),h*.75+Math.sin((i*70)/190+4)*30+10,18+(i*13%14));
  this.berg(h*.83,22,'#b9cbea',2.2);
  // Dorf: je besessenem Gebäude bis zu 5 Häuschen
  const gr=Math.max(30,Math.min(58,w/22));
  let n=0;
  for(let i=0;i<S.b.length;i++){
   const anz=S.b[i]?Math.min(5,1+Math.floor(Math.log2(S.b[i])/1.6)):0,im=this.bilder[SYM_ID[i]];
   for(let k=0;k<anz;k++){
    const q=(i*.381+k*.217+.03)%1,reihe=(i+k)%3,px=q*(w-gr),py=h*(.775+reihe*.055)+Math.sin(q*w/190+2.2)*14;
    x.fillStyle='#ffd27a';x.globalAlpha=.13+.04*Math.sin(t*2+n);x.beginPath();x.ellipse(px+gr/2,py+gr*.94,gr*.7,gr*.18,0,0,7);x.fill();x.globalAlpha=1;
    if(im.complete)x.drawImage(im,px,py,gr,gr);n++;
   }
  }
  this.berg(h*.95,12,'#e6eefc',5);
  if(schnee){
   x.fillStyle='#fff';
   for(const f of this.flocken){f.y+=f.v*dt;f.x+=Math.sin(t*.7+f.p)*12*dt;if(f.y>h){f.y=-4;f.x=Math.random()*w;}x.globalAlpha=.35+f.r/5;x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill();}
   x.globalAlpha=1;
  }
 }
};

/* ---------- Christbaum als SVG ---------- */
function baumSvg(st){
 const s=.45+Math.min(st,15)/15*.55,farben=['#e0524f','#ffd36b','#5fa8ff','#c98bff','#6ff2c4'];
 let b='';
 [[100,30,52,92],[100,62,66,142],[100,100,80,196]].forEach(([x,y,br,u],i)=>{b+=p(`M${x} ${y}L${x+br} ${u}Q${x} ${u+14} ${x-br} ${u}Z`,['#2f8a5a','#27774e','#1f6442'][i]);});
 b=r(90,196,20,30,'#6d3f22')+b.split('</path>').join('</path>');
 const pos=(k,m)=>{const y=62+((k*47+m*13)%128),br=Math.min(70,(y-30)*.45);return [100+((k*61+m*29)%100/100*2-1)*br,y];};
 const deko=(ab,n,m,fn)=>{if(st>=ab)for(let k=0;k<n;k++){const [x,y]=pos(k,m);b+=fn(x,y,k);}};
 deko(3,7,1,(x,y)=>l(`M${x-5} ${y}h10M${x} ${y-5}v10M${x-4} ${y-4}l8 8M${x+4} ${y-4}l-8 8`,'#e9d28a',1.6));
 deko(4,7,2,(x,y)=>c(x,y,5,'#e0524f')+c(x-1.5,y-1.5,1.5,'#fff'));
 deko(5,7,3,(x,y)=>c(x,y,5,'#f3c448')+c(x-1.5,y-1.5,1.5,'#fff'));
 deko(6,4,4,(x,y)=>r(x-3,y-4,6,10,'#c98a4b')+c(x,y-7,3,'#f2c9a0'));
 deko(7,5,5,(x,y)=>l(`M${x} ${y+9}V${y}a3.500 3.500 0 0 1 7 0`,'#ff6f72',3));
 deko(8,18,6,(x,y,k)=>`<circle class="licht" style="animation-delay:${k*.17}s" cx="${x}" cy="${y}" r="3" fill="${farben[k%5]}"/>`);
 deko(9,10,7,(x,y)=>l(`M${x} ${y}v12`,'#e6eefc',1));
 deko(10,4,8,(x,y)=>p(`M${x-7} ${y}q7-6 14 0q-7 7-14 0z`,'#8fd8ff'));
 deko(11,5,9,(x,y)=>p(`M${x-5} ${y+6}q2-13 5-12t5 12z`,'#dfe8f5'));
 deko(12,6,10,(x,y)=>r(x-2,y,4,9,'#fff')+c(x,y-3,2.500,'#ffb347'));
 deko(14,7,12,(x,y)=>p(`M${x} ${y-7}l4 7-4 7-4-7z`,'#bfe9ff'));
 if(st>=16)deko(16,16,14,(x,y,k)=>`<circle class="licht" style="animation-delay:${k*.11}s" cx="${x}" cy="${y}" r="2" fill="#fff"/>`);
 if(st>=18)b=`<circle cx="100" cy="120" r="108" fill="#ffd36b" opacity=".1"/>`+b;
 if(st>=2)b+=p('M100 8l7 16 18 2-14 12 4 17-15-9-15 9 4-17-14-12 18-2z',st>=20?'#ffe79a':'#c9a24a');
 return `<svg viewBox="0 0 200 232"><ellipse cx="100" cy="226" rx="86" ry="6" fill="#fff" opacity=".8"/><g transform="translate(100 226) scale(${s}) translate(-100 -226)">${b}</g></svg>`;
}

/* ---------- Klang (alles selbst erzeugt) ---------- */
const Klang={
 ctx:null,naechste:0,pos:0,
 an(){if(!this.ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;this.ctx=new A();}if(this.ctx.state!=='running')this.ctx.resume();return this.ctx;},
 ton(f,t0,dauer,laut,art='sine'){
  const a=this.ctx,o=a.createOscillator(),g=a.createGain();o.type=art;o.frequency.value=f;
  g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(laut,t0+.008);g.gain.exponentialRampToValueAtTime(.0001,t0+dauer);
  o.connect(g);g.connect(a.destination);o.start(t0);o.stop(t0+dauer+.02);
 },
 spiel(art){
  if(!S.opt.ton||!this.an())return;const v=S.opt.lautst,t=this.ctx.currentTime;
  if(art==='klick')this.ton(660+Math.random()*120,t,.09,.12*v,'triangle');
  else if(art==='kauf'){this.ton(784,t,.18,.16*v);this.ton(1175,t+.07,.25,.14*v);}
  else if(art==='erfolg')[523,659,784,1047].forEach((f,i)=>this.ton(f,t+i*.09,.4,.14*v));
  else if(art==='stern')[1319,1568,2093,2637].forEach((f,i)=>this.ton(f,t+i*.06,.7,.1*v));
  else if(art==='nein')this.ton(180,t,.14,.12*v,'square');
 },
 musik(){ // Spieluhr: „Stille Nacht“ und „Jingle Bells“ (beide gemeinfrei)
  const a=this.ctx;if(!a||a.state!=='running'||!S.opt.musik||document.hidden)return;
  if(this.naechste<a.currentTime)this.naechste=a.currentTime+.1;
  while(this.naechste<a.currentTime+.6){
   const [n,d]=MELODIE[this.pos%MELODIE.length];this.pos++;
   if(n){const f=440*Math.pow(2,(n-69)/12),v=S.opt.lautst;this.ton(f,this.naechste,d*.9+.6,.07*v);this.ton(f*2,this.naechste,.5,.018*v);if(this.pos%3===1)this.ton(f/2,this.naechste,1.4,.035*v,'triangle');}
   this.naechste+=d*.42;
  }
 }
};
const MELODIE=(()=>{ // [MIDI-Ton, Länge in Schlägen]
 const still='67:1.5 69:.5 67:1 64:3 67:1.5 69:.5 67:1 64:3 74:2 74:1 71:3 72:2 72:1 67:3 69:2 69:1 72:1.5 71:.5 69:1 67:1.5 69:.5 67:1 64:3 0:3';
 const jingle='64 64 64:2 64 64 64:2 64 67 60:1.5 62:.5 64:4 65 65 65:1.5 65:.5 65 64 64 64:.5 64:.5 64 62 62 64 62:2 67:2 0:4';
 return (still+' '+jingle).split(' ').map(s=>{const [n,d]=s.split(':');return [+n,d?+d:1];});
})();
const SYM_ID=Object.keys(SYM);
