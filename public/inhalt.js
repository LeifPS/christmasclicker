/* Alle Inhalte: Gebäude, Upgrades, Erfolge, Sternenhimmel, Prüfungen, Garten, Zauber. */
'use strict';
const GEB = [
 // id, Name, Grundpreis, Grundproduktion/s, Beschreibung
 ['wichtel','Wichtel',15,0.1,'Packt fleißig Geschenke ein.'],
 ['schneemann','Schneemann',110,1,'Rollt Päckchen direkt aus dem Schnee.'],
 ['ofen','Lebkuchenofen',1200,8,'Backt Herzen zum Verschenken.'],
 ['schlitten','Rentierschlitten',13000,48,'Bringt Nachschub durch die Nacht.'],
 ['werkstatt','Spielzeugwerkstatt',140000,270,'Hier wird gesägt, geleimt und bemalt.'],
 ['zucker','Zuckerstangenfabrik',1.5e6,1450,'Rot-weiß gestreift am laufenden Band.'],
 ['markt','Weihnachtsmarkt',2.2e7,8000,'Buden voller Kostbarkeiten.'],
 ['eisbahn','Eisbahn',3.5e8,46000,'Jede Pirouette wirft ein Geschenk ab.'],
 ['glocke','Glockenturm',5.3e9,270000,'Sein Läuten lässt Päckchen erscheinen.'],
 ['post','Wunschzettel-Postamt',7.8e10,1.65e6,'Kein Wunsch geht verloren.'],
 ['kristall','Eiskristall-Mine',1.1e12,1.05e7,'Geschenke, tief im Gletscher gewachsen.'],
 ['zug','Polarexpress',1.5e13,6.8e7,'Waggon um Waggon voller Überraschungen.'],
 ['schloss','Eispalast',1.9e14,4.5e8,'Residenz der Winterkönigin.'],
 ['nordlicht','Nordlicht-Weberei',2.4e15,3.0e9,'Spinnt Geschenke aus grünem Licht.'],
 ['portal','Kamin-Portal',3.0e16,2.1e10,'Durch jeden Schornstein der Welt zugleich.'],
 ['stern','Sternenschmiede',3.8e17,1.5e11,'Hämmert Sternschnuppen zu Geschenken.'],
 ['zeit','Ewiger Adventskalender',7.5e19,1.15e12,'Hinter jedem Türchen noch ein Kalender.'],
 ['traum','Traumfabrik',1.3e22,8.6e12,'Aus Kinderträumen wird Wirklichkeit.']
].map((a,i)=>({i,id:a[0],name:a[1],preis:a[2],prod:a[3],text:a[4]}));

