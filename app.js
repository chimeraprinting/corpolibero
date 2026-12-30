// Corpo Libero - web app per iPhone.
// Dati sul telefono (localStorage). Con l'accesso Google si allineano su Firebase
// (documento corpolibero/{uid}), cosi' si ritrovano su altri dispositivi.
import { firebaseConfig } from './firebase-config.js';

/* ---------------- esercizi ---------------- */
const EX=[
{id:'push',n:'Flessioni',g:100,u:'rip',met:7.5,spr:2.5,t:'Mani poco più larghe delle spalle, corpo dritto dalla testa ai talloni, petto quasi a terra. Più facile: sulle ginocchia.'},
{id:'sit',n:'Addominali',g:200,u:'rip',met:3.8,spr:2.5,t:'Ginocchia piegate e piedi a terra: sali fino al busto verticale e scendi controllando.'},
{id:'squat',n:'Squat',g:200,u:'rip',met:3.8,spr:2.5,t:'Piedi larghi come le spalle, bacino indietro, scendi a cosce parallele con i talloni a terra.'},
{id:'pull',n:'Trazioni',g:20,u:'rip',met:7.5,spr:3.5,t:'Presa poco più larga delle spalle, mento sopra la sbarra, scendi a braccia distese. Più facile: discese lente.'},
{id:'plank',n:'Plank',g:600,u:'s',met:2.8,t:'Avambracci sotto le spalle, corpo in linea, addome e glutei contratti. Respira con calma.'},
{id:'bdip',n:'Dip alla sedia',g:150,u:'rip',met:3.8,spr:2.5,t:'Mani sul bordo di una sedia stabile dietro di te, scendi a gomiti a 90° e risali.'},
{id:'dip',n:'Dip alle parallele',g:100,u:'rip',met:7.5,spr:3,t:'Busto leggermente in avanti, scendi a gomiti a 90°, risali a braccia tese.'},
{id:'leg',n:'Sollevamento gambe',g:150,u:'rip',met:3.8,spr:2.5,t:'Sdraiato, mani sotto i glutei: sali con le gambe tese a 90° e scendi senza toccare terra.'},
{id:'lunge',n:'Affondi',g:150,u:'rip',met:3.8,spr:3,t:'Passo lungo in avanti, il ginocchio dietro sfiora il pavimento. Una ripetizione per gamba.'},
{id:'burpee',n:'Burpee',g:50,u:'rip',met:7.5,spr:4,t:'Accosciata, mani a terra, gambe indietro in plank, ritorno e salto verticale.'},
{id:'rope',n:'Salto della corda',g:300,u:'s',met:11.8,t:'Salti bassi sugli avampiedi, gomiti vicini al corpo, la corda gira con i polsi.'},
{id:'curl',k:1,n:'Curl con manubri',met:3.5,spr:3,inc:1,t:'In piedi, gomiti fermi ai fianchi: porta i manubri alle spalle ruotando i palmi in alto e scendi lento.'},
{id:'hammer',k:1,n:'Curl a martello',met:3.5,spr:3,inc:1,t:'Come il curl, ma con i palmi rivolti uno verso l\'altro per tutta la ripetizione.'},
{id:'bench',k:1,n:'Distensioni su panca',met:3.5,spr:3,inc:2.5,t:'Sdraiato, scapole strette: scendi fino al petto e spingi in alto. Con carichi alti usa i fermi o fatti assistere.'},
{id:'ohp',k:1,n:'Lento avanti',met:3.5,spr:3,inc:1,t:'In piedi o seduto, addome contratto: spingi i pesi da sopra le spalle fino a braccia tese.'},
{id:'lat',k:1,n:'Alzate laterali',met:3.5,spr:3,inc:1,t:'Braccia quasi tese: solleva i manubri di lato fino all\'altezza delle spalle, senza slanci.'},
{id:'row',k:1,n:'Rematore con manubrio',met:3.5,spr:3,inc:1,t:'Busto inclinato, schiena piatta: tira il manubrio verso il fianco e scendi controllando.'},
{id:'wsquat',k:1,n:'Squat con bilanciere',met:5,spr:3.5,inc:2.5,t:'Bilanciere sui trapezi, piedi larghi come le spalle: scendi a cosce parallele con la schiena neutra.'},
{id:'rdl',k:1,n:'Stacco rumeno',met:5,spr:3.5,inc:2.5,t:'Gambe quasi tese, bacino indietro, il peso scorre lungo le gambe. Schiena sempre dritta.'},
{id:'wlunge',k:1,n:'Affondi con manubri',met:3.5,spr:3,inc:1,t:'Un manubrio per mano, passo lungo avanti, il ginocchio dietro sfiora il pavimento. Una ripetizione per gamba.'},
{id:'french',k:1,n:'French press',met:3.5,spr:3,inc:1,t:'Sdraiato, gomiti fermi verso il soffitto: porta il peso dietro la testa e distendi le braccia.'},
{id:'hip',k:1,n:'Hip thrust',met:3.5,spr:3,inc:2.5,t:'Spalle sulla panca, peso sul bacino: spingi in alto stringendo i glutei fino ad allineare busto e cosce.'}];
const WK=[[.65,12],[.70,10],[.725,10],[.75,8],[.775,8],[.80,6]];
const DAYS=['Dom','Lun','Mar','Mer','Gio','Ven','Sab'];
const ACT=[[1.2,'Sedentario'],[1.375,'Leggero (1-3 allenamenti/sett.)'],[1.55,'Moderato (3-5/sett.)'],[1.725,'Intenso (6-7/sett.)'],[1.9,'Molto intenso / lavoro fisico']];
const KEY='corpo-libero-v1';

/* ---------------- figure: sagome a ossa fisse, uomo e donna ---------------- */
const LEN={th:34,sh:33,ua:25,fa:23,to:44,hd:21};
const RD=Math.PI/180;
const lerp=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>lerp(v,b[i],t)):typeof a==='number'?a+(b-a)*t:(a&&typeof a==='object')?Object.fromEntries(Object.keys(a).map(k=>[k,lerp(a[k],b?.[k]??a[k],t)])):a;
const pt=(a,deg,l)=>[a[0]+Math.cos(deg*RD)*l,a[1]+Math.sin(deg*RD)*l];
function ik(a,t,l1,l2,dir){const dx=t[0]-a[0],dy=t[1]-a[1],d=Math.max(6,Math.min(Math.hypot(dx,dy),l1+l2-0.01)),ang=Math.atan2(dy,dx);
  const c=Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))),A=Math.acos(c),j=[a[0]+Math.cos(ang+dir*A)*l1,a[1]+Math.sin(ang+dir*A)*l1];
  const ex=t[0]-j[0],ey=t[1]-j[1],el=Math.hypot(ex,ey)||1;return[j,[j[0]+ex/el*l2,j[1]+ey/el*l2]]}
function solve(k){const S=pt(k.hip,k.to,LEN.to),H=pt(S,k.hd,LEN.hd);
  const limb=(root,spec,l1,l2,i)=>{const dir=Array.isArray(spec.dir)?spec.dir[i]:spec.dir;
    if(spec.ik){const base=spec.rel==='S'?S:spec.rel==='hip'?k.hip:[0,0];const t=spec.ik[i];return ik(root,[base[0]+t[0],base[1]+t[1]],l1,l2,dir)}
    const add=spec.rel?k.to:0,j=pt(root,spec.ang[i][0]+add,l1);return[j,pt(j,spec.ang[i][1]+add,l2)]};
  return{S,H,hip:k.hip,hd:k.hd,legs:[0,1].map(i=>limb(k.hip,k.legs,LEN.th,LEN.sh,i)),arms:[0,1].map(i=>limb(S,k.arms,LEN.ua,LEN.fa,i)),foot:k.foot}}
