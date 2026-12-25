/* ================= UI 14: the assistant trainer's race planning, and why nothing suits ================= */
/* chance to win from the class gap, as the race model plays it out (12 runners), scaled for field size */
const WINCURVE=[[-14,.035],[-12,.049],[-9,.063],[-6,.087],[-4,.12],[-2,.155],[0,.173],[2,.185],[4,.227],[6,.27],[9,.274],[14,.3]];
function winChance(d,n){let p=WINCURVE[WINCURVE.length-1][1];
  if(d<=WINCURVE[0][0])p=WINCURVE[0][1];else for(let i=1;i<WINCURVE.length;i++){const [d1,p1]=WINCURVE[i-1],[d2,p2]=WINCURVE[i];if(d<=d2){p=p1+(p2-p1)*(d-d1)/(d2-d1);break;}}
  return Math.min(.45,p*12/Math.max(6,n||12));}
function tripFitOf(h,d){const st=est(h,'stam');
  if(st.kn>=.1){const bd=tripOf(st.v),x=Math.abs(d-bd)/420;return {f:Math.exp(-x*x),bd};}
  const sr=sireOf(h);if(sr&&sr.stam!=null){const g=tripOf(sr.stam),x=Math.abs(d-g)/600;return {f:.9*Math.exp(-x*x),bd:null,guess:g};}   // not seen yet: go by its sire
  return {f:.85,bd:null};}
/* what a race is worth to you: your share of the prize money it should earn, less travel and fees */
/* the real cost of racing away: the float there and, unless it's racing back home, a few weeks' stabling and the float home */
function awayCost(h,st){if(st===h.loc)return 0;try{let c=tripInfo(h.loc,st).cost;
  if(st!==G.home)c+=tripInfo(st,G.home).cost+CONFIG.costs.tempStabling*((CONFIG.states[st]||{}).costMult||1)*3;return c;}catch(e){return 1e7;}}
function raceValue(h,r){const ch=classHint(h,r),tf=tripFitOf(h,r.d),p=winChance(ch.t?ch.d:-2,r.field||12)*tf.f,sh=h.share??1,
    cut=CONFIG.trainerPct+(1-CONFIG.trainerPct-CONFIG.jockeyPct)*sh,travel=r.overseas?0:awayCost(h,r.st)*sh;
  let ev=r.prize*p*.9*cut-travel-r.prize*CONFIG.costs.nomPct*sh;
  if(r.st!==G.home&&ev>0)ev*=.8;   // home comforts: interstate has to be clearly better to be worth the trip
  return {ch,p,tf,travel,ev};}
const oddsTxt=p=>p>=.4?'a good chance':`about a 1-in-${Math.max(2,Math.round(1/Math.max(p,.01)))} chance`;
const gradeTxt=ch=>!ch.t?'class not clear yet':ch.d>=4?'looks well placed':ch.d>=-5?'competitive':'a tough grade';

/* when it can next race: after a spell, a let-up, its trial or some fitness */
function readyAt(h){const now=nowAbs(),L=h.load||0;
  if(h.injury)return {a:now+(h.injury.weeks||4)+4,note:`It's injured, so plans start once it's back in work.`};
  if(h.status==='spelling')return {a:now+((h.brk&&h.brk.left)||4)+4,note:'It comes back from its spell first.'};
  if(L>=90||(h.prep||0)>=6)return {a:now+10,note:'Its race load is high, so it needs a spell before its next campaign.',spell:true};
  if(L>=72||h.fatigue>.42)return {a:now+3,note:'A let-up first to shed some race load.'};
  let a=now+1;if(!h.rec.s&&!h.trialled)a=now+2;if(h.cond<70)a=Math.max(a,now+Math.ceil((80-h.cond)/9));
  return {a,note:''};}

/* the assistant spreads the stable: horses without a plan are planned best-rated first, and each avoids races the ones before it were given */
function assistQueue(){return myHorses().filter(x=>x.age>=2&&!x.injury&&x.status!=='retired'&&!x.target&&!x.campaign).sort((a,b)=>(b.rt||0)-(a.rt||0)||String(a.id).localeCompare(String(b.id)));}
function assistSig(){return myHorses().map(x=>`${x.id}:${x.target?x.target.rid:''}:${x.campaign?x.campaign.i:''}`).join(',')+'|'+G.noms.map(n=>n.hid+n.rid).join(',');}
function assistTaken(h){const q=assistQueue(),i=q.indexOf(h),ex={};if(i<=0)return ex;
  for(const g of q.slice(0,i)){let P=null;try{P=assistPlan(g);}catch(e){}if(!P||!P.main)continue;
    for(const id of (P.kind==='campaign'?P.steps.map(s=>s.rid):[P.main.r.id]))ex[id]=(ex[id]||0)+1;}
  return ex;}
