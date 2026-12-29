/* ================= CAREER 12: sales series, slots, ballots and big-race week ================= */
const saleName=id=>((CONFIG.sales||[]).find(s=>s.id===id)||{nm:'Sale'}).nm;
const saleSeries=id=>[...CONFIG.features,...CONFIG.overseas].filter(f=>f.saleGrad===id);

/* ---- fields for feature races are drawn once (the final field and barrier draw) and kept ---- */
const BIGX=0;const BIG=r=>(r.feature&&!r.overseas)||(typeof TROPHY_RACES!=='undefined'&&!!TROPHY_RACES[r.nm]);
let fieldSaveT=null;
function fieldFor(r,mine){
  if(!BIG(r))return buildField(r,mine);
  G.ff=G.ff||{};const sig=mine.map(m=>m.hid).sort().join(','),st=G.ff[r.id];
  if(st&&st.sig===sig){const f=buildField(r,mine,st.hs);if(f.length>=Math.min(st.hs.length,2)){const ix=new Map(st.hs.map((x,i)=>[x.id,i]));f.sort((a,b)=>(ix.get(a.h.id)??99)-(ix.get(b.h.id)??99));return f;}}   // same field, same order, same result every time
  const f=buildField(r,mine);
  G.ff[r.id]={sig,op:st?st.op:{},hs:f.map(e=>({t:e.mine?'m':e.h.elite?'e':'x',id:e.h.id,h:e.mine||e.h.elite?undefined:e.h,b:e.b}))};
  for(const c of G.card||[]){if(c.conso===r.nm&&c.id!==r.id&&G.ff[c.id]&&G.ff[c.id].hs.some(x=>f.some(e=>e.h.id===x.id))){delete G.ff[c.id];if(typeof UI!=='undefined'&&UI.rd)delete UI.rd[c.id];}}   // the main event has first call on its runners
  if(mine.length){clearTimeout(fieldSaveT);fieldSaveT=setTimeout(()=>{try{saveGame();}catch(e){}},400);}   // keep the draw, even if the app is closed straight after
  if(['G1','G2'].includes(r.cls)||r.ballot||r.slot){const mineE=f.filter(e=>e.mine);
    if(!st){if(r.slot){const SH=slotHolders(r,f);news(`Final field for ${theR(r.nm)}: ${[...f].sort((a,b)=>a.b-b.b).map(e=>`${e.h.name} (B${e.b}, ${SH[e.h.id]})`).join('; ')}.`);}
      else news(`Final field and barrier draw for ${theR(r.nm)}: ${f.length} runners.${mineE.length?' '+mineE.map(e=>`${e.h.name} draws barrier ${e.b}`).join(', ')+'.':''}`);}
    else if(mineE.length)news(mineE.map(e=>`${e.h.name} draws barrier ${e.b} in ${theR(r.nm)}`).join(', ')+'.');}
  return f;
}
function openingOdds(r,field){ // the market moves between the draw and the jump
  if(!BIG(r)||!G.ff||!G.ff[r.id])return;const op=G.ff[r.id].op;
  for(const e of field){if(op[e.h.id]==null)op[e.h.id]=e.odds;else{e.op=op[e.h.id];}}
}
function ffWeekly(){if(!G.ff)return;const ids=new Set(G.card.map(r=>r.id));for(const k of Object.keys(G.ff))if(!ids.has(k))delete G.ff[k];}

