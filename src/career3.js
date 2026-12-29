/* ================= CAREER 3: campaigns, trophies & hall of fame, history, apprentices, vet calls ================= */
/* ---- campaign planner: a big race plus lead-up runs, chained as targets ---- */
function bigRacesFor(h,weeks=30){
  const out=[];
  for(let a=nowAbs()+3;a<=nowAbs()+weeks;a++)for(const r of cardAt(a)){if(!r.feature||r.overseas)continue;
    const why=targetWhy(h,r),near=why&&/rating of (\d+)/.exec(why),gap=near?+near[1]-h.rt:0;
    if(why&&!(near&&gap<=14))continue;out.push({a,r,why,gap});}
  return out;
}
const stepOf=(a,r,kind)=>({a,kind,rid:r.id,nm:r.nm,tr:r.tr,st:r.st,d:r.d,cls:r.cls,season:r.season,wk:r.wk,dow:r.dow,prize:r.prize,tier:r.tier});
/* how many of your other horses are already headed for a race: entered, targeted, a step still to come in a campaign, or pencilled in by the assistant (ex) */
function stableIn(rid,exceptId,ex){let n=(ex&&ex[rid])||0;
  for(const x of G.horses){if(x.trainer!=='me'||x.id===exceptId)continue;
    if((x.target&&x.target.rid===rid)||(x.campaign&&x.campaign.steps.some((s,i)=>i>=x.campaign.i&&s.rid===rid))||G.noms.some(m=>m.hid===x.id&&m.rid===rid))n++;}
  return n;}
const stableCap=r=>Math.max(2,Math.floor((r.field||12)/8));   // most of your own runners worth sending to one race: two, or three in a field of 24
/* where a lead-up may run: where the horse is now, then (once) the target's state, and it stays there. Picked from the big race backwards,
   so 'next' is the run after this one. Another state only when nothing else is on (December 2026: no NSW → QLD → WA → NSW campaigns). */
/* and never somewhere the campaign has no business: SA, WA and Tasmania only when the big race or the horse is there; another east-coast state
   (NSW, VIC, QLD) only for a horse or a big race on the east coast (Mitchell's call, December 2026) */
const EAST_COAST=['NSW','VIC','QLD'];   // and once a campaign has moved on to the big race's state, it never comes back
function campStateOK(h,r,goal){const origin=regionOf(h.loc)?G.home:h.loc;
  return r.st===goal.st||r.st===origin||(EAST_COAST.includes(r.st)&&(EAST_COAST.includes(goal.st)||EAST_COAST.includes(origin)));}
function campStateScore(h,r,goal,next){
  const origin=regionOf(h.loc)?G.home:h.loc,gst=regionOf(goal.st)?origin:goal.st;   // overseas targets: lead-ups at home
  let s=r.st===gst?8:r.st===origin?5:-32-tripInfo(origin,r.st).days*2;
  if(next.st!==gst&&r.st!==next.st)s-=20;   // the run after this one is still at home: so is this one (no there and back again)
  if(r.st===next.st)s+=2;                   // fewer floats
  return s;}