/* the assistant's plan for one horse: a campaign to a big race when it's worth it, otherwise the best target race */
function assistPlan(h){
  if(!h||h.trainer!=='me'||h.age<2||h.status==='retired'||h.injury?.end)return null;
  const hkb=G.hk&&regionOf(h.loc)==='HK';   // based in Hong Kong: plan the Hong Kong races
  if(!hkb&&(h.trip||String(h.loc).startsWith('OS:')||['quarantine','overseas'].includes(h.status)||!CONFIG.states[h.loc]))return null;   // away overseas: no local races to plan
  const key=[nowAbs(),h.rt,h.status,Math.round((h.load||0)/8),h.cond>=70,h.loc,est(h,'tal').kn.toFixed(2),h.rec.s,h.target?h.target.rid:'',assistSig()].join('|');
  UI.assist=UI.assist||{};const c=UI.assist[h.id];if(c&&c.key===key)return c.plan;
  const now=nowAbs(),R=readyAt(h),feats=[],runs=[],EX=assistTaken(h);
  for(let a=Math.max(R.a,now+1);a<=now+30;a++)for(const r of cardAt(a)){
    if((r.overseas&&!(hkb&&r.st==='OS:HK'))||(!r.feature&&a>R.a+8))continue;
    const tf=tripFitOf(h,r.d);if(tf.f<.35)continue;
    const v=raceValue(h,r);if(v.ch.t&&v.ch.d<-6)continue;
    if(targetWhy(h,r))continue;
    const sn=stableIn(r.id,h.id,EX);if(sn>=stableCap(r))continue;if(sn&&v.ev>0)v.ev/=1+.6*sn;   // a stablemate already in it: only worth doubling up if it's clearly the best race
    const o={a,r,...v,sn,sc:v.ev*Math.pow(r.feature?.97:.93,a-R.a)};   // a horse fits in a run every two or three weeks, so sooner is worth more
    (r.feature&&STAKES.includes(r.cls)?feats:runs).push(o);}
  feats.sort((x,y)=>y.ev-x.ev);runs.sort((x,y)=>y.sc-x.sc);
  const F=feats.find(x=>x.p>=.07&&x.a-R.a>=4),N=runs[0];
  let plan;
  if(F&&(!N||F.ev>=1.6*N.ev))plan={kind:'campaign',main:F,steps:planCampaign(h,F.a,F.r,EX)};
  else if(N&&N.ev>500)plan={kind:'target',main:N};
  else plan={kind:'none',best:N||null,diag:suitDiag(h,now+1,10,'any')};   // nothing that should pay its way
  plan.ready=R;
  plan.alts=[...feats.slice(0,3),...runs.slice(0,4)].filter(x=>!plan.main||x.r.id!==plan.main.r.id).sort((x,y)=>y.ev-x.ev).slice(0,5);
  if(h.target){const ta=absWeek(h.target.season,h.target.wk),tr=cardAt(ta).find(x=>x.id===h.target.rid);if(tr){const v=raceValue(h,tr),sn=stableIn(tr.id,h.id);if(sn&&v.ev>0)v.ev/=1+.6*sn;plan.cur={a:ta,r:tr,...v,sn};}}   // a crowded current target counts against itself, so the assistant can suggest moving it
  UI.assist[h.id]={key,plan};return plan;
}
function assistWhy(h,o){const bits=[gradeTxt(o.ch)];
  if(o.tf.bd)bits.push(Math.abs(o.r.d-o.tf.bd)<=150?'its best trip':`${o.r.d}m (best about ${o.tf.bd}m)`);else if(o.tf.guess)bits.push(`its breeding suits about ${o.tf.guess}m`);
  bits.push(oddsTxt(o.p));if(o.r.st!==h.loc)bits.push(`a float to ${o.r.st}`);if(o.sn)bits.push(`${o.sn} stablemate${o.sn>1?'s':''} in it too`);
  return bits.join(' · ');}
