/* ================= Career 33: a slot deal you agree to becomes part of the horse's plan, and it is entered in race week ================= */
const slotDealsMine=()=>(G.slotDeals||[]).filter(d=>d.st==='agreed'&&d.season===G.season);
function slotStep(d){const a=absWeek(d.season,d.wk),r=cardAt(a).find(x=>x.nm===d.nm&&x.slot);return r?{...stepOf(a,r,'lead'),slot:d.who}:null;}
function slotCommit(d){   // called when a deal is agreed: the slot race goes into the plan, and runs too close to it come out
  const h=G.horses.find(x=>x.id===d.hid&&x.trainer==='me');if(!h)return;const s=slotStep(d);if(!s||s.a<nowAbs())return;
  const near=x=>Math.abs(x.a-s.a)<=1,c=h.campaign;let gone=[];
  if(c){const fut=c.steps.slice(c.i);if(fut.some(x=>x.nm===s.nm&&x.a===s.a))return;
    gone=fut.filter(near);const keep=fut.filter(x=>!near(x));if(gone.some(x=>x.kind==='goal')||!keep.length)s.kind='goal';
    c.steps=c.steps.slice(0,c.i).concat([...keep,s].sort((a,b)=>a.a-b.a));c.res=(c.res||[]).slice(0,c.i);const cur=c.steps[c.i];
    h.target={rid:cur.rid,season:cur.season,wk:cur.wk,nm:cur.nm,tr:cur.tr,st:cur.st,d:cur.d,cls:cur.cls,prize:cur.prize,dow:cur.dow};h.plan='target';}
  else{const t=h.target,tA=t?absWeek(t.season,t.wk):null,tS=t?{a:tA,kind:'goal',rid:t.rid,nm:t.nm,tr:t.tr,st:t.st,d:t.d,cls:t.cls,season:t.season,wk:t.wk,dow:t.dow,prize:t.prize}:null;
    if(tS&&tA>=nowAbs()&&!near(tS)){const steps=tA<s.a?[{...tS,kind:'lead'},{...s,kind:'goal'}]:[s,tS];h.campaign={steps,i:0,res:[]};const cur=steps[0];
      h.target={rid:cur.rid,season:cur.season,wk:cur.wk,nm:cur.nm,tr:cur.tr,st:cur.st,d:cur.d,cls:cur.cls,prize:cur.prize,dow:cur.dow};h.plan='target';}
    else{if(tS&&near(tS))gone=[tS];let steps=[];try{steps=planCampaign(h,s.a,cardAt(s.a).find(x=>x.id===s.rid))||[];}catch(e){steps=[];}
      steps=steps.filter(x=>x.a<s.a-1&&x.kind==='lead');
      if(steps.length){h.campaign={steps:[...steps,{...s,kind:'goal'}],i:0,res:[]};const cur=steps[0];h.target={rid:cur.rid,season:cur.season,wk:cur.wk,nm:cur.nm,tr:cur.tr,st:cur.st,d:cur.d,cls:cur.cls,prize:cur.prize,dow:cur.dow};h.plan='target';}
      else{h.target={rid:s.rid,season:s.season,wk:s.wk,nm:s.nm,tr:s.tr,st:s.st,d:s.d,cls:s.cls,prize:s.prize,dow:s.dow};h.plan='target';}}}
  d.planned=1;
  const g=[...new Set(gone.filter(x=>x.nm!==s.nm).map(x=>x.nm))];
  news(`${h.name} is set for ${possOf(d.who)} slot in ${theR(d.nm)} (week ${d.wk}).${g.length?` It drops the ${g.join(' and the ')}, which ${g.length>1?'are':'is'} too close.`:''}${h.status==='spelling'?' It comes back into work in time.':''}`);}
function slotDealEntries(){   // race week: a horse you've promised to a slot holder is entered in their slot, whatever else was planned
  for(const r of G.card||[]){if(!r.slot||(G.done&&G.done[r.id]))continue;
    for(const d of slotDealsMine().filter(x=>x.k===raceSlotKey(r))){const h=G.horses.find(x=>x.id===d.hid&&x.trainer==='me');if(!h)continue;
      if(G.noms.some(n=>n.hid===h.id&&n.rid===r.id))continue;
      const was=G.noms.find(n=>n.hid===h.id);if(was)G.noms=G.noms.filter(n=>n!==was);
      const why=eligible(h,r);if(why){if(was)G.noms.push(was);if(!d.told){d.told=1;news(`${h.name} can't take ${possOf(d.who)} slot in ${theR(r.nm)} this week: ${why.toLowerCase()}. They're not happy about it.`);(G.toasts||(G.toasts=[])).push(`${h.name} can't run in ${possOf(d.who)} slot: ${why.toLowerCase()}.`);}continue;}
      enterRace(h,r,null,'auto');news(`${h.name} is entered in ${possOf(d.who)} slot in ${theR(r.nm)}${was?` (out of the ${(G.card.find(x=>x.id===was.rid)||{nm:'other race'}).nm})`:''}. Book its jockey on race day.`);}}}
function slotBackToWork(){   // a horse out spelling with a slot race coming up is brought back in time to be fit
  for(const d of slotDealsMine()){const h=G.horses.find(x=>x.id===d.hid&&x.trainer==='me');if(!h||h.status!=='spelling'||h.injury)continue;
    const w=absWeek(d.season,d.wk)-nowAbs();if(w<0||w>6)continue;h.status='training';h.training='easy';h.spellWk=0;news(`${h.name} comes back from its spell to get ready for ${possOf(d.who)} slot in ${theR(d.nm)}.`);}}
function slot33Load(){G.flags=G.flags||{};if(G.flags.slot33)return false;G.flags.slot33=1;let n=0;   // deals agreed before this fix get put into the plan now
  for(const d of slotDealsMine())if(!d.planned&&absWeek(d.season,d.wk)>=nowAbs()){slotCommit(d);n++;}
  if(G.card&&G.noms)slotDealEntries();return n>0;}
function slotDealWhy(h,r){   // would this horse be allowed in the race if it were fit and in that slot? (so offers only go to horses that can actually run)
  const tmp={k:raceSlotKey(r),hid:h.id,st:'agreed'},noms=G.noms;G.slotDeals=G.slotDeals||[];G.slotDeals.push(tmp);G.noms=(noms||[]).filter(n=>n.hid!==h.id);
  try{return eligible({...h,status:'training',cond:100,injury:null},r);}finally{const i=G.slotDeals.indexOf(tmp);if(i>=0)G.slotDeals.splice(i,1);G.noms=noms;}}
const possOf=n=>/s$/i.test(n)?`${n}'`:`${n}'s`;
