/* ================= CAREER 2: difficulty, levels & goals, breeding, owners, rivals, gear, race-day weather ================= */
const DIFFS={easy:{nm:'Easy',money:1.3,prize:1.25,cost:.85,rival:-3,gift:1.5,inj:.7,note:'More money, softer rivals, fewer injuries'},
  normal:{nm:'Normal',money:1,prize:1,cost:1,rival:0,gift:1,inj:1,note:'The standard game'},
  hard:{nm:'Hard',money:.8,prize:.85,cost:1.15,rival:3,gift:.5,inj:1.3,note:'Tighter money, tougher rivals, more injuries'}};
const ECON={generous:{nm:'Generous',prize:1.25,cost:.85,note:'Bigger cheques, smaller bills'},std:{nm:'Standard',prize:1,cost:1,note:'The standard game'},tight:{nm:'Tight',prize:.6,cost:1.3,note:'Prize money and stud fees are harder to come by, and everything costs more'}};   // money only: separate from how hard the racing is
let _dfK='',_dfV=null;
const DF=()=>{const d=DIFFS[(G&&G.diff)||'normal']||DIFFS.normal,e=ECON[(G&&G.econ)||'std']||ECON.std;if(e===ECON.std)return d;const k=((G&&G.diff)||'normal')+'|'+G.econ;if(k!==_dfK){_dfK=k;_dfV={...d,cost:d.cost*e.cost};}return _dfV;};

/* ---- trainer level ---- */
const xpFor=L=>50*L*(L-1);
function level(){let L=1;while(L<60&&(G.xp||0)>=xpFor(L+1))L++;return L;}
const PERKS=[{lv:3,k:'j4',txt:'Four-star jockeys will ride for you'},{lv:5,k:'owners',txt:'Owners bring bigger budgets'},{lv:6,k:'sat',txt:'Open satellite stables in other states'},
  {lv:8,k:'topsires',txt:'Book the top stallions for your mares'},{lv:10,k:'j5',txt:'Five-star jockeys will ride for you'},{lv:10,k:'overseas',txt:'Overseas invitations'},{lv:14,k:'owners2',txt:'Wealthy owners come knocking'}];
const hasPerk=k=>{const p=PERKS.find(x=>x.k===k);return !p||level()>=p.lv;};
const perkLv=k=>(PERKS.find(x=>x.k===k)||{lv:1}).lv;
const boxesAt=L=>{if(L<=4)return [4,5,5,6][Math.max(1,L)-1];const m=Math.min(L,35);return Math.floor(3.6+.4*m+.021*m*m)+(L>35?Math.floor((L-35)*1.4):0)+(L>=18?4:0)+(L>=35?8:0);};   // 4 at level 1, 9 at 10, 21 at 18, 55 at 35
const nextBoxLv=()=>{const L=level(),b=boxesAt(L);for(let k=L+1;k<=60;k++)if(boxesAt(k)>b)return k;return null;};
const boxes=()=>{const b=boxesAt(level())+(G&&G.brd?10:0);return G&&G.hk?Math.max(b,G.hk.boxes||0):b;};
const inWorkCount=()=>G.horses.filter(h=>h.trainer==='me'&&h.age>=2&&['training','spelling','quarantine','injured'].includes(h.status)).length;
const hasRoom=(n=1)=>inWorkCount()+n<=boxes();
function addXp(n){
  const before=level(),b0=boxesAt(before);G.xp=(G.xp||0)+Math.round(n);const after=level(),nb=boxesAt(after)-b0;
  if(after>before){const p=PERKS.filter(x=>x.lv>before&&x.lv<=after);news(`Level up! ${G.stable} reaches level ${after}${p.length?`: ${p.map(x=>x.txt.toLowerCase()).join('; ')}`:''}. Stable boxes: ${boxes()}${nb>0?` (+${nb})`:''}. ${TSK_PER_LEVEL*(after-before)} trainer skill points to spend in More, then Career.`);
    (G.toasts||(G.toasts=[])).push(`Level ${after}!${p.length?' '+p.map(x=>x.txt).join('. ')+'.':''} +${TSK_PER_LEVEL*(after-before)} skill points.`);}
}
/* ---- goals ---- */
const won=nm=>G.honours.some(x=>x.nm===nm);
const GOALS=[
  {id:'start',nm:'First starter',xp:20,ok:()=>G.careerStats.s>=1},
  {id:'win',nm:'First winner',xp:60,cash:5000,ok:()=>G.careerStats.w>=1},
  {id:'metro',nm:'Metro winner',xp:120,ok:()=>G.flags.metroWin},
  {id:'yearling',nm:'Buy a yearling at auction',xp:60,ok:()=>G.flags.boughtLot},
  {id:'w10',nm:'10 wins in a season',xp:200,ok:()=>G.stats.w>=10},
  {id:'stakes',nm:'Stakes winner',xp:250,ok:()=>G.flags.stakesWin},
  {id:'ten',nm:'10 horses in work',xp:150,ok:()=>inWorkCount()>=10},
  {id:'stud',nm:'Stand a stallion at stud',xp:200,ok:()=>(G.studs||[]).length>0},
  {id:'m1',nm:'$1m prize money in a season',xp:300,ok:()=>G.stats.prize>=1e6},
  {id:'r100',nm:'A horse rated 100+',xp:300,ok:()=>G.horses.some(h=>h.trainer==='me'&&h.rt>=100)},
  {id:'bred',nm:'Breed a winner',xp:300,ok:()=>G.flags.bredWin},
  {id:'w25',nm:'25 wins in a season',xp:400,ok:()=>G.stats.w>=25},
  {id:'states',nm:'Win in all six states',xp:400,ok:()=>STATES.every(s=>(G.flags.wonIn||{})[s])},
  {id:'g1',nm:'Group 1 winner',xp:600,cash:50000,ok:()=>G.careerStats.g1>=1},
  {id:'os',nm:'Win a race overseas',xp:800,cash:100000,ok:()=>G.flags.osWin},
  {id:'prem',nm:'Win your state premiership',xp:1000,cash:100000,ok:()=>G.flags.premWin},
  {id:'slipper',nm:'Win the Golden Slipper',xp:1200,ok:()=>won('Golden Slipper Stakes')},
  {id:'cox',nm:'Win the Cox Plate',xp:1200,ok:()=>won('W.S. Cox Plate')},
  {id:'everest',nm:'Win The Everest',xp:1500,ok:()=>won('The Everest')},
  {id:'cup',nm:'Win the Melbourne Cup',xp:1500,ok:()=>won('Melbourne Cup')}];