const STUFEN=[1,5,25,50,100,150,200,250,300,350,400];
const STUFENPREIS=[10,50,500,5e4,5e6,5e8,5e11,5e14,5e17,5e20,5e23];
const STUFENNAME=[
 ['Spitze Mützen','Flinke Finger','Glöckchenschuhe','Wichtelgewerkschaft','Zauberschleifen','Wichtelakademie','Doppelschicht mit Kakao','Goldene Scheren','Wichtelschwarm','Ur-Wichtel','Wichtel der Legende'],
 ['Karottennasen','Kohleknöpfe','Dicke Schals','Zylinderhüte','Frostkern','Schneemann-Armee','Ewiges Eis','Blizzardherz','Lawinenkraft','Schneeriesen','Der Erste Schneemann'],
 ['Zimtvorrat','Omas Rezept','Umluft','Zuckerguss','Honigteig','Riesenbleche','Sternanis-Glut','Feuer der Bäckerin','Mandelgebirge','Ofen ohne Ende','Das Urrezept'],
 ['Frisches Heu','Geschliffene Kufen','Rote Nase','Achtspänner','Rentier-Flugschule','Turbo-Geschirr','Überschallschlitten','Sternenbahn','Rudel der Lüfte','Zeitschlitten','Santas Zweitschlitten'],
 ['Scharfe Sägen','Bunte Lacke','Aufziehmotoren','Fließband','Teddy-Nähmaschinen','Modelleisenbahn-Halle','Lebendiges Spielzeug','Zauberleim','Werkstatt im Berg','Meisterbrief','Spielzeug mit Seele'],
 ['Pfefferminzöl','Streifenwalze','Kandiskessel','Lutschertürme','Zuckerwattewolken','Sirupflüsse','Karamellreaktor','Süße Singularität','Zuckermond','Bonbon-Galaxie','Die Ur-Stange'],
 ['Glühweinduft','Lichterketten','Karussell','Riesenpyramide','Budendorf','Nachtmarkt','Markt der Wunder','Schwebende Stände','Weltmarkt','Markt der Sterne','Markt aller Zeiten'],
 ['Scharfe Kufen','Spiegeleis','Eiskunstläufer','Pinguinballett','Frostorgel','Gefrorener See','Gletscherarena','Polarmeer-Parkett','Ringe des Saturn','Unendliche Acht','Die perfekte Pirouette'],
 ['Messingklöppel','Glockenseil','Glockenspiel','Turmfalken','Bronzeguss','Domgeläut','Himmelsglocke','Echo der Berge','Klang der Sphären','Stille-Nacht-Akkord','Die Erste Glocke'],
 ['Goldstempel','Brieftauben','Wunschsortierer','Express-Porto','Gedankenlesen','Rohrpost zum Pol','Wunsch vor dem Wünschen','Sternenpost','Archiv aller Wünsche','Herzensleser','Der letzte Wunschzettel'],
 ['Spitzhacken','Grubenlaternen','Loren','Kristallsänger','Tiefenstollen','Gletscherherz','Diamantfrost','Prismenschacht','Weltenkern aus Eis','Kristallmond','Der Urkristall'],
 ['Kohle und Kekse','Messingkessel','Schlafwagen','Zweite Lok','Gleise aus Eis','Nachtfahrplan','Brücke der Sterne','Endlos-Zug','Galaxielinie','Fahrt durch die Zeit','Der erste Fahrschein'],
 ['Eiszapfenkronen','Spiegelsäle','Frostwachen','Kristallthron','Schneeorchester','Winterbann','Palast der tausend Türme','Aurorakuppel','Reich des ewigen Winters','Thron der Jahreszeiten','Herz der Königin'],
 ['Feine Fäden','Grünes Garn','Violette Seide','Himmelswebstuhl','Sonnenwind','Polwirbel','Lichtteppich','Magnetfeld-Spinnen','Vorhang der Welten','Sternennetz','Das Webmuster'],
 ['Kaminbesen','Rußschutz','Doppelschlot','Keksleitung','Schornsteinnetz','Raumfaltung','Gleichzeitig überall','Kamin im Kamin','Tor zu allen Stuben','Paralleles Fest','Der Erste Kamin'],
 ['Blasebalg','Sternenamboss','Kometenkohle','Meteorhammer','Supernova-Esse','Nebelhärtung','Neutronenzange','Schmiede im Orion','Funkenregen','Lichtjahr-Band','Der Stern von damals'],
 ['Zweites Türchen','Schokoladenvorrat','25. Türchen','Rückwärtskalender','Zeitschleife','Jeden Tag Advent','Kalender der Kalender','Gestern ist morgen','Ewige Vorfreude','Türchen Unendlich','Das erste Türchen'],
 ['Kuschelkissen','Gutenachtlied','Traumfänger','Wolkenbetten','Luzides Basteln','Sandmann-Vertrag','Schlaflose Fantasie','Gemeinsamer Traum','Märchenkern','Der Traum vom Fest','Wer träumt wen?']
];

const UPG=[];
function U(o){UPG.push(o);return o;}
GEB.forEach(g=>STUFEN.forEach((n,s)=>U({id:`g_${g.id}_${s}`,art:'geb',geb:g.i,stufe:s,name:STUFENNAME[g.i][s],preis:g.preis*STUFENPREIS[s],
  text:`${g.name}: doppelte Produktion.`,frei:S=>S.b[g.i]>=n})));
// Synergien: je zwei Gebäude helfen sich
[['wichtel','werkstatt'],['schneemann','eisbahn'],['ofen','markt'],['schlitten','zug'],['zucker','schloss'],['glocke','post'],['kristall','stern'],['nordlicht','traum'],['portal','zeit']]
.forEach((p,k)=>{const a=GEB.find(g=>g.id===p[0]),b=GEB.find(g=>g.id===p[1]);
 [[25,1],[175,2]].forEach(([n,t])=>U({id:`syn_${k}_${t}`,art:'syn',a:a.i,b:b.i,staerke:t,geb:b.i,name:`Bündnis ${'I'.repeat(t)}: ${a.name} & ${b.name}`,
  preis:b.preis*(t===1?2000:2e9),text:`${b.name} +${t} % je ${a.name}; ${a.name} +${(t*0.5).toLocaleString('de-DE')} % je ${b.name}.`,frei:S=>S.b[a.i]>=n&&S.b[b.i]>=n}));});