const raceLine=(o)=>`${esc(o.r.nm)} · ${esc(o.r.tr)} ${o.r.d}m · ${weeksAway(o.a-nowAbs())} · ${moneyK(o.r.prize)}`;

/* the plan card on a horse's profile */
function assistHtml(h){
  if(!assistOn())return '';
  let P=null;try{P=assistPlan(h);}catch(e){console.error('Assistant plan failed for',h.name,e);}if(!P)return '';
  const now=nowAbs(),pre=P.ready.note?`<p class="note" style="margin:0 0 8px">${esc(P.ready.note)}</p>`:'';
  let body='',acts='';
  if(P.kind==='campaign'){const g=P.main;
    body=`<div class="t">Campaign: ${esc(g.r.nm)} <span class="pill">${clsName(g.r.cls)}</span></div><div class="s">${raceLine(g)}</div><div class="s">${assistWhy(h,g)}</div>
      <div class="s" style="margin-top:4px">${P.steps.length>1?`${P.steps.length-1} lead-up run${P.steps.length>2?'s':''}: ${P.steps.slice(0,-1).map(s=>`${esc(s.nm)} (week ${s.wk})`).join(', ')}`:'Straight to the race: too close for lead-ups.'}</div>`;
    acts=`<button class="btn sm pri" data-act="assistApply" data-id="${h.id}">Start this campaign</button>`;}
  else if(P.kind==='target'){const g=P.main;
    body=`<div class="t">Target: ${esc(g.r.nm)}</div><div class="s">${raceLine(g)}</div><div class="s">${assistWhy(h,g)}</div>`;
    acts=`<button class="btn sm pri" data-act="assistApply" data-id="${h.id}">Set as target</button>`;}
  else if(P.best)body=`<div class="t">Nothing here is likely to pay its way</div><div class="s">The best of them is the ${esc(P.best.r.nm)} at ${esc(P.best.r.tr)} (${assistWhy(h,P.best)}), and it should earn less than it costs to get there. Consider a spell, retraining its trip, or selling it: it costs about $39k a year in work.</div>`;
  else body=`<div class="t">Nothing suits it in the next 10 weeks</div><div class="s">${diagText(h,P.diag)}</div>`;
  let cur='';
  if(P.cur&&P.main){const same=P.cur.r.id===P.main.r.id||(P.kind==='campaign'&&h.campaign&&h.campaign.steps.some(s=>s.rid===P.main.r.id));
    cur=same?`<p class="note good" style="margin:8px 0 0">That's its current plan, and the assistant agrees with it.</p>`
      :P.cur.sn>=stableCap(P.cur.r)?`<p class="note gold" style="margin:8px 0 0">Its current target, the ${esc(P.cur.r.nm)}, has ${P.cur.sn} of your other horses in it. Splitting it off to the ${esc(P.main.r.nm)} spreads the stable and stops them taking each other's chances.</p>`
      :P.main.ev>1.4*Math.max(1,P.cur.ev)?`<p class="note gold" style="margin:8px 0 0">Better than its current target, ${esc(P.cur.r.nm)} (${gradeTxt(P.cur.ch)}, ${oddsTxt(P.cur.p)}${P.cur.sn?`, with ${P.cur.sn} of your other horses in it`:''}).</p>`
      :`<p class="note" style="margin:8px 0 0">Its current target, ${esc(P.cur.r.nm)}, is about as good: no need to change.</p>`;
    if(same)acts='';}
  return `<section class="prof assist"><div class="row" style="justify-content:space-between"><span class="lbl">Assistant's plan</span>${P.alts.length?`<button class="btn sm ghost" data-act="assistAlts" data-id="${h.id}">Other options</button>`:''}</div>
  <div style="margin-top:8px">${pre}<div class="li" style="grid-template-columns:1fr">${body}</div>${cur}${acts?`<div class="row" style="margin-top:10px">${acts}</div>`:''}</div></section>`;
}
function assistAltsSheet(id){const h=hById(id);let P=null;try{P=assistPlan(h);}catch(e){}if(!P)return toast('No plans for it right now.');
  if(!P.alts.length&&!P.main){openSheet(`${sheetHead('Plans for '+esc(h.name))}<p>Nothing suits it anywhere in the next 10 weeks. ${diagText(h,P.diag||suitDiag(h,nowAbs()+1,10,'any'))}</p><p class="note">Give it a spell and try again when it comes back, retrain its trip with skill work, or sell it: it costs about $39k a year in work.</p>`);return;}
  openSheet(`${sheetHead('Other options for '+esc(h.name))}<p class="note" style="margin-top:0">The races your assistant rates next, by what each should earn you.</p>
  <div class="list">${P.alts.map((o,i)=>`<div class="li"><div><div class="t">${o.r.feature?'<span class="gold">★</span> ':''}${esc(o.r.nm)}${o.r.feature?gradeTag(o.r):` <span class="pill">${clsName(o.r.cls)}</span>`}</div><div class="s">${raceLine(o)}</div><div class="s">${assistWhy(h,o)}</div></div>
    <button class="btn sm" data-act="assistPick" data-id="${h.id}" data-i="${i}">${o.r.feature&&STAKES.includes(o.r.cls)&&o.a-nowAbs()>=4?'Campaign':'Target'}</button></div>`).join('')}</div>`);}