/* ---- ballots: the big handicaps take a capped field by rating; recent Group winners at the right trip get in regardless ---- */
const isBallot=r=>r.feature&&r.hcp&&['G1','G2'].includes(r.cls)&&!r.overseas;
function ballotCut(r){return Math.round(r.par-7+((hash(String(r.id)+':bal')%5)-2));}
function ballotExempt(h,r){
  const cup=r.d>=2000;
  return (h.hist||[]).some(x=>x.s===G.season&&x.pos===1&&['G1','G2','G3'].includes(x.cls)&&(cup?x.d>=2000:x.d>=1100&&x.d<=1800));
}
function ballotStatus(h,r){
  if(!isBallot(r))return null;const cut=ballotCut(r);
  if(ballotExempt(h,r))return {k:'ex',cut,t:`ballot-free after a Group win this season`};
  if(h.rt>=cut)return {k:'in',cut,t:`gets a run on its rating (needs about ${cut})`};
  if(h.rt>=cut-1)return {k:'e1',cut,t:`first emergency: needs a rating of about ${cut} (has ${h.rt})`};
  if(h.rt>=cut-3)return {k:'e2',cut,t:`emergency: needs a rating of about ${cut} (has ${h.rt})`};
  return {k:'out',cut,t:`would be balloted out: needs a rating of about ${cut} (has ${h.rt})`};
}
function ballotMine(r){
  if(!r||!isBallot(r))return;
  for(const n of G.noms.filter(x=>x.rid===r.id&&!x.bal)){const h=G.horses.find(x=>x.id===n.hid);if(!h)continue;const b=ballotStatus(h,r);n.bal=b.k;
    if(b.k==='out'){G.noms=G.noms.filter(x=>x!==n);news(`${h.name} has been balloted out of ${theR(r.nm)}: the field needed a rating of about ${b.cut}.`);}
    else if(b.k==='e1'||b.k==='e2'){const lucky=(hash(r.id+h.id+':scr')%100)<(b.k==='e1'?45:20);
      if(lucky){n.bal='in';news(`${h.name} gets a start in ${theR(r.nm)} after a late scratching.`);}
      else{G.noms=G.noms.filter(x=>x!==n);news(`${h.name} missed a run in ${theR(r.nm)} as an emergency: no scratchings.`);}}}
}

/* ---- big-race week: a week out, the weights and an early market ---- */
function bigRaceWeek(){
  const nx=cardAt(nowAbs()+1).filter(r=>r.feature&&!r.overseas&&r.cls==='G1');
  for(const r of nx){const el=(G.elite||[]).filter(h=>!h.injury&&!eliteResting(h)&&Math.abs(h.bestDist-r.d)<=400&&(!r.age||h.age===r.age)&&(r.age||h.age>=3)&&(r.sex!=='F'||['F','M'].includes(h.sex)))
      .sort((a,b)=>abilityOf(b)-abilityOf(a)).slice(0,3);
    if(!el.length)continue;const fav=el[0],tw=[...el].sort((a,b)=>weightFor(b,r)-weightFor(a,r))[0],ws=r.hcp?` ${tw.name} tops the weights with ${weightFor(tw,r)}kg.`:'';
    const mine=G.horses.filter(h=>h.trainer==='me'&&!eligible(h,r)&&Math.abs(h.bestDist-r.d)<=600);
    news(`${r.nm} next week:${ws} Early market: ${el.map((h,i)=>`${h.name} $${[3.8,5.5,7.5][i]}`).join(', ')}.${mine.length?` ${mine.map(h=>`${h.name} would carry ${weightFor(h,r)}kg${isBallot(r)?` (${ballotStatus(h,r).t})`:''}`).join('; ')}.`:''}`);}
}

/* ---- slot races: buy a slot, then run your own horse in it or lease it to another stable ---- */
const raceSlotKey=r=>`${r.season??G.season}|${r.nm}`;
function slotOf(r){return (G.slots||{})[raceSlotKey(r)]||null;}
function slotWhy(r){const s=slotOf(r);if(!s)return `Needs a slot: they're sold until week ${r.wk-3} (More, then Slot races)`;if(s.lease)return `Your slot is leased to ${s.lease.who}`;return null;}
function slotFeatures(){return CONFIG.features.filter(f=>f.slot);}
function buySlot(nm){const f=slotFeatures().find(x=>x.nm===nm);if(!f)return 'No such race';const k=`${G.season}|${f.nm}`;G.slots=G.slots||{};
  if(G.slots[k])return 'You already hold a slot';if(G.week>f.wk-3)return 'Slots have closed';if(G.money<f.slot)return 'Not enough money';
  book(`Slot in ${f.nm}`,-f.slot);G.slots[k]={paid:f.slot};news(`${G.stable} buys a slot in ${f.nm} for ${moneyK(f.slot)}.`);return null;}
function leaseOffers(nm){const f=slotFeatures().find(x=>x.nm===nm),k=`${G.season}|${nm}`,s=(G.slots||{})[k];if(!f||!s)return [];
  if(!s.offers){const rv=[...G.rivals].filter(x=>!x.st.startsWith('OS:')).sort((a,b)=>b.str-a.str).slice(0,8),R=mulberry(hash(G.seed+k+':lease'));
    s.offers=[0,1,2].map(i=>{const t=rv[Math.floor(R()*rv.length)];return {who:t.name,id:t.id,fee:Math.round(f.slot*(.55+R()*.6)/10000)*10000,share:[.2,.3,.4][i]};});}
  return s.offers;}
