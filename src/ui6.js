/* ================= UI 6: quirks and gear, stable jockey, forecasts, carnivals, highlights, private offers ================= */

/* ---- habits and gear on the profile ---- */
function quirksHtml(h){
  const seen=(h.quirks||[]).filter(q=>q.seen);
  return `${seen.length?`<div class="list">${seen.map(q=>{const Q=QUIRKS[q.k],fix=Q.fix?GEAR[Q.fix]:null,on=fix&&gearOn(h,Q.fix);
const fk=FIXBY[q.k],FT=fk&&CONFIG.training[fk],working=fk&&(planOf(h)==='manual'?h.training===fk:focusOf(h)===fk);
    return `<div class="li" style="grid-template-columns:1fr"><div><div class="t">${esc(Q.nm)}</div><div class="s">${esc(Q.hint)}${fix?` · ${on?`<span class="good">${fix.nm} on</span>`:`Try ${fix.nm.toLowerCase()}`}`:''}${FT?` · ${q.prog?`<span class="good">${Math.round(q.prog*100)}% fixed by ${esc(FT.nm.toLowerCase())}</span>`:`${esc(FT.nm)} can fix it for good`}`:''}</div></div><div class="row">${fix&&!on?`<button class="btn sm" data-act="gear" data-id="${h.id}" data-k="${Q.fix}">Fit ${esc(fix.nm.toLowerCase())}</button>`:''}${FT&&!working?`<button class="btn sm" data-act="focus" data-id="${h.id}" data-v="${fk}">${esc(FT.nm)}</button>`:''}</div></div>`;}).join('')}</div>`
  :`<p class="note" style="margin:6px 0 0">No habits found yet.${h.rec.s<4?' Races, jump-outs and trials will show them up.':''}</p>`}`;
}
function gearHtml(h){
  const g=h.gear||{},colt=['C','H'].includes(h.sex),need=new Set(gearNeeds(h).keys()),auto=!(G.flags&&G.flags.noAutoGear);
  return `<div class="opts">${Object.entries(GEAR).map(([k,G2])=>`<button class="opt" aria-pressed="${!!g[k]}" data-act="gear" data-id="${h.id}" data-k="${k}"><b>${G2.nm} ${g[k]?'on':'off'}${need.has(k)&&!g[k]?' <span class="pill y">Suggested</span>':''}</b><span>${G2.note}</span></button>`).join('')}
  ${colt?`<button class="opt" data-act="geld" data-id="${h.id}"><b>Geld</b><span>Calmer and a touch sounder, two weeks off, no stud career</span></button>`:''}</div>
  <div class="row" style="justify-content:space-between;margin-top:8px"><span class="note" style="margin:0">${auto?'Suggested gear goes on automatically. Take it off and it stays off for this horse.':'Suggested gear is only flagged, not put on.'}</span><button class="btn sm ${auto?'pri':''}" data-act="autoGearTog">Auto gear ${auto?'on':'off'}</button></div>`;
}

/* ---- stable jockey (More › Staff) ---- */
function jockeyStaffHtml(){
  const rj=retained(),js=(G.jockeys[G.home]||[]).filter(j=>!j.claim||j.skill>=.55);
  const lvlNeed=j=>j.skill>=.88?perkLv('j5'):j.skill>=.8?perkLv('j4'):0;
  return `<div class="card" style="margin-bottom:12px"><b style="font-size:18px">Stable jockey</b>
  <p class="note">A jockey on a retainer gets first call on your runners anywhere in Australia, learns your horses faster, gives sharper reports and gets a small boost on horses it knows. They can still be suspended or injured.</p>
  ${rj?`<div class="li" style="margin-top:6px"><div><div class="t">${esc(rj.name)} <span class="pill y">Retained</span></div><div class="s">${stars(rj.skill)} · ${formWord(rj.form||0)}${rj.out?` · <span class="bad">${rj.out.k==='sus'?'Suspended':'Injured'}, ${rj.out.w} wk</span>`:''} · ${G.retainer.rides} rides, ${G.retainer.wins} wins for you · ${moneyK(G.retainer.fee)}/wk</div></div><button class="btn sm ghost bad" data-act="jRelease">Release (${moneyK(G.retainer.fee*2)})</button></div>`
  :`<div class="list" style="margin-top:6px">${js.slice(0,8).map(j=>{const lv=lvlNeed(j);return `<div class="li ${level()<lv?'off':''}"><div><div class="t">${esc(j.name)}${j.claim?` <span class="pill">a${j.claim}kg</span>`:''}</div><div class="s">${stars(j.skill)} · ${formWord(j.form||0)}${j.out?` · ${j.out.k==='sus'?'Suspended':'Injured'}`:''} · ${moneyK(retainFee(j))}/wk</div><div class="s tps">${traitPills(j)}</div></div>${level()<lv?`<span class="note">Level ${lv}</span>`:`<button class="btn sm" data-act="jSign" data-v="${j.id}">Sign</button>`}</div>`;}).join('')}</div>`}</div>
  <div class="card" style="margin-bottom:12px"><div class="row" style="justify-content:space-between"><div><b style="font-size:18px">Pre-training farm</b><div class="note">When your foreman spells a horse, send it to the farm (${moneyK(CONFIG.training.farm.cost)}/wk) instead of the paddock. It stays half fit, so it's back racing sooner.</div></div>
  <button class="btn sm ${G.useFarm?'pri':''}" data-act="useFarm">${G.useFarm?'Using the farm':'Use the farm'}</button></div></div>`;
}
function jockeyLine(j,h,r){
  const bits=[stars(j.skill),formWord(j.form||0)];const n=h&&h.jr&&h.jr[j.id];if(n)bits.push(`ridden it ${n} time${n>1?'s':''}`);
  if(j.claim)bits.push(STAKES.includes(r&&r.cls)?'no claim in stakes races':`claims ${j.claim}kg`);if(j.why)bits.push(j.why);
  return bits.join(' · ');
}