function assistUse(h,o,camp){
  if(camp){const steps=planCampaign(h,o.a,o.r,assistTaken(h));h.campaign=null;startCampaign(h,steps);return `Campaign set: ${steps.length} run${steps.length>1?'s':''} to the ${o.r.nm}.`;}
  h.campaign=null;setRaceTarget(h,o.a,o.r);return `${h.name} is set for the ${o.r.nm}.`;}

/* the stable page: the assistant's notes on horses without a plan */
function assistStableHtml(){
  if(!assistOn())return '';
  const hs=myHorses().filter(h=>h.age>=2&&!h.injury&&h.status!=='retired'&&!h.target&&!h.campaign).slice(0,12);
  const rows=hs.map(h=>{try{return {h,P:assistPlan(h)};}catch(e){console.error('Assistant plan failed for',h.name,e);return {h,P:null};}}).filter(x=>x.P&&x.P.main).sort((a,b)=>b.P.main.ev-a.P.main.ev).slice(0,4);
  if(!rows.length)return '';
  return `<section class="sec"><h2>Assistant's suggestions</h2><div class="list">${rows.map(({h,P})=>{const g=P.main;
    return `<div class="li"><div><div class="t">${chip(h.silks)} ${esc(h.name)}: ${P.kind==='campaign'?'campaign to ':''}${esc(g.r.nm)}</div><div class="s">${esc(g.r.tr)} ${g.r.d}m · ${weeksAway(g.a-nowAbs())} · ${assistWhy(h,g)}</div></div>
    <div class="row" style="gap:6px;flex-wrap:nowrap"><button class="btn sm pri" data-act="assistApply" data-id="${h.id}">${P.kind==='campaign'?'Start':'Set'}</button><button class="btn sm ghost" data-act="horse" data-id="${h.id}" aria-label="Open ${esc(h.name)}">›</button></div></div>`;}).join('')}</div></section>`;
}

/* ---- why nothing suits: counts by reason over the coming weeks ---- */
function suitDiag(h,from,weeks,where){
  UI.diag=UI.diag||{};const key=[h.id,from,weeks,where,h.rt,h.loc,est(h,'tal').kn.toFixed(2),est(h,'stam').kn.toFixed(2)].join('|');if(UI.diag[key])return UI.diag[key];
  const D={hard:0,trip:0,elig:0,ok:0,comp:0,other:{},why:{},bd:null};const st=est(h,'stam'),tk=st.kn>=.15;if(tk)D.bd=tripOf(st.v);
  for(let a=from;a<from+weeks;a++)for(const r of cardAt(a)){if(r.overseas&&!(G.hk&&r.st==='OS:HK'))continue;const home=r.st===h.loc||where==='any';
    const why=targetWhy(h,r);if(why){if(home){D.elig++;const k=why.replace(/\d+/g,'#').slice(0,60);D.why[k]=(D.why[k]||0)+1;}continue;}
    const ch=classHint(h,r),hard=ch.t&&ch.d<-5,off=tk&&Math.abs(r.d-D.bd)>450;
    if(r.st===h.loc){if(hard)D.hard++;else if(off)D.trip++;else D.ok++;if(!hard)D.comp++;}
    else if(!hard&&!off)D.other[r.st]=(D.other[r.st]||0)+1;}
  const top=Object.entries(D.why).sort((a,b)=>b[1]-a[1])[0];D.topWhy=top?top[0].replace('#','…'):'';
  return UI.diag[key]=D;}
