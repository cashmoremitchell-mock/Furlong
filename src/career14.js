/* ================= CAREER 14: trainer skills (points from levelling up) and a smarter assistant ================= */
const TSK=[
  {k:'cond',nm:'Conditioning',ic:'Fitness',per:'More fitness from every session',eff:e=>`+${p0(e*5)}% fitness gained`},
  {k:'dev',nm:'Skill work',ic:'Development',per:'More from skill work, habits cured faster',eff:e=>`+${p0(e*8)}% development`},
  {k:'lift',nm:'Bringing horses on',ic:'Class',per:'More class growth beyond expectations',eff:e=>`+${p0(e*6)}% class growth`},
  {k:'care',nm:'Horse care',ic:'Soundness',per:'Less injury and bleeding risk',eff:e=>`−${p0(e*6)}% injury risk`},
  {k:'fresh',nm:'Freshness',ic:'Recovery',per:'Faster recovery from racing and work',eff:e=>`+${p0(e*7)}% recovery`},
  {k:'assist',nm:'Assistant trainer',ic:'Assistant',per:'Horses on Auto or Target get extra fitness and development',eff:e=>`+${p0(e*4)}% fitness, +${p0(e*6)}% development on Auto or Target`},
  {k:'owners',nm:'Owner relations',ic:'Owners',per:'Bigger training fee margin, owners offer horses more often',eff:e=>`+${p0(e*10)}% fee margin, +${p0(e*10)}% owner offers`},
  {k:'eye',nm:'Judge of a horse',ic:'Bloodstock',per:'See more of a horse at sales and on the market',eff:e=>`+${p0(e*20)}% clearer first look`}
];
const TSK_MAX=10,TSK_PER_LEVEL=2,p0=x=>Math.round(x);
const rk=k=>(G&&G.tsk&&G.tsk[k])||0;
const tskSpent=()=>TSK.reduce((a,s)=>a+rk(s.k),0);
const tskPts=()=>Math.max(0,TSK_PER_LEVEL*(level()-1)-tskSpent());
function tskSpend(k){const s=TSK.find(x=>x.k===k);if(!s||tskPts()<1||rk(k)>=TSK_MAX)return false;G.tsk=G.tsk||{};G.tsk[k]=rk(k)+1;return true;}
const onAuto=h=>['auto','target'].includes(planOf(h));
const tskCond=h=>h.trainer==='me'?1+.05*rkE('cond')+(onAuto(h)?.04*rkE('assist'):0):1;
const tskDev=h=>1+.08*rkE('dev')+(onAuto(h)?.06*rkE('assist'):0);
const tskCare=()=>1-.06*rkE('care');
const tskFresh=()=>1+.07*rkE('fresh');
/* a better first look at horses you might buy */
function eyeLook(h){const e=rkE('eye');if(!e)return h;for(const k of ['tal','es','stam','temper','sound','tof'])h.known[k]=Math.min(.6,(h.known[k]||0)+.035*e);return h;}

/* ---- the assistant trainer: what it puts each horse on when you leave training to it ---- */
function autoMate(h){ // a clearly better stablemate in work, to gallop with and lift its class
  if(h.age>6||h.cond<70)return null;const a=est(h,'tal');if(a.kn<.08)return null;
  let best=null,bv=3.5;
  for(const m of G.horses)if(m!==h&&m.trainer==='me'&&m.status==='training'&&!m.injury&&m.loc===h.loc&&m.cond>=60){const r=est(m,'tal').v-a.v;if(r>bv&&r<20){bv=r;best=m;}}
  return best;}