function planCampaign(h,goalA,goal,ex){
  const now=nowAbs(),gap=goalA-now,want=gap>=10?3:gap>=7?2:gap>=4?1:0,steps=[];let last=goalA;
  for(let k=0;k<want;k++){
    let best=null,bs=-1e9;const aim=goalA-3*(k+1),next=steps[0]||goal,gst=regionOf(goal.st)?(regionOf(h.loc)?G.home:h.loc):goal.st;
    for(const a of [aim,aim-1,aim+1]){if(a<=now||a>=last-1)continue;
      for(const r of cardAt(a)){if(r.overseas||r.id===goal.id||!campStateOK(h,r,goal)||(next.st!==gst&&r.st!==next.st)||targetWhy(h,r))continue;const sn=stableIn(r.id,h.id,ex);if(sn>=stableCap(r))continue;const cd=est(h,'tal').v-r.par,dd=Math.abs(r.d-(goal.d-150*(k+1)));
        const sc=-Math.abs(cd-2)*.8-(cd<-7?20:0)+(STAKES.includes(r.cls)?6-k*2:0)-dd/80+Math.log(r.prize)+campStateScore(h,r,goal,next)-sn*5;   // spread lead-up runs across races rather than doubling up on stablemates
        if(sc>bs){bs=sc;best={a,r};}}}
    if(best){steps.unshift(stepOf(best.a,best.r,'lead'));last=best.a;}
  }
  steps.push(stepOf(goalA,goal,'goal'));
  return steps;
}
const campWaiting=h=>!!(h.campaign&&h.target&&absWeek(h.target.season,h.target.wk)-nowAbs()>8);
function startCampaign(h,steps){
  h.campaign={steps,i:0,res:[]};const s=steps[0];setRaceTarget(h,s.a,{...s,id:s.rid});
  news(`${h.name}'s campaign is set: ${steps.map(x=>x.nm).join(' → ')}.`);
}
function advanceCampaign(h,result){
  const c=h.campaign;if(!c)return;c.res[c.i]=result||null;c.i++;
  if(c.i<c.steps.length){const s=c.steps[c.i];h.target={rid:s.rid,season:s.season,wk:s.wk,nm:s.nm,tr:s.tr,st:s.st,d:s.d,cls:s.cls,prize:s.prize,dow:s.dow};h.plan='target';}
  else{h.campaign=null;h.target=null;if(h.plan==='target')h.plan='auto';news(`${h.name}'s campaign is complete.`);}
}
/* ---- trophies, hall of fame, history ---- */
function addTrophy(r,h,prize){(G.trophies=G.trophies||[]).unshift({s:G.season,w:G.week,nm:r.nm,cls:r.cls,h:h.name,tr:r.tr,rg:r.st&&String(r.st).startsWith('OS:')?String(r.st).slice(3):'AU',prize,silks:h.silks});}
function farewell(h,fate){
  if(!h||h.trainer!=='me'||(h.rec.s<3&&!h.rec.w))return;
  const best=Math.max(h.rt||0,...(h.rtHist||[]).map(x=>x.rt));
  (G.hof=G.hof||[]).unshift({name:h.name,silks:h.silks,sex:h.sex,age:h.age,rec:{...h.rec},earn:h.earn,wins:{...h.wins},best,fate,s:G.season,sire:sireOf(h).name,dam:h.dam,pl:h.pl?{...h.pl}:null});
  G.hof=G.hof.slice(0,60);
}
function seasonSnapshot(){(G.seasonHist=G.seasonHist||[]).push({s:G.season,w:G.stats.w,st:G.stats.s,prize:G.stats.prize,g1:G.stats.g1,lv:level()});}
/* ---- apprentices ---- */
function addApprentices(){for(const st of STATES){const list=G.jockeys[st];if(!list||list.some(j=>j.claim))continue;
  [3,2,1.5].forEach((claim,k)=>list.push({id:'j'+st+'a'+k,name:personName(),skill:+(.62-k*.04-rnd()*.05).toFixed(2),st,claim}));}}
/* ---- vet calls on serious injuries ---- */
function vetOptions(h){const w=h.injury.weeks;return {surgery:{cost:Math.round((h.injury.type==='a fracture'?18000:7000)*DF().cost/500)*500,weeks:Math.max(2,Math.round(w*.55))},rest:{weeks:w}};}
function vetChoose(h,ch){
  const inj=h.injury;if(!inj||!inj.decide)return;const o=vetOptions(h);
  if(ch==='surgery'){hbook(h,`${h.name}: surgery`,-o.surgery.cost);inj.weeks=o.surgery.weeks;if(chance(.08)){h.sound=clamp(h.sound-.05);news(`${h.name}'s surgery had a complication: it may be less sound from now on.`);}else news(`${h.name}'s surgery went well. Back in about ${inj.weeks} weeks.`);}
  else{h.sound=clamp(h.sound-.03);news(`${h.name} will rest and recover naturally: about ${inj.weeks} weeks.`);}
  inj.decide=null;
}