function checkGoals(){
  G.flags=G.flags||{};
  for(const g of GOALS){if(G.goals[g.id])continue;let ok=false;try{ok=!!g.ok();}catch(e){}
    if(ok){G.goals[g.id]={s:G.season,w:G.week};addXp(g.xp);if(g.cash)book(`Goal bonus: ${g.nm}`,g.cash);
      news(`Goal reached: ${g.nm} (+${g.xp} XP${g.cash?`, ${moneyK(g.cash)} bonus`:''}).`);(G.toasts||(G.toasts=[])).push(`Goal reached: ${g.nm}`);}}
}
const STAKES=['L','G3','G2','G1'];
function onResult(r,field,res){
  G.flags=G.flags||{};G.h2h=G.h2h||{};
  res.order.forEach((idx,k)=>{const e=field[idx],h=e.h;
    if(h.elite){(h.last=h.last||[]).unshift({nm:r.nm,pos:k+1,n:field.length,s:G.season,w:G.week});h.last=h.last.slice(0,6);}
    if(!e.mine)return;
    addXp(2+(k<3?4:0)+(k===0?({country:20,provincial:30,metro:45}[r.tier]||30)*({L:2,G3:2.5,G2:3.2,G1:5.5}[r.cls]||1)*(r.prize>=3e6?1.5:1):0));
    if(k===0){if(r.tier==='metro'&&!r.overseas)G.flags.metroWin=1;if(STAKES.includes(r.cls))G.flags.stakesWin=1;if(r.overseas)G.flags.osWin=1;else(G.flags.wonIn=G.flags.wonIn||{})[r.st]=1;if(h.bred)G.flags.bredWin=1;}
    if(h.owner&&h.share<1)ownerResultMood(h,r,k);
    field.forEach((e2,j)=>{if(!e2.h.elite)return;const pj=res.order.indexOf(j),key=h.id+'|'+e2.h.id,v=G.h2h[key]||(G.h2h[key]=[0,0]);v[k<pj?0:1]++;});
  });
  rivalryResult(r,field,res);sgResult(r,field,res);storyResult(r,field,res);
  checkGoals();
}