let AUTO_WHY='';
function autoTraining(h,apply=true){
  AUTO_WHY='';if(h.injury||h.age<2)return null;
  const sp=G.useFarm?'farm':'spell',why=t=>{AUTO_WHY=t;};
  if(h.status==='spelling')return null;
  const L=h.load||0,t=h.target,soon=t&&absWeek(t.season,t.wk)-nowAbs()<=2;
  if(!soon&&(L>=100||(h.prep||0)>=7)){h.brkWks=8;why('a spell after a long preparation');return sp;}
  if(!soon&&(L>=72||h.fatigue>.42)&&h.rec.s>0){h.brkWks=L>=88||h.fatigue>.6?2:1;why('a let-up to shed its race load');return 'letup';}
  if(h.fatigue>.25&&h.rec.s>0){why('freshening up after racing');return 'swim';}
  if(hasFac('beach',h)&&h.fatigue>.12&&h.rec.s>0){why('freshening up after racing');return 'beach';}
  if(h.bleed&&!h.bleed.ok&&nowAbs()>=h.bleed.until)return h.cond>=55?'trial':'gallop';
  if(h.cond<85&&h.rec.s===0&&!h.trialled&&h.cond>=55){why('a trial before its first start');return 'trial';}
  // a target within three weeks: sharpen it exactly as the race program would
  if(t){const pr=programFor(h);if(pr&&pr.N<=3&&pr.weeks.length){const k=pr.weeks[0].k;if(!BRK[k]&&k!=='rest'){why(`peaking for ${t.nm||'its target'}`);return k;}}}
  const F=focusOf(h);if(F&&(CONFIG.training[F].cond>=9||h.cond>=85)){why('your chosen focus');return F;}
  if(h.cond<70){why('building fitness');return 'gallop';}
  // fit enough to learn something: fix a habit first, then alternate a better work mate with the most useful skill work
  const s=focusSuggest(h),hab=s&&(h.quirks||[]).some(q=>q.seen&&FIXBY[q.k]===s.k);
  const okS=s&&focusOk(h,s.k)&&(CONFIG.training[s.k].cond>=9||h.cond>=86);
  if(hab&&okS){why(`fixing a habit: ${s.why}`);return s.k;}
  const m=autoMate(h),alt=(nowAbs()+(h.id.charCodeAt(h.id.length-1)||0))%2===0;
  if(m&&(alt||!okS)){if(apply)h.mateId=m.id;why(`working with ${m.name}, a better horse, to lift its class`);return 'mate';}
  if(okS){why(`skill work: ${s.why}`);return s.k;}
  why('holding its fitness');return 'gallop';
}

/* ---- the skills panel (More, then Career) ---- */
function tskHtml(){
  const pts=tskPts();
  return `<h2 style="font-size:24px;margin:18px 0 8px">Trainer skills</h2>
  <div class="card tsk"><div class="row" style="justify-content:space-between;gap:10px"><div class="note" style="margin:0">You earn ${TSK_PER_LEVEL} skill points every level. Each skill takes ${TSK_MAX} points; every point helps, the first ones most.</div><span class="pill ${pts?'y':''}">${pts} point${pts===1?'':'s'} to spend</span></div>
  ${TSK.map(s=>{const r=rk(s.k),full=r>=TSK_MAX;return `<div class="tskr"><div class="tskm"><div class="t">${esc(s.nm)}</div><div class="s">${esc(s.per)}${r<TSK_MAX?` · at ${r+1}/${TSK_MAX}: ${esc(s.eff(7.5*Math.pow((r+1)/10,.8)))}`:''}</div>
    <div class="pips p10">${Array.from({length:TSK_MAX},(_,i)=>`<i class="${i<r?'on':''}"></i>`).join('')}<span class="s">${r}/${TSK_MAX}${r?' · '+esc(s.eff(rkE(s.k))):' · not trained yet'}</span></div></div>
    <button class="btn sm ${pts&&!full?'pri':''}" data-act="tskUp" data-v="${s.k}" ${pts&&!full?'':'disabled'} aria-label="Add a point to ${esc(s.nm)}">${full?'Max':'+1'}</button></div>`;}).join('')}</div>`;
}

/* ---- one-off requests for a particular save, applied once when it loads ---- */
function oneOffs(){
  G.flags=G.flags||{};
  let did=false;
  // one-off fixes for a particular save go here, keyed on a flag so they run once (the old ones have all run)
  for(const r of G.card||[])if(r.nm==='King Charles III Stakes'&&r.prize<5e6&&!(G.done||{})[r.id])r.prize=5e6;   // the race went up to $5m: a card already drawn up for this week gets it too
  try{if(addHeadlines())did=true;}catch(e){console.error('Headline lots failed',e);UI.loadErr=(UI.loadErr||[]).concat(`headline lots: ${e.message}`);}   // any save: an open yearling sale gets its headline lots
  return did;
}