function cap(a,b,ra,rb,c){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,f=n=>n.toFixed(1);
  return `<path d="M${f(a[0]+nx*ra)},${f(a[1]+ny*ra)}L${f(b[0]+nx*rb)},${f(b[1]+ny*rb)}L${f(b[0]-nx*rb)},${f(b[1]-ny*rb)}L${f(a[0]-nx*ra)},${f(a[1]-ny*ra)}Z" fill="${c}"/><circle cx="${f(a[0])}" cy="${f(a[1])}" r="${ra}" fill="${c}"/><circle cx="${f(b[0])}" cy="${f(b[1])}" r="${rb}" fill="${c}"/>`}
const ST=(o)=>Object.assign({hip:[150,54],to:-90,hd:-90,legs:{ik:[[152,118],[148,118]],dir:-1},arms:{ang:[[92,92],[88,88]]},foot:0},o);
const lie=(o)=>Object.assign({to:180,hd:180,foot:-60},o);
const POSES={
 push:{f:-1,vb:'40 20 240 125',A:{hip:[189,93],to:-155.8,hd:-150,legs:{ik:[[250,117],[250,117]],dir:1},arms:{ik:[[151,121],[151,121]],dir:-1},foot:80},B:{hip:[183.5,112.6],to:-172.7,hd:-165,legs:{ik:[[250,117],[250,117]],dir:1},arms:{ik:[[151,121],[151,121]],dir:-1},foot:80}},
 sit:{f:-1,vb:'50 10 220 135',A:lie({hip:[160,113],legs:{ik:[[208,118],[204,118]],dir:-1},arms:{ang:[[20,-160],[25,-155]],rel:1},foot:0}),B:{hip:[160,113],to:-75,hd:-70,legs:{ik:[[208,118],[204,118]],dir:-1},arms:{ang:[[20,-160],[25,-155]],rel:1},foot:0}},
 squat:{f:1,vb:'60 -30 180 165',A:ST({arms:{ang:[[-2,-2],[2,2]]}}),B:ST({hip:[122,90],to:-62,hd:-50,arms:{ang:[[-8,-8],[-4,-4]]}})},
 pull:{f:1,vb:'60 -75 180 205',pr:'pull',A:{hip:[150,62],to:-90,hd:-90,legs:{ang:[[92,98],[95,102]]},arms:{ik:[[141,-29],[159,-29]],dir:1},foot:100},B:{hip:[150,24],to:-88,hd:-90,legs:{ang:[[96,106],[99,110]]},arms:{ik:[[141,-29],[159,-29]],dir:1},foot:105}},
 plank:{f:-1,vb:'40 20 240 125',A:{hip:[189,99],to:-165,hd:-162,legs:{ik:[[250,117],[250,117]],dir:1},arms:{ik:[[122,121],[122,121]],dir:-1},foot:80},B:{hip:[189,97],to:-164,hd:-160,legs:{ik:[[250,117],[250,117]],dir:1},arms:{ik:[[122,121],[122,121]],dir:-1},foot:80}},
 bdip:{f:1,vb:'50 -20 200 155',pr:'chair',A:{hip:[128,86],to:-86,hd:-85,legs:{ik:[[186,118],[182,118]],dir:-1},arms:{ik:[[110,80],[114,80]],dir:-1},foot:0},B:{hip:[128,108],to:-82,hd:-78,legs:{ik:[[186,118],[182,118]],dir:-1},arms:{ik:[[110,80],[114,80]],dir:-1},foot:0}},
 dip:{f:1,vb:'60 -70 180 205',pr:'dip',A:{hip:[148,36],to:-92,hd:-90,legs:{ang:[[100,150],[104,154]]},arms:{ik:[[148,40],[152,40]],dir:-1},foot:150},B:{hip:[150,66],to:-76,hd:-70,legs:{ang:[[105,155],[108,158]]},arms:{ik:[[148,40],[152,40]],dir:-1},foot:155}},
 leg:{f:-1,vb:'50 -20 230 155',A:lie({hip:[160,115],legs:{ang:[[-4,-4],[-2,-2]]},arms:{ang:[[0,0],[2,2]]},foot:-80}),B:lie({hip:[160,115],legs:{ang:[[-88,-88],[-86,-86]]},arms:{ang:[[0,0],[2,2]]},foot:0})},
 lunge:{f:1,vb:'60 -30 180 165',A:ST({legs:{ik:[[164,118],[136,118]],dir:-1},arms:{ang:[[95,92],[85,88]]}}),B:ST({hip:[148,82],legs:{ik:[[180,118],[118,118]],dir:-1},arms:{ang:[[95,92],[85,88]]}})},
 burpee:{f:-1,vb:'60 0 220 145',A:{hip:[162,104],to:-145,hd:-125,legs:{ik:[[170,118],[166,118]],dir:1},arms:{ik:[[140,121],[140,121]],dir:-1},foot:80},B:{hip:[178,93],to:-155.8,hd:-150,legs:{ik:[[240,117],[240,117]],dir:1},arms:{ik:[[140,121],[140,121]],dir:-1},foot:80}},
 rope:{f:1,vb:'60 -40 180 175',pr:'rope',A:ST({arms:{ang:[[110,20],[115,25]]}}),B:ST({hip:[150,44],legs:{ik:[[152,108],[148,108]],dir:-1},arms:{ang:[[110,20],[115,25]]},foot:20})},
 curl:{f:1,vb:'60 -30 180 165',pr:'db',A:ST({}),B:ST({arms:{ang:[[95,-70],[90,-65]]}})},
 hammer:{f:1,vb:'60 -30 180 165',pr:'db',A:ST({}),B:ST({arms:{ang:[[95,-70],[90,-65]]}})},
 bench:{f:-1,vb:'50 -20 220 155',pr:'benchbb',A:lie({hip:[180,96],legs:{ik:[[218,118],[214,118]],dir:-1},arms:{ik:[[134,50],[138,50]],dir:1},foot:0}),B:lie({hip:[180,96],legs:{ik:[[218,118],[214,118]],dir:-1},arms:{ik:[[134,84],[138,84]],dir:1},foot:0})},
 ohp:{f:1,vb:'60 -60 180 195',pr:'db',A:ST({arms:{ik:[[160,6],[156,6]],dir:-1}}),B:ST({arms:{ik:[[154,-34],[150,-34]],dir:-1}})},
 lat:{f:1,vb:'60 -30 180 165',pr:'db',A:ST({}),B:ST({arms:{ang:[[-4,-4],[0,0]]}})},
 row:{f:-1,vb:'50 -10 210 150',pr:'db',A:{hip:[168,62],to:-165,hd:-158,legs:{ik:[[170,118],[160,118]],dir:-1},arms:{ik:[[124,104],[128,104]],dir:-1},foot:180},B:{hip:[168,62],to:-165,hd:-158,legs:{ik:[[170,118],[160,118]],dir:-1},arms:{ik:[[150,74],[154,74]],dir:-1},foot:180}},
 wsquat:{f:1,vb:'60 -30 180 165',pr:'bbS',A:ST({arms:{ik:[[12,6],[14,6]],rel:'S',dir:1}}),B:ST({hip:[122,90],to:-62,hd:-50,arms:{ik:[[12,6],[14,6]],rel:'S',dir:1}})},
 rdl:{f:1,vb:'60 -30 180 165',pr:'bb',A:ST({arms:{ang:[[92,92],[88,88]]}}),B:ST({hip:[136,60],to:-22,hd:-15,legs:{ik:[[152,118],[148,118]],dir:-1},arms:{ang:[[88,88],[90,90]]}})},
 wlunge:{f:1,vb:'60 -30 180 165',pr:'db',A:ST({legs:{ik:[[164,118],[136,118]],dir:-1},arms:{ang:[[95,92],[85,88]]}}),B:ST({hip:[148,82],legs:{ik:[[180,118],[118,118]],dir:-1},arms:{ang:[[95,92],[85,88]]}})},
 french:{f:-1,vb:'50 -20 220 155',pr:'benchdb',A:lie({hip:[180,96],legs:{ik:[[218,118],[214,118]],dir:-1},arms:{ang:[[-80,-80],[-78,-78]]},foot:0}),B:lie({hip:[180,96],legs:{ik:[[218,118],[214,118]],dir:-1},arms:{ang:[[-80,175],[-78,178]]},foot:0})},
 hip:{f:1,vb:'40 -10 220 150',pr:'hip',A:{hip:[140,110],to:-149,hd:-160,legs:{ik:[[186,118],[182,118]],dir:-1},arms:{ik:[[0,-12],[3,-12]],rel:'hip',dir:1},foot:0},B:{hip:[146,86],to:178,hd:175,legs:{ik:[[186,118],[182,118]],dir:-1},arms:{ik:[[0,-12],[3,-12]],rel:'hip',dir:1},foot:0}}};