/* ---- owners ---- */
function mood(name,dl,kind){if(!name)return;G.ownerMood=G.ownerMood||{};const T=OT(name);let d=dl;   // each kind of owner takes things differently
  if(kind==='idle')d*=T.idle;else if(kind==='inj')d*=T.inj;else if(kind!=='raw')d*=d>=0?T.pos:T.neg;
  G.ownerMood[name]=clamp((G.ownerMood[name]??T.base)+d,0,100);}
const moodWord=v=>v>=80?'Delighted':v>=60?'Happy':v>=40?'Patient':v>=25?'Frustrated':'Ready to leave';
function ownersList(){const by={};for(const h of G.horses)if(h.trainer==='me'&&h.owner&&h.share<1)(by[h.owner]=by[h.owner]||[]).push(h);
  return Object.entries(by).map(([name,hs])=>({name,hs,mood:(G.ownerMood||{})[name]??OT(name).base,type:ownerType(name)})).sort((a,b)=>a.mood-b.mood);}
function ownersWeekly(){
  for(const o of ownersList()){
    const T=OT(o.name);let d=(T.base-o.mood)*.03;for(const h of o.hs)if(h.status==='training'&&h.cond>=75&&daysSince(h)>=49)d-=1.5*T.idle;
    mood(o.name,d,'raw');const m=G.ownerMood[o.name];
    if(G.brd&&o.name===brdOf(G.brd.k).nm)continue;   // the contract holds whatever the mood; they judge you at season's end
    if(m<T.leave){for(const h of o.hs){farewell(h,'moved');G.horses=G.horses.filter(x=>x!==h);G.noms=G.noms.filter(n=>n.hid!==h.id||G.done[n.rid]);}
      news(`${o.name} has moved ${o.hs.length>1?'their horses':o.hs[0].name} to another stable.`);repAdj(-2,'Owners leaving');delete G.ownerMood[o.name];famousFallout(o.name);}
    else if(m>85&&chance(.07*T.send)&&hasRoom()){const h=offerForm(genHorse({age:ri(2,4),talent:offerTalent('happy')+T.talent,loc:G.home,cond:45}));
      offerHorse(o.name,h,'happy');}
  }
}
function ownerBudgetMult(){return (hasPerk('owners')?1.25:1)*(hasPerk('owners2')?1.6:1)*(1+level()*.02);}

/* ---- breeding ---- */
const COVER={from:6,to:20};
const coveringOpen=()=>G.week>=COVER.from&&G.week<=COVER.to;
function removeHorse(h,fate){farewell(h,fate||'retired');G.horses=G.horses.filter(x=>x!==h);G.noms=G.noms.filter(n=>n.hid!==h.id||G.done[n.rid]);}
/* breeding follows ownership: an owner's horse goes to the owner's breeding, and a part-owner keeps only their share */
const myShare=h=>clamp(h.share??1,0,1);
function ownersBreed(h,kind){if(h.owner)mood(h.owner,4);removeHorse(h,kind);news(`${h.name} retires to ${kind==='stud'?'stud':'the broodmare paddock'} for ${h.owner||'its owners'}. It's their horse, so the foals and fees are theirs.`);}
function toBroodmare(h){
  const sh=myShare(h);if(sh<=0){ownersBreed(h,'broodmare');return;}
  G.mares.push({share:sh,owner:sh<1?(h.owner||null):null,id:h.id,name:h.name,talent:h.talent,stam:h.stam,es:h.es,tof:h.tof,temper:h.temper,sound:h.sound,going:h.going,age:h.age,sireId:h.sireId,wins:h.rec.w,
    stakes:STAKES.reduce((a,c)=>a+(h.wins[c]||0),0),silks:h.silks,cover:null,foals:0});
  removeHorse(h,'broodmare');news(`${h.name} retires to the broodmare paddock${sh<1?`, still ${Math.round(sh*100)}% yours: you get that share of each foal`:''}.`);
}
function studFee(h){const q=clamp((h.talent-50)/70),sw=STAKES.reduce((a,c)=>a+(h.wins[c]||0),0);return Math.round((5000+q*q*90000+sw*15000+(h.wins.G1||0)*40000)/2500)*2500;}
function standAtStud(h){
  const sh=myShare(h);if(sh<=0){ownersBreed(h,'stud');return;}
  const s={share:sh,id:'own'+h.id,name:h.name,q:clamp((h.talent-50)/70),stam:h.stam,es:h.es,fee:studFee(h),run:0,win:0,sw:0,owned:true,horse:{tof:h.tof,temper:h.temper,sound:h.sound,going:h.going}};
  G.sires.push(s);(G.studs=G.studs||[]).push(s.id);removeHorse(h,'stud');news(`${h.name} retires to stud. Service fee ${moneyK(s.fee)}${sh<1?`; you own ${Math.round(sh*100)}% and get that share of the fees`:''}.`);checkGoals();
}
const canStud=h=>['C','H'].includes(h.sex)&&(h.rt>=85||STAKES.some(c=>h.wins[c]));
function sireChoices(){const top=hasPerk('topsires');return G.sires.filter(s=>s.owned||top||s.q<.75).sort((a,b)=>(!!b.owned-!!a.owned)||b.fee-a.fee);}
function bookCover(m,sireId){const s=G.sires.find(x=>x.id===sireId);if(!s)return;const fee=Math.round((s.owned?s.fee*(1-(s.share??1)):s.fee)*(m.share??1));if(fee)book(`Service fee: ${m.name} to ${s.name}`,-fee);m.cover={sireId,s:G.season};
  news(`${m.name} is booked to ${s.name}${fee?` (${moneyK(fee)})`:''}.`);}