/* ---- owners send better horses as your reputation grows ---- */
function offerTalent(kind){const rep=G.rep||0,nw=kind==='new';
  let t=(nw?56:62)+rep*(nw?.28:.25)+level()*.15+rnd()*(nw?16:18);
  if(rep>=50&&chance(.06+rep/1000))t+=8+rnd()*8;   // now and then a genuine star
  return t;}
function offerForm(h){   // a raced horse's rating and record match what it can actually do
  if(h.age<3||chance(.3)){h.rt=0;h.form='';h.rec={s:h.age>=3?1:0,w:0,p:h.age>=3?1:0,t:0};h.earn=h.rec.p?ri(5,9)*1000:0;return h;}
  const ab=abilityOf(h),s=ri(3,8),w=Math.max(1,Math.round(s*clamp((ab-55)/90,.15,.5)));
  h.rt=Math.round(clamp(ab-ri(2,6),55,125));h.rec={s,w,p:ri(0,Math.min(2,s-w)),t:ri(0,1)};
  h.form=[...Array(Math.min(5,s))].map((_,i)=>i<w?'1':String(ri(2,7))).sort(()=>rnd()-.5).join('');
  h.earn=offerEarn(h);return h;}
function offerEarn(h){   // prize money to match the record: about what a horse of that rating collects in its races
  const R=h.rec,b=h.rt<70?24000:h.rt<80?32000:h.rt<90?48000:h.rt<100?75000:h.rt<110?130000:220000;
  return Math.round((R.w*b*.6+R.p*b*.2+R.t*b*.1+Math.max(0,R.s-R.w-R.p-R.t)*b*.02)*(.85+rnd()*.3)/100)*100;}
/* one slot, one runner: any extra entries in a slot race come out, keeping the one the market likes best */
function slotTrim(){
  let did=false;
  for(const r of G.card||[]){if(!r.slot||(G.done&&G.done[r.id]))continue;const s=slotOf(r),allow=s&&!s.lease?1:0,ns=G.noms.filter(n=>n.rid===r.id&&!slotDealFor({id:n.hid},r));if(ns.length<=allow)continue;   // runners in other holders' slots (agreed deals) don't use yours
    const pk=s&&!s.lease&&s.pick;
    const ff=G.ff&&G.ff[r.id],op=(ff&&ff.op)||{},hOf=id=>G.horses.find(x=>x.id===id);
    const keep=ns.slice().sort((a,b)=>((b.hid===pk)-(a.hid===pk))||((op[a.hid]??999)-(op[b.hid]??999))||((hOf(b.hid)?abilityOf(hOf(b.hid)):0)-(hOf(a.hid)?abilityOf(hOf(a.hid)):0))).slice(0,allow),out=ns.filter(n=>!keep.includes(n));
    G.noms=G.noms.filter(n=>!out.includes(n));
    if(ff){const inF=new Set(ff.hs.map(x=>x.id));
      for(const n of out){const i=ff.hs.findIndex(x=>x.t==='m'&&x.id===n.hid);if(ff.op)delete ff.op[n.hid];if(i<0)continue;   // the spot goes to another slot holder's runner, same barrier, similar ability
        const pool=(G.elite||[]).filter(h=>!inF.has(h.id)&&!h.injury&&!eliteResting(h)&&(!r.age||h.age===r.age)&&!String(h.loc).startsWith('OS'));
        const c=(pool.filter(h=>Math.abs(h.bestDist-r.d)<=400).length?pool.filter(h=>Math.abs(h.bestDist-r.d)<=400):pool).sort((a,b)=>{const o=hOf(n.hid),t=o?o.rt||0:100;return (Math.abs((a.rt||0)-t)-Math.abs((b.rt||0)-t))||(Math.abs(abilityOf(a)-(o?abilityOf(o):100))-Math.abs(abilityOf(b)-(o?abilityOf(o):100)));})[0];   // rated about the same as the one it replaces
        if(c){ff.hs[i]={t:'e',id:c.id,b:ff.hs[i].b};inF.add(c.id);}else ff.hs.splice(i,1);}
      ff.sig=G.noms.filter(n=>n.rid===r.id).map(n=>n.hid).sort().join(',');}
    if(typeof UI!=='undefined'&&UI.rd)delete UI.rd[r.id];
    const names=out.map(n=>(hOf(n.hid)||{}).name).filter(Boolean),kh=keep[0]&&hOf(keep[0].hid);
    news(`${G.stable} has one slot in ${theR(r.nm)}, so ${names.join(' and ')} ${names.length>1?'come':'comes'} out of the field${kh?` and ${kh.name} keeps the slot`:''}. To swap, withdraw the runner in the slot and enter the other one.`);did=true;}
  return did;}