// Klick-Upgrades
[['Warme Handschuhe',100],['Fäustlinge mit Muster',500],['Zauberhandschuhe',10000]].forEach((a,k)=>
 U({id:'k_x'+k,art:'klick2',name:a[0],preis:a[1],text:'Klicks und Wichtel doppelt so stark.',frei:S=>S.b[0]>=[1,1,10][k]}));
['Schleifenzauber','Goldenes Papier','Rubinschleife','Saphirband','Smaragdpapier','Sternenfolie','Kometenschnur','Mondscheinpapier','Aurora-Schleife','Santas eigener Knoten','Geschenk der Geschenke','Der perfekte Klick']
.forEach((n,k)=>U({id:'k_p'+k,art:'klickp',name:n,preis:5e4*Math.pow(100,k),text:'Jeder Klick bringt zusätzlich 1 % deiner Sekundenproduktion.',frei:S=>S.handg>=1000*Math.pow(100,k)}));
// Plätzchen: globale Boni
['Butterplätzchen','Vanillekipferl','Zimtstern','Spitzbube','Kokosmakrone','Haselnussmakrone','Spekulatius','Printe','Elisenlebkuchen','Dominostein','Marzipankartoffel','Christstollen','Heidesand','Schwarz-Weiß-Gebäck','Engelsauge','Bethmännchen','Springerle','Anisplätzchen','Nussecke','Mandelhörnchen','Pfeffernuss','Baumkuchenspitze','Schneeflöckchen','Kulleraugen','Terrassenplätzchen','Berliner Brot','Florentiner','Quittenwürfel','Rumkugel','Schokocrossie','Gewürzschnitte','Mohnstern','Zitronenherz','Orangentaler','Walnusskuss','Pistazienmond','Goldener Spekulatius','Kristallkipferl','Sternenmakrone','Nordlicht-Printe','Frost-Stollen','Kaiserlebkuchen','Plätzchen der Könige','Plätzchen der Engel','Das letzte Plätzchen']
.forEach((n,k)=>{const p=k<12?1:k<28?2:k<40?3:5;U({id:'pl'+k,art:'platz',pz:p,name:n,preis:999999*Math.pow(3.9,k),text:`Alle Produktion +${p} %.`,frei:S=>S.ges>=999999*Math.pow(3.9,k)/8});});
// Chor: verstärkt durch Festtagsstimmung (Erfolge)
['Blockflötenkind','Kinderchor','Posaunenchor','Kirchenorgel','Sängerknaben','Gospelchor','Festorchester','Engelschor','Himmlische Heerscharen','Lied der Welt'].forEach((n,k)=>{
 const f=[0.1,0.125,0.15,0.175,0.2,0.2,0.2,0.2,0.2,0.2][k];
 U({id:'chor'+k,art:'chor',f,name:n,preis:9e6*Math.pow(380,k),text:`Produktion wächst mit deiner Festtagsstimmung (Stärke ${Math.round(f*100)} %).`,frei:S=>Object.keys(S.ach).length>=13+k*25});});
// Sterne
[['Glücksstern',7.7e7,1,'Goldene Sterne erscheinen doppelt so oft.'],['Ruhiger Stern',7.7e9,3,'Goldene Sterne bleiben doppelt so lang.'],['Doppelglanz',7.7e11,7,'Stern-Effekte halten doppelt so lang.'],['Dreikönigsstern',7.7e14,27,'Stern-Geschenke bringen 50 % mehr.'],['Morgenstern',7.7e17,77,'Sterne erscheinen nochmals 25 % öfter.']]
.forEach((a,k)=>U({id:'st'+k,art:'sternup',name:a[0],preis:a[1],text:a[3],frei:S=>S.sterne>=a[2]}));
U({id:'frei_garten',art:'frei',name:'Schlüssel zum Tannengarten',preis:1e6,text:'Schaltet den Tannengarten frei: Züchte seltene Winterpflanzen.',frei:S=>S.ges>=3e5});
U({id:'frei_magie',art:'frei',name:'Nordlicht-Laterne',preis:2.5e7,text:'Schaltet die Nordlicht-Magie frei.',frei:S=>S.ges>=8e6});
U({id:'frei_kobold',art:'frei',name:'Keksteller vor der Tür',preis:5e7,text:'Lockt Frostkobolde an. Sie bremsen dich, geben aber beim Verscheuchen mehr zurück, als sie nahmen.',frei:S=>S.ges>=1.5e7});
const UPGI={};UPG.forEach(u=>UPGI[u.id]=u);

