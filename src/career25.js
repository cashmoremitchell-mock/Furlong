/* ================= CAREER 25: big-stable overheads and fee deals, season goals, trainer rivalries, retirement send-offs,
   broodmares from the big breeders, and skipping ahead to the next target ================= */
/* ---- money: a big stable costs more to run, and the big owners drive a hard bargain on fees ---- */
function overheadWeekly(){const n=G.horses.filter(h=>h.trainer==='me'&&['training','spelling','injured','quarantine','overseas'].includes(h.status)).length;
  if(n>20)book(`Big-stable overheads (${n} horses)`,-Math.round(Math.pow(n-20,1.4)*600*DF().cost));}
const feeCut=h=>h&&h.feeCut?1-h.feeCut:1;
/* ---- season goals: pick three at the start of each season ---- */
const SG_DEF={
  wins:{t:o=>`Win ${o.n} races`,ok:o=>G.stats.w>=o.n,prog:o=>`${G.stats.w} of ${o.n}`},
  prize:{t:o=>`Earn ${moneyK(o.n)} in prize money`,ok:o=>G.stats.prize>=o.n,prog:o=>`${moneyK(G.stats.prize)} of ${moneyK(o.n)}`},
  g1:{t:o=>o.n>1?`Win ${o.n} Group 1s`:'Win a Group 1',ok:o=>G.stats.g1>=o.n,prog:o=>`${G.stats.g1} of ${o.n}`},
  sydg1:{t:()=>'Win a Group 1 in Sydney',ok:o=>(o.c||0)>=1},
  melbg1:{t:()=>'Win a Group 1 in Melbourne',ok:o=>(o.c||0)>=1},
  os:{t:()=>'Win a race overseas',ok:o=>(o.c||0)>=1},
  twoyo:{t:o=>`Win ${o.n} races with two-year-olds`,ok:o=>(o.c||0)>=o.n,prog:o=>`${o.c||0} of ${o.n}`},
  stakes:{t:o=>`Win ${o.n} stakes races`,ok:o=>(o.c||0)>=o.n,prog:o=>`${o.c||0} of ${o.n}`},
  prem:{t:o=>`Finish top ${o.n} in the ${G.home} premiership`,ok:()=>false,end:o=>{const T=premTables()[G.home]||[],i=T.findIndex(x=>x.key==='me');return i>=0&&i<o.n&&T[i].w>0;},prog:o=>{const T=premTables()[G.home]||[],i=T.findIndex(x=>x.key==='me');return i>=0&&T[i].w?`${ordN(i)} now`:'not ranked yet';}},
  owner:{t:()=>'Train for a well-known owner you haven\u2019t had before',ok:o=>trainedFor()>(o.base||0)}};
function sgOptions(){
  const last=(G.seasonHist||[]).slice(-1)[0]||{w:Math.max(5,G.stats.w),prize:Math.max(2e5,G.stats.prize),g1:G.stats.g1},L=level(),ops=[];
  const add=(k,o)=>ops.push({k,...o});
  add('wins',{n:Math.max(5,Math.round(last.w*1.1))});add('prize',{n:Math.max(2e5,Math.round(last.prize*1.1/5e5)*5e5||2e5)});
  if(L>=6)add('g1',{n:Math.max(1,Math.round((last.g1||0)*.8))});
  if(L>=8){add('sydg1',{});add('melbg1',{});}
  if(L>=10)add('os',{});
  add('twoyo',{n:Math.max(2,Math.round(L/6))});if(L>=5)add('stakes',{n:Math.max(3,Math.round(L/2.5))});
  add('prem',{n:L>=20?3:L>=10?5:10});if(L>=4)add('owner',{base:trainedFor()});
  return ops;}
const sgReward=()=>Math.max(50000,Math.round(((G.seasonHist||[]).slice(-1)[0]||{prize:G.stats.prize}).prize*.02/10000)*10000);
function sgSet(keys){const ops=sgOptions().filter(o=>keys.includes(o.k)).slice(0,3);if(ops.length<3)return 'Pick three goals.';
  G.sgoals={s:G.season,picks:ops.map(o=>({...o,done:false})),reward:sgReward()};news(`Season goals set: ${ops.map(o=>lcF(SG_DEF[o.k].t(o))).join('; ')}.`);sgCheck();return null;}
