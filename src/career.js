/* ================= CAREER: horses, calendar, fields, results, money, travel, sales ================= */
let G=null;
let rndSrc=Math.random;const rnd=()=>rndSrc(),ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)],chance=p=>rnd()<p;
const wpick=list=>{const t=list.reduce((a,x)=>a+x[1],0);let r=rnd()*t;for(const x of list){if((r-=x[1])<=0)return x[0];}return list[0][0];};
const gauss=()=>gaussOf(rnd);
const theR=nm=>/^The /.test(nm)?nm:'the '+nm;
const uid=()=>Math.random().toString(36).slice(2,9);
const STATES=Object.keys(CONFIG.states);
const absWeek=(s,w)=>(s-CONFIG.startSeason)*52+w;
const nowAbs=()=>absWeek(G.season,G.week);
function weekDate(season,week){const d=new Date(season,7,1);while(d.getDay()!==6)d.setDate(d.getDate()+1);d.setDate(d.getDate()+(week-1)*7);return d;}
const fmtDate=d=>d.toLocaleDateString('en-AU',{day:'numeric',month:'short',year:'numeric'});
const money=v=>(v<0?'−':'')+'$'+Math.round(Math.abs(v)).toLocaleString('en-AU');
const moneyK=v=>{const a=Math.abs(v),s=v<0?'−':'';return a>=1e6?s+'$'+(a/1e6).toFixed(2).replace(/\.?0+$/,'')+'m':a>=1e4?s+'$'+Math.round(a/1e3)+'k':s+'$'+Math.round(a).toLocaleString('en-AU');};
const ordN=k=>{const n=k+1,s=n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th';return n+s;};
const SILK_COLS=['#111111','#ffffff','#d4a72c','#c8202f','#1b2a6b','#2459c9','#69b3e7','#1f7a3a','#14532d','#5b2a86','#e86aa6','#f28c28','#f2d230','#6e1423','#8a8d91','#2bb3b1','#7d4421',
  '#e04e39','#0d2240','#0a5c9e','#4dd0e1','#00a86b','#a4c639','#7b1fa2','#b39ddb','#d81b60','#f8bbd0','#ff7043','#c8a27a','#cfd3d6','#4b5320','#3e2723'];
const SILK_NM={'#111111':'Black','#ffffff':'White','#d4a72c':'Gold','#c8202f':'Red','#1b2a6b':'Navy','#2459c9':'Royal blue','#69b3e7':'Light blue','#1f7a3a':'Green','#14532d':'Dark green','#5b2a86':'Purple','#e86aa6':'Pink','#f28c28':'Orange','#f2d230':'Yellow','#6e1423':'Maroon','#8a8d91':'Grey','#2bb3b1':'Teal','#7d4421':'Brown',
  '#e04e39':'Scarlet','#0d2240':'Midnight','#0a5c9e':'Mid blue','#4dd0e1':'Aqua','#00a86b':'Emerald','#a4c639':'Lime','#7b1fa2':'Violet','#b39ddb':'Lilac','#d81b60':'Cerise','#f8bbd0':'Light pink','#ff7043':'Coral','#c8a27a':'Fawn','#cfd3d6':'Silver','#4b5320':'Olive','#3e2723':'Chocolate'};
const PATS=['plain','stripes','hoops','hoop','quarters','halves','sash','cross','chevrons','diamond','diamonds','spots','stars','checks','braces','triangle','disc','seams'];
const PAT_NM={plain:'Plain',stripes:'Stripes',hoops:'Hoops',hoop:'Hoop',quarters:'Quarters',halves:'Halves',sash:'Sash',cross:'Cross belts',chevrons:'Chevrons',diamond:'Diamond',diamonds:'Diamonds',spots:'Spots',stars:'Stars',checks:'Checks',braces:'Braces',triangle:'Triangle',disc:'Disc',seams:'Seams'};
function randSilks(){const c1=pick(SILK_COLS);let c2=pick(SILK_COLS);while(c2===c1)c2=pick(SILK_COLS);const s={c1,c2,pat:pick(PATS)};if(rnd()<.3)s.sl=rnd()<.5?c2:pick(SILK_COLS);if(rnd()<.35)s.cp=rnd()<.5?c1:pick(SILK_COLS);return s;}
const SEXN={C:'colt',F:'filly',G:'gelding',M:'mare',H:'horse'};
const GOINGS=['Firm','Good','Soft','Heavy'];
const regionOf=loc=>loc&&loc.startsWith('OS:')?loc.slice(3):null;
const locName=loc=>regionOf(loc)?CONFIG.regions[regionOf(loc)].name:loc;

/* ---- names ---- */
const personName=()=>pick(NAMES.first)+' '+pick(NAMES.last);

/* ---- world setup ---- */
// stamina leans short, like the race programme: about 3 in 10 horses are sprinters, few are true stayers
const STAMK=2.7;
function makeSires(){
  const out=[];for(let i=0;i<36;i++){const q=clamp(.25+rnd()*.75*rnd()+rnd()*.25);
    out.push({id:'s'+i,name:makeName(),q,stam:Math.pow(rnd(),STAMK),es:clamp(rnd()),fee:Math.round((5000+q*q*220000)/2500)*2500,run:0,win:0,sw:0});}
  out.sort((a,b)=>b.q-a.q);return out;
}
function makeRivals(){
  const out=[];
  for(const st of STATES)for(let i=0;i<8;i++){const s=clamp(.25+rnd()*.7);out.push({id:'r'+st+i,name:personName(),st,str:s,silks:randSilks()});}
  for(const rg of Object.keys(CONFIG.regions))for(let i=0;i<5;i++)out.push({id:'r'+rg+i,name:personName(),st:'OS:'+rg,str:clamp(.5+rnd()*.5),silks:randSilks()});
  return out;
}
function makeJockeys(){
  const out={},used=new Set(),uname=()=>{for(let k=0;k<50;k++){const n=personName();if(!used.has(n)){used.add(n);return n;}}return personName();};
  for(const st of [...STATES,...Object.keys(CONFIG.regions).map(r=>'OS:'+r)]){
    out[st]=Array.from({length:st.startsWith('OS:')?6:10},(_,k)=>{const skill=+clamp(.95-k*.05-rnd()*.05,.35,.95).toFixed(2);return {id:'j'+st+k,name:uname(),skill,st};});
  }
  return out;
}
const jMinRep=j=>j.skill>=.88?45:j.skill>=.8?28:j.skill>=.7?12:0;

/* ---- horses ---- */
const KEYS=['tal','es','stam','tof','going','dir','travel','temper','sound'];
function genHorse(o={}){
  const sire=o.sire||pick(G.sires),q=o.q??clamp(.5+gauss()*.18);
  const sex=o.sex||(chance(.5)?'F':'C');
  const talent=clamp(o.talent??(52+sire.q*26+(q-.5)*24+gauss()*10),36,130);
  const stam=clamp(sire.stam*.55+Math.pow(rnd(),STAMK)*.45+gauss()*.06);
  const h={id:uid(),name:o.name||horseName(o.temp),sex,age:o.age??2,sireId:sire.id,dam:makeName(),
    talent,es:clamp(sire.es*.45+(1-stam)*.25+rnd()*.35),stam,bestDist:Math.round((1000+stam*2000)/100)*100,
    tof:clamp(.2+rnd()*.65+gauss()*.06),going:[clamp(.55+rnd()*.45),clamp(.8+rnd()*.2),clamp(.35+rnd()*.6),clamp(.15+rnd()*.8)],
    dir:pick(['cw','acw','any','any','any']),travel:clamp(.5+gauss()*.2),temper:clamp(.35+gauss()*.22),sound:clamp(.68+gauss()*.14),peak:pick([3,4,4,5]),
    err:Object.fromEntries(KEYS.map(k=>[k,rnd()*2-1])),known:{tal:.04,es:.08,stam:.08,tof:.04,going:.04,dir:0,travel:0,temper:.05,sound:.08},
    silks:o.silks||randSilks(),rt:0,form:'',rec:{s:0,w:0,p:0,t:0},recD:{},recT:{},recG:{},earn:0,wins:{},hist:[],lastRun:null,
    cond:o.cond??40,fatigue:0,injury:null,status:o.status||'training',loc:o.loc||'NSW',training:'gallop',share:1,owner:null,trainer:o.trainer||'me',price:0};
  if(o.elite)h.elite=true;else if(!o.temp)h.quirks=rollQuirks();
  return h;
}
function ageCurve(a,peak){return a<peak?1-.065*(peak-a):a<=peak+2?1:Math.max(.6,1-.05*(a-peak-2));}
function abilityOf(h){const ea=h.age+(G.week-1)/52;return effTal(h)*ageCurve(ea,h.peak);}
const RANGE={tal:26,es:.45,stam:.45,tof:.45,going:.45,dir:1,travel:.45,temper:.45,sound:.45};
function est(h,k,v){const tv=v??(k==='tal'?abilityOf(h):h[k]);const kn=clamp(h.known[k]??1),er=h.err[k]??0;return {v:tv+er*(1-kn)*RANGE[k]*.28,spread:(1-kn)*RANGE[k]*.4,kn};}   // the true value is always inside the range
function reveal(h,k,amt){if(h.known[k]==null&&h.elite)return;h.known[k]=clamp((h.known[k]||0)+amt);}
const sireOf=h=>h.sireName?{name:h.sireName,q:.6,fee:0,run:0,win:0,sw:0,abroad:true}:G.sires.find(s=>s.id===h.sireId)||{name:'Unknown',q:.5};

/* ---- staff ---- */
const staffSkill=r=>{const s=G.staff[r];return s?CONFIG.staff[r].tiers[s.tier][1]:.12;};

/* ---- new game ---- */
function newGame(o){
  const S=CONFIG.states[o.state];
  G={v:1,stamV:2,seed:Date.now(),diff:o.diff||'normal',xp:0,boxes:4,boxPeak:4,goals:{},mares:[],studs:[],ownerMood:{},h2h:{},flags:{},tut:o.tut??0,trainer:o.trainer||'You',stable:o.stable||'Paddock Lane Racing',silks:o.silks,home:o.state,sats:[],money:Math.round(S.startMoney*BASE_T[o.tier||'metro'].money*(DIFFS[o.diff||'normal']||DIFFS.normal).money),rep:BASE_T[o.tier||'metro'].rep,base:{st:o.state,tier:o.tier||'metro',tr:(S.tracks[o.tier||'metro']||[]).includes(o.track)?o.track:S.tracks[o.tier||'metro'][0]},
    season:CONFIG.startSeason,week:1,names:{},horses:[],staff:{foreman:null,rider:null,vet:null,agent:null,travel:null},
    ledger:[],news:[],noms:[],done:{},prem:{},premP:{},stats:{w:0,s:0,prize:0,g1:0},careerStats:{w:0,s:0,prize:0,g1:0},honours:[],trophies:[],hof:[],seasonHist:[],slot:o.slot||1,
    ownerReqs:[],market:[],sale:null,card:[],awards:[],phase:'plan',weekLog:[]};
  G.sires=makeSires();G.rivals=makeRivals();addSmallStables();G.jockeys=makeJockeys();addApprentices();addJourneymen();real17();grp19Mark();G.nm2=1;
  // elite rivals (the stars you'll meet in stakes races)
  G.elite=[];
  for(const age of [2,2,3,3,4,5,6])for(let k=0;k<12;k++)G.elite.push(genElite(age));
  // starting horses: a couple of modest ones
  // two honest starters: a 3yo sprinter with upside, and a 4yo already holding its own in provincial benchmarks
  const sp=G.sires.filter(s=>s.stam<.4),st=G.sires.filter(s=>s.stam>=.4&&s.stam<.75);
  const a=genHorse({age:3,talent:68+rnd()*7,cond:55,loc:o.state,silks:o.silks,sire:sp.length?pick(sp):undefined,q:.6});
  const b=genHorse({age:4,talent:67+rnd()*5,cond:60,loc:o.state,silks:o.silks,sire:st.length?pick(st):undefined,q:.55});
  for(const h of [a,b])starterize(h);
  b.peak=Math.max(b.peak,4);b.rt=Math.round(clamp(abilityOf(b)-ri(2,5),58,68));b.form=String(ri(2,5))+'x'+ri(1,3)+'1'+ri(2,4);b.rec={s:8,w:2,p:2,t:1};b.known.tal=.35;b.known.es=.4;b.known.stam=.3;b.known.temper=.3;b.lastRun=-6;
  a.known.tal=.12;
  G.horses.push(a,b);
  genCard();refreshMarket();genOwnerReq(true);
  news(`${G.stable} opens its doors at ${G.base.tr} (${BASE_T[G.base.tier].nm.toLowerCase()}, ${o.state}). Two horses in work, ${moneyK(G.money)} in the bank.${(()=>{const rl=restFor(o.state,G.base.tier);return rl.length?` Restricted races open to you: ${rl.join(', ')}.`:'';})()}`);
  return G;
}
function genElite(age,st){
  st=st||pick(STATES);const rv=G.rivals.filter(r=>r.st===st).sort((a,b)=>b.str-a.str);const tr=rv[Math.min(rv.length-1,Math.floor(rnd()*rnd()*rv.length))];
  const base=age===2?96:age===3?102:108;
  const h=genHorse({age,talent:clamp(base+gauss()*7,88,130),elite:true,loc:st,trainer:tr.id,silks:randSilks(),cond:88});
  h.rt=age===2?ri(0,1)*ri(60,80):Math.round(clamp(abilityOf(h)-ri(0,6),70,124));
  h.form=Array.from({length:age===2?ri(0,3):5},()=>pick(h.rt?['1','1','2','3','4','5','x']:['2','3','4','5','x'])).join('').replace(/^x+/,'');
  const s=age===2?h.form.replace(/x/g,'').length:Math.max(h.form.replace(/x/g,'').length,eliteStartsFor(age)),fw=(h.form.match(/1/g)||[]).length;h.rec={s,w:h.rt?Math.max(fw,Math.round(s*.35)):0,p:Math.round(s*.2),t:Math.round(s*.12)};
  h.lastRun=nowAbs()-ri(2,8);h.known={};h.err={};eliteCycleInit(h);
  return h;
}

/* ---- going, card ---- */
const monthOfWk=wk=>(7+Math.floor((wk-1)*7/30.44))%12;
const wetOf=(st,wk)=>((CONFIG.wetMonths||{})[st]||[.22,.22,.22,.22,.22,.22,.22,.22,.22,.22,.22,.22])[monthOfWk(wk)];
// the track as nominations open: race-day rain (rainOf, raceDayWeather) makes up the rest of each state's wet share
function genGoing(wk,st){const m=wetOf(st,wk),w0=m*.78,r=rnd();
  if(r<w0*.2)return {going:'Heavy',goingN:ri(8,10)};if(r<w0)return {going:'Soft',goingN:ri(5,7)};if(r<w0+Math.max(.01,.09-m*.25))return {going:'Firm',goingN:ri(1,2)};return {going:'Good',goingN:ri(3,4)};}
const trackDir=(st,tr)=>CONFIG.trackDir[tr]||CONFIG.states[st].dir;
const bmCap=(cls,p)=>{const C=CONFIG.classes[cls];return C&&C.band&&C.band<115?Math.min(p,C.band):p;};
// a run's rating figure: the field's expected standard, plus or minus lengths against the average runner
const FIELD_OFF=3; // generated fields average this far below a race's standard (features 4)
function perfOf(r,behind,meanB,k,res){return r.par-(r.feature?4:FIELD_OFF)+DF().rival+(meanB-behind)*PERF_K+(k===0&&res.margins[1]?Math.min(3,res.margins[1]):0);}
let PERF_K=1.25;
function racePar(base,o,wk=G.week){let p=base;if(o.age===2)p-=18;else if(o.age===3)p-=wk<26?9:6;else if(o.age===4)p-=2;if(o.sex==='F')p-=3;return p;}
function genCardFor(season,wk){
  const races=[];let n=0;const prev=rndSrc;rndSrc=mulberry(hash(G.seed+':'+season+':'+wk));
  try{
  const metroM={};
  for(const st of STATES){const S=CONFIG.states[st],sc=CONFIG.meetScale[st]??1;
    for(const tier of ['country','provincial','metro']){const C=CONFIG.card[tier],used=[];
      for(const M of CONFIG.meets[tier]){
        const opts=S.tracks[tier].filter(t=>!used.includes(t)),tr0=pick(opts.length?opts:S.tracks[tier]),tr=meetTr19(st,tier,M.dow,wk,season,used)||tr0;used.push(tr);const gg=genGoing(wk,st);
        let slots=[...M.slots];const want=Math.max(5,Math.round(slots.length*sc));
        while(slots.length>want){const k=slots.findIndex((c,x)=>x>0&&c!=='MDN'&&chance(.5));slots.splice(k>0?k:slots.length-1,1);}
        metroM[st+':'+tier+':'+M.dow]={M,tr,gg,k:slots.length};
        const ds=slots.map((_,k)=>wpick(CONFIG.distBuckets[k%CONFIG.distBuckets.length]));
        for(let k=ds.length-1;k>0;k--){const x=Math.floor(rnd()*(k+1));[ds[k],ds[x]]=[ds[x],ds[k]];}
        slots.forEach((cls,k)=>{let age=null,d=ds[k];
          if(cls==='MDN'&&wk>=9&&chance(.4))age=2;if(age===2)d=Math.min(d,1400);if(cls==='MDN')d=Math.min(d,2000);
          const base=bmCap(cls,CONFIG.classes[cls].par+CONFIG.tierPar[tier]+S.strength-(M.mid?1:0));
          races.push({id:`${season}-${wk}-${n++}`,season,wk,dow:M.dow,st,tier,tr,mid:!!M.mid,nm:`${CONFIG.classes[cls].name}${age===2?' 2YO':''} ${d}m`,cls,d,...gg,dir:trackDir(st,tr),
            prize:Math.round(((CONFIG.prize[tier][cls]||30000)*(M.mid?.6:tier==='metro'?1:.82)*S.prizeMult*DF().prize)/500)*500,par:racePar(base,{age},wk),age,field:ri(C.field[0],C.field[1]),hcp:cls!=='MDN',order:M.dow*1000+{country:1,provincial:2,metro:3}[tier]*100+k});});
      }}
  }
  let fi=0,oi=0;
  for(const f of CONFIG.features.filter(f=>f.wk===wk&&(!f.from||season>=f.from))){const g0=genGoing(wk,f.st),same=races.find(x=>x.st===f.st&&x.tr===f.tr&&x.dow===(f.dow??6)),gg=same?{going:same.going,goingN:same.goingN}:g0; // one track rating per meeting
    races.push({id:`${season}-${wk}-f${fi++}`,season,wk,dow:f.dow??6,st:f.st,tier:f.tier||(f.cup?'country':'metro'),tr:f.tr,nm:f.nm,cls:f.c,d:f.d,...gg,dir:trackDir(f.st,f.tr),prize:f.p,par:racePar(CONFIG.classes[f.c].par+1+(f.pa||0),f,wk),cup:!!f.cup,qual:f.qual,maxRt:f.maxRt,maxStarts:f.maxStarts,
      age:f.age||null,minAge:f.minAge||null,maxAge:f.maxAge||null,sex:f.sex||null,wt:f.wt||null,field:f.field||ri(12,16),hcp:!!f.hcp,wfa:!!f.wfa,slot:f.slot||0,rest:f.rest||null,restSt:f.rest?(f.restSt||'NSW'):null,conso:f.conso||null,intl:f.intl||0,saleGrad:f.saleGrad||null,night:!!f.night,feature:true,order:(f.dow??6)*1000+400+fi});}
  for(const f of CONFIG.overseas.filter(f=>f.wk===wk)){const rg=CONFIG.regions[f.rg],gg=f.going?{going:f.going,goingN:f.going==='Firm'?2:f.going==='Soft'?6:4}:genGoing(wk);
    races.push({id:`${season}-${wk}-o${oi++}`,season,wk,dow:f.dow??6,st:'OS:'+f.rg,tier:'metro',tr:f.tr,nm:f.nm,cls:f.c||'G1',d:f.d,...gg,dir:f.dir,prize:Math.round(f.p*CONFIG.currencies[f.cur]),local:{cur:f.cur,p:f.p},
      par:racePar(CONFIG.classes[f.c||'G1'].par+rg.strength,f,wk),age:f.age||null,minAge:f.minAge||null,sex:f.sex||null,round:!!f.round,dirt:!!f.dirt,night:!!f.night,field:f.field||ri(12,16),wfa:!f.hcp,hcp:!!f.hcp,saleGrad:f.saleGrad||null,feature:true,overseas:true,order:9000+(f.dow??6)*100+oi});}
  rndSrc=mulberry(hash(G.seed+':hi:'+season+':'+wk));let hi=0;
  STATES.forEach((st,si)=>{const plan=CONFIG.hiBM[st];if(!plan)return;const S=CONFIG.states[st];
    for(const dow of Object.keys(plan)){const m=metroM[st+':metro:'+dow];if(!m)continue;const {M,tr,gg}=m;
      plan[dow].map(rot=>rot[(wk+si)%rot.length]).filter(Boolean).forEach((cls,i)=>{const d=wpick(CONFIG.hiDist),C=CONFIG.classes[cls];
        races.push({id:`${season}-${wk}-h${hi++}`,season,wk,dow:M.dow,st,tier:'metro',tr,mid:!!M.mid,nm:`${C.name} ${d}m`,cls,d,...gg,dir:trackDir(st,tr),
          prize:Math.round((CONFIG.prize.metro[cls]*(M.mid?.6:1)*S.prizeMult*DF().prize)/500)*500,par:racePar(bmCap(cls,C.par+CONFIG.tierPar.metro+S.strength-(M.mid?1:0)),{},wk),age:null,
          field:ri(CONFIG.card.metro.field[0],CONFIG.card.metro.field[1]),hcp:true,order:M.dow*1000+300+m.k+i});});}});
  for(const [tier,pre] of [['provincial','p'],['country','k']]){rndSrc=mulberry(hash(G.seed+':'+pre+':'+season+':'+wk));let xi=0;
    STATES.forEach((st,si)=>{const plan=(CONFIG.extraBM[tier]||{})[st];if(!plan)return;const S=CONFIG.states[st];
      for(const dow of Object.keys(plan)){const m=metroM[st+':'+tier+':'+dow];if(!m)continue;const {M,tr,gg}=m;
        plan[dow].map(rot=>rot[(wk+si)%rot.length]).filter(Boolean).forEach((cls,i)=>{const d=wpick(CONFIG.distBuckets[(i+wk)%CONFIG.distBuckets.length]),C=CONFIG.classes[cls];
          races.push({id:`${season}-${wk}-${pre}${xi++}`,season,wk,dow:M.dow,st,tier,tr,mid:false,nm:`${C.name} ${d}m`,cls,d,...gg,dir:trackDir(st,tr),
            prize:Math.round(((CONFIG.prize[tier][cls]||30000)*.82*S.prizeMult*DF().prize)/500)*500,par:racePar(bmCap(cls,C.par+CONFIG.tierPar[tier]+S.strength),{},wk),age:null,
            field:ri(CONFIG.card[tier].field[0],CONFIG.card[tier].field[1]),hcp:true,order:M.dow*1000+{country:1,provincial:2}[tier]*100+m.k+i});});}});}
  rndSrc=mulberry(hash(G.seed+':m:'+season+':'+wk));let mi=0;
  for(const [tier,plans] of Object.entries(CONFIG.midBM||{}))STATES.forEach((st,si)=>{const plan=plans[st];if(!plan)return;const S=CONFIG.states[st];
    for(const dow of Object.keys(plan)){const m=metroM[st+':'+tier+':'+dow];if(!m)continue;const {M,tr,gg}=m;
      plan[dow].map(rot=>rot[(wk+si)%rot.length]).filter(Boolean).forEach((cls,i)=>{let d=wpick(CONFIG.midDist);const C=CONFIG.classes[cls];
        for(let t=0;t<8&&races.some(x=>x.st===st&&x.tier===tier&&x.dow===M.dow&&x.cls===cls&&x.d===d);t++)d=wpick(CONFIG.midDist); // no repeat of a race already on that card
        races.push({id:`${season}-${wk}-m${mi++}`,season,wk,dow:M.dow,st,tier,tr,mid:!!M.mid,nm:`${C.name} ${d}m`,cls,d,...gg,dir:trackDir(st,tr),
          prize:Math.round(((CONFIG.prize[tier][cls]||50000)*(tier==='metro'?(M.mid?.6:1):.82)*S.prizeMult*DF().prize)/500)*500,par:racePar(bmCap(cls,C.par+CONFIG.tierPar[tier]+S.strength-(M.mid?1:0)),{},wk),age:null,
          field:ri(CONFIG.card[tier].field[0],CONFIG.card[tier].field[1]),hcp:true,order:M.dow*1000+{provincial:2,metro:3}[tier]*100+m.k+20+i});});}});
  restCard(season,wk,races,metroM);restCardAll(season,wk,races,metroM);hkCard(season,wk,races);
  rndSrc=mulberry(hash(G.seed+':n:'+season+':'+wk));let ni=0;
  if(wk>=CONFIG.nightWeeks[0]&&wk<=CONFIG.nightWeeks[1])for(const N of CONFIG.night||[]){const S=CONFIG.states[N.st],C=CONFIG.card.metro,g0=genGoing(wk,N.st),fx=races.find(x=>x.st===N.st&&x.tr===N.tr&&x.dow===N.dow),gg=fx?{going:fx.going,goingN:fx.goingN}:g0;
    const slots=[...N.slots];if(wk%4===0)slots.push('OPEN');
    slots.forEach((cls,k)=>{const d=cls==='MDN'?Math.min(1600,wpick(N.dist)):wpick(N.dist),K=CONFIG.classes[cls];
      races.push({id:`${season}-${wk}-n${ni++}`,season,wk,dow:N.dow,st:N.st,tier:'metro',tr:N.tr,night:true,nm:`${K.name} ${d}m`,cls,d,...gg,dir:trackDir(N.st,N.tr),
        prize:Math.round(((CONFIG.prize.metro[cls]||(cls==='L'?160000:60000))*.75*S.prizeMult*DF().prize)/500)*500,par:racePar(bmCap(cls,K.par+CONFIG.tierPar.metro+S.strength-1),{},wk),age:null,
        field:ri(C.field[0],C.field[1]),hcp:cls!=='MDN',order:N.dow*1000+380+k});});}
  rndSrc=mulberry(hash(G.seed+':q:'+season+':'+wk));let qi=0;
  STATES.forEach((st,si)=>{const S=CONFIG.states[st];
    for(const [tier,plan] of Object.entries(CONFIG.classRaces)){if(tier==='metro'&&!CONFIG.classMetro.includes(st))continue;
      for(const dow of Object.keys(plan)){const m=metroM[st+':'+tier+':'+dow];if(!m)continue;const {M,tr,gg}=m;
        plan[dow].map(rot=>rot[(wk+si)%rot.length]).filter(Boolean).forEach((cls,i)=>{const d=wpick(CONFIG.distBuckets[(i*3+wk+si)%CONFIG.distBuckets.length]),C=CONFIG.classes[cls];
          races.push({id:`${season}-${wk}-q${qi++}`,season,wk,dow:M.dow,st,tier,tr,mid:!!M.mid,nm:`${C.name} ${d}m`,cls,d,...gg,dir:trackDir(st,tr),
            prize:Math.round(((tier==='metro'?75000:(CONFIG.prize[tier][cls]||30000))*S.prizeMult*DF().prize)/500)*500,par:racePar(C.par+CONFIG.tierPar[tier]+S.strength-(M.mid?1:0),{},wk),age:null,
            field:ri(CONFIG.card[tier].field[0],CONFIG.card[tier].field[1]),hcp:true,order:M.dow*1000+{country:1,provincial:2,metro:3}[tier]*100+m.k+5+i});});}}});
  rndSrc=mulberry(hash(G.seed+':cup:'+season+':'+wk));let ci=0;
  for(const cr of races.filter(r=>r.cup&&r.wk===wk&&r.season===season)){const S=CONFIG.states[cr.st];
    CONFIG.cupSupport.forEach((cls,k)=>{const C=CONFIG.classes[cls];let d=wpick(CONFIG.distBuckets[(k*2+wk)%CONFIG.distBuckets.length]);if(cls==='MDN')d=Math.min(d,2000);
      races.push({id:`${season}-${wk}-c${ci++}`,season,wk,dow:cr.dow,st:cr.st,tier:'country',tr:cr.tr,mid:false,nm:`${C.name} ${d}m`,cls,d,going:cr.going,goingN:cr.goingN,dir:cr.dir,
        prize:Math.round(((CONFIG.prize.country[cls]||30000)*1.3*S.prizeMult*DF().prize)/500)*500,par:racePar(bmCap(cls,C.par+CONFIG.tierPar.country+S.strength),{},wk),age:null,
        field:ri(CONFIG.card.country.field[0],CONFIG.card.country.field[1]),hcp:cls!=='MDN',order:cr.order-.9+k*.1});});}
  featureSupport(season,wk,races);
  trim19(races);
  }finally{rndSrc=prev;}
  return races.sort((a,b)=>a.order-b.order);
}
function addHiBM(){if(!G.card)return; // a saved week gets the races added since it was generated: higher and extra benchmarks, cups and their support cards
  const fresh=genCardFor(G.season,G.week),pre=id=>(/-(h|p|k|c|q|m|n)\d+$/.exec(id)||[])[1],has=new Set(G.card.map(r=>pre(r.id)).filter(Boolean)),ids=new Set(G.card.map(r=>r.id));
  const add=fresh.filter(r=>{const p=pre(r.id);if(p)return !has.has(p)&&!ids.has(r.id);return !!r.cup&&!ids.has(r.id)&&!G.card.some(x=>x.nm===r.nm);});
  if(!add.length)return;G.card.push(...add);G.card.sort((a,b)=>a.order-b.order);}
function genCard(){G.card=genCardFor(G.season,G.week);G.noms=[];G.done={};
  if(G.jdecl)for(const k of Object.keys(G.jdecl)){const m=/^(\d+)-(\d+)-/.exec(k);if(!m||absWeek(+m[1],+m[2])<nowAbs())delete G.jdecl[k];}
  autoEnterTargets();tripEntries();slotPickEntries();slotDealEntries();slotTrim();}
/* future weeks, for targeting: abs week -> card (not saved: regenerated from the seed) */
const CARDS={};
function cardAt(a){if(a===nowAbs())return G.card;const season=CONFIG.startSeason+Math.floor((a-1)/52),wk=(a-1)%52+1;const key=G.seed+':'+a;return CARDS[key]||(CARDS[key]=genCardFor(season,wk));}
const weekOfAbs=a=>({season:CONFIG.startSeason+Math.floor((a-1)/52),wk:(a-1)%52+1});
const raceById=id=>G.card.find(r=>r.id===id);
function findTargetRace(t,card){card=card||cardAt(absWeek(t.season,t.wk));return card.find(r=>r.id===(t.rid||t.id)&&r.nm===t.nm)||card.find(r=>r.nm===t.nm&&r.tr===t.tr&&r.d===t.d)||null;}
function remapTargets(){for(const h of G.horses||[]){if(h.trainer!=='me')continue;
  if(h.target&&absWeek(h.target.season,h.target.wk)>nowAbs()){const r=findTargetRace(h.target);if(r)h.target.rid=r.id;}
  if(h.campaign)for(const st of h.campaign.steps){if(st.a<=nowAbs())continue;const r=findTargetRace({...st,season:st.season,wk:st.wk});if(r)st.rid=r.id;}}}

/* ---- eligibility ---- */
function canRaceNow(h){return h.trainer==='me'&&['training'].includes(h.status)&&!h.injury&&h.cond>=35&&!G.noms.some(n=>n.hid===h.id);}
function eligible(h,r){
  if(h.trainer!=='me')return 'Not in your stable';
  if(h.injury)return 'Injured';
  if(h.status!=='training')return h.status==='spelling'?'Spelling':h.status==='breaking'?'Being broken in':h.status==='overseas'?'Overseas':h.status==='quarantine'?'In quarantine':'Unavailable';
  if(h.cond<35)return 'Not fit enough yet';
  if(G.noms.some(n=>n.hid===h.id&&n.rid!==r.id))return 'Already entered this week';
  if(r.hkDom)return hkWhy(h,r);
  if(G.hk&&!r.overseas)return 'You train in Hong Kong now';
  if(G.brd&&h.owner!==brdOf(G.brd.k).nm)return 'Under contract: only '+brdOf(G.brd.k).nm+' horses race';
  if(r.overseas){const rg=regionOf(h.loc);if(G.hk&&rg==='HK'&&r.st==='OS:HK')return hkWhy(h,{...r,cls:'G1'});if(!h.trip||h.trip.race!==r.nm||rg!==r.st.slice(3))return 'Book the trip in Travel first';return null;}
  if(regionOf(h.loc))return 'Overseas';
  {const as=ageSexWhy(h,r);if(as)return as;}
  if(!r.age&&h.age<3&&!['MDN','BM50','BM55','BM58','BM64'].includes(r.cls)&&!r.feature)return 'Too young';
  if(!r.age&&h.age===2&&(r.wfa||r.hcp)&&r.feature&&G.week<26)return 'Too young';
  {const rw=restWhy(r);if(rw)return rw;}
  const C=CONFIG.classes[r.cls];
  if(r.cls==='MDN'){if(h.rt>0||h.rec.w>0)return 'Maidens only';}
  else if(C.band){if(h.rt===0)return 'Needs a maiden win first';if(h.rt>C.band)return `Rated ${h.rt}: too high for this grade`;}
  else if(C.maxW){if(!h.rec.w&&!h.rt)return 'Needs a maiden win first';if(h.rec.w>C.maxW)return `${h.rec.w} wins: ${C.name} is for horses with ${C.maxW} win${C.maxW>1?'s':''} or fewer`;}
  else if(r.qual){if(!h.rec.s)return 'Needs a start first';}
  else if(r.slot){}
  else{const yng=r.age===2||(r.maxAge===3&&h.age===2),need=yng?0:r.age===3||r.maxAge===3?C.minRt-14:C.minRt;if(yng){if(!h.rec.s)return 'Needs a start first';}else if(h.rt<need)return `Needs a rating of ${need}+ (has ${h.rt})`;}
  const cw=champWhy(h,r);if(cw)return cw;
  const bw=bleedWhy(h);if(bw)return bw;
  if(r.saleGrad&&h.saleGrad!==r.saleGrad)return `${saleName(r.saleGrad)} graduates only`;
  if(r.slot&&!slotDealFor(h,r)){const sw=slotWhy(r);if(sw)return sw;const pk=slotPickOf(r);if(pk&&pk.id!==h.id)return `Your slot is kept for ${pk.name}: change your slot runner in More, then Slot races`;const o=G.noms.find(n=>n.rid===r.id&&n.hid!==h.id&&!slotDealFor({id:n.hid},r)),oh=o&&G.horses.find(x=>x.id===o.hid);if(o)return `Your one slot is taken by ${oh?oh.name:'another runner'}: withdraw that runner first to swap`;}
  return null;
}
const TRIPC={};
function tripInfo(from,to){const k=from+'>'+to;return TRIPC[k]||(TRIPC[k]=tripInfo0(from,to));}   // the same answer every time for a pair, and it's asked thousands of times a render
function tripInfo0(from,to){
  if(from===to)return {cost:0,days:0,mode:'Already there'};
  const T=CONFIG.travel;
  const road=(a,b)=>{const km=T.km[a+'-'+b]||T.km[b+'-'+a];return {cost:T.base+km*T.perKm,days:Math.ceil(km/T.kmPerDay),km};};
  if(from==='WA'||to==='WA')return {cost:T.fly.cost,days:T.fly.days,mode:'Flight'};
  if(from==='TAS'||to==='TAS'){const o=from==='TAS'?to:from,leg=o==='VIC'?{cost:0,days:0}:road(o,'VIC');return {cost:Math.round(leg.cost+T.ferry.cost),days:leg.days+T.ferry.days,mode:o==='VIC'?'Ferry':'Float + ferry'};}
  const r=road(from,to);return {cost:Math.round(r.cost),days:r.days,mode:`Float, ${r.km.toLocaleString()} km`};
}
const travelFatigue=(h,days)=>days*CONFIG.travel.fatiguePerDay*(1.6-h.travel)*(1-.5*staffSkill('travel'));
const myStables=()=>[G.home,...G.sats];

/* ---- jockeys ---- */
function jockeysFor(r){
  let list=r.overseas?[...(G.jockeys[r.st]||[])]:jockeyPool(r);const rj=retained();
  if(rj&&!r.overseas){list=list.filter(j=>j!==rj);list.unshift(rj);}
  return list.map(j=>{let why=null;if(j.out){return {...j,why:`${j.out.k==='sus'?'Suspended':'Injured'}: ${j.out.w} more week${j.out.w>1?'s':''}`};}const need=j.skill>=.88?perkLv('j5'):j.skill>=.8?perkLv('j4'):0;if(level()<need)why=`Rides for level ${need}+ trainers`;
    else if(engagedElsewhere(j,r))why='Booked for another stable in this race';return {...j,why};});
}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function bestJockey(r){const js=jockeysFor(r).filter(j=>!j.why);return js[0]||(G.jockeys[r.st]||G.jockeys[G.home])[9];}

/* ---- fields ---- */
// early speed → where it settles: a curve tuned so a typical field has one or two leaders, a few on the pace, a midfield group and some backmarkers
const ES_G=[[0,1],[.42,.519],[.58,.232],[.72,.021],[1,0]],ES_CUT={L:.72,P:.58,M:.42};
function esG(es){es=clamp(es);for(let k=1;k<ES_G.length;k++){const [x1,y1]=ES_G[k],[x0,y0]=ES_G[k-1];if(es<=x1)return y0+(y1-y0)*(es-x0)/(x1-x0);}return 0;}
function settleAvg(h,n,b){return clamp(1+esG(h.es)*(n-1)*.95+(b-1)/Math.max(1,n)*1.4+((hash(h.id+G.week)%100)/100-.5)*1.2,1,n);}
function weightFor(h,r){
  const fem=['F','M'].includes(h.sex);
  if(r.cls==='MDN')return (r.age===2?56.5:58.5)-(fem?2:0);
  const C=CONFIG.classes[r.cls];
  if(r.wt&&!r.cup&&r.feature)return wt19(h,r);
  if(C.band)return clamp(Math.round((61-(C.band-h.rt)*.5)*2)/2,54,61);
  if(r.cup)return clamp(Math.round((59-(r.par+6-h.rt)*.5)*2)/2,53,60);
  if(C.maxW)return clamp(Math.round((60-(r.par+6-h.rt)*.5)*2)/2,54,60);
  if(r.hcp)return clamp(Math.round((58.5-(118-h.rt)*.5)*2)/2,50,58.5);
  if(r.age===2)return fem?54.5:56.5;if(r.age===3)return fem?54.5:56.5;
  return (h.age===3?55:59)-(fem?2:0);
}
function genRival(r,rv){
  const st=r.st,par=r.par;
  let ab=par-FIELD_OFF+DF().rival+gauss()*6.5;if(r.feature)ab=par-4+DF().rival+gauss()*5;
  const C=CONFIG.classes[r.cls];
  const age=rivalAge19(r);
  const peak=pick([3,4,4,5]),curve=ageCurve(age+(G.week-1)/52,peak);
  const h=genHorse({age,talent:ab/curve,loc:st,trainer:rv.id,silks:rv.silks,cond:ri(70,98),sex:rivalSex19(r,age),temp:true});
  h.peak=peak;h.temp=true;if(String(st).startsWith('OS:')&&INTL_NAMES[st.slice(3)])h.name=tempIntlName(st.slice(3));
  if(r.cls==='MDN'){h.rt=0;}else if(C.maxW){h.rt=clamp(Math.round(ab+gauss()*3),45,r.par+10);}else if(C.band){h.rt=clamp(Math.round(ab+gauss()*3),C.band-16,C.band);}else h.rt=Math.round(clamp(ab+gauss()*4,60,125));
  const rel=(ab-par)/8,runs=r.cls==='MDN'&&age===2?ri(0,2):age===2?ri(1,4):5;
  h.form=Array.from({length:runs},()=>{const p=Math.round(clamp(4.5-rel*2+gauss()*2.6,r.cls==='MDN'?2:1,10));return p>=10?'0':String(p);}).join('');
  if(chance(.15)&&h.form.length)h.form=h.form.slice(0,-1)+'x';
  const s=Math.max(runs,r.cls==='MDN'?runs+ri(0,4):rivalStarts(age));h.rec={s,w:r.cls==='MDN'?0:C.maxW?ri(1,C.maxW):ri(1,Math.max(1,Math.round(s*.25))),p:ri(0,3),t:ri(0,3)};
  const bk=distBucket(r.d);h.recD[bk]={s:ri(0,4),w:0,p:0,t:0};h.recD[bk].w=Math.min(h.recD[bk].s,ri(0,1));
  h.bestDist=clamp(Math.round((r.d+gauss()*250)/100)*100,1000,3200);h.stam=clamp((h.bestDist-1000)/2000);
  h.lastRun=nowAbs()-ri(1,8);h.known={};h.err={};
  return h;
}
function intlRaider(r){
  const rg=pick(['IRE','UK','FR','JP']),rv=pick(G.rivals.filter(x=>x.st==='OS:'+rg));
  const h=genRival({...r,par:r.par+2,st:'OS:'+rg},rv);h.flag=rg;h.bestDist=clamp(r.d+ri(-200,200),1600,3200);h.rt=Math.max(h.rt,98);return h;
}
const distBucket=D=>D<=1100?'≤1100m':D<=1300?'1200m':D<=1500?'1400m':D<=1800?'1600m':D<=2200?'2000m':'2400m+';
function buildField(r,mine,preset){
  const size=Math.max(mine.length+2,r.field);
  const out=preset?[]:mine.map(m=>({h:G.horses.find(x=>x.id===m.hid),mine:true,jid:m.jid,tac:m.tac}));
  if(preset)for(const p of preset){if(p.t==='m'){const m=mine.find(x=>x.hid===p.id),h=m&&G.horses.find(x=>x.id===p.id);if(h)out.push({h,mine:true,jid:m.jid,tac:m.tac,b:p.b});}
    else{const h=p.t==='e'?(G.elite||[]).find(x=>x.id===p.id):p.h;if(h)out.push({h,b:p.b});}}
  else{
  // stars first in stakes races (a consolation race takes the best of those not in the main event)
  const excl=r.conso?consoExcl(r):null;
  if(['L','G3','G2','G1'].includes(r.cls)&&!r.cup){
    const el=G.elite.filter(h=>{if(h.injury||eliteResting(h)||eliteTooGood(h,r))return false;if(ageSexWhy(h,r))return false;if(!r.age&&!r.maxAge&&h.age<3)return false;
      if(r.overseas)return false;if(Math.abs(h.bestDist-r.d)>(r.cls==='G1'?500:400))return false;if(excl&&excl.has(h.id))return false;return true;})
      .map(h=>({h,s:abilityOf(h)+rnd()*6-(regionOf(h.loc)?99:0)+(h.loc===r.st?2:0)})).sort((a,b)=>b.s-a.s);
    const take=Math.min(el.length,Math.round((size-out.length)*(r.conso?.85:r.cls==='G1'?.7:r.cls==='G2'?.5:.35)));
    el.slice(0,take).forEach(x=>out.push({h:x.h}));
  }
  if(r.overseas&&!r.hkDom)for(const h of intlFor(r,out,Math.min(5,size-out.length-3)))out.push({h});   // the world's best turn up for the big races abroad
  {const st=r.intl?intlFor(r,out,r.intl):[];for(let k=0;k<(r.intl||0)&&out.length<size;k++)out.push({h:st[k]||intlRaider(r)});}
  let rv=G.rivals.filter(x=>x.st===r.st);if(r.rest){const sm=rv.filter(x=>x.small);if(sm.length)rv=sm;}
  while(out.length<size){const t=wpick(rv.map(x=>[x,rivalW(x)]));out.push({h:genRival(r,t)});}
  }
  if(r.slot){const s=slotOf(r);if(s&&s.lease){const c=out.filter(e=>!e.mine&&e.h.elite).sort((a,b)=>abilityOf(b.h)-abilityOf(a.h))[0]||out.find(e=>!e.mine);if(c){c.lease=true;c.flag='Your slot';}}}
  {const seen=new Set();for(const e of out){if(seen.has(e.h.name)&&e.h.temp){for(let k=0;k<20&&seen.has(e.h.name);k++)e.h.name=horseName(true);}seen.add(e.h.name);}} // no two runners alike in one field
  // barriers, numbers, weights, jockeys
  const n=out.length,bars=[...Array(n).keys()].map(i=>i+1).sort(()=>rnd()-.5);
  out.forEach((e,i)=>{if(!preset||e.b==null)e.b=bars[i];e.wt=weightFor(e.h,r);});
  out.sort((a,b)=>b.wt-a.wt||rnd()-.5);out.forEach((e,i)=>e.n=i+1);
  const js=(r.overseas?[...(G.jockeys[r.st]||[])]:jockeyPool(r)).filter(j=>j.skill<.62||j.claim||engagedElsewhere(j,r)),used=new Set(out.filter(e=>e.mine&&e.jid).map(e=>e.jid));
  const byAb=[...out].filter(e=>!e.mine).sort((a,b)=>abilityOf(b.h)-abilityOf(a.h));
  byAb.forEach(e=>{const j=js.find(j=>!used.has(j.id)&&!j.out)||js[js.length-1];if(j){used.add(j.id);e.jid=j.id;}});
  out.forEach(e=>{e.wt0=e.wt;e.j=e.mine&&!e.jid?{id:null,name:'Jockey to be booked',skill:.6}:jockeyById(e.jid)||{name:'Apprentice',skill:.4};if(e.j.claim&&!['L','G3','G2','G1'].includes(r.cls))e.wt=Math.max(50,e.wt-e.j.claim);if(e.mine&&e.j.id){const ov=+(mwOf(e.j)-e.wt).toFixed(1);if(ov>0){e.over=Math.min(1.5,ov);e.wt+=e.over;}}
    e.trName=e.h.trainer==='me'?G.trainer:(G.rivals.find(x=>x.id===e.h.trainer)||{name:'Unknown'}).name;
    e.trep=e.h.trainer==='me'?G.rep/100:(G.rivals.find(x=>x.id===e.h.trainer)||{str:.5}).str;});
  return out;
}
function suitScore(h,r){
  const D=r.d,tol=380+h.stam*350,diff=D-h.bestDist,dist=clamp(1-Math.abs(diff)/(diff>0?tol:tol*1.4));
  const gi=GOINGS.indexOf(r.going),gf=gi<0?h.going[1]*.92:h.going[gi];
  const df=h.dir==='any'?.65:(h.dir==='cw')===(r.dir==='clockwise')?.9:.4;
  const pref=(dist+gf+df)/3;
  const rc=(recScore(h.recD[distBucket(D)],.5)+recScore(h.recT[r.tr],.5)+recScore(h.recG[r.going],.5))/3;
  return {s:.6*pref+.4*rc,dist,gf,df};
}
function daysSince(h){return h.lastRun==null?70:(nowAbs()-h.lastRun)*7;}
function fitScore(h){const d=daysSince(h),m=d<7?.78:d<14?.9:1;return clamp(h.cond/100*m-h.fatigue*.5-Math.max(0,(h.load||0)-70)/250);}
function fieldInput(r,field){
  const n=field.length,wts=field.map(e=>e.wt),wMax=Math.max(...wts),wMin=Math.min(...wts),maxBar=Math.max(n,...field.map(e=>e.b));
  return field.map(e=>{const h=e.h,su=suitScore(h,r);e.su=su;const avg=settleAvg(h,n,e.b);e.nat=styleOf(avg);
    const f={form:formFor(h,r),cls:clamp(.5+(abilityOf(h)-r.par)/20+(h.tof-.5)*.5-Math.max(0,h.temper-.55)*.3+(e.mine?(h.confi||0)*.06:0)),suit:su.s,wt:weightFactor(e.wt,wMax,wMin),bar:barrierFactor(e.b,maxBar,r.d),
      fit:clamp(fitScore(h)-gearPenalty(h)),conn:clamp(.3+.35*e.j.skill+.35*e.trep+connBonus(e)+Math.min(.1,traitFits(e.j,h,r,e).length*.06)),mkt:.5};
    const tac=e.mine&&e.tac&&e.tac!=='auto'?e.tac:null;let pen=0;
    if(tac&&tac!==e.nat){const s=SR[tac]-SR[e.nat];pen=s<0?.03*-s*(1.4-h.es):.015*s*(.6+h.temper);}
    f.cls=clamp(f.cls+prepAdj(h)+biasAdj(r,e,tac||e.nat)+layoutAdj(r,e,tac||e.nat,maxBar));
    return {f,avg,b:e.b,st:tac,pen,k:h.tof};});
}
function priceOf(win){const p=Math.max(1.3,100/(Math.max(.3,win)*1.17));const ladder=[1.3,1.4,1.5,1.6,1.7,1.8,1.9,2,2.2,2.4,2.6,2.8,3,3.3,3.5,3.8,4,4.4,4.8,5,5.5,6,6.5,7,7.5,8,9,10,11,12,13,15,17,19,21,26,31,34,41,51,61,71,81,101,151,201];
  return ladder.reduce((a,b)=>Math.abs(b-p)<Math.abs(a-p)?b:a);}
function analyseRace(r,field){
  const an=analyse(fieldInput(r,field),GAMEW,{sims:1000,seed:hash(r.id)});
  an.rows.forEach((row,i)=>{field[i].row=row;field[i].odds=priceOf(row.win*(1+gaussOf(mulberry(hash(r.id+':mkt:'+field[i].h.id)))*.06));});   // steady: no new wobble every time it's opened
  return an;
}
/* Furlong tips: the race model's reasons, from game data */
function phrases(r,an,e){
  const row=e.row,h=e.h,sc=an.scenario,out=[],gs=r.going==='Synthetic'?'synthetic':`${r.going.toLowerCase()} track`;
  const add=(k,txt)=>{if(txt)out.push({txt,v:(row.f[k]-an.avgF[k])*(+GAMEW[k]||0)+(k==='pace'?.4:0)});};
  add('pace',{L:`Draws to lead${e.b<=5?' from barrier '+e.b:''}, hard to run down on a ${gs}`,P:sc==='Soft'?'Gets the perfect sit on the speed in a soft-run race':'Gets the ideal sit just off the speed',M:sc==='Hot'?'Sits midfield while the leaders take each other on':'Settles midfield with cover',B:sc==='Hot'?'The hot pace up front sets it up to swoop late':'Gets back and will need luck in the straight'}[row.st]);
  const runs=formRuns(h.form).runs,wl=runs.filter(p=>p===1).length;
  add('form',wl>=2?`${wl} wins from its last ${runs.length} starts`:runs[0]===1?'Won last start':runs[0]>0&&runs[0]<=3?`Placed last start (${ordN(runs[0]-1)})`:'');
  add('cls',row.f.cls>.6?'Looks above this grade on ability':'');
  add('suit',e.su.dist>.85?`Right at home over ${r.d}m`:e.su.gf>.85&&r.going!=='Good'?`Loves the ${r.going.toLowerCase()} ground`:'');
  {const L=layoutOf(r),st=e.nat;if(L.pace>.35&&(st==='L'||st==='P'))out.push({txt:`Its on-pace style suits the ${L.run}m straight`,v:.35});else if(L.pace<-.2&&st==='B')out.push({txt:`The long straight gives it time to come`,v:.3});}
  add('wt',`Well weighted with ${e.wt}kg`);add('bar',e.b<=4?`Good draw in barrier ${e.b}`:'');
  add('fit',daysSince(h)>70&&h.cond>80?'Fresh and ready first-up':daysSince(h)>=10&&daysSince(h)<=35?`Fit and ready, ${daysSince(h)} days between runs`:'');
  add('conn',e.j.skill>=.85?`${e.j.name} takes the ride`:'');
  return out.sort((a,b)=>b.v-a.v);
}
function tipsFor(r,an,field){
  const o=an.pred,top=field[o[0]],next=field[o[1]],rest=o.slice(2).map(i=>field[i]);
  let rough=rest.filter(e=>e.odds>=8&&e.row.win>=2).sort((a,b)=>b.row.win*b.odds-a.row.win*a.odds)[0]||rest[1]||rest[0];
  const why=e=>{const p=phrases(r,an,e);return [p[0]&&p[0].txt,p[1]&&p[1].txt].filter(Boolean).join('. ')+'.';};
  return [['Top selection',top,why(top)],['Next best',next,why(next)],rough?['Value roughie',rough,why(rough)]:null].filter(Boolean);
}

/* ---- results ---- */
function applyResult(r,field,res){
  const n=field.length,lines=[];
  res.wName=field[res.order[0]].h.name;res.wMine=!!field[res.order[0]].mine;timeRace(r,res);slotSettle(r,field,res);
  const cum=[];let c=0;res.order.forEach((i,k)=>{if(k>0)c+=res.margins[k];cum[i]=c;});
  const meanB=cum.reduce((a,b)=>a+b,0)/Math.max(1,cum.length);
  res.order.forEach((idx,k)=>{
    const e=field[idx],h=e.h,prize=k<CONFIG.prizeSplit.length?Math.round(r.prize*CONFIG.prizeSplit[k]):0;
    // records & rating
    const add=(o,key)=>{const x=o[key]||(o[key]={s:0,w:0,p:0,t:0});x.s++;if(k===0)x.w++;else if(k===1)x.p++;else if(k===2)x.t++;};
    if(e.mine){e.confBefore=confOf(h);e.kn0={...h.known};e.rt0=h.rt;h.jr=h.jr||{};h.jr[e.j.id]=(h.jr[e.j.id]||0)+1;if(e.j.id)bumpRel(e.j.id,k===0);if(isRetained(e.j)){G.retainer.rides++;if(k===0)G.retainer.wins++;}}
    carnRecord(r,e,k,prize);if(e.mine){statRecord(r,e,k,prize);hypeCheck(h,k);champResult(r,e,k);wishResult(r,e,k);h.load=Math.min(150,(h.load||0)+raceLoad(h,r));}
    const R={s:0,w:0,p:0,t:0};h.rec.s++;if(k===0)h.rec.w++;else if(k===1)h.rec.p++;else if(k===2)h.rec.t++;
    add(h.recD,distBucket(r.d));add(h.recT,r.tr);add(h.recG,r.going);if(h.elite)eliteRan(h);if(h.intl&&!e.mine)intlRan(h,r);
    const spelled=isFirstUp(h);h.xPending=false;
    if(!h.elite&&!h.temp){h.prep=spelled?1:(h.prep||0)+1;add(h.recU||(h.recU={}),String(Math.min(4,h.prep)));add(h.recC||(h.recC={}),r.cls);}
    h.form=(h.form+(spelled&&h.form?'x':'')+(k>=9?'0':String(k+1))).slice(-10);
    const behind=cum[idx],perf=perfOf(r,behind,meanB,k,res);
    if(e.mine)liftRace(h,r,k,behind,abilityOf(h));
    wrRecord(r,e,k,perf);
    if(h.rt===0){if(k===0)h.rt=Math.round(clamp(perf,45,118));}
    else{let nr=h.rt+(perf-h.rt)*(k===0?.38:k<3?.3:.25);if(k===0)nr=Math.max(h.rt+2,nr);nr=clamp(nr,h.rt-3,h.rt+(k===0?8:3));h.rt=clamp(Math.round(nr),40,128);}
    if(e.mine){(h.rtHist=h.rtHist||[]).push({s:G.season,w:G.week,rt:h.rt,pos:k+1});h.rtHist=h.rtHist.slice(-40);}
    h.earn+=prize;h.lastRun=nowAbs();h.fatigue=clamp(h.fatigue+.3+r.d/10000);
    if(k===0){h.wins[r.cls]=(h.wins[r.cls]||0)+1;penAdd(h,r);if(e.mine)famousUnlock(r);}
    if(['L','G3','G2','G1'].includes(r.cls)&&k===0){const s=sireOf(h);if(s.sw!=null)s.sw++;}
    if(e.mine||h.elite)famNote(h,k,r);
    if(!h.elite)h.hist.unshift({s:G.season,w:G.week,nm:r.nm,tr:r.tr,d:r.d,cls:r.cls,pos:k+1,n,pf:Math.round(perf),mg:k?res.margins.slice(1,k+1).reduce((a,b)=>a+b,0):(res.margins[1]||0),prize,going:r.going});h.hist=h.hist.slice(0,h.elite?8:24);
    if(!h.elite&&h.hist[0])Object.assign(h.hist[0],{tm:k===0?res.time:null,l6:res.sec?res.sec[idx]:null});
    if(e.mine){bleedRoll(h,k,n,r);h.confi=0;}
    if(e.mine){
      reveal(h,'tal',.18);reveal(h,'es',.12);reveal(h,'temper',.08);reveal(h,'tof',.1);reveal(h,'going',.1);reveal(h,'dir',.15);reveal(h,'stam',.08);reveal(h,'sound',.05);
      h.cond=Math.min(100,h.cond+4);if(h.target&&h.target.rid===r.id){if(h.campaign)advanceCampaign(h,{pos:k+1,n});else{h.target=null;if(h.plan==='target')h.plan='auto';}}
      const myCut=prize*(CONFIG.trainerPct+(1-CONFIG.trainerPct-CONFIG.jockeyPct)*h.share)*econPrize();
      const fee=CONFIG.jockeyFee*h.share;
      if(myCut&&r.slot){const dl=slotDealFor(h,r);if(dl){const cut=Math.round(myCut*dl.hold);hbook(h,`${h.name}: ${dl.who}'s ${Math.round(dl.hold*100)}% slot share`,-cut);}}
      if(myCut)hbook(h,`${h.name}: ${ordN(k)} in ${r.nm} (trainer's 10%${h.share>0?` + your ${Math.round(h.share*100)}% share`:''})`,myCut);
      hbook(h,`${h.name}: riding fee`,-fee);
      G.stats.s++;G.careerStats.s++;G.stats.prize+=prize;G.careerStats.prize+=prize;
      if(k===0&&(['L','G3','G2','G1'].includes(r.cls)||r.cup||(r.rest&&r.feature)))addTrophy(r,h,prize);
      if(k===0)win16(r,h);
      if(k===0){G.stats.w++;G.careerStats.w++;if(r.cls==='G1'){G.stats.g1++;G.careerStats.g1++;G.honours.unshift({s:G.season,nm:r.nm,h:h.name});}
        const gain={country:.35,provincial:.55,metro:.9}[r.tier]*({L:2.5,G3:3.2,G2:4.5,G1:8}[r.cls]||1)*(r.prize>=3e6?1.6:1)*(r.cup?1.5:1)*(r.rest&&r.feature?2:1);repAdj(gain,['L','G3','G2','G1'].includes(r.cls)?'Stakes wins':'Wins');}
      else if(k<3)repAdj(.1,'Placings');
      lines.push({h,k,prize,myCut});
    }
    if(k===0&&premCounts(r)){const key=e.mine?'me':h.trainer,st=r.hkDom?'HK':r.overseas?'OS':r.st;(G.prem[st]||(G.prem[st]={}))[key]=((G.prem[st]||{})[key]||0)+1;(G.premP[key]=(G.premP[key]||0)+prize);
      const s=sireOf(h);if(s.win!=null)s.win++;}
    const s=sireOf(h);if(s.run!=null&&!h.temp)s.run++;
  });
  G.done[r.id]=true;jStatRun(r,field,res);
  onResult(r,field,res);
  const w=field[res.order[0]];
  if(r.cls==='G1'||lines.some(l=>l.k===0))news(`${w.mine?'🏆 ':''}${w.h.name} wins ${theR(r.nm)} at ${r.tr}${w.mine?` for ${G.stable}`:` for ${w.trName}`}.`);
  return lines;
}

/* ---- ledger & news ---- */
function book(label,amt){if(!amt)return;G.money+=amt;(G.weekLog||(G.weekLog=[])).push([label,Math.round(amt)]);}
function news(t){G.news.unshift({s:G.season,w:G.week,t});G.news=G.news.slice(0,60);}

/* ---- market, owners ---- */
function valueOf(h){
  const ab=h.trainer==='me'?est(h,'tal').v:abilityOf(h);
  let v=h.rt>0?Math.max(15000,(h.rt-45)**2*90):Math.max(12000,(ab-40)**2*45);
  if(h.age>=6)v*=.6;if(h.age===2&&!h.rec.s)v*=1.2;if(h.rec&&h.rec.s)v*=.78+.5*formScore(h.form||'');if(['C','H'].includes(h.sex)&&h.wins.G1)v*=3;
  return Math.round(v/1000)*1000;
}
function refreshMarket(){
  const sts=[G.home,G.home,G.home,G.home,...Array.from({length:10},()=>pick(STATES))];G.market=sts.map(st=>marketHorse(st));
}
function genOwnerReq(force){
  if(G.hk||G.brd)return;
  if(!force&&!chance(.18+G.rep/250))return;
  const name=personName(),ty=pick(Object.keys(OWNER_TYPES).filter(k=>!OWNER_TYPES[k].special));(G.ownerType=G.ownerType||{})[name]=ty;
  const budget=Math.round((40000+G.rep*G.rep*90+rnd()*120000*(1+G.rep/30))*ownerBudgetMult()*OWNER_TYPES[ty].budget/5000)*5000;
  const wants=pick(['yearling','yearling','any','tried']);
  G.ownerReqs.push({id:uid(),name,budget,wants,until:nowAbs()+ri(10,26)});
  if(!force)news(`New owner enquiry: ${name} (${OWNER_TYPES[ty].nm.toLowerCase()}) wants a ${wants==='any'?'horse':wants==='tried'?'tried horse':'yearling'}, budget ${moneyK(budget)}.`);
}
/* buy a horse (from a sale, the market or privately) */
function acquire(h,price,how){ // how: {mode:'own'|'syn'|'owner', share, ownerId}
  if(G.horses.includes(h)||(h.id&&G.horses.some(x=>x.id===h.id)))return;   // never the same horse twice
  intlOut(h);h.trainer='me';h.silks=G.silks;h.temp=false;h.quirks=h.quirks||rollQuirks();
  if(how.mode==='owner'){const o=G.ownerReqs.find(x=>x.id===how.ownerId);h.share=0;h.owner=o?o.name:'Owner';mood(h.owner,8);hbook(h,`Commission (5%) buying ${h.name} for ${h.owner}`,price*.05);G.ownerReqs=G.ownerReqs.filter(x=>x.id!==how.ownerId);}
  else{const sh=how.share??1;h.share=sh;hbook(h,`Bought ${h.name}`,-price);if(sh<1){hbook(h,`Sold ${Math.round((1-sh)*100)}% of ${h.name} to owners`,price*(1-sh)*1.05);h.owner=`${h.name} Syndicate`;mood(h.owner,0);}}
  if(h.loc!==G.home&&!regionOf(h.loc)){const t=tripInfo(h.loc,G.home);hbook(h,`${h.name}: transport from ${h.loc}`,-t.cost);h.fatigue=clamp(h.fatigue+travelFatigue(h,t.days));}
  h.loc=G.home;h.price=price;h.joinedA=nowAbs();G.horses.push(h);reserveName(h.name);
  news(`${G.stable} signs ${h.name} (${h.age}yo ${SEXN[h.sex]}) for ${moneyK(price)}.`);
}

/* ---- sales ---- */
function confGrade(c){return c>.85?'A+':c>.7?'A':c>.55?'B+':c>.4?'B':c>.25?'C+':'C';}
/* one sale lot; a headline lot is by one of the best sires, out of a top-class mare, and makes seven figures */
function saleLot(sale,k,head,topSires){
  const sire=head?pick(topSires):G.sires[Math.min(G.sires.length-1,Math.floor(rnd()**(sale.mult>1?1.8:sale.mult<.6?.6:1.1)*G.sires.length))];
  const dam=head?.86+rnd()*.14:clamp(rnd()*.6+rnd()*.4),conf=head?.8+rnd()*.2:clamp(rnd()*.7+rnd()*.3),q=clamp(sire.q*.4+dam*.35+conf*.25+gauss()*(head?.04:.08));
  const yrs=sale.type==='yearling';
  const h=genHorse({sire,q,age:yrs?1:2,talent:46+q*64+gauss()*6,status:yrs?'breaking':'training',cond:yrs?20:45});   // breeding counts: well-bred lots are genuinely better
  h.trainer='sale';h.conf=conf;h.headline=head||undefined;famLot(h);if(head&&!h.fam)h.damRec=`Group 1 winner, dam of ${ri(2,4)} stakes winners`;else if(!h.fam)h.damRec=dam>.75?`Stakes winner, dam of ${ri(1,4)} winners`:dam>.5?`Won ${ri(2,6)} races`:dam>.25?`Placed ${ri(1,5)} times`:'Unraced';
  h.vet=h.sound<.5?'Joint chips noted':h.sound<.6?'Minor wind issue':'Clean';
  h.saleGrad=sale.id;
  let v=.88*sale.mult*(20000+sire.fee*1.2+dam*60000+conf*70000+q*q*260000)*Math.exp(gauss()*.2);   // the market reads breeding well: dearer lots really are better
  if(head)v=Math.max(v,sale.mult*(800000+rnd()*1100000));   // seven-figure yearlings
  const sk=staffSkill('agent');h.known.tal=.1+sk*.35;h.known.sound=.3+sk*.4;h.known.es=.08+sk*.15;eyeLook(h);   // your agent's look, then your own eye
  return {lot:k+1,h,value:Math.round(v/1000)*1000,reserve:Math.round(v*.55/1000)*1000,state:'open',sold:0,buyer:null};
}
const headCount=sale=>sale.type==='yearling'?(sale.mult>=1.2?4:sale.mult>=.9?3:sale.mult>=.7?2:1):0;
const topSiresOf=()=>[...G.sires].sort((a,b)=>b.q-a.q).slice(0,6);
function genSale(sale){
  if(sale.type==='hit')return genHitSale(sale);
  const lots=[],heads=new Set(),top=topSiresOf();
  while(heads.size<headCount(sale))heads.add(Math.floor(rnd()*sale.lots));
  for(let k=0;k<sale.lots;k++)lots.push(lotExtras(sale,saleLot(sale,k,heads.has(k),top)));
  G.sale={...sale,season:G.season,lots,heads:1};
}
/* a yearling sale that opened before headline lots existed gets its stars added to the end of the catalogue */
function addHeadlines(){
  const S=G.sale;if(!S||!['yearling','hit'].includes(S.type)||S.heads||S.season!==G.season||S.lots.some(l=>l.h.headline))return false;
  const cfg=CONFIG.sales.find(x=>x.id===S.id)||S,top=topSiresOf(),n=S.type==='hit'?hitStars(cfg):headCount(cfg),add=[];
  for(let i=0;i<n;i++){const l=S.type==='hit'?hitLot(cfg,S.lots.length,true):lotExtras(cfg,saleLot(cfg,S.lots.length,true,top));S.lots.push(l);add.push(l);}
  S.heads=1;
  news(`Late additions to the ${S.nm}: ${add.length} headline lot${add.length>1?'s':''} (lots ${add[0].lot}${add.length>1?`–${add[add.length-1].lot}`:''}), ${S.type==='hit'?'proven Group horses.':'by the best sires out of Group 1-winning mares.'}`);
  (G.toasts||(G.toasts=[])).push(`${add.length} headline lot${add.length>1?'s':''} added to the ${S.nm}.`);
  return true;
}
const bidInc=p=>p<50000?2500:p<150000?5000:p<400000?10000:p<1000000?25000:50000;

/* ---- overseas trips ---- */
function overseasRaces(){const out=[];for(const f of CONFIG.overseas){const nx=f.wk<=G.week,wk=nx?f.wk+52:f.wk;if(nx&&wk-G.week>OS_AHEAD)continue;const rg=CONFIG.regions[f.rg];   // next season's early races count on from week 52
  out.push({...f,wk,wk0:f.wk,next:nx,season:G.season+(nx?1:0),rgn:rg,depart:wk-(rg.preQ+1),back:wk+1+rg.postQ,
  cost:rg.flight*2+rg.qWeekly*(rg.preQ+rg.postQ)+rg.stable*2+Math.round(f.p*CONFIG.currencies[f.cur]*CONFIG.overseasMin.nomPct),prizeAud:Math.round(f.p*CONFIG.currencies[f.cur])});}return out;}
function canGoOverseas(h,o){
  if(G.hk)return 'You train in Hong Kong: the big Sha Tin races are home races now';
  if(o.saleGrad){if(h.saleGrad!==o.saleGrad&&!h.karakaOK)return `${saleName(o.saleGrad)} graduates only`;}   // a sale's own race needs no invitation, only a graduate
  else{if(!hasPerk('overseas'))return `Overseas invitations unlock at trainer level ${perkLv('overseas')}`;
    if(h.rt<CONFIG.overseasMin.rating)return `Needs a rating of ${CONFIG.overseasMin.rating}+`;}
  const ag=h.age+(o.next?1:0);   // a year older by a race next season
  if(o.age&&ag!==o.age)return `${o.age}YOs only`;
  if(o.minAge&&ag<o.minAge)return `${o.minAge}YOs and older only`;
  if(o.sex==='F'&&!['F','M'].includes(h.sex))return 'Fillies and mares only';
  if(G.week>o.depart)return 'Too late to make quarantine';
  if(h.trip)return 'Already has a trip booked';
  if(h.injury)return 'Injured';
  return null;
}
function bookTrip(h,o){
  const mates=tripMates(o);
  h.trip={race:o.nm,rg:o.rg,wk:o.wk,depart:o.depart,back:o.back,stage:'booked',cost:tripCostFor(o,mates.length+1)};
  hbook(h,`${h.name}: nomination for the ${o.nm}`,-Math.round(o.prizeAud*CONFIG.overseasMin.nomPct));
  news(`${h.name} is set for the ${o.nm} in ${o.rgn.name}. Leaves ${wkTxt(o.depart)}.`);
  try{osCampaign(h,o);}catch(e){console.warn('osCampaign',e);}
  if(mates.length){const n=mates.length+1;for(const m of mates)m.trip.cost=tripCostFor(o,n);news(`${h.name} flies out with ${mates.length>1?mates.slice(0,-1).map(m=>m.name).join(', ')+' and '+mates[mates.length-1].name:mates[0].name}: with ${n} horses travelling together, flights, quarantine and stabling cost ${Math.round(tripGroupDisc(n)*100)}% less for each of them.`);}
}

/* ---- the week ---- */
function endWeek(){
  G.weekLog=G.weekLog||[];
  const wk=G.week,nA=nowAbs();
  // background racing: features you weren't in, premiership wins everywhere else
  const CR={G1:0,G2:1,G3:2,L:3};for(const r of [...G.card].sort((a,b)=>(CR[a.cls]??4)-(CR[b.cls]??4))){if(G.done[r.id])continue;   // Group 1s first, so the stars go to them
    if((['L','G3','G2','G1'].includes(r.cls)||r.slot)&&!r.overseas){const field=fieldFor(r,[]);const an=analyse(fieldInput(r,field),GAMEW,{sims:1,seed:hash(r.id)});applyResult(r,field,quickRace(an,r.d,hash(r.id)));}
    else{if(r.overseas&&!r.hkDom)wrOverseas(r);if(!premCounts(r))continue;   // the premiership is metro wins (and wins abroad), like the real ones
      const st=r.hkDom?'HK':r.overseas?'OS':r.st;let rv=G.rivals.filter(x=>x.st===r.st);if(r.rest){const sm=rv.filter(x=>x.small);if(sm.length)rv=sm;}if(!rv.length)continue;const t=wpick(rv.map(x=>[x,rivalW(x)]));(G.prem[st]||(G.prem[st]={}))[t.id]=((G.prem[st]||{})[t.id]||0)+1;G.premP[t.id]=(G.premP[t.id]||0)+r.prize*.57;jPremPick(r);}
  }
  // horses
  const fm=staffSkill('foreman'),vet=staffSkill('vet'),rider=staffSkill('rider'),TG=tripGroups();   // horses flying out together share the costs
  for(const h of G.horses){
    const S=CONFIG.states[regionOf(h.loc)?G.home:h.loc]||CONFIG.states[G.home];
    const raced=h.lastRun===nA;
    // trips
    if(h.trip){const t=h.trip,rg=CONFIG.regions[t.rg],gn=TG[t.rg+':'+t.depart]||1,gd=1-tripGroupDisc(gn),sh=gn>1?` (shared, ${gn} horses)`:'';
      if(t.stage==='booked'&&wk>=t.depart){t.stage='pre';h.status='quarantine';hbook(h,`${h.name}: flight to ${rg.name}${sh}`,-Math.round(rg.flight*gd*estFly()));news(`${h.name} enters pre-export quarantine for the ${t.race}.`);}
      else if(t.stage==='pre'&&wk>=t.wk-1){t.stage='abroad';h.status='training';h.loc='OS:'+t.rg;h.fatigue=clamp(h.fatigue+travelFatigue(h,2));news(`${h.name} has landed in ${rg.name}.`);}
      else if(t.stage==='abroad'&&wk>=t.wk&&!tourNext(h)){t.stage='return';h.status='quarantine';hbook(h,`${h.name}: flight home from ${rg.name}${sh}`,-Math.round(rg.flight*gd*estFly()));}
      else if(t.stage==='return'&&wk>=t.back-1){h.status='training';h.loc=G.home;h.trip=null;news(`${h.name} is out of quarantine and back in the stable.`);}
      if(t.stage==='pre'||t.stage==='return')hbook(h,`${h.name}: quarantine${sh}`,-Math.round(rg.qWeekly*gd));
      if(t.stage==='abroad')hbook(h,`${h.name}: stabling in ${rg.name}${sh}`,-Math.round(rg.stable*gd));
    }
    // injuries (an unanswered vet call defaults to rest)
    if(h.injury&&h.injury.decide&&h.trainer==='me')vetChoose(h,'rest');
    if(h.injury){h.injury.weeks-=estInjStep(h);h.injWk=(h.injWk||0)+1;h.cond=Math.max(15,h.cond-6);h.load=Math.max(0,(h.load||0)-30);if(h.injury.weeks<=0){news(`${h.name} has recovered from ${h.injury.type}.`);h.injury=null;h.status='training';h.training='easy';h.brk=null;if(h.injWk>=6){h.load=0;h.prep=0;if(h.rec.s)h.xPending=true;}h.injWk=0;}}
    // breaking in → spelling → training
    if(h.status==='breaking'){h.breakWeeks=(h.breakWeeks??12)-1;if(h.breakWeeks<=0){startBreak(h,'spell',8);news(`${h.name} has been broken in and is out for a spell.`);}}
    if(h.status==='spelling'&&!h.brk&&!BRK[h.training]){if(h.age>=2)h.status='training';}
    // training: the race program, the foreman, or your own choice
    if(h.trainer==='me'&&!h.injury&&h.status!=='breaking'&&!(h.trip&&h.trip.stage!=='booked')){const k=trainingFor(h);if(k)h.training=k;}
    if(CONFIG.training[h.training]?.fac&&!hasFac(CONFIG.training[h.training].fac,h))h.training='gallop';
    if(h.status==='training'&&!h.injury&&BRK[h.training])startBreak(h,h.training,h.brkWks);h.brkWks=null;
    const T=CONFIG.training[h.training]||CONFIG.training.gallop;
    if(h.status==='training'||h.status==='spelling'||h.status==='quarantine'){
      if(h.status==='spelling')breakWeek(h);
      else if(!h.injury){h.spellWk=0;const g=h.status==='quarantine'?3:T.cond*(1+.4*fm)*(h.trainer==='me'?loadGain(h.load):1)*(T.cond>0?tskCond(h):1)+facCondBonus(h,h.training);h.cond=clamp(h.cond+g,0,T.cap||100);loadWeek(h,h.training);
        let risk=(T.risk+(raced?.012:0))*(1.7-h.sound)*(1-.5*vet)*(1-.3*fm)*(1+2.5*h.fatigue)*(h.trainer==='me'?loadRisk(h.load):1);if(h.cond<50&&h.training==='hard')risk*=1.5;risk*=facRisk(h,h.training);if(h.trainer==='me')risk*=tskCare();
        if(chance(risk*DF().inj))injure(h);
        if(h.trainer==='me'&&!h.injury){workWeek(h,h.training);liftWeek(h);mateWeek(h);}
        const rv=.02*(1+rider);reveal(h,'tal',rv);reveal(h,'es',rv);reveal(h,'temper',rv*1.2);reveal(h,'sound',rv*.6);
        if(T.cost){hbook(h,`${h.name}: ${T.nm.toLowerCase()}`,-T.cost*DF().cost*facCostMult(h,h.training));}if(T.fresh)h.fatigue=Math.max(0,h.fatigue-T.fresh);if(h.trainer==='me')h.fatigue=Math.max(0,h.fatigue-facFresh(h,h.training));
        if(h.training==='jumpout'){quirkTrial(h,'jumpout');hbook(h,`${h.name}: jump-out`,-CONFIG.costs.jumpout);['tal','es','temper','tof'].forEach(k=>reveal(h,k,.07*(1+rider)));h.training='gallop';news(`${h.name} jumped out: ${jumpNote(h)}`);}
        if(h.training==='trial'){quirkTrial(h,'trial');hbook(h,`${h.name}: barrier trial`,-CONFIG.costs.trial);['tal','es','temper','tof','stam'].forEach(k=>reveal(h,k,.12*(1+rider)));h.training='gallop';h.trialled=true;news(`${h.name} trialled: ${trialNote(h)}`);}
      }
    }
    h.fatigue=Math.max(0,h.fatigue-.25*(h.trainer==='me'?tskFresh():1)*(1-clamp((h.load||0)/200,0,.5)));
    // costs and owner fees
    if(h.trainer==='me'){
      const inWork=h.status==='training'||h.status==='quarantine';
      const cost=(h.status==='breaking'?CONFIG.costs.breaking:inWork?CONFIG.costs.inWork:CONFIG.costs.spelling)*S.costMult*DF().cost*locMult(h);
      if(h.status!=='foal')hbook(h,`${h.name}: ${h.status==='breaking'?'breaking in':inWork?'in work':h.status==='injured'?'rest and treatment':'spelling'}`,-cost);
      if(!regionOf(h.loc)&&!myStables().includes(h.loc))hbook(h,`${h.name}: stabling in ${h.loc}`,-CONFIG.costs.tempStabling*CONFIG.states[h.loc].costMult);
      if(h.share<1)hbook(h,`${h.name}: owners' training fees${h.feeCut?` (${Math.round(h.feeCut*100)}% off)`:''}`,(inWork?CONFIG.ownerFees.inWork:CONFIG.ownerFees.spelling)*S.costMult*locMult(h)*(1-h.share)*feeCut(h));
    }
  }
  for(const [r,s] of Object.entries(G.staff))if(s)book(`Wages: ${CONFIG.staff[r].nm}`,-CONFIG.staff[r].tiers[s.tier][2]*DF().cost);
  for(const st of G.sats)book(`Satellite stable rent (${st})`,-CONFIG.satellite.weekly);
  if(G.money<0)book('Overdraft interest',G.money*CONFIG.overdraftRate);
  // elites age within season, owners, market
  for(const h of G.elite){h.fatigue=Math.max(0,h.fatigue-.35);if(h.injury){h.injury.weeks--;if(h.injury.weeks<=0)h.injury=null;}else if(chance(.004))h.injury={weeks:ri(4,20),type:'a setback'};}
  G.ownerReqs=G.ownerReqs.filter(o=>o.until>nA);genOwnerReq();
  if(chance((.005+G.rep*.0012)*DF().gift*(1+.1*rkE('owners')))&&hasRoom()){const h=offerForm(genHorse({age:ri(3,4),talent:offerTalent('new'),loc:G.home,cond:50}));const nm=G.hk?hkOwnerName():personName();
    offerHorse(nm,h,'new');}
  if(wk%2===0)refreshMarket();
  if(G.sale&&G.sale.wk===wk){consignClose(G.sale);for(const l of G.sale.lots)if(l.state==='open'){l.state=chance(.85)?'sold':'passed';l.sold=Math.round(l.value*(.8+rnd()*.5)/1000)*1000;}G.sale=null;}
  weeklyExtras();
  autoGearAll();
  G.ledger.unshift({s:G.season,w:wk,items:G.weekLog});G.ledger=G.ledger.slice(0,12);G.weekLog=[];
  // next week
  G.week++;
  if(G.week>52)seasonEnd();
  const sale=CONFIG.sales.find(s=>s.wk===G.week);if(sale)genSale(sale);
  genCard();try{bigDayPreview();}catch(e){}
  G.phase='plan';
}
function injure(h){const r=rnd(),vet=staffSkill('vet');
  const t=r<.6?{type:'a minor strain',weeks:ri(1,3)}:r<.92?{type:'a tendon niggle',weeks:ri(4,10)}:{type:'a fracture',weeks:ri(16,30)};
  if(t.type==='a fracture'&&h.trainer==='me'&&chance(.3)){careerEnding(h,'a career-ending fracture');return;}
  t.weeks=Math.max(1,Math.round(t.weeks*(1-.35*vet)));if(h.trainer==='me'&&t.type!=='a minor strain')t.decide=true;h.injury=t;h.status='injured';if(h.owner&&h.share<1)mood(h.owner,-5,'inj');h.trip&&h.trip.stage==='booked'&&(h.trip=null);
  news(`Injury: ${h.name} has ${t.type} and will miss about ${t.weeks} week${t.weeks>1?'s':''}.${t.decide?' The vet wants a decision: surgery or rest.':''}`);}
function jumpNote(h){const e=est(h,'es').v,t=est(h,'temper').v;return `${e>.65?'pinged the gates and showed early speed':e<.35?'was slow away and got back':'jumped evenly'}, ${t>.6?'raced keenly':'settled kindly'}.`;}
function trialNote(h){const a=est(h,'tal').v,p=clamp(Math.round(6-(a-60)/6+gauss()),1,10);return `finished ${ordN(p-1)} of 10, ${a>80?'impressive and under a hold':a>65?'a nice hit-out':'one-paced late'}.`;}
function seasonEnd(){
  seasonSnapshot();
  const s=G.season,tables=premTables(),nat=tables.NAT;
  const myNat=nat.findIndex(x=>x.key==='me');
  const hoty=[...G.horses.filter(h=>h.trainer==='me'),...G.elite].map(h=>({h,sc:(h.wins.G1||0)*10+(h.wins.G2||0)*5+(h.wins.G3||0)*3+(h.wins.L||0)*2})).sort((a,b)=>b.sc-a.sc)[0];
  const homeT=tables[G.home]||[],homeChamp=homeT[0]&&homeT[0].w>0?homeT[0]:null,stable=seasonAwards(s);
  G.awards.unshift({s,natPos:myNat+1,natOf:nat.length,homePos:homeT.findIndex(x=>x.key==='me')+1,wins:G.stats.w,starts:G.stats.s,prize:G.stats.prize,g1:G.stats.g1,
    hoty:hoty&&hoty.sc?{name:hoty.h.name,mine:hoty.h.trainer==='me'}:null,champ:nat[0]?nat[0].name:'—',champW:nat[0]?nat[0].w:0,homeChamp:homeChamp?homeChamp.name:null,homeChampW:homeChamp?homeChamp.w:0,stable});
  let rb=0;if(homeChamp&&homeChamp.key==='me')rb+=3;if(nat[0]&&nat[0].key==='me')rb+=5;if(hoty&&hoty.sc&&hoty.h.trainer==='me')rb+=3;if(rb){repAdj(rb,'Season awards',true);G.awards[0].rep=rb;addXp(rb*80);}
  G.lastAwards=G.awards[0];
  if(tables[G.home][0]&&tables[G.home][0].key==='me'&&tables[G.home][0].w>0)(G.flags=G.flags||{}).premWin=1;
  legacySeasonEnd(tables,s);sgSeasonEnd(s);const rv=rivalOfSeason(s);if(rv&&G.awards[0])G.awards[0].rv=rv;
  for(const h of G.horses){h.age++;if(h.age>=4){if(h.sex==='C')h.sex='H';if(h.sex==='F')h.sex='M';}}
  for(const h of G.elite){h.age++;if(h.age>=4){if(h.sex==='C')h.sex='H';if(h.sex==='F')h.sex='M';}}
  G.elite=G.elite.filter(h=>!(h.age>=8||(h.age>=6&&chance(.35))));
  G.season++;G.week=1;tripsTurn();
  for(let k=0;k<14;k++)G.elite.push(genElite(2));
  while(G.elite.filter(h=>h.age>=4).length<30)G.elite.push(genElite(4));
  G.prem={};G.premP={};G.stats={w:0,s:0,prize:0,g1:0};
  news(`A new season begins: ${G.season}/${String(G.season+1).slice(2)}.`);
  breedingRollover();
}
function premTables(){
  const me=G.trainer||G.stable,name=k=>k==='me'?me:(G.rivals.find(r=>r.id===k)||{name:'—'}).name;   // standings list trainers by name, you included
  const out={},nat={};
  for(const st of [...STATES,'OS','HK']){const t=G.prem[st]||{};out[st]=Object.entries(t).map(([key,w])=>({key,w,name:name(key)})).sort((a,b)=>b.w-a.w||(G.premP[b.key]||0)-(G.premP[a.key]||0));
    for(const [k,w] of Object.entries(t))nat[k]=(nat[k]||0)+w;}
  if(!out[G.home].some(x=>x.key==='me'))out[G.home].push({key:'me',w:0,name:me});
  out.NAT=Object.entries(nat).map(([key,w])=>({key,w,name:name(key)})).sort((a,b)=>b.w-a.w||(G.premP[b.key]||0)-(G.premP[a.key]||0));
  if(!out.NAT.some(x=>x.key==='me'))out.NAT.push({key:'me',w:0,name:me});
  return out;
}

/* ---- save ---- */
const SAVEKEY='ms-trainer-v1';const slotKey=n=>(n||1)===1?SAVEKEY:SAVEKEY+'-s'+n;
const packGame=()=>JSON.stringify(G,(k,v)=>typeof v==='number'&&!Number.isInteger(v)?+v.toFixed(4):v);

/* ---- training plans ----
   plan: 'target' (program to a target race), 'auto' (foreman keeps it race-fit), 'manual' (you choose each week) */
const planOf=h=>h.plan||'auto';
function programFor(h){
  const t=h.target;if(!t)return null;
  const nowA=nowAbs(),raceA=absWeek(t.season,t.wk),N=raceA-nowA;if(N<0)return null;
  const fm=staffSkill('foreman');let firstUp=isFirstUp(h)||raceA-h.lastRun>8;
  let cond=h.cond,fat=h.fatigue,inj=h.injury?h.injury.weeks:0,L=h.load||0,brk=h.status==='spelling'&&h.brk?h.brk.left:0,brkK=h.brk?h.brk.kind:null,lu=false;const weeks=[];
  // a race abroad: fly out fit enough that the quarantine weeks (about +3% a week) bring it to its peak on the day
  const tr=h.trip&&String(t.st).startsWith('OS:')&&h.trip.race===t.nm?h.trip:null,depA=tr?absWeek(G.season,tr.depart):Infinity,peak=tr?Math.max(70,95-3*(raceA-depA)):95;
  for(let i=0;i<N;i++){
    let left=Math.min(N,depA-nowA)-i;let k;
    if(nowA+i>=depA){cond=Math.min(100,cond+3);fat=Math.max(0,fat-.25);weeks.push({a:nowA+i,k:'away',cond:Math.round(cond)});continue;}
    if(inj>0){k='rest';inj--;}
    else if(brk>0){k=brkK||'spell';brk--;}
    else if(L>=95&&left>=10){k=G.useFarm?'farm':'spell';brk=5;brkK=k;firstUp=true;}
    else if((L>=62||fat>.4)&&left>=4&&!lu){k='letup';lu=true;}
    else if(fat>.25&&left>=3)k='swim';
    else if(left===1)k=cond>=peak-5?'gallop':'hard';
    else if(left===2&&firstUp&&cond>=55)k='trial';
    else if(left===3&&firstUp&&cond>=40)k='jumpout';
    else{const need=(peak-cond)/left,F=focusOf(h);k=F&&need<=CONFIG.training[F].cond*(1+.4*fm)?F:need<=10.5?'gallop':'hard';}
    if(k==='hard'&&cond<50)k='gallop';
    if(k==='spell'){cond=Math.max(18,cond-12);fat=Math.max(0,fat-.3);L=Math.max(0,L-40);if(!brk)L=0;}
    else if(k==='farm'){cond=cond>60?Math.max(60,cond-4):Math.min(60,cond+5);fat=Math.max(0,fat-.42);L=Math.max(0,L-40);if(!brk)L=0;}
    else if(k==='letup'){cond=Math.max(30,cond-5);fat=Math.max(0,fat-.35);L=Math.max(0,L-28);}
    else if(k!=='rest'){const T=CONFIG.training[k];cond=clamp(cond+T.cond*(1+.4*fm)*loadGain(L)*(T.cond>0?tskCond(h):1),0,T.cap||100);L=Math.max(0,L+(INTENSITY[k]||0)*.2-10*tskFresh());if(L>75)cond=Math.max(30,cond-(L-75)*.15);}
    fat=Math.max(0,fat-.25);
    weeks.push({a:nowA+i,k,cond:Math.round(cond)});
  }
  return {weeks,raceA,N,ready:Math.round(cond),fat};
}
function trainingFor(h){
  const p=planOf(h);
  if(p==='manual')return h.training;
  if(p==='target'){if(campWaiting(h))return autoTraining(h);if(h.status==='spelling')return null;const pr=programFor(h);if(pr&&pr.weeks.length){const k=pr.weeks[0].k;
    if(BRK[k]){let n=0;while(n<pr.weeks.length&&pr.weeks[n].k===k)n++;h.brkWks=k==='letup'?Math.min(2,n):Math.max(6,n);}return k==='rest'?null:k;}return autoTraining(h);}
  return autoTraining(h);
}
/* races a horse could target in the coming weeks (ignores this week's fitness and status) */
function targetWhy(h,r){
  if(r.overseas&&!(G.hk&&r.st==='OS:HK'))return 'Overseas: plan it in Travel';
  const keep={status:h.status,cond:h.cond,injury:h.injury,loc:h.loc};
  h.status='training';h.cond=100;h.injury=null;
  const nm=G.noms;G.noms=[];
  const ageAt=h.age+(r.season>G.season?1:0),age0=h.age;h.age=ageAt;
  let why=eligible(h,r);
  h.age=age0;G.noms=nm;Object.assign(h,keep);
  return why;
}
function upcomingFor(h,weeks=10){
  const out=[],nowA=nowAbs();
  for(let a=nowA+1;a<=nowA+weeks;a++){for(const r of cardAt(a)){if(!targetWhy(h,r))out.push({a,r});}}
  return out;
}
function setRaceTarget(h,a,r){h.target={rid:r.id,season:r.season,wk:r.wk,nm:r.nm,tr:r.tr,st:r.st,d:r.d,cls:r.cls,prize:r.prize};h.plan='target';
  news(`${h.name} is being set for the ${r.nm} at ${r.tr} in week ${r.wk}.`);}
function enterRace(h,r,jid,tac){
  if(!r.overseas&&r.st!==h.loc){const t=tripInfo(h.loc,r.st);hbook(h,`${h.name}: travel ${h.loc} → ${r.st}`,-t.cost);h.fatigue=clamp(h.fatigue+travelFatigue(h,t.days));h.loc=r.st;}
  G.noms.push({rid:r.id,hid:h.id,jid,tac:tac||'auto'});
}
function tripEntries(){   // a horse that has flown overseas for a race is always entered in it
  for(const h of G.horses){if(h.trainer!=='me'||!h.trip||h.trip.stage!=='abroad'||h.trip.wk!==G.week||G.noms.some(n=>n.hid===h.id))continue;
    const r=G.card.find(x=>x.overseas&&x.nm===h.trip.race);if(!r||eligible(h,r))continue;
    enterRace(h,r,null,'auto');news(`${h.name} is entered for the ${h.trip.race} this week. Book a jockey, then watch it on race day.`);}
}
function autoEnterTargets(){
  if(!G.horses)return;
  for(const h of G.horses){if(h.trainer!=='me')continue;
    for(let guard=0;guard<4;guard++){const t=h.target;if(!t)break;
      const dropT=why=>{if(h.campaign){news(`${h.name} skips the ${t.nm}${why?`: ${why.toLowerCase()}`:''}. On to the next step of its campaign.`);advanceCampaign(h,null);}else{if(why)news(`${h.name} misses its target, the ${t.nm}: ${why.toLowerCase()}.`);h.target=null;if(h.plan==='target')h.plan='auto';}};
      if(absWeek(t.season,t.wk)<nowAbs()){dropT('');continue;}
      if(t.season!==G.season||t.wk!==G.week)break;
      const r=findTargetRace(t,G.card),why=r?eligible(h,r):'Race not found';
      if(why){dropT(why);continue;}
      if(!G.noms.some(n=>n.hid===h.id)){enterRace(h,r,null,'auto');news(`${h.name} has been entered for its target, the ${r.nm} at ${r.tr}. Book its jockey on race day.`);}
      break;}
  }
}
/* ---- dates & condition ---- */
function raceDate(r){const d=weekDate(r.season??G.season,r.wk??G.week);d.setDate(d.getDate()-(6-(r.dow??6)));return d;}
const fmtDay=d=>d.toLocaleDateString('en-AU',{weekday:'short',day:'numeric',month:'short'});
const INTENSITY={spell:0,letup:0,farm:2,rest:0,easy:6,swim:5,beach:9,gallop:14,jumpout:16,trial:18,hard:26,speed:16,stay:12,kick:17,hillreps:14,settle:7,gates:6,wet:13,company:12,mate:14};
function loadOf(h){return Math.round(Math.min(120,h.load||0));}
function confOf(h){return h.rec.s?Math.round(formScore(h.form)*100):50;}
function condLine(h){
  if(h.injury)return `Injured: resting for about ${h.injury.weeks} week${h.injury.weeks>1?'s':''}.`;
  if(h.status==='breaking')return 'Being broken in.';
  if(h.status==='spelling')return h.brk?(h.brk.kind==='letup'?`In a let-up: back in work in ${h.brk.left} week${h.brk.left===1?'':'s'}.`:`Spelling: ${h.brk.left} of ${h.brk.total} weeks to go${h.age<2?' (until it turns two)':''}.`):'Spelling. Freshening up in the paddock.';
  if(h.status==='quarantine')return 'In quarantine.';
  if(h.fatigue>.4)return 'Tired. Needs an easy week or a spell.';
  if(h.cond>=90&&h.fatigue<.15)return 'Peaking. Ready for a big race.';
  if(h.cond>=75)return 'Fit and ready to race.';
  if(h.cond>=55)return 'Building fitness: a run or two away from its best.';
  return 'Needs plenty of work before it races.';
}

function weeklyExtras(){G.flags=G.flags||{};real17();fam32Weekly();weekly16();ffWeekly();wrWeekly();weekly13();bigRaceWeek();slotsWeekly();ownersWeekly();famousWeekly();weekly24();weekly25();weekly28();weekly27();wishesWeekly();offersWeekly();importsWeekly();studWeekly();jockeyWeekly();stewWeekly();jSeason();carnWeekly();facWeekly();checkGoals();}