/* ---------- Sternenhimmel (dauerhaft, bezahlt mit Sternenstaub) ---------- */
const HIMMEL=[
 // id, Name, Kosten, Vorgänger, Text
 ['erbe','Funke der Weihnacht',1,null,'Sternenstaub wirkt: jeder je verdiente Staub +1 % Produktion.'],
 ['start1','Gepackter Sack',3,'erbe','Beginne jedes Jahr mit 10 Wichteln.'],
 ['klick1','Geübte Hände',5,'erbe','Klicks dauerhaft +50 %.'],
 ['off1','Nachtschicht',8,'erbe','Abwesenheit bringt 50 % statt 20 %.'],
 ['stern1','Sternengucker',11,'erbe','Goldene Sterne 10 % häufiger.'],
 ['preis1','Stammkunde',25,'start1','Gebäude 3 % billiger.'],
 ['start2','Voller Schlitten',60,'preis1','Beginne mit 10 Schneemännern und 5 Öfen.'],
 ['prod1','Gute Stube',40,'klick1','Produktion +10 %.'],
 ['klick2','Meisterpacker',120,'klick1','Klicks bringen weitere 2 % der Produktion.'],
 ['off2','Fleißige Nacht',100,'off1','Abwesenheit bringt 90 %.'],
 ['off3','Lange Winternacht',500,'off2','Abwesenheit zählt bis zu 7 Tage statt 2.'],
 ['stern2','Komet',150,'stern1','Stern-Effekte 20 % länger.'],
 ['stern3','Sternschnuppenregen',777,'stern2','Sterne können „Lichterfest“ auslösen: Gebäude-Bonus.'],
 ['prod2','Festbeleuchtung',300,'prod1','Produktion +15 %.'],
 ['merk1','Liebstes Stück',250,'prod1','Ein Upgrade deiner Wahl bleibt beim Jahreswechsel.'],
 ['merk2','Zweites Liebstes',2500,'merk1','Ein zweites Upgrade bleibt.'],
 ['merk3','Drittes Liebstes',25000,'merk2','Ein drittes Upgrade bleibt.'],
 ['zucker1','Kristallzucht',333,'start2','Zuckerkristalle wachsen 25 % schneller.'],
 ['garten1','Grüner Daumen',400,'start2','Garten wächst 25 % schneller, Mutationen häufiger.'],
 ['magie1','Polarseele',600,'stern2','Nordlicht-Energie lädt 50 % schneller.'],
 ['pruef','Tor der Prüfungen',50,'erbe','Schaltet die Prüfungen frei.'],
 ['kobold1','Kekse mit Liebe',666,'prod2','Kobolde geben 30 % mehr zurück.'],
 ['prod3','Stern von Bethlehem',2000,'prod2','Produktion +25 %.'],
 ['preis2','Großhandel',3000,'preis1','Gebäude weitere 5 % billiger.'],
 ['baum1','Ewiges Grün',1500,'garten1','Der Christbaum behält die Hälfte seiner Stufen.'],
 ['chor1','Himmelschor',5000,'prod3','Festtagsstimmung wirkt 25 % stärker.'],
 ['prod4','Weihnachtswunder',40000,'chor1','Produktion +50 %.'],
 ['auto','Wichtel-Klicker',1111,'klick2','Ein Helfer klickt 3-mal pro Sekunde für dich (abschaltbar).'],
 ['prod5','Fest aller Feste',500000,'prod4','Produktion verdoppelt.'],
 ['ende','Der Geist der Weihnacht',5e6,'prod5','Produktion verdoppelt. Der Himmel leuchtet golden.']
].map(a=>({id:a[0],name:a[1],preis:a[2],vor:a[3],text:a[4]}));