/* ---- forecasts ---- */
function fcHtml(r){const f=forecastOf(r);if(!f)return '';return `<div class="wx${f.wet?'':' dry'}">${esc(f.txt)}</div>`;}

/* ---- carnivals ---- */
function carnBanner(){
  const c=carnOf(G.week);if(!c)return '';const key=`${G.season}-${c.k}`,T=carnTable(key),pos=T.findIndex(x=>x.t==='me'),me=T[pos];
  return `<section class="sec"><div class="li"><div><div class="t">${c.nm}: week ${G.week-c.from+1} of ${c.to-c.from+1}</div><div class="s">${me?`You're ${ordN(pos)} on the leaderboard with ${me.w} stakes win${me.w===1?'':'s'} and ${moneyK(me.p)}`:'No stakes wins for your stable yet'}${T[0]&&T[0].t!=='me'?` · ${esc(T[0].name)} leads with ${T[0].w}`:''}. The leading stable earns a $50k bonus.</div></div><button class="btn sm" data-act="carnSheet" data-v="${key}">Leaderboard</button></div></section>`;
}
function carnSheet(key){
  const T=carnTable(key),c=CARNIVALS.find(x=>key.endsWith(x.k)),pos=T.findIndex(x=>x.t==='me');
  openSheet(`${sheetHead(`${c?c.nm:'Carnival'} leaderboard`)}<p class="note" style="margin-top:0">Stakes wins in Listed and Group races during the carnival, then Group 1s, then prize money.</p>
  ${T.length?`<div class="scroll"><table><thead><tr><th>#</th><th>Stable</th><th class="n">Wins</th><th class="n">G1</th><th class="n">Prize</th></tr></thead><tbody>${T.slice(0,12).map((x,k)=>`<tr class="${x.t==='me'?'me':''}"><td>${k+1}</td><td>${esc(x.name)} <span class="note">${esc(x.st)}</span></td><td class="n">${x.w}</td><td class="n">${x.g1}</td><td class="n">${moneyK(x.p)}</td></tr>`).join('')}${pos>=12?`<tr class="me"><td>${pos+1}</td><td>${esc(G.stable)}</td><td class="n">${T[pos].w}</td><td class="n">${T[pos].g1}</td><td class="n">${moneyK(T[pos].p)}</td></tr>`:''}</tbody></table></div>`:'<div class="empty">No stakes races run yet this carnival.</div>'}`);
}
function carnHonoursHtml(){
  const A=G.carnAwards||[];if(!A.length)return '';
  return `<h2 style="font-size:24px;margin:20px 0 8px">Carnivals</h2><div class="list">${A.map(a=>`<div class="li"><div><div class="t">${a.s}/${String(a.s+1).slice(2)} ${esc(a.nm)}: ${a.pos?ordN(a.pos-1):'unplaced'}${a.pos===1?' <span class="gold">★</span>':''}</div><div class="s">${a.w} stakes win${a.w===1?'':'s'} · ${moneyK(a.p)}${a.pos!==1?` · leading stable ${esc(a.champ)}`:''}</div></div></div>`).join('')}</div>`;
}

/* ---- highlights ---- */
function highlightsHtml(){
  const ss=[...new Set((G.hl||[]).map(c=>c.s))].sort((a,b)=>b-a);
  return `<h2 style="font-size:24px;margin:20px 0 6px">Season highlights</h2><p class="note" style="margin:0 0 8px">Your best wins each season (up to six), from 480m out to the line. Record one to save the reel as a video.</p>
  ${ss.length?`<div class="list">${ss.map(s=>{const cs=G.hl.filter(c=>c.s===s);return `<div class="li"><div><div class="t">${s}/${String(s+1).slice(2)}${s===G.season?' so far':''}: ${cs.length} win${cs.length===1?'':'s'}</div><div class="s">${cs.sort((a,b)=>b.score-a.score).slice(0,3).map(c=>winFlag(c)+esc(c.nm)).join(' · ')}</div></div><div class="row"><button class="btn sm pri" data-act="reel" data-v="${s}">Watch</button><button class="btn sm" data-act="reel" data-v="${s}" data-rec="1">Record</button></div></div>`;}).join('')}</div>`
  :'<div class="empty">Wins you watch, ride or take as an instant result are saved here.</div>'}`;
}

/* ---- private offers ---- */
function findAnyHorse(id){let h=G.horses.find(x=>x.id===id)||G.elite.find(x=>x.id===id);if(h)return h;for(const d of Object.values(UI.rd||{}))for(const e of (d.field||[]))if(e.h.id===id)return e.h;return null;}
function offerSheet(id,buyer){
  const h=findAnyHorse(id);if(!h||h.trainer==='me')return;const ask=askOf(h),tr=G.rivals.find(x=>x.id===h.trainer),bd=Math.round((h.bestDist||1400)/100)*100;
  const opts=[.8,.9,1,1.15,1.3].map(f=>Math.round(ask*f/1000)*1000),word=p=>p>=.95?'They will take it':p>=.6?'Likely':p>=.3?'Maybe':p>0?'Unlikely':'No chance';
  const reqs=ownerReqsFor(h);buyer=buyer||(UI.offer&&UI.offer.id===id&&UI.offer.buyer)||'me';const oq=buyer!=='me'?reqs.find(o=>o.id===buyer):null;if(!oq)buyer='me';
  const funds=oq?oq.budget:G.money,short=oq?' · over their budget':' · not enough in the bank';
  UI.offer={id,opts,buyer};
  openSheet(`${sheetHead('Make an offer')}
  <div class="row">${silksSvg(h.silks,34)}<div><b style="font:700 24px 'Saira Condensed','Arial Narrow',sans-serif">${esc(h.name)}</b><div class="mute">${h.age}yo ${SEXN[h.sex]} · trained by ${esc(tr?tr.name:'another stable')} in ${esc(locName(h.loc))}</div></div></div>
  <div class="kpis"><div>${h.rt||'—'}<small>Rating</small></div><div>${h.rec.s}: ${h.rec.w}-${h.rec.p}-${h.rec.t}<small>Record</small></div><div>${esc(h.form||'—')}<small>Form</small></div><div>~${bd}m<small>Best trip</small></div><div>${moneyK(ask)}<small>Their asking price</small></div></div>
  ${reqs.length?`<h3 class="h3" style="margin:12px 0 6px">Who's buying?</h3><div class="chips wrapc"><button class="chip2" data-act="offerBuyer" data-v="me" aria-pressed="${buyer==='me'}">You · ${moneyK(G.money)}</button>${reqs.map(o=>`<button class="chip2" data-act="offerBuyer" data-v="${o.id}" aria-pressed="${buyer===o.id}">${esc(o.name)} · up to ${moneyK(o.budget)}</button>`).join('')}</div>
  ${oq?`<p class="note" style="margin:6px 0">${esc(oq.name)} pays for it and you train it: you earn 5% commission plus training fees, and their enquiry is filled.</p>`:''}`:''}
  <p class="note">The price moves with its rating and recent form. Its owners will think about one offer a month. You won't know its habits or exact ability until it's in your stable.</p>
  ${!canOffer(h)?`<div class="empty">They turned down an offer recently. Try again in ${4-(nowAbs()-h.offerWk)} week${4-(nowAbs()-h.offerWk)===1?'':'s'}.</div>`
  :!hasRoom()?`<div class="empty">Your stable is full. Free up a box first.</div>`
  :`<div class="opts">${opts.map((v,k)=>{const p=offerChance(h,v);return `<button class="opt" data-act="offerGo" data-k="${k}" ${funds<v?'disabled':''}><b>${moneyK(v)}</b><span>${word(p)}${funds<v?short:''}</span></button>`;}).join('')}</div>`}`);
}