function genFoal(m,s){
  const mq=clamp((m.talent-45)/70),sh=s.horse||{};
  const h=genHorse({sire:s,age:0,talent:clamp(46+s.q*24+mq*24+gauss()*9+(hasEst('studfarm')?2:0),36,132),status:'foal',loc:G.home,silks:G.silks,cond:10});
  h.stam=clamp((s.stam+m.stam)/2+gauss()*.1);h.bestDist=Math.round((1000+h.stam*2000)/100)*100;h.es=clamp((s.es+m.es)/2+gauss()*.1);
  h.tof=clamp(((sh.tof??h.tof)+m.tof)/2+gauss()*.1);h.temper=clamp(((sh.temper??.35)+m.temper)/2+gauss()*.1);h.sound=clamp(((sh.sound??.68)+m.sound)/2+gauss()*.08);
  h.going=h.going.map((g,i)=>clamp(((sh.going?sh.going[i]:g)+m.going[i])/2+gauss()*.08));
  h.dam=m.name;h.bred=true;h.trainer='me';h.share=m.share??1;if(h.share<1)h.owner=m.owner||`${m.name} partners`;h.status='foal';h.training='spell';return h;
}
function breedingRollover(){
  for(const h of G.horses)if(h.status==='foal'&&h.age>=1){h.status='breaking';h.breakWeeks=26;news(`${h.name} is a yearling and starts its education.`);}
  for(const m of G.mares){m.age++;if(m.cover){const s=G.sires.find(x=>x.id===m.cover.sireId);
    if(s&&chance(m.age>16?.6:.85)){const f=genFoal(m,s);G.horses.push(f);m.foals++;news(`${m.name} has a ${f.sex==='F'?'filly':'colt'} by ${s.name}: ${f.name}.`);}
    else news(`${m.name} missed to ${s?s.name:'her stallion'} this year.`);m.cover=null;}}
  G.mares=G.mares.filter(m=>{if(m.age>=21){news(`${m.name} is retired from breeding.`);return false;}return true;});
}
function studWeekly(){
  const n=G.mares.length,f=G.horses.filter(h=>h.status==='foal').length;
  if(n&&!hasEst('studfarm'))book(`Broodmares (${n}): agistment`,-130*G.mares.reduce((a,m)=>a+(m.share??1),0)*CONFIG.states[G.home].costMult*DF().cost);
  if(f&&!hasEst('studfarm'))book(`Foals (${f}): agistment`,-90*G.horses.filter(h=>h.status==='foal').reduce((a,h)=>a+(h.share??1),0)*CONFIG.states[G.home].costMult*DF().cost);
  if(G.week===COVER.to)for(const id of G.studs||[]){const s=G.sires.find(x=>x.id===id);if(!s)continue;
    const books=Math.round(clamp(25+s.q*90+s.sw*6+s.win*.5,15,160));book(`Stud fees: ${s.name} (${books} mares${(s.share??1)<1?`, your ${Math.round(s.share*100)}%`:''})`,s.fee*books*.55*(s.share??1)*econPrize());news(`${s.name} covered ${books} outside mares this season.`);}
  if(G.week===COVER.from&&G.mares.length)news('The breeding season is open: book your mares to a stallion (More › Stud).');
}