const DK='#151619';
function dumb(w){const[x,y]=w;return`<rect x="${(x-9).toFixed(1)}" y="${(y-2.2).toFixed(1)}" width="18" height="4.4" rx="2" fill="${DK}"/><rect x="${(x-12).toFixed(1)}" y="${(y-6).toFixed(1)}" width="6" height="12" rx="2" fill="${DK}"/><rect x="${(x+6).toFixed(1)}" y="${(y-6).toFixed(1)}" width="6" height="12" rx="2" fill="${DK}"/>`}
const plate=p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="13" fill="${DK}"/><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" fill="#d8322a"/>`;
function fig(id,t,sex){
  const p=POSES[id],k=lerp(p.A,p.B,t),q=solve(k),W='#ffffff',Fw='rgba(255,255,255,.5)',fem=sex==='f',m=fem?.9:1;
  let s=`<rect x="-60" y="125" width="420" height="80" fill="${DK}"/>`;
  if(p.pr==='pull')s+=`<rect x="96" y="-32" width="110" height="6" rx="3" fill="${DK}"/><rect x="99" y="-32" width="5" height="160" fill="${DK}"/><rect x="198" y="-32" width="5" height="160" fill="${DK}"/>`;
  if(p.pr==='chair')s+=`<rect x="78" y="80" width="50" height="6" rx="2" fill="${DK}"/><rect x="82" y="84" width="5" height="42" fill="${DK}"/><rect x="120" y="84" width="5" height="42" fill="${DK}"/><rect x="78" y="40" width="5" height="44" fill="${DK}"/>`;
  if(p.pr==='dip')s+=`<rect x="112" y="40" width="80" height="5" rx="2" fill="${DK}"/><rect x="118" y="40" width="5" height="86" fill="${DK}"/><rect x="182" y="40" width="5" height="86" fill="${DK}"/>`;
  if(p.pr&&p.pr.startsWith('bench'))s+=`<rect x="96" y="104" width="110" height="8" rx="3" fill="${DK}"/><rect x="104" y="110" width="5" height="16" fill="${DK}"/><rect x="194" y="110" width="5" height="16" fill="${DK}"/>`;
  if(p.pr==='hip')s+=`<rect x="60" y="88" width="50" height="9" rx="3" fill="${DK}"/><rect x="66" y="95" width="5" height="31" fill="${DK}"/><rect x="100" y="95" width="5" height="31" fill="${DK}"/>`;
  if(p.pr==='rope'){const w=q.arms[0][1],cy=t<.5?lerp(124,-50,t*2):lerp(-50,124,(t-.5)*2);s+=`<path d="M${w[0].toFixed(1)},${w[1].toFixed(1)}C${(w[0]-34).toFixed(1)},${cy.toFixed(1)} ${(w[0]+38).toFixed(1)},${cy.toFixed(1)} ${(w[0]+3).toFixed(1)},${w[1].toFixed(1)}" fill="none" stroke="${DK}" stroke-width="2.5"/>`}
  const leg=(l,c)=>cap(q.hip,l[0],7.5*m,6*m,c)+cap(l[0],l[1],6*m,4.2*m,c)+cap(l[1],pt(l[1],q.foot,9*m),4.2*m,3.2*m,c);
  const arm=(a,c)=>cap(q.S,a[0],5.6*(fem?.85:1),4.6*(fem?.85:1),c)+cap(a[0],a[1],4.6*(fem?.85:1),3.8*(fem?.85:1),c);
  s+=arm(q.arms[1],Fw)+leg(q.legs[1],Fw);
  s+=cap(q.S,q.hip,fem?8.8:10.5,fem?9.6:8.5,W);
  if(fem){const back=q.hd-90*p.f,at=pt(q.H,back,8),down=Math.atan2(Math.sin(back*RD)+1.2,Math.cos(back*RD))/RD;s+=cap(at,pt(at,down,11),4.6,2.4,W)}
  s+=`<circle cx="${q.H[0].toFixed(1)}" cy="${q.H[1].toFixed(1)}" r="${fem?9:9.5}" fill="${W}"/>`;
  s+=leg(q.legs[0],W)+arm(q.arms[0],W);
  const hands=[q.arms[0][1],q.arms[1][1]];
  if(p.pr==='db'||p.pr==='benchdb')s+=dumb(hands[0]);
  if(p.pr==='bb'||p.pr==='benchbb')s+=plate(hands[0]);
  if(p.pr==='bbS')s+=plate([q.S[0]-5,q.S[1]-3]);
  if(p.pr==='hip')s+=plate([q.hip[0],q.hip[1]-14]);
  return s}
const VB=id=>POSES[id].vb;
const svgOf=(id,t)=>`<svg viewBox="${VB(id)}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${fig(id,t,S.profile.sex)}</svg>`;
const easeA=x=>{const c=(1-Math.cos(x*Math.PI*2))/2;return c*c*(3-2*c)};

/* ---------------- stato ---------------- */
const blank=()=>({v:2,profile:{name:'',sex:'m',age:'',h:'',w:'',act:1.375,goal:'keep',u:0},rest:60,restU:0,progs:{},log:[],rem:{days:[1,3,5],time:'18:30',pre:10,ids:[],u:0},wiped:0});
let S=blank();
try{const r=localStorage.getItem(KEY);if(r){const o=JSON.parse(r);S=Object.assign(blank(),o,{profile:Object.assign(blank().profile,o.profile),rem:Object.assign(blank().rem,o.rem)})}}catch(e){}
let tab='home',detail=null,user=null,cloud=null,wt=null;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const ex=id=>EX.find(e=>e.id===id);
const fmt=(e,v)=>e.u==='s'?(v>=60?Math.floor(v/60)+':'+String(v%60).padStart(2,'0'):v+'s'):String(v);
const rnd=(v,i)=>Math.max(i,Math.round(v/i)*i);
const e1=(kg,r)=>kg*(1+r/30);
// corpo libero: serie di partenza e di arrivo (decrescenti), in passi da 1 ripetizione o 5 secondi
const ends=(e,p)=>{const T=+p.test||0,G=+p.goal||T,step=e.u==='s'?5:1,r0=Math.max(step,T*0.4),r1=Math.max(r0*1.5,G*0.41);
  const mk=b=>{const x=[1.38,1.3,1,1,0.92].map(k=>Math.max(1,Math.round(b*k/step)));x[4]=Math.min(x[3],x[4]);return x};
  return{a:mk(r0),z:mk(r1),step}};
