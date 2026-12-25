/* ================= CAREER 5: jockey bookings ================= */
// A jockey's lightest riding weight: seniors 52.5-56kg, apprentices 50-52kg. Up to 1.5kg over is allowed; the horse carries it.
const mwOf=j=>j.mw??(j.claim?50+(hash(j.id+'w')%5)*.5:52.5+(hash(j.id+'w')%8)*.5);
const relOf=jid=>{const x=(G.jrel||{})[jid];return x?Math.min(1,x.r*.08+x.w*.22):0;};
function relNote(jid){const x=(G.jrel||{})[jid];return x&&x.r?`${x.r} ride${x.r>1?'s':''}${x.w?`, ${x.w} win${x.w>1?'s':''}`:''} for you`:'';}
function bumpRel(jid,won){G.jrel=G.jrel||{};const x=G.jrel[jid]||(G.jrel[jid]={r:0,w:0,n:0});x.r++;if(won)x.w++;}
const sayWord=p=>p>=.95?'Will ride it':p>=.7?'Likely to say yes':p>=.4?'Might say yes':'Unlikely to say yes';
function claimFor(j,r){return j.claim&&!STAKES.includes(r.cls)?j.claim:0;}
function engagedElsewhere(j,r){ // top jockeys get snapped up by other stables, more so in big races
  if(isRetained(j))return false;const p=clamp((j.skill-.6)*(STAKES.includes(r.cls)?1.6:.9));
  return (hash(r.id+'|'+j.id+'|eng')%1000)/1000<p;
}
function jockeyStatus(j,h,r,win){
  const out={ok:false,why:null,p:0,over:0,wt:null};
  if(j.out){out.why=`${j.out.k==='sus'?'Suspended':'Injured'}: ${j.out.w} more week${j.out.w>1?'s':''}`;return out;}
  const need=j.skill>=.88?perkLv('j5'):j.skill>=.8?perkLv('j4'):0;if(level()<need){out.why=`Rides for level ${need}+ trainers`;return out;}
  const a=absWeek(r.season,r.wk),cur=a===nowAbs();
  if(cur){const mineHere=G.noms.find(n=>n.rid===r.id&&n.hid!==h.id&&n.jid===j.id);if(mineHere){out.why='Riding your other runner in this race';return out;}
    const clash=G.noms.find(n=>{if(n.hid===h.id||n.jid!==j.id)return false;const r2=raceById(n.rid);return r2&&r2.dow===r.dow&&r2.tr!==r.tr;});
    if(clash){out.why=`Riding at ${raceById(clash.rid).tr} that day`;return out;}}
  if(((G.jdecl||{})[r.id]||[]).includes(j.id)){out.why='Said no to this ride';return out;}
  const fd=typeof UI!=='undefined'&&UI.rd&&UI.rd[r.id]&&UI.rd[r.id].field;
  if(fd){const e2=fd.find(e=>e.h!==h&&e.j&&e.j.id===j.id);if(e2){out.why=`Riding ${e2.h.name} in this race`;return out;}}
  else if(engagedElsewhere(j,r)){out.why='Booked for another stable in this race';return out;}
  if(!r.overseas&&j.st!==r.st){const ok=visitorsFor(r).includes(j)||(isRetained(j)&&!!jcarnAt(r.st,r.wk)&&r.tier==='metro');if(!ok){out.why=travelWhy(j,r);return out;}}   // interstate riders only come for the carnivals
  else if(!isRetained(j)){const aw=awayAt(j,r);if(aw){out.why=`Away riding at the ${aw.nm} that day`;return out;}}
  const wt=weightFor(h,r)-claimFor(j,r),ov=+(mwOf(j)-wt).toFixed(1);out.wt=wt;
  if(ov>1.5){out.why=`Can't make ${wt}kg (lightest ${mwOf(j)}kg)`;return out;}
  out.over=Math.max(0,ov);out.ok=true;
  if(isRetained(j)){out.p=1;return out;}
  const d=clamp((j.skill-.55)*2.4)+(STAKES.includes(r.cls)?.15:0);
  out.p=clamp(1.15-d+Math.min(.45,(win??.08)*2.2)+relOf(j.id)*.35+(G.rep||0)/250);
  return out;
}
function jockeyOptions(h,r,win){
  let list=r.overseas?[...(G.jockeys[r.st]||[])]:[...(G.jockeys[r.st]||G.jockeys[G.home]||[]),...visitorsFor(r)];const rj=retained();
  if(rj&&!r.overseas){list=list.filter(j=>j!==rj);list.unshift(rj);}
  return list.map(j=>({j,s:jockeyStatus(j,h,r,win)}));
}
// ask a jockey's agent: returns true if they take the ride; a "no" is remembered for this race
function askJockey(j,h,r,win){
  const s=jockeyStatus(j,h,r,win);if(!s.ok)return {ok:false,why:s.why};
  if(rnd()<s.p)return {ok:true,over:s.over};
  G.jdecl=G.jdecl||{};(G.jdecl[r.id]=G.jdecl[r.id]||[]).push(j.id);const x=(G.jrel=G.jrel||{})[j.id]||(G.jrel[j.id]={r:0,w:0,n:0});x.n++;
  return {ok:false,why:pick(['has taken another ride in the race','wants to keep their options open','prefers another ride in the race','is staying local that day'])};
}
// the stable's agent works down the list: the best jockey who'll say yes
function bookBest(h,r,win){
  const opts=jockeyOptions(h,r,win).filter(o=>o.s.ok).sort((a,b)=>(isRetained(b.j)-isRetained(a.j))||(b.j.skill-a.j.skill));
  for(const o of opts){const res=askJockey(o.j,h,r,win);if(res.ok)return o.j;}
  const any=jockeyOptions(h,r,win).find(o=>o.s.ok);return any?any.j:(G.jockeys[r.st]||G.jockeys[G.home])[9];
}
function sureJockey(h,r,win){ // best jockey who doesn't need asking
  const opts=jockeyOptions(h,r,win).filter(o=>o.s.ok&&o.s.p>=.95).sort((a,b)=>(isRetained(b.j)-isRetained(a.j))||(b.j.skill-a.j.skill));
  return opts.length?opts[0].j:null;
}
// advance bookings for a target race; jockeys sometimes take a better ride before the day
function bookingsWeekly(){
  for(const h of G.horses){if(h.trainer!=='me'||!h.target||!h.target.jid)continue;const j=jockeyById(h.target.jid);
    if(!j){h.target.jid=null;continue;}
    if(j.out){news(`${j.name} can't ride ${h.name} in the ${h.target.nm} (${j.out.k==='sus'?'suspended':'injured'}). Book someone else.`);h.target.jid=null;h.target.jn=null;continue;}
    if(!isRetained(j)&&absWeek(h.target.season,h.target.wk)>nowAbs()&&chance(.035*(1.2-relOf(j.id)))){news(`${j.name} has jumped off ${h.name} for another ride in the ${h.target.nm}. Book someone else.`);h.target.jid=null;h.target.jn=null;}}
}