const PRUEF=[
 {id:'still',name:'Stille Nacht',ziel:1e9,regel:'Nach 25 Klicks bringt Klicken nichts mehr.',lohn:'Klicks dauerhaft doppelt.'},
 {id:'teuer',name:'Teure Zeiten',ziel:1e10,regel:'Gebäudepreise steigen viel steiler.',lohn:'Gebäude dauerhaft 4 % billiger.'},
 {id:'karg',name:'Karger Winter',ziel:1e9,regel:'Keine Gebäude-Upgrades.',lohn:'Gebäude-Produktion +20 %.'},
 {id:'dunkel',name:'Sternlose Nacht',ziel:1e10,regel:'Keine goldenen Sterne.',lohn:'Sterne 15 % häufiger.'},
 {id:'klein',name:'Kleine Familie',ziel:1e8,regel:'Von jedem Gebäude höchstens 20.',lohn:'Produktion +20 %.'}
];

/* ---------- Christbaum ---------- */
const BAUM=['Setzling','Junges Tännchen','Kleine Tanne','Strohsterne','Rote Kugeln','Goldene Kugeln','Holzfiguren','Zuckerstangen','Lichterkette','Lametta','Glasvögel','Silberglocken','Kerzenglanz','Engelshaar','Kristallschmuck','Stattlicher Baum','Funkelnder Baum','Baum des Dorfes','Baum des Landes','Weltenbaum','Stern auf der Spitze'];
const baumPreis=n=>2e5*Math.pow(8,n);

/* ---------- Tannengarten ---------- */
// reif/leben in Wachstumsschritten; eltern = Kreuzung; w = Wirkung je reifer Pflanze
const PFL=[
 {id:'tanne',name:'Tanne',f:'#3f8f5f',form:0,reif:4,leben:24,w:{prod:1}},
 {id:'mistel',name:'Mistel',f:'#a9c46c',form:1,reif:5,leben:20,w:{klick:3}},
 {id:'stech',name:'Stechpalme',f:'#2f7d4a',form:2,reif:6,leben:28,eltern:['tanne','mistel'],p:.12,w:{prod:2}},
 {id:'christrose',name:'Christrose',f:'#f4f1ea',form:3,reif:7,leben:24,eltern:['mistel','mistel'],p:.08,w:{stern:2}},
 {id:'weihnachtsstern',name:'Weihnachtsstern',f:'#d8413f',form:3,reif:8,leben:26,eltern:['stech','christrose'],p:.1,w:{prod:4}},
 {id:'zimt',name:'Zimtstrauch',f:'#b5713c',form:2,reif:8,leben:30,eltern:['tanne','tanne'],p:.06,w:{preis:0.4}},
 {id:'eisblume',name:'Eisblume',f:'#9fd8ff',form:3,reif:9,leben:18,eltern:['christrose','christrose'],p:.08,w:{offline:4}},
 {id:'lebkuchen',name:'Lebkuchenpilz',f:'#c98a4b',form:4,reif:6,leben:14,eltern:['zimt','mistel'],p:.08,w:{klick:10}},
 {id:'zuckerrohr',name:'Zuckerstangenrohr',f:'#ff6f72',form:5,reif:10,leben:22,eltern:['zimt','christrose'],p:.07,w:{zucker:3}},
 {id:'silbertanne',name:'Silbertanne',f:'#b9d6d2',form:0,reif:12,leben:60,eltern:['stech','tanne'],p:.05,w:{prod:6}},
 {id:'frostbeere',name:'Frostbeere',f:'#7b8cff',form:2,reif:8,leben:20,eltern:['eisblume','stech'],p:.07,w:{magie:5}},
 {id:'laterne',name:'Laternenblume',f:'#ffc857',form:4,reif:10,leben:30,eltern:['weihnachtsstern','mistel'],p:.06,w:{stern:4}},
 {id:'aurora',name:'Aurorafarn',f:'#6ff2c4',form:1,reif:14,leben:40,eltern:['frostbeere','eisblume'],p:.05,w:{prod:8,magie:5}},
 {id:'glockenbaum',name:'Glockenbäumchen',f:'#e8c35a',form:4,reif:15,leben:44,eltern:['laterne','silbertanne'],p:.04,w:{prod:10,klick:10}},
 {id:'sternbaum',name:'Sternentanne',f:'#ffe79a',form:0,reif:18,leben:50,eltern:['aurora','glockenbaum'],p:.03,w:{prod:20,stern:5}},
 {id:'wunder',name:'Wunderblüte',f:'#ff9ad5',form:3,reif:24,leben:36,eltern:['sternbaum','weihnachtsstern'],p:.025,w:{prod:30,klick:20,stern:5}}
];
const WTEXT={prod:'Produktion +{} %',klick:'Klickkraft +{} %',stern:'Sterne +{} % häufiger',preis:'Gebäude {} % billiger',offline:'Abwesenheit +{} Punkte',zucker:'Zuckerkristalle {} % schneller',magie:'Nordlicht lädt {} % schneller'};