function sgCheck(){const S=G.sgoals;if(!S||S.s!==G.season)return;for(const p of S.picks){if(p.done||!SG_DEF[p.k].ok(p))continue;p.done=true;
  book(`Season goal: ${SG_DEF[p.k].t(p)}`,S.reward);repAdj(1,'Season goals');addXp(400);news(`Season goal met: ${lcF(SG_DEF[p.k].t(p))} (${moneyK(S.reward)} bonus).`);}}
function sgResult(r,field,res){const S=G.sgoals;if(!S||S.s!==G.season)return;
  res.order.forEach((idx,k)=>{const e=field[idx];if(!e.mine||k!==0)return;
    for(const p of S.picks){if(p.done)continue;
      if(p.k==='sydg1'&&r.cls==='G1'&&r.st==='NSW'&&r.tier==='metro')p.c=(p.c||0)+1;
      if(p.k==='melbg1'&&r.cls==='G1'&&r.st==='VIC'&&r.tier==='metro')p.c=(p.c||0)+1;
      if(p.k==='os'&&r.overseas)p.c=(p.c||0)+1;
      if(p.k==='twoyo'&&e.h.age===2)p.c=(p.c||0)+1;
      if(p.k==='stakes'&&STAKES.includes(r.cls))p.c=(p.c||0)+1;}});
  sgCheck();}
function sgSeasonEnd(s){const S=G.sgoals;if(!S||S.s!==s)return;for(const p of S.picks)if(!p.done&&SG_DEF[p.k].end&&SG_DEF[p.k].end(p)){p.done=true;book(`Season goal: ${SG_DEF[p.k].t(p)}`,S.reward);repAdj(1,'Season goals');}
  const n=S.picks.filter(p=>p.done).length;if(G.awards&&G.awards[0]&&G.awards[0].s===s)G.awards[0].sg={done:n,of:S.picks.length,list:S.picks.map(p=>[SG_DEF[p.k].t(p),p.done])};
  news(`Season goals: ${n} of ${S.picks.length} met.`);}
/* ---- trainer rivalries: your head-to-head with each rival stable ---- */
function rivalryResult(r,field,res){
  const mine=res.order.findIndex(i=>field[i].mine);if(mine<0)return;G.rv2=G.rv2||{};const big=!!(r.feature||STAKES.includes(r.cls)),seen=new Set();
  res.order.forEach((i,k)=>{const e=field[i];if(e.mine||!e.h.trainer||e.h.trainer==='me'||seen.has(e.h.trainer))return;seen.add(e.h.trainer);
    const R=G.rv2[e.h.trainer]||(G.rv2[e.h.trainer]={w:0,l:0,bw:0,bl:0,s:{}}),S=R.s[G.season]||(R.s[G.season]={bw:0,bl:0});const won=mine<k;
    if(won)R.w++;else R.l++;if(big){if(won){R.bw++;S.bw++;}else{R.bl++;S.bl++;}
      const n=S.bw+S.bl;if(n>=5&&Math.abs(S.bw-S.bl)<=2&&!S.said){S.said=1;const nm=(G.rivals.find(x=>x.id===e.h.trainer)||{}).name||'a rival';
        news(`A rivalry is building with ${nm}: ${S.bw}-${S.bl} in the big races this season.`);}}});}
function rivalOfSeason(s){let best=null;for(const [id,R] of Object.entries(G.rv2||{})){const S=R.s[s];if(!S)continue;const n=S.bw+S.bl;if(n>=3&&(!best||n>best.n))best={id,n,bw:S.bw,bl:S.bl,name:(G.rivals.find(x=>x.id===id)||{}).name||'A rival'};}return best;}
/* ---- retirement send-offs ---- */
const champOf=h=>!!(h&&((h.wins&&h.wins.G1)||h.rec.w>=8||(h.earn||0)>=2e6));
function sendOff(h){const g1=(h.hist||[]).filter(x=>x.pos===1&&x.cls==='G1').map(x=>x.nm),last=(h.hist||[])[0];
  if(champOf(h))news(`${h.name} takes a farewell lap${last?` at ${last.tr}`:''}: ${h.rec.w} wins from ${h.rec.s} starts and ${moneyK(h.earn||0)}${g1.length?`, including the ${[...new Set(g1)].slice(0,3).join(', ')}`:''}.`);}