/* ---- race-day bookings ---- */
function addJourneymen(){ // plenty of everyday riders in each state, so fields don't use up every jockey
  const used=new Set(Object.values(G.jockeys||{}).flat().map(j=>j.name));
  for(const st of STATES){const list=G.jockeys[st];if(!list||list.some(j=>j.jm))continue;
    for(let k=0;k<8;k++){let nm=personName();for(let t=0;t<30&&used.has(nm);t++)nm=personName();used.add(nm);list.push({id:'j'+st+'m'+k,name:nm,skill:+(.42+rnd()*.18).toFixed(2),st,jm:true});}}
}
function setRunnerJockey(rid,hid,j){
  const n=G.noms.find(x=>x.rid===rid&&x.hid===hid);if(n)n.jid=j.id;
  const d=UI.rd&&UI.rd[rid],r=raceById(rid);if(!d||!d.field||!r)return;
  const e=d.field.find(x=>x.mine&&x.h.id===hid);if(!e)return;
  e.jid=j.id;e.j=j;e.wt=e.wt0??e.wt;e.over=0;if(j.claim&&!STAKES.includes(r.cls))e.wt=Math.max(50,e.wt-j.claim);
  const ov=+(mwOf(j)-e.wt).toFixed(1);if(ov>0){e.over=Math.min(1.5,ov);e.wt+=e.over;}
  reanalyse(rid);
}
function winOf(rid,hid){const d=UI.rd&&UI.rd[rid];const e=d&&d.field&&d.field.find(x=>x.mine&&x.h.id===hid);return e&&e.row?e.row.win/100:.08;}
// race day: your stable jockey gets first call; anyone still without a rider when the race starts gets the best who'll say yes
function stableJockeyFirst(rid){
  const r=raceById(rid),rj=retained();if(!r||!rj)return;
  for(const n of G.noms.filter(x=>x.rid===rid&&!x.jid)){const h=hById(n.hid);if(!h)continue;const s=jockeyStatus(rj,h,r,.1);if(s.ok){n.jid=rj.id;break;}}
}
function ensureBooked(rid){
  const r=raceById(rid),out=[];if(!r)return out;
  for(const n of G.noms.filter(x=>x.rid===rid&&!x.jid)){const h=hById(n.hid);if(!h)continue;const j=bookBest(h,r,winOf(rid,n.hid));if(!j)continue;setRunnerJockey(rid,n.hid,j);n.jid=j.id;out.push(`${j.name} rides ${h.name}`);}
  return out;
}
