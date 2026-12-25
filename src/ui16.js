/* ================= UI 16: choosing a base, standing (level and reputation), Hong Kong and private contracts ================= */

/* ---- new game: which track to open the stable at ---- */
function baseStartHtml(s){
  const S=CONFIG.states[s.state],tier=s.tier||'metro',list=S.tracks[tier]||[];if(!list.includes(s.track))s.track=list[0];
  const nswNote=t=>{const L=restFor(s.state,t);return L.length?L.slice(0,2).map(x=>x.replace(/ \([^)]*\)/g,'')).join(' and '):'';};
  return `<h3 style="font-size:20px;margin:16px 0 4px">Open your stable at</h3><p class="note" style="margin:0">Country and provincial yards start with less money but cost less to run, and get races of their own: weekly races in town and a series with heats and a final at a metro track.</p>
  <div class="tiers">${['metro','provincial','country'].map(t=>{const B=BASE_T[t],n=nswNote(t);return `<button class="stc" aria-pressed="${tier===t}" data-act="pickTier" data-v="${t}"><b>${B.nm}</b><span>${moneyK(Math.round(S.startMoney*B.money*(DIFFS[s.diff||'normal']||DIFFS.normal).money))} to start · costs ${t==='metro'?'full':Math.round(B.cost*100)+'%'}</span><span>${n?'Eligible for '+n:t==='metro'?'Best owners, toughest rivals':'Cheaper, smaller owners'}</span></button>`;}).join('')}</div>
  <div class="trkpick">${list.map(tr=>`<button class="pill2" aria-pressed="${s.track===tr}" data-act="pickTrack" data-v="${esc(tr)}">${esc(tr)}</button>`).join('')}</div>`;
}