function diagText(h,D){const out=[];
  if(D.hard)out.push(`${D.hard} race${D.hard>1?'s are':' is'} above its class`);
  if(D.trip)out.push(`${D.trip} ${D.trip>1?'are':'is'} outside its best trip (about ${D.bd}m)`);
  if(D.elig)out.push(`${D.elig} it can't enter${D.topWhy?` (mostly: ${esc(D.topWhy.toLowerCase())})`:''}`);
  const oth=Object.entries(D.other).sort((a,b)=>b[1]-a[1]);
  return `${out.length?out.join('; ')+'.':'No races at its level.'}${oth.length?` Races that suit it in other states: ${oth.map(([s,n])=>`${s} ${n}`).join(', ')}.`:''}`;}
function nothingSuitsHtml(h,where){
  const D=suitDiag(h,nowAbs(),8,where),oth=Object.keys(D.other).length;
  const tips=[];
  if(D.hard>D.trip&&D.hard>=D.elig)tips.push('Drop to country or provincial races, give it a let-up to freshen, or build its class with skill work and a better work mate.');
  if(D.trip>=D.hard&&D.trip>0)tips.push(`Most races are the wrong trip for it: staying work lengthens its best distance, speed work shortens it.`);
  if(D.elig>D.hard&&D.elig>D.trip)tips.push('Most races are closed to it. Look at handicaps, Listed races and cups, or races in other states.');
  return `<div class="banner nosuit"><i></i><div><b>Nothing suits ${esc(h.name)}${where==='any'?'':` in ${esc(h.loc)}`} in the next 8 weeks.</b> ${diagText(h,D)}${tips.length?`<div style="margin-top:4px">${tips.join(' ')}</div>`:''}
  <div class="row" style="margin-top:8px;flex-wrap:wrap;gap:6px">${oth&&where!=='any'?`<button class="btn sm pri" data-act="calWhere" data-v="any">Show all states</button>`:''}${D.comp?`<button class="btn sm" data-act="calMode" data-v="can">Races it can run in</button>`:''}<button class="btn sm" data-act="assistAlts" data-id="${h.id}">Ask the assistant</button></div></div></div>`;
}
/* world rankings (More › World rankings) */
function worldHtml(){
  if(G.intl==null||!G.intl.length)intlInit();
  const cat=UI.wrCat||'sprint',C=WR_CATS.find(c=>c[0]===cat)||WR_CATS[0],all=wrTable(cat),top=all.slice(0,25),mineAt=all.findIndex(x=>x.W.mine);
  const what=b=>b[4]?`${b[4]===1?'Won':ordN(b[4]-1)+' in'} ${theR(b[3])}`:'Rating from last season';
  return `<p class="note" style="margin-top:0">The world's best racehorses, rated on their best run in a Group race anywhere in the world over the past 12 months, split by distance. Ratings are on the same scale as your own horses'.</p>
  <div class="seg" style="margin-bottom:10px">${WR_CATS.map(([k,l])=>`<button aria-pressed="${cat===k}" data-act="wrCat" data-v="${k}">${l}</button>`).join('')}</div>
  <div class="note" style="margin:0 0 8px">${C[1]}: races ${C[2]}</div>
  ${top.length?`<div class="list">${top.map((x,i)=>`<div class="li"${x.W.mine?' style="border-color:var(--gold)"':''}><div><div class="t"><span class="mute">${i+1}.</span> ${esc(x.W.nm)}${x.W.fl?` <span class="mute">(${esc(x.W.fl)})</span>`:''}${x.W.mine?' <span class="pill y">Your stable</span>':''}</div><div class="s">${esc(what(x.best))}${x.W.tr?` · ${esc(x.W.tr)}`:''}</div></div><b class="${x.W.mine?'gold':''}" style="font:700 26px 'Saira Condensed','Arial Narrow',sans-serif">${x.best[1]}</b></div>`).join('')}</div>`:'<div class="empty">No Group races at this distance in the past year yet.</div>'}
  ${mineAt>=25?`<p class="note">Your best ${C[1].toLowerCase().replace(/s$/,'')}: ${esc(all[mineAt].W.nm)}, rated ${all[mineAt].best[1]}, ranked ${mineAt+1} in the world.</p>`:mineAt<0?`<p class="note">None of your horses has a Group figure at this distance in the past year.</p>`:''}`;
}