// durata in giorni: in media 1,5 ripetizioni in piu' al giorno su tutto l'allenamento (pesi: ritmo del carico)
const ND=(e,p)=>{const T=+p.test||0,G=+p.goal||T,weeks=n=>Math.min(150,Math.max(18,3*Math.ceil(n/3)));
  if(e.k)return weeks(3*Math.ceil(Math.max(0,G-T)/Math.max(p.inc||e.inc,T*0.04)));
  const{a,z}=ends(e,p);return weeks(z.reduce((t,v,i)=>t+v-a[i],0)/1.5+1)};
const finalW=(e,p)=>{const kg=rnd(p.goal*0.85,p.inc||e.inc);return{kg,r:Math.max(1,Math.ceil(30*(p.goal/kg-1)))}};
const canon=o=>JSON.stringify(o,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.keys(v).sort().reduce((a,x)=>(a[x]=v[x],a),{}):v);

function merge(a,b){
  const o=JSON.parse(JSON.stringify(a));b=b||{};
  o.wiped=Math.max(a.wiped||0,b.wiped||0);
  if((b.profile?.u||0)>(o.profile.u||0))o.profile=b.profile;
  if((b.rem?.u||0)>(o.rem.u||0))o.rem=b.rem;
  if((b.restU||0)>(o.restU||0)){o.rest=b.rest;o.restU=b.restU}
  for(const[id,p]of Object.entries(b.progs||{}))if(!o.progs[id]||(p.u||0)>(o.progs[id].u||0))o.progs[id]=p;
  const seen=new Set(o.log.map(l=>l.i));for(const l of b.log||[])if(!seen.has(l.i))o.log.push(l);
  o.log=o.log.filter(l=>(l.t||0)>o.wiped).sort((x,y)=>x.t-y.t);
  for(const id in o.progs)if((o.progs[id].u||0)<=o.wiped)delete o.progs[id];
  if((o.profile.u||0)<=o.wiped&&o.wiped)o.profile=blank().profile;
  return o}
function save(){
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  if(cloud){clearTimeout(wt);wt=setTimeout(()=>cloud.write(),800)}
}
const touchP=id=>{S.progs[id].u=Date.now()};
function setSync(){const b=$('#sync');b.textContent=user?'Salvato su Google':'Salvato su questo telefono'}

/* ---------------- calcoli ---------------- */
function body(){const p=S.profile,w=+p.w,h=+p.h,a=+p.age;if(!(w&&h&&a))return null;
  const bmr=10*w+6.25*h-5*a+(p.sex==='m'?5:-161),tdee=bmr*p.act;
  const tgt=p.goal==='lose'?Math.max(bmr,tdee-500):p.goal==='gain'?tdee+300:tdee;
  return{bmr:Math.round(bmr),tdee:Math.round(tdee),tgt:Math.round(tgt),bmi:(w/((h/100)**2)).toFixed(1)}}
function kcal(e,sets){const n=sets.reduce((a,b)=>a+b,0),sec=e.u==='s'?n:n*e.spr,w=+S.profile.w||70;return{sec:Math.round(sec),k:Math.round(e.met*w*sec/3600*10)/10}}
function plan(e,p){
  if(e.k){const inc=p.inc||e.inc,N=ND(e,p);return[...Array(N)].map((_,s)=>{const tm=p.test+(p.goal-p.test)*s/(N-1),[pc,r]=WK[Math.floor(s/3)%6];return{kg:rnd(tm*pc,inc),sets:[r,r,r],last:r}})}
  // ogni giorno sale di 1 solo in una o due serie, a turno; l'ordine resta decrescente
  const N=ND(e,p),{a,z,step}=ends(e,p),cur=a.slice(),D=z.reduce((t,v,i)=>t+v-a[i],0),out=[];
  let used=0;
  for(let s=0;s<N;s++){const t=s/(N-1),up=[];
    for(let n=Math.round(D*t)-used;n>0;n--){let best=-1,gap=-Infinity;
      for(const i of [0,4,1,2,3]){if(up.includes(i)||cur[i]>=z[i]||(i>0&&cur[i]>=cur[i-1]))continue;
        const g=(z[i]-a[i])*t-(cur[i]-a[i]);if(g>gap){gap=g;best=i}}
      if(best<0)break;cur[best]++;up.push(best);used++}
    out.push({sets:cur.slice(0,4).map(v=>v*step),last:cur[4]*step})}
  return out}
function status(id){const p=S.progs[id];if(!p||!p.test)return{t:'Test iniziale da fare',f:0};
  if(p.done)return{t:'Obiettivo raggiunto',f:1};if(p.day>=ND(ex(id),p))return{t:'Test finale',f:1};
  return{t:'Settimana '+(Math.floor(p.day/3)+1)+' · Giorno '+(p.day%3+1),f:p.day/ND(ex(id),p)}}
const goalTxt=(e,p)=>e.k?(p&&p.goal?p.goal+' kg':'kg'):fmt(e,(p&&p.goal)||e.g);

/* ---------------- viste ---------------- */
let anim=null;
function render(){
  document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===tab));
  const inProg=tab==='home'&&detail;
  $('#top').classList.toggle('prog',!!inProg);
  $('#hd').textContent={home:'Allenamenti',stats:'Statistiche',rem:'Promemoria',prof:'Profilo'}[tab];
  $('#view').innerHTML=tab==='home'?(detail?vDetail():vHome()):tab==='stats'?vStats():tab==='rem'?vRem():vProf();
  setSync();window.scrollTo(0,0);
  cancelAnimationFrame(anim);
  if(inProg){const el=$('#art');const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sx=S.profile.sex,loop=ts=>{el.innerHTML=fig(detail,easeA((ts/2400)%1),sx);anim=requestAnimationFrame(loop)};
    if(red)el.innerHTML=fig(detail,0,sx);else anim=requestAnimationFrame(loop);
    const cur=$('.day.cur');if(cur){const d=$('.days');d.style.scrollBehavior='auto';d.scrollLeft=cur.offsetLeft-(d.clientWidth-cur.clientWidth)/2;d.style.scrollBehavior=''}}
}
function todayBox(){const d=new Date(),done=S.log.some(l=>l.dt===ymd(d)),b=body(),nm=S.profile.name?esc(S.profile.name)+', ':'';
  if(!S.rem.days.includes(d.getDay()))return b?`<div class="card"><b>${nm}oggi riposo.</b><br><span class="mut">Fabbisogno di oggi: circa ${b.tgt} kcal.</span></div>`:'';
  return`<div class="card today"><b>${done?nm+'allenamento di oggi fatto.':nm+'oggi ci si allena.'}</b>${b?`<br>Obiettivo giornaliero: circa ${b.tgt} kcal.`:''}</div>`}
function vHome(){
  const started=EX.filter(e=>S.progs[e.id]?.test),rest=EX.filter(e=>!S.progs[e.id]?.test);
  const item=e=>{const s=status(e.id),p=S.progs[e.id];
    return`<button class="pitem" data-open="${e.id}"><span class="th">${svgOf(e.id,0)}</span><span><h3>${e.n}</h3><span class="st">${s.t}</span><span class="bar"><i style="width:${Math.round(s.f*100)}%"></i></span></span><span class="g">${e.k&&!p?.test?'':goalTxt(e,p)}</span></button>`};
  const sec=(t,l)=>l.length?`<h2 class="sec">${t}</h2><div class="plist">${l.map(item).join('')}</div>`:'';
  return todayBox()+sec('In corso',started)+sec('Corpo libero',rest.filter(e=>!e.k))+sec('Con i pesi',rest.filter(e=>e.k))}
