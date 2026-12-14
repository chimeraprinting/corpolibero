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

/* ---------------- disegni (sagome originali, animate fra due pose) ---------------- */
const S0={H:[152,14],N:[150,30],P:[150,70],K:[152,97],F:[150,123],E:[148,52],W:[150,74]};
const st=o=>Object.assign({},S0,o);
const POSE={
 push:{A:{H:[76,72],N:[95,80],P:[170,100],K:[210,111],F:[250,123],E:[93,101],W:[92,123]},B:{H:[76,101],N:[95,108],P:[170,113],K:[210,118],F:[250,123],E:[117,111],W:[92,123]}},
 sit:{A:{H:[76,113],N:[95,116],P:[152,118],K:[186,94],F:[216,123],E:[112,106],W:[102,110]},B:{H:[150,54],N:[150,70],P:[152,118],K:[186,94],F:[216,123],E:[162,90],W:[170,80]}},
 squat:{A:st({E:[170,42],W:[192,44]}),B:{H:[148,40],N:[142,54],P:[122,92],K:[162,90],F:[150,123],E:[166,60],W:[188,60]}},
 pull:{A:{H:[150,54],N:[150,68],P:[150,104],K:[156,116],F:[146,124],E:[140,42],W:[138,20]},B:{H:[151,12],N:[150,28],P:[150,66],K:[156,84],F:[146,96],E:[126,34],W:[138,20]},pr:'pull'},
 plank:{A:{H:[82,86],N:[100,94],P:[170,101],K:[210,112],F:[250,123],E:[100,123],W:[76,123]},B:{H:[82,85],N:[100,93],P:[170,97],K:[210,110],F:[250,123],E:[100,123],W:[76,123]}},
 bdip:{A:{H:[125,28],N:[120,44],P:[124,84],K:[176,86],F:[180,123],E:[114,62],W:[110,80]},B:{H:[127,52],N:[120,66],P:[124,106],K:[176,96],F:[180,123],E:[96,66],W:[110,80]},pr:'chair'},
 dip:{A:{H:[153,14],N:[150,30],P:[148,72],K:[144,96],F:[160,108],E:[150,46],W:[150,60]},B:{H:[158,40],N:[152,56],P:[144,96],K:[140,117],F:[158,123],E:[132,50],W:[150,60]},pr:'dip'},
 leg:{A:{H:[74,115],N:[92,118],P:[160,118],K:[200,118],F:[240,117],E:[122,121],W:[150,121]},B:{H:[74,115],N:[92,118],P:[160,118],K:[166,80],F:[172,42],E:[122,121],W:[150,121]}},
 lunge:{A:st({K2:[148,97],F2:[146,123]}),B:{H:[152,22],N:[150,38],P:[150,76],K:[184,94],F:[188,123],K2:[132,116],F2:[100,121],E:[148,58],W:[150,80]}},
 burpee:{A:{H:[124,48],N:[132,62],P:[154,96],K:[176,98],F:[162,123],E:[130,92],W:[126,123]},B:{H:[94,74],N:[110,80],P:[180,100],K:[215,111],F:[250,123],E:[111,101],W:[110,123]}},
 rope:{A:st({E:[140,58],W:[128,76]}),B:{H:[152,4],N:[150,20],P:[150,60],K:[153,86],F:[150,112],E:[140,48],W:[128,66]},pr:'rope'},
 curl:{A:st({}),B:st({E:[150,52],W:[168,34]}),pr:'db'},
 hammer:{A:st({}),B:st({E:[150,52],W:[168,34]}),pr:'db'},
 bench:{A:{H:[94,94],N:[110,98],P:[180,98],K:[210,100],F:[216,123],E:[112,70],W:[112,44]},B:{H:[94,94],N:[110,98],P:[180,98],K:[210,100],F:[216,123],E:[132,96],W:[114,78]},pr:'bench'},
 ohp:{A:st({E:[170,44],W:[164,24]}),B:st({E:[158,6],W:[156,-14]}),pr:'db'},
 lat:{A:st({}),B:st({E:[172,32],W:[194,30]}),pr:'db'},
 row:{A:{H:[104,56],N:[120,62],P:[180,70],K:[178,97],F:[176,123],E:[122,82],W:[122,102]},B:{H:[104,56],N:[120,62],P:[180,70],K:[178,97],F:[176,123],E:[142,52],W:[132,74]},pr:'db'},
 wsquat:{A:st({E:[136,40],W:[148,24]}),B:{H:[148,40],N:[142,54],P:[122,92],K:[162,90],F:[150,123],E:[128,64],W:[140,48]},pr:'bbN'},
 rdl:{A:st({W:[154,76]}),B:{H:[214,66],N:[196,72],P:[132,66],K:[146,97],F:[146,123],E:[196,92],W:[196,112]},pr:'bbW'},
 wlunge:{A:st({K2:[148,97],F2:[146,123]}),B:{H:[152,22],N:[150,38],P:[150,76],K:[184,94],F:[188,123],K2:[132,116],F2:[100,121],E:[148,58],W:[150,80]},pr:'db'},
 french:{A:{H:[94,94],N:[110,98],P:[180,98],K:[210,100],F:[216,123],E:[114,62],W:[116,32]},B:{H:[94,94],N:[110,98],P:[180,98],K:[210,100],F:[216,123],E:[114,62],W:[90,74]},pr:'bench'},
 hip:{A:{H:[86,80],N:[100,86],P:[142,112],K:[182,92],F:[188,123],E:[110,102],W:[128,110]},B:{H:[86,80],N:[100,86],P:[146,84],K:[184,86],F:[188,123],E:[112,92],W:[134,86]},pr:'hip'}};