/* ---- gear, gelding ---- */
function setGear(h,k,on){h.gear=h.gear||{};h.gear[k]=!!on;}
function geld(h){if(!['C','H'].includes(h.sex))return;h.sex='G';h.temper=clamp(h.temper*.7);h.sound=clamp(h.sound+.03);
  h.injury={type:'gelding recovery',weeks:2};h.status='injured';G.noms=G.noms.filter(n=>n.hid!==h.id||G.done[n.rid]);news(`${h.name} has been gelded and will be back in work in two weeks.`);liftGeld(h);}
function gearPenalty(h){const kp=Math.max(0,h.temper-.45)*.35*(h.gear&&h.gear.bl?.35:1);const wind=((h.vet&&/wind/i.test(h.vet))||h.sound<.42)&&!(h.gear&&h.gear.tt)?.05:0;return kp+wind;}

/* ---- race-day weather and scratchings ---- */
function raceDayWeather(){
  if(G.weatherWk===nowAbs())return [];G.weatherWk=nowAbs();
  const mine=new Set(G.noms.map(n=>n.rid)),meets={},out=[];
  for(const r of G.card)if(mine.has(r.id)&&!r.overseas&&!G.done[r.id])meets[r.tr+'|'+r.dow]=1;
  for(const key of Object.keys(meets)){const [tr,dow]=key.split('|'),rs=G.card.filter(r=>r.tr===tr&&String(r.dow)===dow&&!G.done[r.id]),r0=rs[0];
    const gi=GOINGS.indexOf(r0.going);if(gi<0)continue;const p=(rainOf(r0)??25)/100;let wetter,ng;
    if(chance(p)){wetter=true;ng=GOINGS[clamp(gi+(p>=.8&&chance(.4)?2:1),0,3)];}else if(p<.2&&gi>=2&&chance(.5)){wetter=false;ng=GOINGS[gi-1];}else continue;
    if(ng===r0.going)continue;
    const nn={Firm:2,Good:4,Soft:6,Heavy:8}[ng]+ri(0,1),was=`${r0.going} ${r0.goingN}`;
    for(const r of rs){r.was=was;r.going=ng;r.goingN=nn;}
    const msg=`${wetter?'Rain':'The track is drying'} at ${tr}: now ${ng} ${nn} (was ${was}).`;news(msg);out.push({msg,tr});}
  return out;
}
function scratchRunner(n){
  const r=raceById(n.rid),h=G.horses.find(x=>x.id===n.hid);if(!h)return;
  G.noms=G.noms.filter(x=>x!==n);hbook(h,`${h.name}: scratching fee`,-CONFIG.costs.scratch);
  const excused=r&&r.was&&['Soft','Heavy'].includes(r.going)&&est(h,'going',(h.going[2]+h.going[3])/2).v<.5;
  if(h.owner&&h.share<1&&!excused)mood(h.owner,-3);
  news(`${h.name} is scratched from the ${r?r.nm:'race'}${excused?' after the rain':''}.`);
}

/* ---- older saves ---- */
function migrate(g){
  if(!g.stamV){for(const s of g.sires||[])if(!s.owned)s.stam=Math.pow(s.stam,STAMK);g.stamV=2;} // sires lean to speed, as new games do
  for(const A of Object.values(g.agg||{}))if(A&&A.cl&&A.cl['Benchmark 84–88']){const o=A.cl['Benchmark 84–88'],n=A.cl['Benchmark 80–88']||(A.cl['Benchmark 80–88']=[0,0,0,0]);o.forEach((v,i)=>n[i]+=v);delete A.cl['Benchmark 84–88'];}
  g.diff=g.diff||'normal';g.xp=g.xp||0;g.goals=g.goals||{};g.mares=g.mares||[];g.studs=g.studs||[];g.ownerMood=g.ownerMood||{};g.h2h=g.h2h||{};g.flags=g.flags||{};
  if(g.tut==null)g.tut=99;g.slot=g.slot||1;
  for(const h of g.horses||[])if(h.trainer==='me'&&!h.quirks)h.quirks=rollQuirks();
  if(!g.trophies)g.trophies=(g.honours||[]).map(x=>({s:x.s,w:0,nm:x.nm,cls:'G1',h:x.h}));g.hof=g.hof||[];g.seasonHist=g.seasonHist||(g.awards||[]).map(a=>({s:a.s,w:a.wins,st:a.starts,prize:a.prize,g1:a.g1})).reverse();
  return g;
}