/* ---------- Nordlicht-Zauber ---------- */
const ZAUBER=[
 {id:'gabe',name:'Gabenzauber',kosten:25,text:'Sofort 30 Minuten Produktion (höchstens 15 % deines Vorrats + 15 Minuten).'},
 {id:'segen',name:'Frostsegen',kosten:40,text:'Produktion ×3 für 60 Sekunden.'},
 {id:'ruf',name:'Sternenruf',kosten:60,text:'Ruft sofort einen goldenen Stern.'},
 {id:'hand',name:'Helfende Hände',kosten:50,text:'Schenkt dir ein zufälliges Gebäude.'},
 {id:'mai',name:'Gärtnergruß',kosten:35,text:'Der Garten wächst sofort um drei Schritte.'},
 {id:'spar',name:'Nikolausrabatt',kosten:45,text:'Gebäude 10 % billiger für 90 Sekunden.'}
];

/* ---------- Erfolge ---------- */
const ERF=[];const E=(id,name,text,test,geheim)=>ERF.push({id,name,text,test,geheim});
const GN=[1,10,50,100,150,200,250,300,400,500];
const GT=['Der Anfang','Kleine Truppe','Richtig Betrieb','Hundertschaft','Großbetrieb','Imperium','Gewaltig','Unfassbar','Legendär','Jenseits von allem'];
GEB.forEach(g=>GN.forEach((n,k)=>E(`b_${g.id}_${n}`,`${g.name}: ${GT[k]}`,`Besitze ${n} × ${g.name}.`,S=>S.b[g.i]>=n)));
GEB.forEach(g=>[1e4,1e7,1e10].forEach((m,k)=>E(`p_${g.id}_${k}`,`${g.name}: ${['Fleiß','Meisterschaft','Ruhm'][k]}`,`${g.name} hat ${fmt(g.preis*m)} Geschenke geliefert.`,S=>S.bg[g.i]>=g.preis*m)));
const WORT=['Erstes Päckchen','Bescherung','Volle Stube','Geschenkeberg','Sackweise','Schlittenladung','Lagerhalle','Ganzes Dorf','Ganze Stadt','Ganzes Land','Kontinent','Weltbescherung','Mondbescherung','Planetenpost','Sonnensystem','Sternhaufen','Galaxie','Galaxienhaufen','Universum','Multiversum','Jenseits','Überfluss','Unendlichkeit nah','Zahlenschnee','Unaussprechlich','Ewigkeit'];
WORT.forEach((w,k)=>{const z=k?1000*Math.pow(10,(k-1)*1.3|0):1;E('a'+k,w,`Verdiene insgesamt ${fmt(z)} Geschenke in einem Jahr.`,S=>S.ges>=z);});
for(let k=0;k<22;k++){const z=Math.pow(10,k);E('r'+k,['Tröpfeln','Rieseln','Schneien','Flockenwirbel','Schneetreiben','Sturm','Blizzard','Lawine','Eiszeit','Polarsturm','Geschenkeflut'][k>>1]+(k%2?' II':' I'),`Erreiche ${fmt(z)} Geschenke pro Sekunde.`,(S,R)=>R.ps>=z);}
[1,100,1000,5000,10000,25000,50000,100000].forEach((n,k)=>E('k'+k,['Angetippt','Warmgeklickt','Klickfreude','Daumenakrobat','Unermüdlich','Stahlfinger','Klicklegende','Sehnenscheiden-Held'][k],`Klicke ${fmt(n)}-mal auf das Geschenk.`,S=>S.klicks>=n));
[3,6,9,12,15,18,21,24].forEach((e,k)=>E('h'+k,'Handarbeit '+['I','II','III','IV','V','VI','VII','VIII'][k],`Verdiene ${fmt(Math.pow(10,e))} Geschenke durch Klicken.`,S=>S.handg>=Math.pow(10,e)));
[1,7,27,77,177,377,777,1225].forEach((n,k)=>E('s'+k,['Sternschnuppe','Sternenfänger','Sternensammler','Sterndeuter','Sternenmeister','Sternenfürst','Herr der Sterne','Heiligabend-Stern'][k],`Fange ${n} goldene Sterne.`,S=>S.sterne>=n));
[1,2,3,5,10,15,25,50,75,100].forEach((n,k)=>E('j'+k,'Frohes neues Jahr '+n,`Feiere ${n}-mal den Jahreswechsel.`,S=>S.jahr>=n));
[10,40,80,130,200,280].forEach((n,k)=>E('u'+k,'Verbesserer '+(k+1),`Besitze ${n} Upgrades gleichzeitig.`,S=>Object.keys(S.up).length>=n));
[100,500,1000,2000,3000,4000,5000].forEach((n,k)=>E('t'+k,'Großes Dorf '+(k+1),`Besitze insgesamt ${n} Gebäude.`,S=>S.b.reduce((a,b)=>a+b,0)>=n));
[1,10,50,200,1000].forEach((n,k)=>E('ko'+k,'Koboldschreck '+(k+1),`Verscheuche ${n} Frostkobolde.`,S=>S.kobolde>=n));
[2,4,8,12,16].forEach((n,k)=>E('ga'+k,['Keimling','Gärtner','Züchter','Botaniker','Meister des Wintergartens'][k],`Entdecke ${n} Pflanzenarten.`,S=>Object.keys(S.garten.samen).length>=n));
[1,10,50,150,500].forEach((n,k)=>E('z'+k,'Nordlichtweber '+(k+1),`Wirke ${n} Zauber.`,S=>S.zauber>=n));
[3,8,14,20].forEach((n,k)=>E('bm'+k,['Schmuck raus','Festlich','Prachtvoll','Die Spitze sitzt'][k],`Christbaum auf Stufe ${n}.`,S=>S.baum>=n));
PRUEF.forEach(p=>E('pr_'+p.id,'Bestanden: '+p.name,`Schaffe die Prüfung „${p.name}“.`,S=>!!S.pruefOk[p.id]));
E('g_nacht','Nachteule','Spiele zwischen 0 und 4 Uhr.',()=>new Date().getHours()<4,true);
E('g_heilig','Heiligabend','Spiele am 24. Dezember.',()=>{const d=new Date();return d.getMonth()===11&&d.getDate()===24;},true);
E('g_schnee','Flockenfänger','Fange 25 Schneeflocken.',S=>S.flocken>=25,true);
E('g_arm','Alles verschenkt','Habe nach 1 Million verdienten Geschenken fast nichts mehr übrig.',S=>S.ges>=1e6&&S.g<10,true);
E('g_geduld','Geduldsprobe','Komm nach mindestens 8 Stunden zurück.',S=>S.langWeg,true);
E('g_still','Ganz ohne Hände','Verdiene 1 Million Geschenke mit höchstens 15 Klicks.',S=>S.ges>=1e6&&S.runKlicks<=15,true);
E('g_7','Glückszahl','Besitze genau 77 Wichtel.',S=>S.b[0]===77,true);

function fmt(n){
 if(!isFinite(n))return '∞';
 if(n<1e6)return n<100&&n%1?n.toLocaleString('de-DE',{maximumFractionDigits:1}):Math.floor(n).toLocaleString('de-DE');
 const N=['Mio.','Mrd.','Bio.','Brd.','Trio.','Trd.','Quadr.','Quadrd.','Quint.','Quintd.','Sext.','Sextd.','Sept.','Septd.','Okt.','Oktd.','Non.','Nond.','Dez.','Dezd.'];
 let i=Math.floor(Math.log10(n)/3)-2;if(i>=N.length)return n.toExponential(2).replace('.',',').replace('+','');
 let v=n/Math.pow(1000,i+2);if(v>=999.9995&&i+1<N.length){i++;v/=1000;}
 return v.toLocaleString('de-DE',{maximumFractionDigits:v<10?3:v<100?2:1})+' '+N[i];
}
if(typeof module!=='undefined')module.exports={GEB,UPG,UPGI,HIMMEL,PRUEF,BAUM,baumPreis,PFL,WTEXT,ZAUBER,ERF,fmt};