function consoExcl(r){ // everyone in the main event that day
  const ev=(G.card||[]).find(x=>x.nm===r.conso&&x.season===r.season&&x.wk===r.wk);if(!ev)return new Set();
  let st=G.ff&&G.ff[ev.id];if(!st){try{prepRace(ev.id);}catch(e){}st=G.ff&&G.ff[ev.id];}
  return new Set(st?st.hs.map(x=>x.id):[]);}
/* a feature race added to the calendar shows up in the current week too, if its meeting hasn't been run yet */
function addNewFeatures(){
  if(!G.card||!G.card.length)return false;const wk=G.week,have=new Set(G.card.map(r=>r.nm));let did=false;
  const want=CONFIG.features.filter(f=>f.wk===wk&&!have.has(f.nm));if(!want.length)return false;
  let fresh;try{fresh=genCardFor(G.season,wk);}catch(e){return false;}
  for(const f of want){const nr=fresh.find(x=>x.feature&&x.nm===f.nm);if(!nr)continue;
    const same=G.card.find(x=>x.tr===nr.tr&&x.dow===nr.dow&&x.st===nr.st);
    if(same&&G.card.some(x=>x.tr===nr.tr&&x.dow===nr.dow&&G.done&&G.done[x.id]))continue;   // that meeting has already been run
    if(same){nr.going=same.going;nr.goingN=same.goingN;}
    while(G.card.some(x=>x.id===nr.id))nr.id+='x';
    G.card.push(nr);did=true;
    news(`New on the calendar: ${theR(nr.nm)} (${clsName(nr.cls)}, ${nr.d}m${nr.wfa?' WFA':''}, ${moneyK(nr.prize)}) at ${nr.tr}${nr.conso?`, for the best sprinters who aren't in ${theR(nr.conso)}`:''}.`);}
  if(did)G.card.sort((a,b)=>(a.order||0)-(b.order||0));
  return did;}
/* overseas trips: horses on the same flight out share the costs of flights, quarantine and stabling */
function tripGroupDisc(n){return n>=4?.4:n===3?.35:n===2?.25:0;}
function tripGroups(){const TG={};for(const x of G.horses||[])if(x.trainer==='me'&&x.trip){const k=x.trip.rg+':'+x.trip.depart;TG[k]=(TG[k]||0)+1;}return TG;}
function tripMates(o){return (G.horses||[]).filter(x=>x.trainer==='me'&&x.trip&&x.trip.rg===o.rg&&x.trip.depart===o.depart);}
function tripCostFor(o,n){const rg=o.rgn||CONFIG.regions[o.rg],travel=rg.flight*2+rg.qWeekly*(rg.preQ+rg.postQ)+rg.stable*2;
  return Math.round(travel*(1-tripGroupDisc(n)))+Math.round((o.prizeAud||0)*CONFIG.overseasMin.nomPct);}
/* gear: anything the stable suggests goes on automatically, unless you've taken it off yourself */
function gearNeeds(h){const need=new Map();for(const q of h.quirks||[]){const Q=QUIRKS[q.k];if(q.seen&&Q&&Q.fix&&!need.has(Q.fix))need.set(Q.fix,Q.nm);}
  if(h.temper>.6&&est(h,'temper').kn>.3&&!need.has('bl'))need.set('bl','a keen temperament');return need;}
function autoGear(h,quiet){if(!h||h.trainer!=='me'||(G.flags&&G.flags.noAutoGear))return 0;let n=0;
  for(const [k,why] of gearNeeds(h)){if(!GEAR[k]||(h.gear&&h.gear[k])||(h.gearOff&&h.gearOff[k]))continue;setGear(h,k,true);n++;
    if(typeof UI!=='undefined'&&UI.rd)for(const nm of G.noms||[])if(nm.hid===h.id)delete UI.rd[nm.rid];
    if(!quiet)news(`Gear change: ${h.name} will wear ${GEAR[k].nm.toLowerCase()} from now on, for ${String(why).charAt(0).toLowerCase()+String(why).slice(1)}.`);}
  return n;}
function autoGearAll(){let n=0;for(const h of G.horses||[])n+=autoGear(h);return n>0;}
/* ---- owner types: five kinds of owner, each reacting in their own way ---- */
const OWNER_TYPES={
  demanding:{nm:'Demanding',blurb:'Wants winners now. Losses and quiet spells sting, but they spend big and a big win thrills them.',
    pos:.85,neg:1.6,idle:1.6,inj:1.2,base:52,leave:26,wish:.3,wishK:['stakes','city','double','cupwin'],by:[10,14],miss:-22,met:22,send:.8,budget:1.35,talent:4},
  relaxed:{nm:'Relaxed',blurb:'In it for the fun. Patient with losses and spells, and rarely asks for much.',
    pos:1,neg:.5,idle:.35,inj:.6,base:66,leave:10,wish:.1,wishK:['maiden','cup','city'],by:[16,24],miss:-6,met:15,send:1,budget:.9,talent:0},
  social:{nm:'Big-day lover',blurb:'Loves a day out. A run in a feature race or a country cup makes them happy whatever the result.',
    pos:1,neg:.8,idle:1,inj:1,base:60,leave:18,wish:.22,wishK:['feature','cup','stakes'],by:[12,20],miss:-14,met:24,send:1.2,budget:1.1,talent:0,bigDay:5},
  investor:{nm:'Investor',blurb:'Watches the numbers. Prize money keeps them happy; a horse that costs money without earning it does not.',
    pos:1,neg:1.2,idle:1.8,inj:1.3,base:58,leave:22,wish:.2,wishK:['prize','double','city'],by:[12,18],miss:-16,met:20,send:.9,budget:1.25,talent:2,prizeMood:true},
  breeder:{nm:'Breeder',blurb:'Thinks long term. Black type matters most, and they hate seeing a horse hurt.',
    pos:1,neg:.7,idle:.3,inj:2.5,base:62,leave:14,wish:.15,wishK:['stakes','maiden'],by:[14,22],miss:-12,met:26,send:1,budget:1.15,talent:3,stakesBonus:12}};
function ownerType(name){if(!name)return 'relaxed';if(FAMOUS[name])return FAMOUS[name].type;G.ownerType=G.ownerType||{};let t=G.ownerType[name];
  if(!t||!OWNER_TYPES[t]){const ks=Object.keys(OWNER_TYPES).filter(k=>!OWNER_TYPES[k].special),cnt={};for(const k of ks)cnt[k]=0;for(const v of Object.values(G.ownerType))if(cnt[v]!=null)cnt[v]++;   // keep the mix even
    const lo=Math.min(...ks.map(k=>cnt[k])),opts=ks.filter(k=>cnt[k]===lo);t=opts[hash(G.seed+':own:'+name)%opts.length];G.ownerType[name]=t;}
  return t;}
function OT(name){return OWNER_TYPES[ownerType(name)];}
function ownerResultMood(h,r,k){const T=OT(h.owner),prize=k<CONFIG.prizeSplit.length?Math.round(r.prize*CONFIG.prizeSplit[k]):0;
  let d=T.prizeMood?(k===0?10+Math.min(12,prize/40000):prize>0?3:-4):k===0?(STAKES.includes(r.cls)?22:12):k<3?4:k<6?-1:-3;
  if(k===0&&STAKES.includes(r.cls)&&T.stakesBonus)d+=T.stakesBonus;
  famousRun(h,r,k);
  mood(h.owner,d);if(T.bigDay&&(r.feature||r.cup||STAKES.includes(r.cls)))mood(h.owner,T.bigDay,'raw');}
function cleanWishes(){let did=false;for(const [name,w] of Object.entries(G.wishes||{}))if(w&&w.k&&!WISH[w.k]){G.wishes[name]={cool:nowAbs()+2};did=true;}return did;}   // retired wish kinds (like asking for a particular track) are dropped quietly
/* ---- world rankings: the best horses on the planet by their best Group performance in the last 12 months, by distance ---- */
const WR_CATS=[['sprint','Sprinters','up to 1300m'],['mile','Milers','1301m to 2100m'],['stay','Stayers','2101m and beyond']];
const wrCat=d=>d<=1300?'sprint':d<=2100?'mile':'stay';
const wrScope=r=>!!(r.overseas||r.slot||['G1','G2','G3'].includes(r.cls));
function wrTrainer(h){if(h.trainer==='me')return G.trainer;const t=(G.rivals||[]).find(x=>x.id===h.trainer);return t?t.name:'';}
function wrRecord(r,e,k,fig,os){if(!wrScope(r)||k>5||!e||!e.h||!e.h.id)return;const h=e.h;if(!os&&!e.mine&&!h.elite&&!h.intl)return;if(os&&k>2&&!h.intl)return;fig=Math.min(fig,132);G.wr=G.wr||{};   // the established stars, your horses, and the placegetters in the big races abroad
  const W=G.wr[h.id]||(G.wr[h.id]={e:[]});Object.assign(W,{nm:h.name,fl:h.flag||regionOf(h.loc)||h.loc||'',mine:!!e.mine,tr:wrTrainer(h)});
  W.e.unshift([wrCat(r.d),Math.round(fig),nowAbs(),r.nm,k+1]);W.e=W.e.slice(0,10);}
function wrOverseas(r){ // the big races abroad are run in the background too, so the overseas stars get their figures
  try{const field=buildField(r,[]),an=analyse(fieldInput(r,field),GAMEW,{sims:1,seed:hash(r.id)}),res=quickRace(an,r.d,hash(r.id));let beaten=0;
    res.order.forEach((i,k)=>{if(k)beaten+=res.margins[k]||0;const h=field[i].h;
      if(h.intl){intlRan(h,r);h.form=((h.form||'')+(k>=9?'0':String(k+1))).slice(-10);let f=clamp(h.rt+(k===0?1:0)-beaten*.8+gauss()*1.2,h.rt-6,h.rt+3);if(k<=3)f=Math.max(f,h.rt-2-k);/* a star in the first four has run close to its rating */wrRecord(r,field[i],k,f,true);if(k===0)h.rt=Math.min(132,h.rt+1);else if(k>5)h.rt=Math.max(112,h.rt-1);}
      else if(k<6)wrRecord(r,field[i],k,Math.min(115,r.par+4+DF().rival+(k===0?2:0)-beaten*1.6),true);});}catch(e){}}   // a one-off runner abroad can't crowd the real stars out of the top ten
function wrTable(cat,n){const now=nowAbs(),out=[];for(const [id,W] of Object.entries(G.wr||{})){let best=null;for(const x of W.e)if(x[0]===cat&&now-x[2]<=52&&(!best||x[1]>best[1]))best=x;if(best)out.push({id,W,best});}
  out.sort((a,b)=>b.best[1]-a.best[1]||a.best[2]-b.best[2]);return n?out.slice(0,n):out;}
function wrWeekly(){const now=nowAbs();intlInit();intlWeekly();if(!G.wr)return;
  for(const [id,W] of Object.entries(G.wr)){W.e=W.e.filter(x=>now-x[2]<=52);if(!W.e.length)delete G.wr[id];}
  const ids=Object.keys(G.wr);if(ids.length>420){const best=id=>Math.max(...G.wr[id].e.map(x=>x[1]));ids.sort((a,b)=>best(a)-best(b)).slice(0,ids.length-420).forEach(id=>delete G.wr[id]);}
  if([1,14,27,40].includes(G.week)){const tops=WR_CATS.map(([c,l])=>{const t=wrTable(c,1)[0];return t?`${t.W.nm} (${t.best[1]}) tops the ${l.toLowerCase()}`:null;}).filter(Boolean);if(tops.length)news(`World rankings: ${tops.join(', ')}.`);}}
function wrSeed(){if(G.wr)return false;G.wr={};const now=nowAbs();   // a starting table from current ratings, replaced by real figures as the races are run
  for(const h of [...(G.elite||[]),...G.horses.filter(x=>x.trainer==='me')])if(h.rt>=100&&h.age>=3){const W=G.wr[h.id]={nm:h.name,fl:h.flag||regionOf(h.loc)||h.loc||'',mine:h.trainer==='me',tr:wrTrainer(h),e:[]};W.e.push([wrCat(h.bestDist||1400),h.rt,now-30,'',0]);}
  return true;}
/* ---- the international stars: a standing roster of the world's elite, who run in the big races abroad (and come for our cups) ---- */
const INTL_NAMES={
  JP:[['Sakura','Kaze','Hoshi','Tenku','Raiden','Akatsuki','Gin','Yume','Daichi','Sora','Hikari','Tsubasa'],[' Thunder',' Crown',' Miracle',' Express',' Wing',' Spirit',' Dream',' Blade',' Comet',' Legend']],
  IRE:[['Galway','Kildare','Ballymore','Wicklow','Connemara','Kerry','Tipperary','Shannon','Moher','Donegal'],[' Tempest',' Legend',' Comet',' Rover',' Prince',' Gale',' Lass',' Chieftain',' Storm',' Glory']],
  UK:[['Avalon','Regent','Cotswold','Windsor','Thames','Sovereign','Highland','Chester','Bramley','Kingsway'],[' Arrow',' Storm',' Mist',' Rising',' Knight',' Lady',' Banner',' Charge',' Echo',' Rose']],
  FR:[['Belle','Prince','Étoile','Mistral','Rêve','Soleil','Fleur','Roi','Reine','Lune'],[' de Chantilly',' du Nord',' Royale',' Filante',' d’Or',' de Minuit',' Bleu',' Magique',' du Soir',' Céleste']],
  HK:[['Golden','Jade','Lucky','Happy','Victory','Ocean','Dragon','Glorious','Silver','Bright'],[' Harbour',' Fortune',' Peak',' Thunder',' Prosperity',' Spirit',' Star',' Treasure',' Pearl',' Express']],
  USA:[['Kentucky','Saratoga','Liberty','Bluegrass','Belmont','Dixie','Prairie','Yankee','Cimarron','Laurel'],[' Blaze',' Spirit',' Charge',' Bandit',' Thunder',' Outlaw',' Legend',' Rocket',' Rebel',' Gold']],
  UAE:[['Desert','Meydan','Arabian','Dune','Oasis','Mirage','Sultan','Emerald','Sahara','Falaj'],[' Falcon',' Mirage',' Sultan',' Prince',' Wind',' Storm',' Pearl',' Jewel',' Star',' Gold']]};
const INTL_BLOCK=['Golden Sixty','Romantic Warrior','Equinox','Frankel','Enable','Winx','Baaeed','Ace Impact','Auguste Rodin','City Of Troy','Almond Eye','Deep Impact','Desert Crown','Lord Kanaloa','Liberty Island','Kingman','Golden Pearl'];
const INTL_PLAN={sprint:['HK','HK','HK','JP','JP','UK','UK','USA','USA','IRE','UAE','FR'],mile:['JP','JP','JP','HK','HK','UK','UK','IRE','IRE','FR','FR','USA'],stay:['JP','JP','JP','IRE','IRE','IRE','UK','UK','FR','FR','UAE','USA']};
const INTL_TOP=[129,127,126,124,123,122,121,120,119,118,117,116];
function intlName(rg,used){const L=INTL_NAMES[rg]||INTL_NAMES.UK;for(let t=0;t<80;t++){const a=pick(L[0]),b=pick(L[1]),n=(a+b).trim();if(b.includes(a)||a.includes(b.trim())||n.length>20)continue;if(!used.has(n)&&!INTL_BLOCK.includes(n)&&!nameRecentTemp(n)){nameNoteTemp(n);return n;}}return pick(L[0])+' '+pick(L[1]).trim()+' '+ri(2,9);}
function makeStar(cat,rg,rating,age,used){
  const rv=pick(G.rivals.filter(x=>x.st==='OS:'+rg))||pick(G.rivals),h=genRival({st:'OS:'+rg,par:rating+4,cls:'G1',feature:true,age,d:cat==='sprint'?1200:cat==='mile'?1600:2400},rv);
  const stam=cat==='sprint'?.05+rnd()*.1:cat==='mile'?.3+rnd()*.15:.65+rnd()*.25;
  Object.assign(h,{name:intlName(rg,used),flag:rg,intl:true,cat,rt:rating,stam,bestDist:Math.round((1000+stam*2000)/100)*100,es:cat==='sprint'?.6+rnd()*.3:cat==='mile'?.35+rnd()*.3:.15+rnd()*.3,injury:null,cond:95,fatigue:0});
  delete h.temp;h.peak=Math.max(h.peak,age);h.form=pick(rating>=124?['1121','2111','1311','1112','1211']:['2131','1321','3112','2141','1231']);h.lastRun=nowAbs()-ri(3,6);h.talent=clamp(h.talent*(rating+3)/Math.max(60,abilityOf(h)),36,140);used.add(h.name);return h;}
function intlInit(){
  if(G.intl&&G.intl.length)return false;const used=new Set([...(G.horses||[]),...(G.elite||[])].map(h=>h.name)),now=nowAbs();G.intl=[];
  for(const cat of ['sprint','mile','stay']){const rgs=[...INTL_PLAN[cat]].sort(()=>rnd()-.5),placed={};
    rgs.forEach((rg,i)=>{const rating=Math.round(INTL_TOP[i]+gauss()*.8),h=makeStar(cat,rg,rating,ri(4,6),used);G.intl.push(h);
      const races=CONFIG.overseas.filter(o=>wrCat(o.d)===cat&&!o.age&&!o.hcp&&(o.sex!=='F'||['F','M'].includes(h.sex))&&(!o.minAge||h.age>=o.minAge)),score=o=>(placed[o.nm]||0)*10-(o.rg===rg?5:0)+rnd()*3,race=[...races].sort((a,b)=>score(a)-score(b))[0];   // last season's best run: one winner per race, then the placings
      const pos=race?Math.min(6,(placed[race.nm]=(placed[race.nm]||0)+1)):0;
      G.wr=G.wr||{};G.wr[h.id]={nm:h.name,fl:rg,mine:false,tr:wrTrainer(h),e:[[cat,rating,now-ri(6,40),race?race.nm:'',pos]]};});}
  if(G.wr)for(const [id,W] of Object.entries(G.wr)){const own=(G.horses||[]).some(h=>h.id===id),el=(G.elite||[]).some(h=>h.id===id),st=G.intl.some(h=>h.id===id);if(!own&&!el&&!st)delete G.wr[id];}   // clear one-off runners out of the table
  return true;}
function intlFor(r,out,n,homeOnly){ // stars for a race: the right trip, fit and fresh, home horses first
  if(!G.intl)return [];const cat=wrCat(r.d),rg=r.overseas?r.st.slice(3):null,inF=new Set(out.map(e=>e.h.id)),now=nowAbs();
  const ok=G.intl.filter(h=>!inF.has(h.id)&&intlTripOK(h,r)&&!intlResting(h,r)&&!h.injury&&h.age>=3&&(!r.age||h.age===r.age)&&(!r.minAge||h.age>=r.minAge)&&(r.sex!=='F'||['F','M'].includes(h.sex))&&!(h.lastRun!=null&&now-h.lastRun<2)&&(!homeOnly||h.flag===rg));
  if(!homeOnly&&(r.prize||0)>=2e6&&ok.length<2)for(const h of G.intl)if(ok.length<2&&!ok.includes(h)&&!inF.has(h.id)&&intlTripOK(h,r)&&!intlResting(h,r,true)&&!h.injury&&h.age>=3&&(!r.age||h.age===r.age)&&(!r.minAge||h.age>=r.minAge)&&(r.sex!=='F'||['F','M'].includes(h.sex)))ok.push(h);   // the richest races always draw a couple of the world's best
  return ok.map(h=>({h,s:(h.flag===rg?8:0)+h.rt+rnd()*6})).sort((a,b)=>b.s-a.s).slice(0,n).map(x=>x.h);}
function intlWeekly(){if(!G.intl)return;
  for(const h of G.intl){h.fatigue=Math.max(0,(h.fatigue||0)-.25);h.cond=95;h.injury=null;}   // kept at their peak between runs by their own stables
  if(G.week===1){const used=new Set(G.intl.map(h=>h.name));G.intl.forEach((h,i)=>{h.age++;if(h.age>=7||(h.sex!=='C'&&h.sex!=='H'&&h.age>=6)){const nh=makeStar(h.cat,h.flag,Math.round(118+rnd()*8),3+ri(0,1),used);G.intl[i]=nh;news(`${h.name} (${h.flag}) has retired. Watch out for ${nh.name}, the new star from ${({JP:'Japan',HK:'Hong Kong',UK:'Britain',IRE:'Ireland',FR:'France',USA:'America',UAE:'Dubai'})[h.flag]||h.flag}.`);}});}}
