/* ================= CAREER 27: the economy setting, career milestones, horse storylines, big-day previews,
   the assistant handling owners' offers and picking season goals, and keeping saves small ================= */
const econPrize=()=>(ECON[(G&&G.econ)||'std']||ECON.std).prize;
/* ---- milestones ---- */
const MILES=[
  ...[100,250,500,1000,2000].map(n=>({k:'w'+n,t:`${n.toLocaleString('en-AU')} career winners`,ok:()=>G.careerStats.w>=n})),
  ...[1e7,5e7,1e8,2.5e8,5e8].map(n=>({k:'p'+n,t:`${moneyK(n)} career prize money`,ok:()=>G.careerStats.prize>=n})),
  ...[1,10,25,50,100].map(n=>({k:'g'+n,t:n===1?'A Group 1 winner':`${n} Group 1 winners`,ok:()=>G.careerStats.g1>=n})),
  ...[5,10,20,30].map(n=>({k:'s'+n,t:`${n} seasons in charge`,ok:()=>(G.seasonHist||[]).length>=n}))];
function milesCheck(quiet){G.miles=G.miles||{};for(const m of MILES){if(G.miles[m.k]||!m.ok())continue;G.miles[m.k]={s:G.season,w:G.week};
  if(!quiet){news(`Milestone: ${m.t} for ${G.stable}!`);addXp(150);(G.toasts||(G.toasts=[])).push(`Milestone: ${m.t}`);}}}
function miles27Load(){G.flags=G.flags||{};if(G.flags.miles0)return false;G.flags.miles0=1;milesCheck(true);return true;}   // a career that's already past some marks gets them quietly
/* ---- storylines: streaks, comebacks, the nearly horse ---- */
function storyResult(r,field,res){
  res.order.forEach((idx,k)=>{const e=field[idx];if(!e.mine)return;const h=e.h,H=h.hist||[];
    if(k===0){let n=0;for(const x of H){if(x.pos===1)n++;else break;}if(n===5||n===10||n===15)news(`${h.name} makes it ${n} wins in a row${n>=10?': a streak for the ages':''}.`);
      const p=H[1];if(p&&absWeek(H[0].s,H[0].w)-absWeek(p.s,p.w)>=30)news(`What a comeback: ${h.name} wins first up after ${absWeek(H[0].s,H[0].w)-absWeek(p.s,p.w)} weeks away.`);}
    if(k===1&&(r.feature||STAKES.includes(r.cls))&&H.slice(1).some(x=>x.nm===r.nm&&x.pos===2&&x.s<G.season))news(`Second again: ${h.name} runs second in ${theR(r.nm)} for another year.`);});}
/* ---- big-day previews: the Group 1s this week, your runners and the horse to beat ---- */
function bigDayPreview(){
  const g1=(G.card||[]).filter(r=>r.cls==='G1'&&!r.overseas);if(!g1.length)return;const mine=G.horses.filter(h=>h.trainer==='me');
  for(const r of g1.slice(0,4)){const ours=mine.filter(h=>h.target&&h.target.nm===r.nm).map(h=>h.name);
    const best=(G.elite||[]).filter(h=>!h.injury&&!eliteResting(h)&&h.loc===r.st&&!ageSexWhy(h,r)&&(r.age||r.maxAge||h.age>=3)).sort((a,b)=>((b.rt||0)-Math.abs((b.bestDist||r.d)-r.d)/40)-((a.rt||0)-Math.abs((a.bestDist||r.d)-r.d)/40))[0];   // the best horse at the trip
    const tr=best&&(G.rivals.find(x=>x.id===best.trainer)||{}).name;
    news(`Form to watch, ${r.nm} (${r.tr}, ${r.d}m): ${best?`${best.name}${tr?` for ${tr}`:''} is the one to beat`:'an open race'}${ours.length?`; your hope${ours.length>1?'s':''}: ${ours.join(', ')}`:''}.`);}}
/* ---- the assistant: owners' offers ---- */
function autoOffers(){
  if(G.ownerOffers!=='auto')return;const min=G.offerMin||85;
  for(const o of [...(G.offers||[])]){const q=Math.round(abilityOf(o.h));
    if(q>=min&&hasRoom()){if(FAMOUS[o.name])o.h.feeCut=.2;acceptOffer(o.id);news(`Your assistant took ${o.h.name} from ${o.name}${FAMOUS[o.name]?' at 20% off the fees':''}.`);}
    else{declineOffer(o.id);news(`Your assistant passed on ${o.h.name} from ${o.name}${hasRoom()?'':' (no room)'}.`);}}}
/* ---- the assistant: season goals ---- */
function sgAuto(){const ops=sgOptions().map(o=>o.k),L=level(),pick=[];const want=L>=10?['wins','stakes',G.home==='VIC'?'melbg1':'sydg1','prize']:L>=5?['wins','stakes','prize','twoyo']:['wins','prize','twoyo','owner'];
  for(const k of want)if(ops.includes(k)&&pick.length<3)pick.push(k);for(const k of ops)if(pick.length<3&&!pick.includes(k))pick.push(k);return pick;}
/* ---- keeping saves small: drop what nothing shows any more ---- */
function trimSave(){
  if(G.ledger&&G.ledger.length>12)G.ledger=G.ledger.slice(0,12);   // Finance shows eight weeks
  const mineIds=new Set(G.horses.map(h=>h.id)),el=new Set((G.elite||[]).map(h=>h.id));
  if(G.h2h)for(const k of Object.keys(G.h2h)){const [a,b]=k.split('|');if(!mineIds.has(a)||!el.has(b))delete G.h2h[k];}   // head to head with horses long gone
  for(const h of G.horses)if(h.hist&&h.hist.length>8)for(const x of h.hist.slice(8)){delete x.jr;delete x.l6;}}   // old runs keep the result, not the jockey's words
function weekly27(){autoOffers();milesCheck();trimSave();}