/* ---- the career page: standing, base, Hong Kong, contracts ---- */
function repBarHtml(){
  const r=G.rep,f=repFloor(),nx=repNext();
  return `<div class="repbar"><div class="rb">${REP_T.map((t,i)=>{const lo=t[0],hi=(REP_T[i+1]||[101])[0];const on=r>=lo;return `<span class="${on?'on':''} ${r>=lo&&r<hi?'cur':''}" style="flex:${hi-lo}"><i style="width:${on?Math.min(100,(r-lo)/(hi-lo)*100):0}%"></i></span>`;}).join('')}<b class="fl" style="left:${f}%" title="Floor"></b></div>
  <div class="rbl">${REP_T.map(t=>`<span class="${repTier()===t[1]?'gold':''}">${t[1]}</span>`).join('')}</div></div>`;
}
function standingHtml(){
  const li=levelInfo(),nx=repNext(),f=repFloor(),log=(G.repLog||[]).filter(x=>Math.abs(x.d)>=.05).slice(0,8);
  return `<div class="card stand"><div class="sgrid"><div><div class="note">Title</div><b class="big2">${esc(lvTitle(li.L))}</b><div class="note">Level ${li.L}${li.L<60?` · next title at level ${(LV_T.find(x=>x[0]>li.L)||[60])[0]}`:''}</div></div>
    <div><div class="note">Reputation</div><b class="big2">${esc(repTier())} <small class="mute">${Math.round(G.rep)}</small></b><div class="note">${nx?`${Math.ceil(nx[0]-G.rep)} to ${nx[1]}`:'As high as it goes'}</div></div></div>
    ${repBarHtml()}
    <p class="note">Wins lift your reputation, big races far more, but each point is harder to get the higher you are. Without results it fades slowly, never below the floor your record has earned (${f} now, the white mark). Owners, horses, jockeys and offers all follow it.</p>
    ${log.length?`<div class="replog">${log.map(x=>`<div><span>${esc(x.why)}</span><small>wk ${x.w}</small><b class="${x.d>=0?'up':'dn'}">${x.d>=0?'+':''}${x.d.toFixed(x.d>-1&&x.d<1?2:1)}</b></div>`).join('')}</div>`:''}</div>`;
}
function baseCardHtml(){
  if(G.hk)return '';const b=baseOf(),B=BASE_T[b.tier],rl=restFor(b.st,b.tier);
  return `<h2 style="font-size:24px;margin:18px 0 8px">Your base</h2><div class="card"><div class="row" style="justify-content:space-between;gap:10px"><div><b style="font-size:18px">${esc(b.tr)}</b><div class="note">${B.nm} · ${esc(CONFIG.states[b.st].name)} · running costs ${b.tier==='metro'?'full':Math.round(B.cost*100)+'% of a metro yard'}</div></div><button class="btn sm" data-act="baseMove">Move the stable</button></div>
  <p class="note" style="margin-bottom:0">${rl.length?`Restricted races your horses can run in: ${esc(rl.join(', '))}.`:esc(B.line)}</p></div>`;
}
function baseMoveSheet(){
  const b=baseOf(),S=CONFIG.states[b.st];
  openSheet(`${sheetHead('Move the stable')}<p class="note" style="margin-top:0">Pick a new track in ${esc(S.name)}. Horses move with you. Moving to a metro track costs ${moneyK(BASE_MOVE.metro)}, provincial ${moneyK(BASE_MOVE.provincial)}, country ${moneyK(BASE_MOVE.country)}.${b.st==='NSW'?' Leaving the country or provincial ranks means giving up Highways or Midways.':''}</p>
  ${['metro','provincial','country'].map(t=>`<h3 style="margin:12px 0 6px">${BASE_T[t].nm} <small class="mute">${moneyK(BASE_MOVE[t])}</small></h3><div class="trkpick">${S.tracks[t].map(tr=>`<button class="pill2" ${b.tr===tr?'aria-pressed="true" disabled':''} data-act="baseGo" data-t="${t}" data-v="${esc(tr)}">${esc(tr)}</button>`).join('')}</div>`).join('')}`);
}
function hkCardHtml(){
  const out=[];
  if(G.hk){const T=premTables().HK||[],i=T.findIndex(x=>x.key==='me'),inSeason=G.week>=HK_FIRST&&G.week<=HK_LAST;
    out.push(`<div class="card hkc"><div class="row" style="justify-content:space-between;gap:10px"><div><b style="font-size:18px">Licensed in Hong Kong</b><div class="note">Sha Tin stables · ${myHorses().filter(h=>regionOf(h.loc)==='HK').length} horses · ${i>=0&&T[i].w?`${ordN(i)} in the trainers' championship`:'no winners yet this season'}</div></div><button class="btn sm" data-act="hkLeave">Return to Australia</button></div>
    <p class="note" style="margin-bottom:0">${inSeason?'Wednesday nights at Happy Valley, weekends at Sha Tin. Classes 5 to 1 by rating, plus the big races.':`The season is in its summer break. Racing resumes in week ${HK_FIRST}.`} Your owners are in Hong Kong; your farm, mares and young stock stay in Australia.</p></div>`);}
  else if(G.hkOffer){const o=G.hkOffer,own=myHorses().filter(h=>h.share>0&&h.age>=3&&!['foal','farm'].includes(h.status)).sort((a,b)=>(b.rt||0)-(a.rt||0));
    out.push(`<div class="card hkc offer"><b style="font-size:18px">Offer: a Hong Kong licence</b>
    <p class="note">The Hong Kong Jockey Club offers you ${o.boxes} boxes at Sha Tin and a ${moneyK(o.fee)} relocation allowance. Twelve horses arrive from Hong Kong owners straight away, with more through the season.</p>
    <p class="note">What happens at home: owners' horses go to other trainers. Your own racehorses are sold, except up to four you take with you. Two-year-olds and younger stay on your farm, as do your mares and stallions. You can come back later.</p>
    ${own.length?`<div class="note" style="margin:6px 0">Take up to four of your own (export ${moneyK(importCost('HK'))} each):</div><div class="hkpick">${own.slice(0,16).map(h=>`<label><input type="checkbox" name="hkKeep" value="${h.id}"> ${chip(h.silks)} ${esc(h.name)} <span class="mute">${h.rt?'rated '+h.rt:'unraced'}</span></label>`).join('')}</div>`:''}
    <div class="row" style="margin-top:10px"><button class="btn pri" data-act="hkAccept">Accept and move</button><button class="btn" data-act="hkDecline">Decline</button><span class="note">Open until week ${((o.until-1)%52)+1}</span></div></div>`);}
  else if(hkCanApply())out.push(`<div class="card hkc"><b style="font-size:18px">A licence at Sha Tin</b><p class="note">With your level and reputation the Hong Kong Jockey Club would consider you for a licence. Offers usually come in the off-season, or you can apply now.</p><button class="btn" data-act="hkApply">Apply for a licence</button></div>`);
  else if(!G.brd)out.push(`<div class="card hkc dim"><b style="font-size:18px">A licence at Sha Tin</b><p class="note" style="margin-bottom:0">Licence offers start at level ${perkLv('hk')} with an Elite reputation (75+). You're level ${level()}, ${repTier()} (${Math.round(G.rep)}).</p></div>`);
  return `<h2 style="font-size:24px;margin:18px 0 8px">Hong Kong</h2>${out.join('')}`;
}
function brdCardHtml(){
  const sil=S=>`<span style="display:inline-flex;gap:2px">${(S.sets||[S.silks]).map(s=>silksSvg(s,S.sets?30:40)).join('')}</span>`;let body='';
  if(G.brd){const S=brdOf(G.brd.k),n=myHorses().filter(h=>h.owner===S.nm).length,yrs=G.brd.ends-G.season;
    body=`<div class="card brd"><div class="row" style="gap:12px">${sil(S)}<div style="flex:1"><b style="font-size:18px">Private trainer to ${esc(S.nm)}</b><div class="note">${esc(S.where)} · ${esc(S.boss)} · ${n} horses with you</div></div></div>
    <div class="kpis"><div>${moneyK(G.brd.ret)}<small>A season</small></div><div>${moneyK(G.brd.bonus)}<small>Per Group 1</small></div><div>${yrs}<small>Season${yrs===1?'':'s'} left</small></div><div>${G.brd.g1}<small>Group 1s for them</small></div></div>
    <p class="note">This season's target: ${esc(S.goal.toLowerCase())}. ${G.brd.met?'Done.':'Not yet.'} They send their horses and you take every one; no other owners, no buying at the sales. New two-year-olds arrive in week 2, others through the season.</p>
    <button class="btn sm" data-act="brdEnd">Hand back the contract</button></div>`;}
  else if(G.brdOffer){const o=G.brdOffer,S=brdOf(o.k);
    body=`<div class="card brd offer"><div class="row" style="gap:12px">${sil(S)}<div style="flex:1"><b style="font-size:18px">Offer: ${esc(S.nm)}</b><div class="note">${esc(S.where)} · ${esc(S.boss)}</div></div></div>
    <p class="note">${esc(S.blurb)} They want you as their private trainer for ${o.yrs} seasons: ${moneyK(o.ret)} a season plus ${moneyK(o.bonus)} for every Group 1. Each season's target: ${esc(S.goal.toLowerCase())}.</p>
    <p class="note">The catch: they're the only owner you train for. Other owners' horses leave, and ${esc(S.nm)} buys your own racehorses at valuation (they stay with you, in its colours). Six horses arrive at once; you must take every horse they send.</p>
    <div class="row"><button class="btn pri" data-act="brdAccept">Sign the contract</button><button class="btn" data-act="brdDecline">Decline</button></div></div>`;}
  else body=`<div class="card dim"><p class="note" style="margin-top:0">${['','One','Two','Three','Four','Five','Six','Seven','Eight'][BREEDERS.length]||BREEDERS.length} elite breeding operations hire private trainers. Offers start at level ${perkLv('stud')} with a reputation of 80+${G.hk?', and not while you train in Hong Kong':''}. You're level ${level()}, reputation ${Math.round(G.rep)}.</p>
    <div class="list">${BREEDERS.map(S=>`<div class="li"><div class="row" style="gap:10px;flex-wrap:nowrap"><span style="display:inline-flex;gap:1px;flex:none">${(S.sets||[S.silks]).map(s=>silksSvg(s,S.sets?22:30)).join('')}</span><div><div class="t">${esc(S.nm)}</div><div class="s">${esc(S.where)} · ${esc(S.blurb)}</div></div></div></div>`).join('')}</div></div>`;
  return `<h2 style="font-size:24px;margin:18px 0 8px">Breeding operations</h2>${body}`;
}
function career16Html(){return standingHtml()+baseCardHtml()+hkCardHtml()+brdCardHtml();}

/* ---- home: offers and the contract up top ---- */
function home16Html(){
  const c=[];
  if(G.hkOffer)c.push(`<div class="li click" data-act="nav" data-v="more" data-m="career"><div><div class="t">Hong Kong licence offer</div><div class="s">${G.hkOffer.boxes} boxes at Sha Tin · decide on the Career page</div></div><span class="pill y">Offer</span></div>`);
  if(G.brdOffer){const S=brdOf(G.brdOffer.k);c.push(`<div class="li click" data-act="nav" data-v="more" data-m="career"><div><div class="t">${silksSvg(S.silks,22)} ${esc(S.nm)} wants you</div><div class="s">${moneyK(G.brdOffer.ret)} a season as their private trainer</div></div><span class="pill y">Offer</span></div>`);}
  for(const d of slotDealOpen())c.push(`<div class="li click" data-act="slotDeal" data-v="${d.id}"><div><div class="t">Slot offer: ${esc(d.hn)} for ${esc(theR(d.nm))}</div><div class="s">${esc(d.who)} would take ${Math.round(d.hold*100)}% of the prize money</div></div><span class="pill y">Offer</span></div>`);
  if(G.brd){const S=brdOf(G.brd.k);c.push(`<div class="li click" data-act="nav" data-v="more" data-m="career"><div><div class="t">${silksSvg(S.silks,22)} Private trainer to ${esc(S.nm)}</div><div class="s">Target: ${esc(S.goal.toLowerCase())} · ${G.brd.met?'done':'not yet'}</div></div></div>`);}
  return c.length?`<section class="sec"><div class="list">${c.join('')}</div></section>`:'';
}
function todo16(add){
  for(const d of slotDealOpen())add(0,`Slot offer: ${d.who} wants ${d.hn}`,`${theR(d.nm)} · they'd take ${Math.round(d.hold*100)}% of the prize money`,'Negotiate','slotDeal',`data-v="${d.id}"`);
  for(const r of G.card||[])if(drawDue(r))add(3,`Barrier draw: ${r.nm}`,'Optional: watch the names and barriers come out','Watch','drawOpen',`data-rid="${r.id}"`);
  if(G.hkOffer)add(0,'Hong Kong licence offer',`Answer by week ${((G.hkOffer.until-1)%52)+1}`,'Decide','nav','data-v="more" data-m="career"');
  if(G.brdOffer)add(0,`${brdOf(G.brdOffer.k).nm} wants you as its private trainer`,`${moneyK(G.brdOffer.ret)} a season`,'Decide','nav','data-v="more" data-m="career"');
}
/* ---- sales: closed to you in Hong Kong or under contract ---- */
function salesTab(){
  if(G.hk)return `<section class="sec"><h2>Sales</h2><div class="card"><p class="note" style="margin:0">Hong Kong trainers don't buy at the Australian sales: owners import horses and send them to you. Accept or decline them as they come in. Your farm in Australia keeps breeding.</p></div></section>`;
  if(G.brd){const S=brdOf(G.brd.k);return `<section class="sec"><h2>Sales</h2><div class="card"><p class="note" style="margin:0">${esc(S.nm)} buys its own stock and sends it to you. While you're under contract you can't buy at the sales or in the market.</p></div></section>`;}
  return salesHtml();
}

/* ---- travel: nothing to book while you're based in Hong Kong ---- */
function travelTab(){
  if(!G.hk)return travelHtml();
  const mine=myHorses();
  return `<section class="sec"><h2>Travel</h2><div class="card"><p class="note" style="margin:0">You train at Sha Tin. Happy Valley is across town, and the international races at Sha Tin (December's international meeting and Champions Day in April) are home races for you. Overseas trips are booked from Australia.</p></div></section>
  <section class="sec"><h2>Where your horses are</h2><div class="list">${mine.map(h=>`<div class="li"><div><div class="t">${chip(h.silks)} ${esc(h.name)}</div><div class="s">${esc(regionOf(h.loc)==='HK'?'Sha Tin, Hong Kong':h.status==='farm'?'On the farm in '+G.home:locName(h.loc))}</div></div></div>`).join('')}</div></section>`;
}

/* ---- racing colours: body, pattern, pattern colour, sleeves and cap ---- */
const SILK_PARTS=[['c1','Body'],['c2','Pattern colour'],['sl','Sleeves'],['cp','Cap']];
function silkTarget(ctx){return ctx==='game'?(UI.silkDraft=UI.silkDraft||{...G.silks}):UI.start.silks;}
function silksEditor(s,ctx){
  const part=SILK_PARTS.some(x=>x[0]===UI.silkPart)?UI.silkPart:'c1',opt=part==='sl'||part==='cp',cur=s[part];
  const none=opt?`<button class="sw same" aria-pressed="${!cur}" data-act="silk" data-ctx="${ctx}" data-k="${part}" data-v="" aria-label="${part==='sl'?'Same as body':'Same as pattern colour'}">${part==='sl'?'Body':'Match'}</button>`:'';
  return `<div class="silked"><div class="silkprev">${silksSvg(s,92,true)}<button class="btn sm" data-act="silkRand" data-ctx="${ctx}">Surprise me</button></div>
  <div class="silkopts"><div class="seg silkparts">${SILK_PARTS.map(([k,l])=>`<button aria-pressed="${part===k}" data-act="silkPart" data-ctx="${ctx}" data-v="${k}">${l}</button>`).join('')}</div>
  <div class="swatches">${none}${SILK_COLS.map(c=>`<button class="sw" style="background:${c}" title="${esc(SILK_NM[c]||c)}" aria-label="${esc(SILK_NM[c]||c)}" aria-pressed="${cur===c}" data-act="silk" data-ctx="${ctx}" data-k="${part}" data-v="${c}"></button>`).join('')}</div>
  <div class="note" style="margin:2px 0 0">${esc(SILK_PARTS.find(x=>x[0]===part)[1])}: ${cur?esc(SILK_NM[cur]||cur):part==='sl'?'same as the body':part==='cp'?'same as the pattern colour':''}</div>
  <div class="patgrid">${PATS.map(p=>`<button class="patb" aria-pressed="${s.pat===p}" data-act="silkPat" data-ctx="${ctx}" data-v="${p}">${silksSvg({c1:s.c1,c2:s.c2,pat:p},34)}<span>${PAT_NM[p]}</span></button>`).join('')}</div></div></div>`;
}
function silkSheet(keep){
  UI.silkDraft=UI.silkDraft||{...G.silks};
  const host=document.querySelector('#sheetHost .sheet > div'),top=keep&&host?host.scrollTop:0;
  openSheet(`${sheetHead('Racing colours')}${silksEditor(UI.silkDraft,'game')}<div class="row" style="margin-top:12px"><button class="btn pri" data-act="silkSave">Save colours</button><button class="btn" data-act="close">Cancel</button></div>`);
  const h2=document.querySelector('#sheetHost .sheet > div');if(h2&&top)h2.scrollTop=top;}
function silkAfter(ctx){if(ctx==='game')silkSheet(true);else{keepStartInputs();render();}}
const silksEq=(a,b)=>!!a&&!!b&&a.c1===b.c1&&a.c2===b.c2&&a.pat===b.pat&&(a.sl||'')===(b.sl||'')&&(a.cp||'')===(b.cp||'');
function applySilks(n){
  const old=G.silks,ns={c1:n.c1,c2:n.c2,pat:n.pat};if(n.sl)ns.sl=n.sl;if(n.cp)ns.cp=n.cp;let k=0;
  for(const h of G.horses)if((h.trainer==='me'||h.trainer==='offer')&&silksEq(h.silks,old)){h.silks={...ns};k++;}
  for(const m of G.mares||[])if(silksEq(m.silks,old))m.silks={...ns};
  for(const o of G.offers||[])if(o.h&&silksEq(o.h.silks,old))o.h.silks={...ns};
  G.silks=ns;news(`${G.stable} has new racing colours.`);return k;}

/* ---- the barrier draw ---- */
function drawSheet(){
  const D=G.drawing,r=D&&G.card.find(x=>x.id===D.rid),st=D&&G.ff&&G.ff[D.rid];if(!D||!r||!st){closeSheet();return;}
  const n=st.hs.length,byGate={};for(const e of D.log)byGate[e.g]=e.k;
  const nm=x=>{const h=drawHorse(x);return h?h.name:'?';},sil=x=>{const h=drawHorse(x);return h&&h.silks?h.silks:{c1:'#888888',c2:'#ffffff',pat:'plain'};};
  const last=D.log[D.log.length-1],done=D.pos>=D.order.length;
  const verdict=(x,g)=>{const h=drawHorse(x),f=barrierFactor(g,n,r.d),es=h?(h.es??.5):.5;return f>.75?'a good draw':f>.5?'a fair draw':es<.4?'wide, but it settles back anyway':'a tough draw from out there';};
  const gates=Array.from({length:n},(_,i)=>i+1).map(g=>{const k=byGate[g],x=k!=null?st.hs[k]:null;
    return x?`<div class="gate taken${x.t==='m'?' mine':''}${last&&last.k===k?' new':''}"><b>${g}</b>${chip(sil(x))}<span>${esc(nm(x))}</span></div>`:`<div class="gate empty"><b>${g}</b><span></span></div>`;}).join('');
  const lastX=last&&st.hs[last.k];
  const status=last?(last.mine?`<div class="drawturn">${chip(sil(lastX))} <b>${esc(nm(lastX))}</b> draws barrier <b>${last.g}</b>: ${verdict(lastX,last.g)}.</div>`
      :`<div class="note" style="margin-top:0">${D.log.length} of ${n} drawn. Last out: ${chip(sil(lastX))} <b>${esc(nm(lastX))}</b>, barrier ${last.g}.</div>`)
    :`<div class="note" style="margin-top:0">${n} names in the barrel. Each comes out with its barrier. Your runner${drawMine(r).length>1?'s are':' is'} in there somewhere.</div>`;
  const mineDone=done?st.hs.filter(x=>x.t==='m').map(x=>`${esc(nm(x))}: barrier ${x.b}`).join(' · '):'';
  openSheet(`${sheetHead('Barrier draw: '+esc(r.nm))}${status}${done?`<div class="note">The draw is done. ${mineDone}</div>`:''}<div class="gates">${gates}</div>
  <div class="row" style="margin-top:10px">${done?`<button class="btn pri" data-act="drawDone">Done</button>`:`<button class="btn pri" data-act="drawNext">Draw next name</button><button class="btn" data-act="drawRun">Draw the rest</button>`}</div>`);
}
function drawRunOn(){if(!G.drawing)return;const s=drawStep();drawSheet();if(s==='next')setTimeout(drawRunOn,300);else if(s==='mine')setTimeout(drawRunOn,1400);}
function drawBanner(r){return drawDue(r)?`<div class="card drawban"><div class="row" style="justify-content:space-between;gap:10px"><div><b style="font-size:17px">Barrier draw</b><div class="note" style="margin:2px 0 0">The barriers are drawn at random. Watch the names come out if you like; it's optional.</div></div><button class="btn" data-act="drawOpen" data-rid="${r.id}">Watch the draw</button></div></div>`:'';}

/* ---- close a satellite stable ---- */
function satCloseSheet(st){
  const here=myHorses().filter(h=>h.loc===st&&h.status!=='foal'),t=tripInfo(st,G.home),cost=here.filter(h=>!h.trip).length*t.cost;
  openSheet(`${sheetHead(`Close the ${esc(st)} satellite?`)}<p class="note" style="margin-top:0">The ${moneyK(CONFIG.satellite.weekly)}/week rent stops. The set-up cost isn't refunded, and you can open it again later for ${moneyK(CONFIG.satellite.setup)}.</p>
  ${here.length?`<p class="note">${here.length} horse${here.length>1?'s are':' is'} stabled there: ${here.map(h=>esc(h.name)).join(', ')}. Send them home to ${esc(G.home)} (${esc(t.mode)}, about ${moneyK(cost)} in all; any entries from there are cancelled), or leave them there on temporary stabling.</p>
    <div class="row"><button class="btn pri" data-act="satCloseYes" data-v="${st}" data-home="1">Close and send them home</button><button class="btn" data-act="satCloseYes" data-v="${st}">Close, leave them there</button><button class="btn ghost" data-act="close">Cancel</button></div>`
  :`<div class="row"><button class="btn pri" data-act="satCloseYes" data-v="${st}">Close it</button><button class="btn" data-act="close">Cancel</button></div>`}`);
}

/* ---- slot offers: other holders want your horse ---- */
function slotDealsHtml(){
  const L=(G.slotDeals||[]).filter(d=>d.season===G.season&&['offer','agreed'].includes(d.st));if(!L.length)return '';
  return `<h3 style="margin:0 0 8px">Offers for your horses</h3><div class="list" style="margin-bottom:12px">${L.map(d=>{const f=slotFeatures().find(x=>x.nm===d.nm);
    return `<div class="li${d.st==='offer'?' click':''}" ${d.st==='offer'?`data-act="slotDeal" data-v="${d.id}"`:''}><div><div class="t">${esc(d.hn)} · ${esc(d.nm)}</div><div class="s">${esc(d.who)}'s slot · week ${d.wk}${f?` · ${moneyK(f.p)}`:''} · they take ${Math.round(d.hold*100)}%, you keep ${Math.round((1-d.hold)*100)}%</div></div>${d.st==='agreed'?'<span class="pill g">Deal done</span>':'<span class="pill y">Offer</span>'}</div>`;}).join('')}</div>`;
}
function slotDealSheet(id){
  const d=(G.slotDeals||[]).find(x=>x.id===id);if(!d){closeSheet();return;}const f=slotFeatures().find(x=>x.nm===d.nm),h=G.horses.find(x=>x.id===d.hid);
  const pc=x=>Math.round(x*100)+'%',asks=[d.hold-.05,d.hold-.1,d.hold-.15].map(x=>Math.round(x*20)/20).filter(x=>x>=.1);
  const body=d.st==='agreed'?`<div class="drawturn">Deal done. ${esc(d.hn)} runs in ${esc(d.who)}'s slot. They take ${pc(d.hold)} of any prize money; your side keeps ${pc(1-d.hold)}.</div><div class="row" style="margin-top:10px"><button class="btn pri" data-act="close">Done</button></div>`
    :d.st!=='offer'?`<div class="drawturn">${d.st==='walked'?`${esc(d.who)} walked away and gave the slot to another stable.`:'This offer is closed.'}</div><div class="row" style="margin-top:10px"><button class="btn" data-act="close">Close</button></div>`
    :`${d.note==='counter'?`<div class="drawturn">${esc(d.who)} comes back with ${pc(d.hold)}. Their first offer was ${pc(d.first)}.</div>`:''}
    <p class="note">${esc(d.who)} holds a slot in ${esc(theR(d.nm))} (week ${d.wk}${f?`, ${moneyK(f.p)} in prize money`:''}) and wants ${esc(d.hn)}${h&&h.rt?` (rated ${h.rt})`:''} to fill it. They'd take <b>${pc(d.hold)}</b> of whatever the horse wins; your side (you and any owners) keeps ${pc(1-d.hold)}. Runners who don't place earn nothing either way.</p>
    <p class="note">The better your horse looks against the field, the harder you can push. Ask for too much and they may give the slot to someone else.</p>
    <div class="row"><button class="btn pri" data-act="slotDealYes" data-v="${d.id}">Accept ${pc(d.hold)}</button><button class="btn ghost" data-act="slotDealNo" data-v="${d.id}">Decline</button></div>
    ${asks.length?`<div class="note" style="margin:10px 0 6px">Or ask for a better split (their share):</div><div class="row">${asks.map(a=>`<button class="btn" data-act="slotDealAsk" data-v="${d.id}" data-a="${a}">They take ${pc(a)}</button>`).join('')}</div>`:''}`;
  openSheet(`${sheetHead('Slot offer: '+esc(d.nm))}${body}`);
}

/* ---- help: how everything works, and what's new ---- */
const WHATS_NEW=[
  ['Country and provincial series in every state','Each state now has heats at its country and provincial tracks, and the first two in each heat qualify for a final in town: Victoria\u2019s Country Series and a Provincial Series, the Battle of the Bush and a Provincial Series in Queensland, NSW\u2019s Provincial Championships, SA\u2019s country sprint, mile and provincial series, WA\u2019s two championships and two new Tasmanian series. Only horses from that state\u2019s country or provincial yards can run.'],
  ['Showcase races','Outside NSW, every Saturday metro card now has a Country Showcase most weeks and a Provincial Showcase every second week, like the Highways and Midways in Sydney.'],
  ['What\u2019s new on the website','On the website, a banner now tells you when a new version is out, and this list shows what changed once it loads.'],
  ['Real jockeys and trainers','Every jockey and rival stable now carries a real name, state by state: James McDonald, Craig Williams, Chris Waller, Ciaron Maher and the rest, plus Hong Kong and the riders and trainers abroad. Their form and results in your game are simulated.'],
  ['Godolphin, Coolmore and Yulong','Three more breeding operations can hire you as their private trainer, each in its own colours. Coolmore horses race in any of its three sets.'],
  ['Tracks abroad rebuilt','ParisLongchamp, Leopardstown, Churchill Downs, Tokyo, Chukyo, Meydan and Ellerslie each have their real layout, stands and winning post. The Kentucky Derby is on dirt, rated Fast, Good, Muddy or Sloppy. The Breeders\u2019 Cup races are on the turf course inside it, and Meydan races under lights.'],
  ['Sandown, Cranbourne and Pakenham','Sandown has its egg shape, the lake in the infield, the blue arch over the post and its long stand. Cranbourne and Pakenham have their ringed winning post, the big screens and the flower wall, and their real sizes: Pakenham a big 2400m track with a 480m straight, Cranbourne 1700m with a 300m straight.'],
  ['The King Charles III Stakes trophy','A gold crown on a mirrored stand, with its own spot in the trophy cabinet. The race on Everest day at Royal Randwick is now worth $5 million.'],
  ['Pick your slot runner early','Hold a slot? Choose who runs in it from More, then Slot races. The slot is kept for that horse, its training builds to the day and it is entered in race week.'],
  ['Trip campaigns','Book a horse for a race overseas and it gets a campaign: lead-up runs at home, the last the week before it flies, timed so it peaks on race day after quarantine.'],
  ['Trip planner','Each horse shows its grade (well placed, competitive, out of its depth) and whether the trip suits, best fits first.'],
  ['Choose where you train','Start at a metro, provincial or country track in any state. Smaller yards start with less but cost less to run, and get restricted races of their own.'],
  ['Restricted races','Highways, Midways, The Kosciuszko and the Four Pillars in NSW, plus finals in VIC, QLD, WA and SA.'],
  ['Slot offers','Slot holders can ask for your horse and you can haggle over the prize split. The Kosciuszko is now a slot race for NSW country horses.'],
  ['Barrier draws','For the 13 races with their own trophies, you can watch the random barrier draw, name by name.'],
  ['Riding moves','Take a sit, switch a keen horse off, go for a gap, and time your sprint in the gold window for a big finish.'],
  ['Hong Kong and private contracts','A Hong Kong licence from level 22, and offers from elite breeding operations from level 30.'],
  ['Reputation, levels and skills','Reputation tiers from Unknown to Legend, new perks, and skills that go to 10 points.']];
function helpTopics(){return helpTopics0().concat(HELP21);}
function helpTopics0(){
  const sat=CONFIG.satellite,P=PERKS.map(p=>`level ${p.lv}: ${p.txt.charAt(0).toLowerCase()+p.txt.slice(1)}`).join('; ');
  const rest=STATES.map(st=>{const c=restFor(st,'country'),p=restFor(st,'provincial');return c.length||p.length?`<li><b>${st}</b>: ${c.length?`country: ${esc(c.join(', '))}`:''}${c.length&&p.length?'; ':''}${p.length?`provincial: ${esc(p.join(', '))}`:''}</li>`:`<li><b>${st}</b>: none</li>`;}).join('');
  return [
  ['start','Your week',`<p>Each week runs the same way. Check the to-do list on Home, enter horses in races (Races tab, or the assistant's picks), book jockeys, then go to race day. Tap <b>Finish week</b> to train, pay the bills and move on.</p><ul><li><b>Home</b> shows what needs doing and how the stable is going.</li><li><b>Stable</b> lists every horse: tap one for training, gear, targets and its history.</li><li><b>Races</b> shows this week's meetings and the calendar ahead.</li><li>Turn the <b>assistant</b> on in Settings to have entries and campaigns suggested for you.</li></ul>`],
  ['base','Your base and restricted races',`<p>Where you train decides your costs and which restricted races you can run in. Metro yards cost the most and race the toughest rivals. Provincial yards cost about 85% as much and country yards about 72%, and both start with less money.</p><p>Move the stable from More → Career → Your base: ${moneyK(BASE_MOVE.metro)} to a metro track (needs a reputation of 20+), ${moneyK(BASE_MOVE.provincial)} to provincial, ${moneyK(BASE_MOVE.country)} to country.</p><ul>${rest}</ul>`],
  ['raceday','Race day',`<ul><li><b>Watch</b> the race in 3D, <b>jockey it yourself</b>, or take an <b>instant result</b>.</li><li>Barriers are drawn at random. For the 13 races with their own trophies (the Melbourne Cup, The Everest and so on) you can <b>watch the barrier draw</b> from Home or the form guide, name by name. It's optional: the barriers are the same whether you watch or not. Inside gates matter most over short trips.</li><li>Big races start with a <b>mounting yard</b> parade, and the <b>stewards</b> can hold inquiries, uphold protests and suspend riders.</li><li>After the run, the jockey tells you how it went and what to try next.</li></ul>`],
  ['ride','Riding it yourself',`<ul><li><b>Position</b>, <b>Lane</b> and <b>Ride</b> set where you sit and how hard you go. Watch the energy bar: pushing early burns it.</li><li><b>Take a sit</b> tucks in behind a horse. You save more energy, but you can get boxed in.</li><li><b>Switch off</b> settles a keen horse for a few seconds. Some horses fight it; good jockeys win more of those battles.</li><li><b>Go for a gap</b> lights up when you're held up. Good riders get through more often; if the gap shuts, you're checked and lose ground.</li><li><b>Sprint home</b>: the button pulses gold when it's the perfect moment. Go then for a bigger finish. Too early and you fade; too late and you finish with energy left.</li></ul>`],
  ['slots','Slot races',`<p>The Everest, The Kosciuszko, The Supernova, the Sunlight Plate and The Quokka are slot races: a horse can only run if someone's slot is used for it.</p><ul><li><b>Buy a slot</b> in More → Slot races (they close three weeks before the race). Run your own horse, or lease the slot to another stable for a fee and a share of the prize money.</li><li><b>Slot offers</b>: holders may ask for your horse in the weeks before. Accept their split, ask for a better one (they may agree, meet you halfway or walk away), or decline. Their share comes off your cut automatically.</li><li><b>Pick your runner early</b>: tap Pick your runner on a slot you hold. The slot is kept for that horse (none of your others can take it), the stable sets it for the race and enters it in race week. Change or clear it until you watch the barrier draw. A horse running in another holder's slot doesn't use yours, so you can have one in each.</li><li><b>The Kosciuszko</b> ($2m) is for NSW country-trained horses only. Anyone can buy a slot, but only a country stable's horse can fill it.</li></ul>`],
  ['rep','Reputation, levels and skills',`<p><b>Reputation</b> runs from Unknown to Legend. Wins lift it, big races far more, but each point is harder to get the higher you are. Without results it fades slowly, never below the floor your record has earned. Owners, horses, jockeys and offers follow it: while your name is small, new owners approach only every few months (one welcome horse comes in your first season); from a reputation of 50, as often as they like.</p><p><b>Levels</b> come from runners, wins, goals and season awards. Stable boxes don’t come with levels: the club at your base allows more as your reputation grows (4 to start, 8 at 10, 16 at 20, 30 at 60, 50 at 90; country clubs stop at 8, provincial at 16), and you build each one on the Facilities page. Every level gives two skill points. Perks: ${esc(P)}.</p><p><b>Skills</b> (More → Career) each take ${TSK_MAX} points. Every point helps, the first ones most.</p>`],
  ['owners','Owners, shares and breeding',`<ul><li>Most horses belong to <b>owners</b>: you earn training fees and 10% of the prize money. Keep them happy with runs, wins and their wishes, or they take their horses elsewhere.</li><li>Horses you own outright or in part pay you your share of prize money on top.</li><li><b>Breeding follows ownership.</b> Retire an owner's horse and it goes to their breeding, not yours. If you own part of a horse, you get that share of its foals and stud fees, and pay that share of the costs.</li></ul>`],
  ['travel','Travel and satellite stables',`<ul><li>Horses can travel interstate for races (float, ferry or flight). Long trips tire them.</li><li>A <b>satellite stable</b> (from level 6) gives you 6 more boxes, in another state: ${moneyK(sat.setup)} to set up and ${moneyK(sat.weekly)} a week. Close one from More → Travel; horses there can come home or stay on temporary stabling.</li><li>Overseas trips are booked from Travel once a horse is invited: over 110 races in nine countries, from Royal Ascot, the Arc and Hong Kong to the Saudi Cup, the Dubai World Cup, the Breeders' Cup and Japan's Group 1s.</li><li>Races in the first weeks of next season (Goodwood, York, Deauville, the Travers) show up in Travel late in the season, so you can book them in time to make quarantine.</li></ul>`],
  ['hk','Hong Kong',`<p>From level 22, with an Elite reputation (75+), the Hong Kong Jockey Club may offer you a licence; you can also apply from the Career page.</p><ul><li>If you go, owners' horses stay in Australia with other trainers and your own racehorses are sold, except up to four you take with you. Your farm, mares and young stock stay at home.</li><li>Hong Kong owners send you horses. Racing is Wednesday nights at Happy Valley and weekends at Sha Tin, in Classes 5 to 1 by rating, plus the big races.</li><li>You can come back to Australia any time.</li></ul>`],
  ['brd','Breeding operations',`<p>From level 30, with a reputation of 80+, one of the elite breeding operations (Godolphin, Coolmore and Yulong among them) may ask you to be its private trainer.</p><ul><li>You get a retainer every season and a bonus for every Group 1, with a target to meet each season.</li><li>The catch: they're your only owner. Other owners' horses leave, they buy your own racehorses (which stay with you in their colours), and you take every horse they send.</li><li>Miss the targets and they may not renew. Hand the contract back early and it costs you reputation.</li></ul>`],
  ['silks','Your colours and look',`<p>Change your racing colours (body, pattern, pattern colour, sleeves and cap) and your trainer's look in More → Settings. New colours re-dress every horse running in your colours.</p>`],
  ['weights','Race conditions and weights',`<p>Every Group and Listed race has its real conditions. The race list shows them in short: <b>WFA</b>, <b>SW</b>, <b>SW+P</b>, <b>Quality</b> or <b>Hcp</b>, with any age or sex limit.</p><ul><li><b>Weight-for-age (WFA)</b>: males 4 and up carry 59kg, fillies and mares 2kg less. Three-year-olds get an allowance that is biggest in spring and over longer trips (about 9.5kg in the Cox Plate) and shrinks through the season.</li><li><b>Set weights (SW)</b>: 56.5kg in two- and three-year-old races, fillies 54.5kg when they meet colts. Older horses carry 58kg, mares 56kg.</li><li><b>Set weights plus penalties (SW+P)</b>: the set weight plus a penalty for stakes wins this season: 2kg a Group 1, 1.5kg a Group 2, 1kg a Group 3 and 0.5kg a Listed race, up to 3kg.</li><li><b>Handicap (Hcp)</b>: weights go by rating, so the best horse carries the most. <b>Quality</b> handicaps squeeze the weights into 54–60kg.</li><li>Mares races are for fillies and mares aged 4 and up. Colts and geldings races (C&amp;G) keep fillies out.</li></ul>`]];
}
function helpHtml(){
  const open=UI.helpOpen||'start';
  return `<div class="card wnew"><b style="font-size:18px">What's new</b><ul>${WHATS_NEW.map(([t,d])=>`<li><b>${esc(t)}.</b> ${esc(d)}</li>`).join('')}</ul></div>
  <div class="helps">${helpTopics().map(([k,t,body])=>`<details class="help" ${open===k?'open':''}><summary>${esc(t)}</summary><div class="hbody">${body}</div></details>`).join('')}</div>`;
}
function wnSeenTitle(){const f=G.flags||{};if(f.wnSeen)return f.wnSeen;if(f.wn18)return 'Real jockeys and trainers';if(f.wn17)return 'Tracks abroad rebuilt';return null;}
function whatsNewSheet(all){
  const seen=wnSeenTitle(),k=WHATS_NEW.findIndex(x=>x[0]===seen),items=all||k<0?WHATS_NEW.slice(0,all?WHATS_NEW.length:8):WHATS_NEW.slice(0,k);
  (G.flags=G.flags||{}).wnSeen=WHATS_NEW[0][0];try{saveGame();}catch(e){}
  openSheet(`${sheetHead("What's new in Furlong")}<ul class="wnl">${(items.length?items:WHATS_NEW.slice(0,3)).map(([t,d])=>`<li><b>${esc(t)}.</b> ${esc(d)}</li>`).join('')}</ul>
  <div class="row" style="margin-top:10px"><button class="btn pri" data-act="close">Got it</button><button class="btn" data-act="helpGo">Everything in Help</button></div>`);
}
// shows what changed since you last looked, on the website and in Claude alike; a brand-new career just starts from here
function whatsNewCheck(){if(!G)return false;G.flags=G.flags||{};const top=WHATS_NEW[0][0];if(wnSeenTitle()===top){G.flags.wnSeen=top;return false;}
  const fresh=G.week<=2&&G.season===CONFIG.startSeason&&!(G.stats&&G.stats.s)&&!(G.trophies||[]).length;
  if(fresh){G.flags.wnSeen=top;return false;}
  setTimeout(()=>{if(!document.querySelector('#sheetHost .sheet'))whatsNewSheet();},900);return false;}

/* ---- overseas trip planner: how each horse fits the race (trip and grade) ---- */
// trip fit on the race model's own curve (suitScore): the score falls off faster going further than going shorter
function tripFit(h,d){const st=est(h,'stam');if(st.kn<.12)return {k:'unknown'};const bd=tripOf(st.v),tol=380+clamp(st.v)*350,diff=d-bd,f=clamp(1-Math.abs(diff)/(diff>0?tol:tol*1.4));
  return {k:f>=.65?'suits':f>=.4?'ok':'wrong',side:diff>0?'long':'short',f};}
function osRaceLike(o){const c=o.c||'G1';return {cls:c,par:racePar(CONFIG.classes[c].par+(o.rgn?o.rgn.strength:0),o,o.wk0||o.wk),d:o.d,going:o.going||'',feature:true,overseas:true,age:o.age||null,sex:o.sex||null};}
function osFit(h,o){const r=osRaceLike(o);return {r,c:classHint(h,r),tf:tripFit(h,o.d)};}
function osFitLine(h,o){
  const why=canGoOverseas(h,o);if(why&&!/trip booked|Injured|Too late/.test(why))return '';   // can't be invited at all: no verdict needed
  return fitTagsHtml(h,osRaceLike(o),true);}
/* grade and trip tags for any race (wet only where the going is set in advance, as for some races abroad) */
function fitTagsHtml(h,r,wetToo){
  const c=classHint(h,r),tf=tripFit(h,r.d);if(!h.rt&&!c.t)return '';
  const sp=tripSpan(h),rng=sp?` <i>· best ${sp[0]}–${sp[1]}m</i>`:'',tag=(cls,t)=>`<span class="otag ${cls}">${t}</span>`;
  const grade=c.t?c.t.replace(/^<span class="(\w+)">(.*)<\/span>$/,(m,k,t)=>tag(k,t)):tag('mute','Class not clear yet');
  const trip=tf.k==='suits'?tag('good','Trip suits'):tf.k==='ok'?tag('gold',`Trip a bit ${tf.side==='long'?'far':'short'}${rng}`):tf.k==='wrong'?tag('bad',`${tf.side==='long'?'Too far':'Too short'}${rng}`):tag('mute','Trip unknown');
  const wet=wetToo&&['Soft','Heavy'].includes(r.going)?(est(h,'going').kn<.15?tag('mute','Wet: unknown'):est(h,'going',(h.going[2]+h.going[3])/2).v>.55?tag('good','Handles the wet'):tag('bad','Wet a worry')):'';
  return `<div class="osfit">${grade}${trip}${wet}</div>`;}
const fitRank=(h,r)=>{const c=classHint(h,r),tf=tripFit(h,r.d);return ({suits:3,ok:2,unknown:1,wrong:0})[tf.k]*1000+(c.t?c.d:-60);};
function osPickOrder(mine,o){
  // horses the trip suits first, then OK, unknown and wrong; best class first within each; ones that can't go last
  const r=osRaceLike(o),sc=h=>canGoOverseas(h,o)?-1e6+(h.rt||0):fitRank(h,r);
  return [...mine].map(h=>[h,sc(h)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);}

/* ---- slot races: pick your slot runner early ---- */
function slotPickHtml(f){
  const R=slotRace(f.nm),r=R&&R.r;if(!r)return '';const pk=slotPickOf(r),lock=slotLocked(r),only=f.rest&&restWhy({rest:f.rest,restSt:f.restSt||'NSW'});
  if(only&&!pk)return '';
  return `<div class="slotpick"><div class="spl">${pk?`${chip(pk.silks)}<div><b>${esc(pk.name)}</b><div class="note" style="margin:0">Your slot runner${pk.rt?` · rated ${pk.rt}`:''}. ${lock?'Set: the barrier draw is out.':R.a===nowAbs()?'Entered this week.':`Entered for it in week ${f.wk}, and its training builds to the day.`}</div></div>`:`<div><b>No runner picked yet</b><div class="note" style="margin:0">Pick one now and the slot is kept for it. The stable builds it up and enters it in race week.</div></div>`}</div>
  ${lock?'':`<div class="row" style="margin-top:8px"><button class="btn sm ${pk?'':'pri'}" data-act="slotPick" data-v="${esc(f.nm)}">${pk?'Change runner':'Pick your runner'}</button>${pk?`<button class="btn sm ghost" data-act="slotPickClear" data-v="${esc(f.nm)}">Clear</button>`:''}</div>`}</div>`;}
function slotPickSheet(nm){
  const R=slotRace(nm),r=R&&R.r;if(!r){closeSheet();return;}const pk=slotPickOf(r);
  const hs=myHorses().filter(h=>h.age>=2||(r.age===2&&h.age>=1)).filter(h=>!['retired','foal'].includes(h.status));
  const rows=hs.map(h=>({h,why:slotPickWhy(h,r)})).sort((a,b)=>((!!a.why)-(!!b.why))||(a.why?(b.h.rt||0)-(a.h.rt||0):fitRank(b.h,r)-fitRank(a.h,r)));
  openSheet(`${sheetHead('Your runner: '+esc(r.nm))}<div class="mute">${esc(r.tr)} · ${r.d}m · ${esc((CONFIG.classes[r.cls]||{}).name||r.cls)} · week ${r.wk} · ${moneyK(r.prize)}</div>
  <p class="note" style="margin:10px 0 6px">The slot is kept for the horse you pick: none of your others can take it. The stable sets it for the race, builds its fitness to peak on the day and enters it in race week. You can change your mind until you watch the barrier draw.</p>
  <div class="list">${rows.map(({h,why})=>`<div class="li ${why?'off':''}"><div><div class="t">${chip(h.silks)} ${esc(h.name)}${pk&&pk.id===h.id?' <span class="pill g">Your pick</span>':''}</div>${why&&!/Already running|Injured|overseas/.test(why)?'':fitTagsHtml(h,r)}<div class="s">${h.rt?'Rated '+h.rt:'Maiden'} · ${h.age}yo${why?' · '+esc(why):h.target&&!(h.target.nm===r.nm)?` · <span class="gold">set for the ${esc(h.target.nm)} (week ${h.target.wk})</span>`:''}</div></div>${why||(pk&&pk.id===h.id)?'':`<button class="btn sm pri" data-act="slotPickSet" data-v="${esc(nm)}" data-id="${h.id}">Pick</button>`}</div>`).join('')||'<div class="empty">No horses in work.</div>'}</div>`);}