const ICO_STATS='<svg viewBox="0 0 24 24"><path d="M3 17l5-5 4 3 8-8M3 21l5-4 4 2 8-6"/></svg>';
const ICO_OK='<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';
function vDetail(){
  const e=ex(detail),p=S.progs[detail]||{goal:e.g},u=e.u==='s'?'secondi':'ripetizioni';
  let h=`<section class="hero"><div class="art"><svg id="art" viewBox="${VB(detail)}" preserveAspectRatio="xMidYMax meet"></svg></div>
    <button class="back" data-act="back">‹ Indietro</button>
    <div class="bar"><span>${e.n}</span><span>Obiettivo: ${goalTxt(e,p)}</span></div></section>
    <div class="tools"><button class="pill" data-act="reset" ${p.test?'':'disabled'}>Ricomincia</button><button class="round" data-act="exstats" aria-label="Statistiche">${ICO_STATS}</button></div>`;
  if(!p.test){
    const form=e.k?`<p>Dopo un riscaldamento scegli un peso che sollevi tra 2 e 10 volte e fai più ripetizioni possibili, con buona tecnica.</p>
      <div class="grid2"><div><label for="tw">Peso (kg)</label><input id="tw" type="number" inputmode="decimal" step="0.5" min="1"></div><div><label for="tr">Ripetizioni</label><input id="tr" type="number" inputmode="numeric" min="1"></div></div>
      <label for="ti">Aumento minimo del peso (kg)</label><select id="ti">${[0.5,1,2,2.5,5].map(v=>`<option ${v===e.inc?'selected':''}>${v}</option>`).join('')}</select>
      <label for="gv">Obiettivo massimale tra 6 settimane (kg, facoltativo)</label><input id="gv" type="number" inputmode="decimal" placeholder="Vuoto = +10%">`
      :`<p>${e.u==='s'?'Tieni la posizione il più a lungo possibile, una volta sola.':'Fai più ripetizioni possibili in una sola serie, senza fermarti.'} Poi scrivi il risultato: il programma si adatta al tuo livello.</p>
      <label for="tv">Risultato (${u})</label><input id="tv" type="number" inputmode="numeric" min="1">
      <label for="gv">Obiettivo (${u})</label><input id="gv" type="number" inputmode="numeric" min="1" value="${p.goal}">`;
    return h+`<div class="card" style="margin-top:14px"><h3 style="font-size:24px">Test iniziale</h3>${form}
      <p><button class="pri" data-act="test">Crea il mio programma</button></p>${e.k||e.u==='s'?'':'<button data-act="runtest" style="width:100%">Fai il test con il contatore</button>'}</div>
      <div class="card how"><b>Come si fa</b><br>${e.t}</div>`}
  const P=plan(e,p);
  const card=(x,i)=>{const done=i<p.day||p.done,cur=i===p.day&&!p.done;
    return`<article class="day${done?' done':''}${cur?' cur':''}">${done?`<span class="ok">${ICO_OK}</span>`:''}<div class="in"><div class="wk">Settimana ${Math.floor(i/3)+1}<br>Giorno ${i%3+1}</div>${x.kg?`<div class="kg">${x.kg} kg</div>`:''}<div class="sets">${x.sets.map(v=>`<span>${fmt(e,v)}</span>`).join('')}<b>${fmt(e,x.last)}+</b></div></div><button class="go" data-day="${i}">${done?'Rifai':'Inizia'}</button></article>`};
  const fin=(()=>{const cur=p.day>=ND(e,p)&&!p.done,f=e.k?finalW(e,p):null;
    return`<article class="day${p.done?' done':''}${cur?' cur':''}">${p.done?`<span class="ok">${ICO_OK}</span>`:''}<div class="in"><div class="wk">Test<br>finale</div><div class="sets"><b>${e.k?f.kg+' kg × '+f.r+'+':fmt(e,p.goal)}</b></div></div><button class="go" data-day="${ND(e,p)}">Inizia</button></article>`})();
  return h+`<div class="days" id="days">${P.map(card).join('')}${fin}</div>
    <div class="arrows"><button data-act="dprev" aria-label="Giorno precedente">‹</button><button data-act="dnext" aria-label="Giorno successivo">›</button></div>
    <div class="card how"><b>Come si fa</b><br>${e.t}${e.k?'<br><span class="mut small">Prima fai 1-2 serie leggere di riscaldamento.</span>':''}<br><span class="mut small">Le serie scendono: la prima è la più alta. Nell'ultima, con il +, fai almeno quelle (di più se riesci). Recupero: ${S.rest} s, +15 s prima della penultima serie, +30 s prima dell'ultima.</span></div>`}

function vStats(){
  const now=new Date(),wk=ymd(new Date(now.getFullYear(),now.getMonth(),now.getDate()-6));
  const L7=S.log.filter(l=>l.dt>=wk),k7=L7.reduce((a,l)=>a+l.kcal,0),m7=Math.round(L7.reduce((a,l)=>a+l.sec,0)/60);
  const days=[...Array(14)].map((_,i)=>{const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-13+i),k=ymd(d);return{l:DAYS[d.getDay()]+' '+d.getDate(),v:S.log.filter(x=>x.dt===k).reduce((a,x)=>a+x.kcal,0)}});
  const mx=Math.max(1,...days.map(d=>d.v));
  const rec=EX.map(e=>{const Lx=S.log.filter(l=>l.id===e.id),p=S.progs[e.id];if(!Lx.length&&!p?.test)return'';
    const best=e.k?Math.round(Math.max(p?.test||0,...Lx.filter(l=>l.kg).map(l=>e1(l.kg,Math.max(...l.sets))))*10)/10:Math.max(p?.test||0,...Lx.map(l=>Math.max(...l.sets)));
    return`<div class="r" style="grid-template-columns:7.5em minmax(0,1fr) 4em"><span>${e.n}</span><i style="width:${Math.min(100,Math.round(best/((p&&p.goal)||e.g||best)*100))}%"></i><span>${e.k?best+' kg':fmt(e,best)}</span></div>`}).join('');
  return`<div class="card"><div class="kpi"><div><b>${Math.round(k7)}</b>kcal negli ultimi 7 giorni</div><div><b>${L7.length}</b>allenamenti in 7 giorni</div><div><b>${m7}</b>minuti sotto sforzo</div><div><b>${S.log.length}</b>allenamenti totali</div></div>
  <p class="small mut">Stime con i valori MET del Compendium of Physical Activities 2024, il tuo peso e il tempo sotto sforzo (pause escluse).</p></div>
  <div class="card bars"><b>Calorie, ultimi 14 giorni</b>${days.map(d=>`<div class="r"><span>${d.l}</span><i style="width:${d.v/mx*100}%;${d.v?'':'background:var(--line)'}"></i><span>${Math.round(d.v)}</span></div>`).join('')}</div>
  <div class="card bars"><b>Record</b><p class="small mut" style="margin:2px 0 6px">La barra mostra quanto sei vicino all'obiettivo. Pesi: massimale stimato.</p>${rec||'<p class="mut">Nessun dato ancora.</p>'}</div>
  <div class="card"><b>Storico</b>${S.log.slice(-40).reverse().map(l=>{const e=ex(l.id);return`<div class="hist"><span>${l.dt.split('-').reverse().slice(0,2).join('/')} · ${e.n}</span><span class="mut">${l.kg?l.kg+' kg · ':''}${l.sets.map(v=>fmt(e,v)).join('·')} · ${l.kcal} kcal</span></div>`}).join('')||'<p class="mut">Nessun allenamento registrato.</p>'}</div>`}