function retireTo(h,fate){if(!h)return;sendOff(h);farewell(h,fate==='school'?'riding school':'Hall of Fame paddock');
  if(fate==='paddock'){(G.paddock=G.paddock||[]).unshift({name:h.name,silks:h.silks,s:G.season});repAdj(champOf(h)?2:1,'Retired champions');}
  else repAdj(1,'Retired horses');
  G.horses=G.horses.filter(x=>x!==h);G.noms=G.noms.filter(n=>n.hid!==h.id||G.done[n.rid]);news(fate==='paddock'?`${h.name} retires to the Hall of Fame paddock at your stable.`:`${h.name} retires to a riding school, where kids will learn on a champion.`);}
function paddockWeekly(){const n=(G.paddock||[]).length;if(n)book(`Hall of Fame paddock (${n})`,-250*n);}
/* ---- broodmares from the big breeders ---- */
function mareMarket(){
  if(G.mareMkt&&G.mareMkt.s===G.season)return;const L=[];
  for(let i=0;i<3;i++){const from=pick(['Ingham family','Messara family','Gerry Harvey','Bob Peters','Te Akau Racing']),tal=ri(84,108),h=genHorse({age:ri(5,9),talent:tal,status:'training',cond:30});h.sex='M';
    const price=Math.round(Math.pow(tal-60,2)*1400/10000)*10000,stakes=tal>=98?ri(1,3):tal>=92?ri(0,1):0;
    L.push({id:'mm'+G.season+'_'+i,from,price,name:h.name,talent:tal,stam:h.stam,es:h.es,tof:h.tof,temper:h.temper,sound:h.sound,going:h.going,age:h.age,sireId:h.sireId,wins:ri(2,8),stakes});}
  G.mareMkt={s:G.season,list:L};}
function buyMare(id){const M=G.mareMkt&&G.mareMkt.list.find(x=>x.id===id);if(!M)return 'Already sold.';if(G.money<M.price)return 'Not enough money.';
  book(`Broodmare: ${M.name} from the ${M.from}`.replace('the Gerry Harvey','Gerry Harvey').replace('the Bob Peters','Bob Peters').replace('the Te Akau','Te Akau'),-M.price);
  G.mares.push({share:1,owner:null,id:M.id,name:M.name,talent:M.talent,stam:M.stam,es:M.es,tof:M.tof,temper:M.temper,sound:M.sound,going:M.going,age:M.age,sireId:M.sireId,wins:M.wins,stakes:M.stakes,silks:famousSilks(M.from)||G.silks,cover:null,foals:0});
  G.mareMkt.list=G.mareMkt.list.filter(x=>x!==M);news(`${M.name} joins your broodmares from ${M.from}.`);return null;}
/* ---- skip ahead: run the weeks until a horse's next target race, stopping for anything that needs you ---- */
function skipStop(start){
  const now=nowAbs(),mine=G.horses.filter(h=>h.trainer==='me');
  if(mine.some(h=>h.target&&absWeek(h.target.season,h.target.wk)===now))return 'a target race is this week';
  if((G.offers||[]).some(o=>!start.offers.has(o.id)))return 'a horse has been offered to you';
  if(mine.some(h=>h.injury&&(h.injury.decide||h.injury.end)))return 'the vet needs a decision';
  if(G.lastAwards&&!G.lastAwards.seen)return 'the season awards are on';
  if(stableChgNew().length>(start.chg||0))return 'a horse has left your stable';
  if(Object.keys(G.ownWarn||{}).some(n=>!(start.warn||[]).includes(n)))return 'an owner has warned they may take a horse';
  if(G.sale&&G.sale.lots&&G.sale.lots.some(l=>l.state==='open')&&!start.sale)return 'a sale is open';
  if(G.sgoals==null||G.sgoals.s!==G.season)return G.week<=2?'it\u2019s time to pick season goals':null;
  return null;}
const nextTargetIn=()=>{const now=nowAbs(),a=G.horses.filter(h=>h.trainer==='me'&&h.target).map(h=>absWeek(h.target.season,h.target.wk)-now).filter(x=>x>=0);return a.length?Math.min(...a):null;};
function weekly25(){overheadWeekly();paddockWeekly();if(G.week===1||!G.mareMkt)mareMarket();sgCheck();}