function leaseSlot(nm,i){const k=`${G.season}|${nm}`,s=(G.slots||{})[k];if(!s||s.lease)return;const o=leaseOffers(nm)[i];if(!o)return;
  if(G.noms.some(n=>{const r=raceById(n.rid);return r&&r.nm===nm;}))return 'Scratch your runner first';
  if(s.pick){const ph=G.horses.find(x=>x.id===s.pick);delete s.pick;if(ph&&ph.target&&ph.target.nm===nm&&!ph.campaign){ph.target=null;if(ph.plan==='target')ph.plan='auto';}}
  s.lease=o;book(`Slot lease fee: ${nm} (${o.who})`,o.fee);news(`${G.stable} leases its slot in ${theR(nm)} to ${o.who} for ${moneyK(o.fee)} and ${Math.round(o.share*100)}% of any prize money.`);}
function slotsWeekly(){for(const f of slotFeatures()){if(G.week===Math.max(1,f.wk-10)&&!slotOf({nm:f.nm,season:G.season})&&level()>=3)news(`Slots for ${f.nm} (week ${f.wk}) are on sale at ${moneyK(f.slot)}. Buy one from More, then Slot races, by week ${f.wk-3}.`);}}
function slotSettle(r,field,res){ // a leased slot earns its share when the race is run
  if(!r.slot)return;const s=slotOf(r);if(!s||!s.lease||s.paidOut)return;
  const k=res.order.findIndex(i=>field[i].lease);if(k<0)return;s.paidOut=1;const prize=k<CONFIG.prizeSplit.length?Math.round(r.prize*CONFIG.prizeSplit[k]):0,cut=Math.round(prize*s.lease.share);
  if(cut>0){book(`Slot share: ${r.nm}`,cut);news(`Your slot runner in ${theR(r.nm)}, ${field[res.order[k]].h.name} finished ${ordN(k)}: your share is ${moneyK(cut)}.`);}
  else news(`Your slot runner in ${theR(r.nm)}, ${field[res.order[k]].h.name} finished ${ordN(k)}.`);
}

/* ---- slot races: whose slot each runner races in (fictional holders, never real companies) ---- */
const SLOT_HOLDERS=['Harbourline Bloodstock','Southern Star Syndicate','Blue Gum Thoroughbreds','Kingsway Racing Partners','Ironbark Breeders','Coastal Capital Racing','Goldleaf Stud','Riverbend Bloodstock','Silverwattle Syndicate','Redgum Racing Club','Northgate Thoroughbreds','Tasman Equine Group','Pinnacle Racing Partners','Wattle Park Stud','Highfield Bloodstock','Sandstone Racing'];
function slotHolders(r,field){
  if(!r||!r.slot||!field)return {};
  const s=slotOf(r),out={},rnd2=mulberry(hash(r.id+':slots'));
  const pool=[...SLOT_HOLDERS,...(G.rivals||[]).filter(x=>!String(x.st).startsWith('OS:')).slice(0,6).map(x=>`${x.name.split(' ').slice(-1)[0]} Racing`)];
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(rnd2()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}   // the same holders every time for this race
  const ff=G.ff&&G.ff[r.id],kept=(ff&&ff.sh)||{},used=new Set(Object.values(kept));let k=0;
  for(const e of [...field].sort((a,b)=>String(a.h.id).localeCompare(String(b.h.id)))){
    const dl=e.mine&&slotDealFor(e.h,r);
    if(dl){out[e.h.id]=`${dl.who} (your deal, they take ${Math.round(dl.hold*100)}%)`;used.add(dl.who);}
    else if(s&&!s.lease&&e.mine)out[e.h.id]=`Your slot (${G.stable})`;
    else if(s&&s.lease&&e.lease)out[e.h.id]=`Your slot, leased to ${s.lease.who}`;
    else if(kept[e.h.id])out[e.h.id]=kept[e.h.id];
    else{while(used.has(pool[k%pool.length])&&k<pool.length*2)k++;out[e.h.id]=pool[k++%pool.length];used.add(out[e.h.id]);}}
  if(ff){ff.sh={};for(const [id,v] of Object.entries(out))if(!v.startsWith('Your slot'))ff.sh[id]=v;}   // kept with the race's stored field
  return out;}