function vExStats(){const e=ex(detail),Lx=S.log.filter(l=>l.id===e.id).slice(-20);
  const vals=Lx.map(l=>e.k&&l.kg?Math.round(e1(l.kg,Math.max(...l.sets))*10)/10:Math.max(...l.sets)),mx=Math.max(1,...vals);
  return`<div class="card bars"><b>${e.n}: ${e.k?'massimale stimato':'serie migliore'} per allenamento</b>${Lx.map((l,i)=>`<div class="r"><span>${l.dt.split('-').reverse().slice(0,2).join('/')}</span><i style="width:${vals[i]/mx*100}%"></i><span>${e.k?vals[i]+' kg':fmt(e,vals[i])}</span></div>`).join('')||'<p class="mut">Ancora nessun allenamento per questo esercizio.</p>'}</div>`}

function remIds(){return S.rem.ids.length?S.rem.ids:EX.filter(e=>S.progs[e.id]?.test).map(e=>e.id)}
function remText(){const b=body(),nm=S.profile.name||'Ciao',ids=remIds();
  let k=0;const parts=ids.map(id=>{const e=ex(id),p=S.progs[id];if(!p?.test||p.done)return e.n;if(p.day>=ND(e,p))return e.n+' (test finale)';const d=plan(e,p)[p.day];k+=kcal(e,[...d.sets,d.last]).k;return e.n+(d.kg?' '+d.kg+' kg':'')+' '+[...d.sets.map(v=>fmt(e,v)),fmt(e,d.last)+'+'].join('-')});
  return{title:'Allenamento: '+(ids.map(id=>ex(id).n).join(', ')||'Corpo Libero'),body:nm+', è ora di allenarti.'+(parts.length?' Oggi: '+parts.join('; ')+'.':'')+(k?' Stima: circa '+Math.round(k)+' kcal.':'')+(b?' Obiettivo giornaliero: circa '+b.tgt+' kcal.':'')}}
function vRem(){const t=remText(),ids=remIds();
  return`<div class="card"><p style="margin-top:0">I promemoria vanno nel <b>Calendario</b> dell'iPhone: ti avvisa all'ora scelta anche con l'app chiusa.</p>
  <label>Giorni di allenamento</label><div class="chips">${[1,2,3,4,5,6,0].map(d=>`<button class="chip" data-wd="${d}" aria-pressed="${S.rem.days.includes(d)}">${DAYS[d]}</button>`).join('')}</div>
  <div class="grid2"><div><label for="rt">Ora</label><input id="rt" type="time" value="${S.rem.time}"></div><div><label for="rp">Avviso</label><select id="rp">${[[0,'All\'ora esatta'],[10,'10 min prima'],[30,'30 min prima'],[60,'1 ora prima']].map(([v,l])=>`<option value="${v}" ${+S.rem.pre===v?'selected':''}>${l}</option>`).join('')}</select></div></div>
  <label>Esercizi nel promemoria</label><div class="chips">${EX.map(e=>`<button class="chip" data-rid="${e.id}" aria-pressed="${ids.includes(e.id)}">${e.n}</button>`).join('')}</div></div>
  <div class="card today"><b>Anteprima dell'avviso</b><br><b>${esc(t.title)}</b><br>${esc(t.body)}</div>
  <button class="pri" data-act="ics">Aggiungi al Calendario</button>
  <p class="small mut">Crea un evento ripetuto per 6 settimane con avviso. Le serie nel testo sono quelle di oggi: ogni tanto rifallo per aggiornarle.</p>`}
const GLOGO='<svg viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>';
function vProf(){const p=S.profile,b=body();
  const acct=!cloud?'<p class="mut" style="margin:0">Accesso con Google non ancora attivo in questa versione.</p>':user?`<div class="acct"><span class="avatar">${esc((user.displayName||user.email||'?').trim()[0].toUpperCase())}</span><span><b>${esc(user.displayName||'')}</b><br><span class="mut small">${esc(user.email||'')}</span></span></div><p class="small mut">I progressi si salvano sul tuo account Google e li ritrovi su ogni dispositivo.</p><button data-act="logout" style="width:100%">Esci</button>`
    :`<p style="margin-top:0">Accedi per salvare i progressi sul tuo account Google e ritrovarli su ogni dispositivo. Quello che hai già fatto su questo telefono viene unito.</p><button class="gbtn" data-act="login">${GLOGO}Accedi con Google</button><p class="small mut" id="lnote"></p>`;
  return`<div class="card">${acct}</div>
  <div class="card"><label for="pn" style="margin-top:0">Nome (per gli avvisi)</label><input id="pn" data-p="name" value="${esc(p.name)}" autocomplete="given-name">
  <div class="grid2"><div><label for="ps">Sesso</label><select id="ps" data-p="sex"><option value="m" ${p.sex==='m'?'selected':''}>Uomo</option><option value="f" ${p.sex==='f'?'selected':''}>Donna</option></select></div>
  <div><label for="pa">Età</label><input id="pa" data-p="age" type="number" inputmode="numeric" value="${esc(p.age)}"></div>
  <div><label for="ph">Altezza (cm)</label><input id="ph" data-p="h" type="number" inputmode="numeric" value="${esc(p.h)}"></div>
  <div><label for="pw">Peso (kg)</label><input id="pw" data-p="w" type="number" inputmode="decimal" value="${esc(p.w)}"></div></div>
  <label for="pl">Attività quotidiana</label><select id="pl" data-p="act">${ACT.map(([v,l])=>`<option value="${v}" ${+p.act===v?'selected':''}>${l}</option>`).join('')}</select>
  <label for="pg">Obiettivo</label><select id="pg" data-p="goal"><option value="lose" ${p.goal==='lose'?'selected':''}>Perdere peso (−500 kcal)</option><option value="keep" ${p.goal==='keep'?'selected':''}>Mantenere</option><option value="gain" ${p.goal==='gain'?'selected':''}>Aumentare massa (+300 kcal)</option></select></div>
  <div class="card" id="res">${b?`<div class="kpi"><div><b>${b.tgt}</b>kcal al giorno per il tuo obiettivo</div><div><b>${b.tdee}</b>kcal per mantenerti</div><div><b>${b.bmr}</b>metabolismo basale</div><div><b>${b.bmi}</b>indice di massa corporea</div></div><p class="small mut">Mifflin-St Jeor × livello di attività. Stime, non un parere medico.</p>`:'<p class="mut" style="margin:0">Inserisci età, altezza e peso per vedere le calorie.</p>'}</div>
  <div class="card"><label for="rs" style="margin-top:0">Recupero tra le serie (secondi)</label><input id="rs" type="number" inputmode="numeric" value="${S.rest}"></div>
  <button data-act="wipe" style="width:100%">Cancella tutti i dati</button>`}

/* ---------------- allenamento guidato ---------------- */
let R=null,tick=null,ac=null,lock=null;
function beep(n=1){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();for(let i=0;i<n;i++){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;o.connect(g);g.connect(ac.destination);const t=ac.currentTime+i*.25;g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.start(t);o.stop(t+.2)}}catch(e){}
  try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}}