const lerp=(a,b,t)=>a+(b-a)*t;
function pose(id,t){const p=POSE[id],o={};for(const k in p.A){const a=p.A[k],b=p.B[k]||a;o[k]=[lerp(a[0],b[0],t),lerp(a[1],b[1],t)]}return o}
const L=(a,b,w,c)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const pl=(pts,w,c)=>`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
function dumb(w,c){const[x,y]=w;return`<rect x="${x-9}" y="${y-2.5}" width="18" height="5" rx="2" fill="${c}"/><rect x="${x-12}" y="${y-6}" width="6" height="12" rx="2" fill="${c}"/><rect x="${x+6}" y="${y-6}" width="6" height="12" rx="2" fill="${c}"/>`}
function fig(id,t){
  const q=pose(id,t),pr=POSE[id].pr,dk='#1a0907',fw='rgba(255,255,255,.5)',nw='#fff',o=[6,-3];
  const sh=p=>[p[0]+o[0],p[1]+o[1]];
  let s=`<rect x="-20" y="125" width="340" height="40" fill="#151517"/>`;
  if(pr==='pull')s+=L([96,20],[204,20],6,dk)+L([100,20],[100,-20],6,dk)+L([200,20],[200,-20],6,dk);
  if(pr==='chair')s+=L([80,82],[128,82],6,dk)+L([84,82],[84,125],5,dk)+L([124,82],[124,125],5,dk)+L([84,82],[84,44],5,dk);
  if(pr==='dip')s+=L([112,62],[188,62],6,dk)+L([118,62],[118,125],5,dk)+L([182,62],[182,125],5,dk);
  if(pr==='bench')s+=`<rect x="62" y="106" width="150" height="8" rx="3" fill="${dk}"/>`+L([80,112],[80,125],5,dk)+L([194,112],[194,125],5,dk);
  if(pr==='hip')s+=`<rect x="50" y="88" width="64" height="9" rx="3" fill="${dk}"/>`+L([62,95],[62,125],5,dk)+L([102,95],[102,125],5,dk);
  if(pr==='rope'){const cy=t<.5?lerp(132,-26,t*2):lerp(-26,132,(t-.5)*2);s+=`<path d="M${q.W[0]},${q.W[1]} Q150,${cy} ${q.W[0]+44},${q.W[1]}" fill="none" stroke="${dk}" stroke-width="3"/>`}
  const K2=q.K2||sh(q.K),F2=q.F2||sh(q.F);
  s+=pl([sh(q.N),sh(q.E),sh(q.W)],9,fw)+pl([q.P,K2,F2],12,fw);
  if(pr==='rope')s+=pl([sh(q.N),[q.E[0]+38,q.E[1]],[q.W[0]+44,q.W[1]]],9,fw);
  s+=L(q.N,q.P,17,nw)+`<circle cx="${q.H[0]}" cy="${q.H[1]}" r="11" fill="${nw}"/>`+pl([q.P,q.K,q.F],12,nw)+pl([q.N,q.E,q.W],9,nw);
  if(pr==='db')s+=dumb(q.W,dk);
  if(pr==='bench'&&id!=='french')s+=`<circle cx="${q.W[0]}" cy="${q.W[1]}" r="14" fill="${dk}"/><circle cx="${q.W[0]}" cy="${q.W[1]}" r="4" fill="#fff"/>`;
  if(id==='french')s+=dumb(q.W,dk);
  if(pr==='bbN')s+=`<circle cx="${q.N[0]+2}" cy="${q.N[1]-4}" r="15" fill="${dk}"/>`;
  if(pr==='bbW')s+=`<circle cx="${q.W[0]}" cy="${q.W[1]}" r="14" fill="${dk}"/>`;
  if(pr==='hip')s+=`<circle cx="${q.P[0]}" cy="${q.P[1]-15}" r="14" fill="${dk}"/>`;
  return s}
const svgOf=(id,t,vb='0 -24 300 150')=>`<svg viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${fig(id,t)}</svg>`;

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
  if(e.k){const inc=p.inc||e.inc;return[...Array(18)].map((_,s)=>{const tm=p.test+(p.goal-p.test)*s/17,[pc,r]=WK[Math.floor(s/3)];return{kg:rnd(tm*pc,inc),sets:[r,r,r],last:r}})}
  const T=p.test,G=p.goal,step=e.u==='s'?5:1,r=v=>Math.max(step,Math.round(v/step)*step);
  const r0=Math.max(step,T*0.4),r1=Math.max(r0*1.5,G*0.41),out=[];
  // curva lenta all'inizio e piu' ripida verso la fine
  const f=x=>0.1*x+0.9*x*x;
  for(let s=0;s<18;s++){const b=r0+(r1-r0)*f(s/17);const sets=[1,1.27,1,0.88].map(x=>r(b*x));out.push({sets,last:Math.max(sets[1]+step,r(b*1.4))})}
  return out}
function status(id){const p=S.progs[id];if(!p||!p.test)return{t:'Test iniziale da fare',f:0};
  if(p.done)return{t:'Obiettivo raggiunto',f:1};if(p.day>=18)return{t:'Test finale',f:1};
  return{t:'Settimana '+(Math.floor(p.day/3)+1)+' · Giorno '+(p.day%3+1),f:p.day/18}}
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
    const loop=ts=>{el.innerHTML=fig(detail,red?0:(1-Math.cos(ts/1300*Math.PI))/2);anim=requestAnimationFrame(loop)};
    if(red)el.innerHTML=fig(detail,0);else anim=requestAnimationFrame(loop);
    const cur=$('.day.cur');if(cur){const d=$('.days');d.style.scrollBehavior='auto';d.scrollLeft=cur.offsetLeft-(d.clientWidth-cur.clientWidth)/2;d.style.scrollBehavior=''}}
}
function todayBox(){const d=new Date(),done=S.log.some(l=>l.dt===ymd(d)),b=body(),nm=S.profile.name?esc(S.profile.name)+', ':'';
  if(!S.rem.days.includes(d.getDay()))return b?`<div class="card"><b>${nm}oggi riposo.</b><br><span class="mut">Fabbisogno di oggi: circa ${b.tgt} kcal.</span></div>`:'';
  return`<div class="card today"><b>${done?nm+'allenamento di oggi fatto.':nm+'oggi ci si allena.'}</b>${b?`<br>Obiettivo giornaliero: circa ${b.tgt} kcal.`:''}</div>`}
function vHome(){
  const started=EX.filter(e=>S.progs[e.id]?.test),rest=EX.filter(e=>!S.progs[e.id]?.test);
  const item=e=>{const s=status(e.id),p=S.progs[e.id];
    return`<button class="pitem" data-open="${e.id}"><span class="th">${svgOf(e.id,.0,'20 -24 260 150')}</span><span><h3>${e.n}</h3><span class="st">${s.t}</span><span class="bar"><i style="width:${Math.round(s.f*100)}%"></i></span></span><span class="g">${e.k&&!p?.test?'':goalTxt(e,p)}</span></button>`};
  const sec=(t,l)=>l.length?`<h2 class="sec">${t}</h2><div class="plist">${l.map(item).join('')}</div>`:'';
  return todayBox()+sec('In corso',started)+sec('Corpo libero',rest.filter(e=>!e.k))+sec('Con i pesi',rest.filter(e=>e.k))}
const ICO_STATS='<svg viewBox="0 0 24 24"><path d="M3 17l5-5 4 3 8-8M3 21l5-4 4 2 8-6"/></svg>';
const ICO_OK='<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';
function vDetail(){
  const e=ex(detail),p=S.progs[detail]||{goal:e.g},u=e.u==='s'?'secondi':'ripetizioni';
  let h=`<section class="hero"><div class="art"><svg id="art" viewBox="0 -30 300 170" preserveAspectRatio="xMidYMax meet"></svg></div>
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
  const fin=(()=>{const cur=p.day>=18&&!p.done,f=e.k?finalW(e,p):null;
    return`<article class="day${p.done?' done':''}${cur?' cur':''}">${p.done?`<span class="ok">${ICO_OK}</span>`:''}<div class="in"><div class="wk">Test<br>finale</div><div class="sets"><b>${e.k?f.kg+' kg × '+f.r+'+':fmt(e,p.goal)}</b></div></div><button class="go" data-day="18">Inizia</button></article>`})();
  return h+`<div class="days" id="days">${P.map(card).join('')}${fin}</div>
    <div class="arrows"><button data-act="dprev" aria-label="Giorno precedente">‹</button><button data-act="dnext" aria-label="Giorno successivo">›</button></div>
    <div class="card how"><b>Come si fa</b><br>${e.t}${e.k?'<br><span class="mut small">Prima fai 1-2 serie leggere di riscaldamento.</span>':''}<br><span class="mut small">L'ultima serie con il + si fa al massimo. Recupero: ${S.rest} s.</span></div>`}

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
  let k=0;const parts=ids.map(id=>{const e=ex(id),p=S.progs[id];if(!p?.test||p.done)return e.n;if(p.day>=18)return e.n+' (test finale)';const d=plan(e,p)[p.day];k+=kcal(e,[...d.sets,d.last]).k;return e.n+(d.kg?' '+d.kg+' kg':'')+' '+[...d.sets.map(v=>fmt(e,v)),fmt(e,d.last)+'+'].join('-')});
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
  const e=ex(id),p=S.progs[id]||{goal:e.g},final=testOnly||day>=18;let list;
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
  else if(r.ph==='rest'){const nx=r.list[r.i+1]||s;mid=`<div class="lab">Recupero</div><div class="big" id="clk">${S.rest}</div><div class="lab">Prossima serie: ${nx.kg?nx.kg+' kg × ':''}${fmt(e,nx.v)}${nx.last?'+':''}</div>`;act=`<button data-r="skip">Salta il recupero</button><button class="ghost" data-r="more">+15 secondi</button>`;
    r.end=r.end||Date.now()+S.rest*1000;tick=setInterval(()=>{const left=Math.ceil((r.end-Date.now())/1000),c=$('#clk');if(c)c.textContent=Math.max(0,left);if(left<=3&&left>0&&r.b!==left){r.b=left;beep(1)}if(left<=0){beep(2);nextWork()}},250)}
  else if(e.u==='s'){
    const lab=r.final?(r.testOnly?'Tieni il più possibile':'Test finale · obiettivo '+fmt(e,s.v)):s.last?'Ultima serie · almeno '+fmt(e,s.v):'Serie '+(r.i+1)+' di '+r.list.length;
    if(r.ph==='ready'){mid=`<div class="mini">${svgOf(e.id,.5)}</div><div class="lab">${lab}</div><div class="big">${fmt(e,s.v||0)}</div>`;act=`<button data-r="go">Via</button>`}
    else{mid=`<div class="lab">${lab}</div><div class="big" id="clk">0</div>`;act=`<button data-r="stop">${s.last?'Stop':'Ho finito prima'}</button>`;
      tick=setInterval(()=>{const t=(Date.now()-r.t0)/1000,c=$('#clk');if(s.last){if(c)c.textContent=fmt(e,Math.floor(t))}else{const left=Math.ceil(s.v-t);if(c)c.textContent=fmt(e,Math.max(0,left));if(left<=0){beep(2);setDone(s.v)}}},250)}}
  else if(s.last){const lab=(s.kg?s.kg+' kg · ':'')+(r.final?(r.testOnly?'Il massimo che riesci':'Test finale · obiettivo '+s.v):'Ultima serie · almeno '+s.v);
    mid=`<div class="lab">${lab}</div><div class="step"><button data-r="dn" aria-label="Meno">−</button><div class="big" id="val">${r.val}</div><button data-r="up" aria-label="Più">+</button></div><div class="lab">Segna quante ne hai fatte</div>`;act=`<button data-r="save">Salva</button>`}
  else{mid=`<div class="mini">${svgOf(e.id,.5)}</div><div class="lab">Serie ${r.i+1} di ${r.list.length}${s.kg?' · '+s.kg+' kg':''}</div><div class="big">${s.v}</div><div class="lab">ripetizioni</div>`;act=`<button data-r="ok">Serie fatta</button>`}
  el.innerHTML=top+dots+`<div class="mid">${mid}</div><div class="act">${act}</div>`}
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