async function wake(on){try{if(on&&navigator.wakeLock)lock=await navigator.wakeLock.request('screen');else if(lock){lock.release();lock=null}}catch(e){}}
function startRun(id,day,testOnly){
  const e=ex(id),p=S.progs[id]||{goal:e.g},final=testOnly||day>=ND(e,p);let list;
  if(final&&e.k){const f=finalW(e,p);list=[{v:f.r,kg:f.kg,last:true}]}
  else if(final)list=[{v:testOnly?0:p.goal,last:true}];
  else{const d=plan(e,p)[day];list=[...d.sets.map(v=>({v,kg:d.kg})),{v:d.last,kg:d.kg,last:true}]}
  R={id,e,day,list,i:0,done:[],ph:e.u==='s'?'ready':'work',t0:0,val:list[list.length-1].v,final,testOnly};
  beep(0);wake(true);$('#run').classList.add('show');drawRun()}
function drawRun(){
  const r=R,e=r.e,s=r.list[r.i],el=$('#run');clearInterval(tick);el.classList.toggle('rest',r.ph==='rest');
  const dots=r.list.length>1?`<div class="dots">${r.list.map((_,i)=>`<i class="${i<=r.i?'on':''}"></i>`).join('')}</div>`:'';
  const top=`<div class="top"><button data-r="quit">${r.q?'Tocca ancora per uscire':'Esci'}</button><b>${e.n}</b></div>`;
  let mid='',act='';
  if(r.ph==='sum'){const k=kcal(e,r.done);mid=`<div class="lab">${r.msg}</div><div class="big">${k.k}</div><div class="lab">kcal stimate · ${r.done.map(v=>fmt(e,v)).join(' · ')}</div>`;act=`<button data-r="close">Fatto</button>`}
  else if(r.ph==='rest'){const nx=r.list[r.i+1]||s;mid=`<div class="lab">Recupero</div><div class="big" id="clk">${restFor(r)}</div><div class="lab">Prossima serie: ${nx.kg?nx.kg+' kg × ':''}${fmt(e,nx.v)}${nx.last?'+':''}</div>`;act=`<button data-r="skip">Salta il recupero</button><button class="ghost" data-r="more">+15 secondi</button>`;
    r.end=r.end||Date.now()+restFor(r)*1000;tick=setInterval(()=>{const left=Math.ceil((r.end-Date.now())/1000),c=$('#clk');if(c)c.textContent=Math.max(0,left);if(left<=3&&left>0&&r.b!==left){r.b=left;beep(1)}if(left<=0){beep(2);nextWork()}},250)}
  else if(e.u==='s'){
    const lab=r.final?(r.testOnly?'Tieni il più possibile':'Test finale · obiettivo '+fmt(e,s.v)):s.last?'Ultima serie · almeno '+fmt(e,s.v):'Serie '+(r.i+1)+' di '+r.list.length;
    if(r.ph==='ready'){mid=`<div class="mini">${svgOf(e.id,.5)}</div><div class="lab">${lab}</div><div class="big">${fmt(e,s.v||0)}</div>`;act=`<button data-r="go">Via</button>`}
    else{mid=`<div class="lab">${lab}</div><div class="big" id="clk">0</div>`;act=`<button data-r="stop">${s.last?'Stop':'Ho finito prima'}</button>`;
      tick=setInterval(()=>{const t=(Date.now()-r.t0)/1000,c=$('#clk');if(s.last){if(c)c.textContent=fmt(e,Math.floor(t))}else{const left=Math.ceil(s.v-t);if(c)c.textContent=fmt(e,Math.max(0,left));if(left<=0){beep(2);setDone(s.v)}}},250)}}
  else if(s.last){const lab=(s.kg?s.kg+' kg · ':'')+(r.final?(r.testOnly?'Il massimo che riesci':'Test finale · obiettivo '+s.v):'Ultima serie · almeno '+s.v);
    mid=`<div class="lab">${lab}</div><div class="step"><button data-r="dn" aria-label="Meno">−</button><div class="big" id="val">${r.val}</div><button data-r="up" aria-label="Più">+</button></div><div class="lab">Segna quante ne hai fatte</div>`;act=`<button data-r="save">Salva</button>`}
  else{mid=`<div class="mini">${svgOf(e.id,.5)}</div><div class="lab">Serie ${r.i+1} di ${r.list.length}${s.kg?' · '+s.kg+' kg':''}</div><div class="big">${s.v}</div><div class="lab">ripetizioni</div>`;act=`<button data-r="ok">Serie fatta</button>`}
  el.innerHTML=top+dots+`<div class="mid">${mid}</div><div class="act">${act}</div>`}
// recupero: base, +15 s prima della serie piu' alta, +30 s prima dell'ultima
function restFor(r){const n=r.i+1,L=r.list.length;if(n>=L)return S.rest;if(n===L-1)return S.rest+30;if(n===L-2&&L>2)return S.rest+15;return S.rest}
function setDone(v){const r=R;r.done.push(v);r.t0=0;r.end=0;if(r.i>=r.list.length-1)return finish();r.ph='rest';drawRun()}
function nextWork(){R.i++;R.end=0;R.ph=R.e.u==='s'?'ready':'work';drawRun()}
function finish(){
  const r=R,e=r.e,p=S.progs[r.id]=S.progs[r.id]||{goal:e.g},k=kcal(e,r.done),last=r.done[r.done.length-1],kg=r.list[0].kg,now=new Date();
  S.log.push(Object.assign({i:Date.now().toString(36)+Math.random().toString(36).slice(2,6),t:Date.now(),dt:ymd(now),id:r.id,sets:r.done,kcal:k.k,sec:k.sec},kg?{kg}:{}));
  if(r.testOnly){p.test=last;p.day=0;p.start=ymd(now);r.msg='Programma creato sul tuo livello'}
  else if(r.final&&e.k){const est=Math.round(e1(kg,last)*10)/10;if(est>=p.goal){p.done=true;r.msg='Obiettivo raggiunto: '+est+' kg stimati'}else{p.test=est;p.goal=Math.max(p.goal,rnd(est*1.1,p.inc||e.inc));p.day=0;r.msg='Nuovo ciclo: massimale stimato '+est+' kg'}}
  else if(r.final){if(last>=p.goal){p.done=true;r.msg='Obiettivo raggiunto'}else{p.test=last;p.day=0;r.msg='Nuovo ciclo dal tuo nuovo livello'}}
  else{const need=r.list[r.list.length-1].v;if(last>=need*0.8){p.day=Math.max(p.day,r.day+1);r.msg=last>=need?'Ottimo lavoro':'Bene, si va avanti'}else{p.day=r.day;r.msg='Ripeti questo giorno la prossima volta'}}
  p.u=Date.now();save();r.ph='sum';drawRun()}
function closeRun(){clearInterval(tick);R=null;wake(false);$('#run').classList.remove('show');render()}
$('#run').addEventListener('click',ev=>{const b=ev.target.closest('[data-r]');if(!b||!R)return;const a=b.dataset.r,r=R,s=r.list[r.i];
  if(a!=='quit')r.q=false;
  if(a==='quit'){if(r.q||r.ph==='sum')closeRun();else{r.q=true;drawRun()}}
  else if(a==='close')closeRun();
  else if(a==='ok')setDone(s.v);
  else if(a==='go'){r.ph='work';r.t0=Date.now();beep(1);drawRun()}
  else if(a==='stop')setDone(Math.max(1,Math.floor((Date.now()-r.t0)/1000)));
  else if(a==='skip')nextWork();
  else if(a==='more')r.end+=15000;
  else if(a==='up'||a==='dn'){r.val=Math.max(0,r.val+(a==='up'?1:-1));$('#val').textContent=r.val}
  else if(a==='save')setDone(r.val)});

/* ---------------- calendario ---------------- */
function icsFile(){
  const t=remText(),[hh,mm]=S.rem.time.split(':').map(Number),now=new Date();let st=null;
  for(let k=0;k<8&&!st;k++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+k,hh,mm);if(S.rem.days.includes(d.getDay())&&d>now)st=d}
  const un=new Date(st.getFullYear(),st.getMonth(),st.getDate()+41,23,59),p2=n=>String(n).padStart(2,'0');
  const loc=d=>d.getFullYear()+p2(d.getMonth()+1)+p2(d.getDate())+'T'+p2(d.getHours())+p2(d.getMinutes())+'00';
  const x=s=>s.replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
  const fold=l=>{const o=[];let s=l;while(s.length>60){o.push(s.slice(0,60));s=' '+s.slice(60)}o.push(s);return o.join('\r\n')};
  const BY=['SU','MO','TU','WE','TH','FR','SA'],z=new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Corpo Libero//IT','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT','UID:corpolibero-'+Date.now()+'@chimeraprinting.github.io','DTSTAMP:'+z,
    'DTSTART:'+loc(st),'DTEND:'+loc(new Date(st.getTime()+30*60000)),'RRULE:FREQ=WEEKLY;BYDAY='+S.rem.days.map(d=>BY[d]).join(',')+';UNTIL='+loc(un),
    'SUMMARY:'+x(t.title),'DESCRIPTION:'+x(t.body),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+x(t.body),'TRIGGER:-PT'+(+S.rem.pre)+'M','END:VALARM','END:VEVENT','END:VCALENDAR'].map(fold).join('\r\n')+'\r\n'}
function doIcs(){if(!S.rem.days.length)return;
  const url=URL.createObjectURL(new Blob([icsFile()],{type:'text/calendar;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='allenamenti.ics';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}

/* ---------------- eventi ---------------- */
document.querySelector('nav').addEventListener('click',ev=>{const b=ev.target.closest('[data-tab]');if(!b)return;tab=b.dataset.tab;detail=null;render()});
$('#sync').addEventListener('click',()=>{tab='prof';detail=null;render()});
let wipeArm=false;
$('#view').addEventListener('click',ev=>{
  const o=ev.target.closest('[data-open]');if(o){detail=o.dataset.open;render();return}
  const g=ev.target.closest('[data-day]');if(g){startRun(detail,+g.dataset.day,false);return}
  const w=ev.target.closest('[data-wd]');if(w){const v=+w.dataset.wd,a=S.rem.days;S.rem.days=a.includes(v)?a.filter(x=>x!==v):[...a,v].sort();S.rem.u=Date.now();save();render();return}
  const ri=ev.target.closest('[data-rid]');if(ri){const a=remIds(),v=ri.dataset.rid;S.rem.ids=a.includes(v)?a.filter(x=>x!==v):[...a,v];S.rem.u=Date.now();save();render();return}
  const b=ev.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,e=detail&&ex(detail);
  if(a==='back'){detail=null;render()}
  else if(a==='dprev'||a==='dnext'){const d=$('#days');d.scrollBy({left:(a==='dnext'?1:-1)*d.clientWidth*.8})}
  else if(a==='exstats'){const c=$('#exs');if(c){c.remove();return}const div=document.createElement('div');div.id='exs';div.innerHTML=vExStats();$('.tools').after(div)}
  else if(a==='test'&&e.k){const kg=parseFloat($('#tw').value),r=parseInt($('#tr').value),inc=parseFloat($('#ti').value)||e.inc;if(!(kg>0))return $('#tw').focus();if(!(r>0))return $('#tr').focus();
    const est=Math.round(e1(kg,r)*10)/10,gv=parseFloat($('#gv').value);S.progs[detail]={test:est,goal:gv>est?gv:rnd(est*1.1,inc),inc,day:0,start:ymd(new Date()),u:Date.now()};save();render()}
  else if(a==='test'){const t=parseInt($('#tv').value),gv=parseInt($('#gv').value)||e.g;if(!(t>0))return $('#tv').focus();
    S.progs[detail]={goal:gv,test:t,day:0,start:ymd(new Date()),u:Date.now()};save();render()}
  else if(a==='runtest'){S.progs[detail]={goal:parseInt($('#gv').value)||e.g,u:Date.now()};startRun(detail,0,true)}
  else if(a==='reset'){if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Sicuro? Tocca ancora';return}
    const g0=S.progs[detail]?.goal;S.progs[detail]={goal:e.k?undefined:(g0||e.g),u:Date.now()};save();render()}
  else if(a==='ics')doIcs();
  else if(a==='login')login();
  else if(a==='logout')cloud&&cloud.logout();
  else if(a==='wipe'){if(!wipeArm){wipeArm=true;b.textContent='Tocca di nuovo per cancellare tutto';return}
    const now=Date.now(),rem=S.rem;S=blank();S.wiped=now;S.rem=rem;wipeArm=false;save();render()}});
$('#view').addEventListener('change',ev=>{const t=ev.target;
  if(t.dataset.p){S.profile[t.dataset.p]=t.dataset.p==='act'?+t.value:t.value;S.profile.u=Date.now();save();const y=window.scrollY;render();window.scrollTo(0,y)}
  else if(t.id==='rs'){S.rest=Math.max(10,parseInt(t.value)||60);S.restU=Date.now();save()}
  else if(t.id==='rt'){S.rem.time=t.value||'18:30';S.rem.u=Date.now();save();render()}
  else if(t.id==='rp'){S.rem.pre=+t.value;S.rem.u=Date.now();save();render()}});

render();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

/* ---------------- account Google (Firebase) ---------------- */
let login=()=>{};
if(firebaseConfig.apiKey&&!firebaseConfig.apiKey.startsWith('DA_')){
  (async()=>{
    try{
      const {initializeApp}=await import('https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js');
      const A=await import('https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js');
      const F=await import('https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js');
      const app=initializeApp(firebaseConfig),auth=A.getAuth(app),db=F.getFirestore(app);
      let ref=null,stop=null;
      cloud={write:()=>{if(ref)F.setDoc(ref,{state:JSON.stringify(S),ts:Date.now()}).catch(()=>{})},logout:async()=>{stop&&stop();stop=null;ref=null;await A.signOut(auth)}};
      login=async()=>{const pv=new A.GoogleAuthProvider();pv.setCustomParameters({prompt:'select_account'});
        try{await A.signInWithPopup(auth,pv)}catch(e){
          if(['auth/popup-blocked','auth/popup-closed-by-user','auth/cancelled-popup-request','auth/operation-not-supported-in-this-environment'].includes(e.code))await A.signInWithRedirect(auth,pv);
          else{const n=$('#lnote');if(n)n.textContent=e.code==='auth/network-request-failed'?'Per accedere serve la rete.':'Accesso non riuscito. Riprova tra poco.'}}};
      A.getRedirectResult(auth).catch(()=>{});
      A.onAuthStateChanged(auth,u=>{
        user=u;stop&&stop();stop=null;ref=null;
        if(u){ref=F.doc(db,'corpolibero',u.uid);
          stop=F.onSnapshot(ref,snap=>{
            const remote=snap.exists()?JSON.parse(snap.data().state||'{}'):null;
            const m=remote?merge(S,remote):S,changed=canon(m)!==canon(S);
            if(changed){S=m;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(!R)render()}
            if(!remote||canon(m)!==canon(merge(blank(),remote)))cloud.write();
          },()=>{});}
        if(!R)render()});
      render();
    }catch(e){cloud=null}
  })();
}
