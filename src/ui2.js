/* ================= UI: sales, travel, more ================= */
function salesHtml(){
  const s=G.sale,next=CONFIG.sales.filter(x=>x.wk>G.week).sort((a,b)=>a.wk-b.wk)[0];
  const lot=l=>{const h=l.h,sr=sireOf(h),sc=statOf(h,STATS[1]);
    const st=l.state==='mine'?'<span class="pill y">Yours</span>':l.state==='sold'?`<span class="pill">Sold ${moneyK(l.sold)}</span>`:l.state==='passed'?'<span class="pill r">Passed in</span>':`<span class="gold">~${moneyK(l.value)}</span>`;
    if(h.hit){const cl=statOf(h,STATS[0]);return `<div class="li click" data-act="lot" data-i="${l.lot-1}" style="cursor:pointer"><div><div class="t">Lot ${l.lot} · ${esc(h.name)}</div><div class="s">${h.headline?'<b class="gold">★ Headline lot</b> · ':''}${h.age}yo ${SEXN[h.sex]} by ${esc(sr.name)} · rated ${h.rt} · ${h.rec.s}: ${h.rec.w}-${h.rec.p}-${h.rec.t} · form ${esc(h.form)} · best ~${tripOf(est(h,'stam').v)}m · Class ${cl.txt}${h.eng?` · <b class="gold">Royal Ascot: ${esc(h.eng)}</b>`:''}</div></div>${l.state==='open'?`<span class="gold" style="text-align:right">~${moneyK(l.value)}<br><small class="mute">${localPrice(l.value,s.cur)}</small></span>`:st}</div>`;}
    return `<div class="li click" data-act="lot" data-i="${l.lot-1}" style="cursor:pointer"><div><div class="t">Lot ${l.lot} · ${SEXN[h.sex]} by ${esc(sr.name)}</div><div class="s">${h.headline?'<b class="gold">★ Headline lot</b> · ':''}${h.fam?'<b class="gold">Family</b> · ':''}${h.breeze?`Breezed ${h.breeze.toFixed(2)}s · `:''}${h.bredIn==='NZ'?'NZ-bred · ':h.bredIn==='IRE'?'Irish-bred · ':''}Dam ${esc(h.dam)}: ${esc(h.damRec)} · Type ${confGrade(h.conf)} · Vet: ${esc(h.vet)} · Potential ${sc.txt}</div></div>${st}</div>`;};
  const ser=s?saleSeries(s.id):[];
  return `${s?`<section class="sec"><h2>${esc(s.nm)} <small>${esc(s.st)} · ${saleKind(s)}</small></h2>${ser.length?`<div class="banner" style="margin:0 0 8px"><i></i>Graduates of this sale can run in its own races: ${ser.map(f=>`${esc(f.nm)} (${f.cur?(CURSYM[f.cur]||['$'])[0]+moneyK(f.p).replace('$',''):moneyK(f.p)}, ${f.age?f.age+'yo ':''}${f.d}m)`).join(', ')}.</div>`:''}
    <p class="note" style="margin:0 0 8px">${s.eve?`Horses in training sold on the eve of ${s.eve}, priced in pounds. Most are already entered at ${s.eve} this week: buy one and the entry is yours, so it stays in England, runs in your colours on race day, then flies home through quarantine. The rest fly straight out, about ${moneyK(importCost(s.rg))}, and reach your stable in about ${importWeeks(s.rg)} weeks. Your agent bids in Australian dollars (the local price is under each estimate). Ratings are Australian equivalents.`:s.type==='hit'?`Tried horses that have raced in Europe, mostly middle-distance and staying types. Your agent bids for you in Australian dollars (the local price is shown under each estimate). Each horse you buy then needs a flight and quarantine, about ${moneyK(importCost(s.rg))}, and reaches your stable in about ${importWeeks(s.rg)} weeks. Ratings are Australian equivalents.`:s.rg==='IRE'?`Irish-bred yearlings by sires standing in Europe, sold in euros: your agent bids in Australian dollars and the local price is shown on each lot. Each yearling you buy then flies to Australia through quarantine, about ${moneyK(importCost(s.rg))}, and joins your yearlings in about ${importWeeks(s.rg)} weeks. Potential is your agent's read on how good it could get (out of 99).`:s.rg?`New Zealand-bred yearlings, sold in New Zealand dollars: your agent bids in Australian dollars and the local price is shown on each lot. Each yearling you buy then flies to Australia, about ${moneyK(importCost(s.rg))}, and joins your yearlings in about ${importWeeks(s.rg)} weeks. Potential is your agent's read on how good it could get (out of 99).`:s.type==='rtr'?`Two-year-olds broken in and breezed up 200m at Warwick Farm, Taupo and Wangaratta before the sale. Buyers chase fast breeze times, so a quick clock can flatter a horse and a slower one hide a good one. Potential is your agent's read on how good it could get (out of 99).`:`Tap a lot to inspect it and bid. Potential is your agent's read on how good it could get (out of 99): a better agent narrows the range.`}</p>
    <div class="list">${s.lots.map(lot).join('')}</div></section>`
   :`<section class="sec"><h2>Sales</h2><div class="empty">No sale on this week.${next?` Next up: <b>${esc(next.nm)}</b> in week ${next.wk} (${next.wk-G.week} weeks).`:' The sales calendar starts again next season.'}</div></section>`}
  ${G.ownerReqs.length?`<section class="sec"><h2>Owner enquiries</h2><div class="list">${G.ownerReqs.map(o=>`<div class="li"><div><div class="t">${esc(o.name)} <span class="pill b">${esc(OWNER_TYPES[ownerType(o.name)].nm)}</span></div><div class="s">Wants a ${o.wants==='any'?'horse':o.wants==='tried'?'tried horse':'yearling'} · budget ${moneyK(o.budget)} · you earn 5% commission plus training fees</div><div class="s mute">${(w=>w<=0?'Last week':w===1?'1 week left':w+' weeks left')(o.until-nowAbs())}</div></div>${o.wants!=='yearling'?`<button class="btn sm" data-act="ownerShop" data-v="${o.id}">From trainers</button>`:''}</div>`).join('')}</div></section>`:''}
  <section class="sec"><h2>Tried horses for sale <small>refreshed every two weeks</small></h2><div class="cards">${G.market.map((m,i)=>{const h=m.h;return `<div class="card"><div class="hc">${chip(h.silks)}<div class="nm">${esc(h.name)}</div><span class="gold" style="font:700 20px 'Saira Condensed','Arial Narrow',sans-serif">${moneyK(m.price)}</span>
    <div class="sub">${h.age}yo ${SEXN[h.sex]} · ${h.rt?'Rated '+h.rt:'Maiden'} · ${h.rec.s}: ${h.rec.w}-${h.rec.p}-${h.rec.t} · form ${esc(h.form)} · in ${h.loc}</div></div>${statStrip(h)}<div class="row" style="margin-top:10px"><button class="btn sm pri" data-act="buyMarket" data-i="${i}">Buy</button><button class="btn sm" data-act="marketView" data-v="${h.id}">View profile</button></div></div>`;}).join('')}</div></section>
  <section class="sec"><h2>Sales calendar</h2><div class="list">${CONFIG.sales.map(x=>`<div class="li"><div><div class="t">${x.rg?FLAG[x.rg]+' ':''}${esc(x.nm)}</div><div class="s">${esc(x.st)} · ${saleKind(x)} · ${x.lots} lots</div></div><span class="${x.wk===G.week?'gold':'mute'}">Week ${x.wk}</span></div>`).join('')}</div></section>`;
}
const saleKind=s=>s.type==='rtr'?'ready-to-run 2YOs':s.eve?`horses in training, most entered at ${s.eve}`:s.type==='hit'?'tried horses, overseas':'yearlings';
function lotSheet(i){
  const l=G.sale.lots[i],h=l.h,sr=sireOf(h);
  if(h.hit){const s=G.sale;return openSheet(`${sheetHead(`Lot ${l.lot} · ${esc(h.name)}`)}<div class="mute">${h.age}yo ${SEXN[h.sex]} by ${esc(sr.name)} · bred in ${h.bredIn==='GB'?'Britain':h.bredIn==='IRE'?'Ireland':h.bredIn==='FR'?'France':'Germany'} · raced in ${CONFIG.regions[s.rg].name}</div>
  <div class="kpis"><div>${h.rt}<small>Rating (Aus. equivalent)</small></div><div>${h.rec.s}: ${h.rec.w}-${h.rec.p}-${h.rec.t}<small>Record · form ${esc(h.form)}</small></div><div>~${moneyK(l.value)}<small>Estimate · ${localPrice(l.value,s.cur)}</small></div><div>${moneyK(l.reserve)}<small>Reserve</small></div></div>
  <p class="note">Vet: ${esc(h.vet)}. ${h.eng?`<b>Entered in the ${esc(h.eng)} at Royal Ascot this week.</b> Buy it and the entry is yours: it stays in England and runs in your colours on race day, then flies home through quarantine.`:`Import: about ${moneyK(importCost(s.rg))} for the flight and quarantine; in your stable in about ${importWeeks(s.rg)} weeks, then first-up in Australia.`}</p>
  <h3 class="h3">Agent's read</h3><p class="profile">${esc(profileLine(h))}</p><div class="ars">${abilityRows(h,['Class','Stamina','Early speed','Finishing kick','Wet tracks','Soundness'])}</div>
  <div class="row" style="margin-top:14px">${l.state==='open'?`<button class="btn pri" data-act="auction" data-i="${i}">Go to the auction</button>`:l.state==='passed'?`<button class="btn pri" data-act="buyPassed" data-i="${i}">Buy at reserve (${moneyK(l.reserve)})</button>`:''}<button class="btn ghost" data-act="close">Back</button></div>`);}
  openSheet(`${sheetHead(`Lot ${l.lot}`)}<div class="mute">${SEXN[h.sex]} · by ${esc(sr.name)} ${sr.abroad?`(stands in ${h.bredIn==='IRE'?'Ireland':'Europe'})`:`(fee ${moneyK(sr.fee)}, ${sr.run} runners, ${sr.win} winners, ${sr.sw} stakes winners)`} out of ${esc(h.dam)} (${esc(h.damRec)})</div>${famLine(h)?`<div class="banner" style="margin-top:8px"><i></i>${esc(famLine(h))}</div>`:''}
  <div class="kpis"><div>${confGrade(h.conf)}<small>Type</small></div><div>${esc(h.vet)}<small>Vet report</small></div><div>~${moneyK(l.value)}<small>Agent's estimate${G.sale.cur?' · '+localPrice(l.value,G.sale.cur):''}</small></div><div>${moneyK(l.reserve)}<small>Reserve</small></div></div>
  ${h.breeze?`<p class="note">Breezed 200m in <b>${h.breeze.toFixed(2)}s</b> at ${esc(h.breezeAt)}${h.breeze<10.4?', one of the fastest of the sale':h.breeze>11.4?', one of the slower breezes':''}.</p>`:''}${G.sale.rg==='IRE'?`<p class="note">Bred in Ireland. After the sale it flies to Australia through quarantine (about ${moneyK(importCost(G.sale.rg))}) and reaches your stable in about ${importWeeks(G.sale.rg)} weeks, then joins your yearlings and turns two on 1 August with the rest.</p>`:G.sale.rg?`<p class="note">Bred in New Zealand. After the sale it flies to Australia (about ${moneyK(importCost(G.sale.rg))}) and reaches your stable in about ${importWeeks(G.sale.rg)} weeks. Karaka graduates can run in the Karaka Millions 2YO and 3YO at Ellerslie.</p>`:''}
  <h3 class="h3">Agent's read</h3><p class="profile">${esc(profileLine(h))}</p><div class="ars">${abilityRows(h,['Potential','Class','Stamina','Early speed','Finishing kick','Soundness'])}</div>
  <div class="row" style="margin-top:14px">${l.state==='open'?`<button class="btn pri" data-act="auction" data-i="${i}">Go to the auction</button>`:l.state==='passed'?`<button class="btn pri" data-act="buyPassed" data-i="${i}">Buy at reserve (${moneyK(l.reserve)})</button>`:''}<button class="btn ghost" data-act="close">Back</button></div>`);
}
/* live auction */
let AUC=null;
function auctionSheet(i){
  const l=G.sale.lots[i],b=auctionBidders(l);
  AUC={i,price:Math.round(l.value*.3/1000)*1000,high:null,aiMax:b[0].max,who:b[0].name,under:b[1]&&b[1].name,cnt:0,log:[`Bidding opens. ${b.length} stables are interested${b[0].keen?', and '+b[0].name+' looks keen':''}.`]};
  drawAuction();AUC.timer=setInterval(auctionTick,900);
}
function drawAuction(){
  if(!AUC)return;const l=G.sale.lots[AUC.i],h=l.h,inc=bidInc(AUC.price);
  const call=AUC.cnt===1?'Going once…':AUC.cnt===2?'Going twice…':AUC.high?'':'';
  const body=`${sheetHead(`Lot ${l.lot} · ${h.hit?esc(h.name):`${SEXN[h.sex]} by ${esc(sireOf(h).name)}`}`)}
  <div style="text-align:center;padding:10px 0"><div class="mute">Current bid</div><div style="font:700 64px/1 'Saira Condensed','Arial Narrow',sans-serif;color:var(--gold2)">${money(AUC.price)}</div>${h.hit||G.sale.cur?`<div class="mute">about ${localPrice(AUC.price,G.sale.cur)}</div>`:''}
  <div style="font-size:18px;margin-top:6px">${AUC.high==='you'?'<b class="good">You are the highest bidder</b>':AUC.high==='ai'?'<b>Bid in the room</b>':'Waiting for an opening bid'}</div><div class="gold" style="min-height:26px;font-size:20px;margin-top:4px">${call}</div></div>
  <div class="row" style="justify-content:center"><button class="btn pri" data-act="bid" style="min-height:60px;font-size:20px;padding:0 30px" ${AUC.high==='you'||AUC.done?'disabled':''}>Bid ${money(AUC.high?AUC.price+inc:AUC.price)}</button></div>
  <p class="note" style="text-align:center">Agent's estimate ~${moneyK(l.value)} · reserve ${moneyK(l.reserve)} · bank ${moneyK(G.money)}</p>
  <div class="news">${AUC.log.slice(-4).reverse().map(t=>`<div>${esc(t)}</div>`).join('')}</div>${AUC.done?`<div class="row" style="margin-top:10px"><button class="btn" data-act="close">Close</button></div>`:''}`;
  const host=$('#sheetHost .sheet>div');if(host)host.innerHTML=body;else openSheet(body);
}
function auctionTick(){
  if(!AUC||AUC.done)return;const inc=bidInc(AUC.price);
  if(AUC.high!=='ai'&&AUC.price+(AUC.high?inc:0)<=AUC.aiMax&&chance(.85)){AUC.price+=AUC.high?inc:0;AUC.high='ai';AUC.cnt=0;AUC.log.push(`${money(AUC.price)}: ${AUC.price>=AUC.aiMax*.8&&AUC.under?AUC.who:AUC.under||AUC.who} bids.`);}
  else{AUC.cnt++;if(AUC.cnt>=3)return auctionEnd();}
  drawAuction();
}
function auctionEnd(){
  const l=G.sale.lots[AUC.i];clearInterval(AUC.timer);AUC.done=true;
  if(!AUC.high||AUC.price<l.reserve){l.state='passed';AUC.log.push(`Passed in at ${money(AUC.price)}.`);drawAuction();render();return;}
  if(AUC.high==='ai'){l.state='sold';l.sold=AUC.price;l.buyer=AUC.who;AUC.log.push(`Sold to ${AUC.who} for ${money(AUC.price)}.`);drawAuction();render();return;}
  l.state='mine';l.sold=AUC.price;const price=AUC.price,i=AUC.i;AUC=null;closeSheet();buySheet('lot',i,price);
}
function stopAuction(){if(AUC){clearInterval(AUC.timer);if(!AUC.done&&AUC.high==='you'){/* leaving mid-auction forfeits */}AUC=null;}}
function bid(){if(!AUC||AUC.done)return;const inc=bidInc(AUC.price);AUC.price+=AUC.high?inc:0;AUC.high='you';AUC.cnt=0;AUC.log.push(`You bid ${money(AUC.price)}.`);drawAuction();}
function buySheet(kind,i,price){
  const h=kind==='lot'?G.sale.lots[i].h:G.market[i].h,isY=h.age<2||h.status==='breaking';
  const owners=G.ownerReqs.filter(o=>o.budget>=price&&(o.wants==='any'||(o.wants==='yearling')===isY));
  UI.buy={kind,i,price,mode:'own',share:1};
  openSheet(`${sheetHead(`Buy ${esc(h.name)}`)}<div class="mute">${h.age}yo ${SEXN[h.sex]} · ${money(price)}</div>
  <h3 style="margin:14px 0 6px;font-size:20px">Who owns it?</h3><div class="opts" id="bOpts">
  ${[[1,'Keep 100%','You pay it all and keep all the prize money'],[.5,'Keep 50%','Sell half to owners (cost + 5%)'],[.25,'Keep 25%','Owners pay training fees on 75%'],[.1,'Keep 10%','A syndicate takes 90%']].map(([s,t,d],k)=>`<button class="opt" data-act="bOwn" data-v="${s}" aria-pressed="${k===0}"><b>${t}</b><span>${d} · you pay ${moneyK(price*s-price*(1-s)*.05*(s<1))}</span></button>`).join('')}
  ${owners.map(o=>`<button class="opt" data-act="bOwner" data-v="${o.id}"><b>For ${esc(o.name)}</b><span>Their budget ${moneyK(o.budget)} · you earn ${moneyK(price*.05)} commission + training fees</span></button>`).join('')}</div>
  ${kind==='lot'?'<p class="note">You won the auction, so the horse is bought. Choose how to own it.</p>':''}
  <div class="row" style="margin-top:12px"><button class="btn pri" data-act="confirmBuy">Confirm</button>${kind==='market'?'<button class="btn ghost" data-act="close">Cancel</button>':''}</div>`);
}
function confirmBuy(){
  const b=UI.buy;if(!b)return;
  {const h=b.kind==='lot'?G.sale.lots[b.i].h:G.market[b.i].h;if(h.age>=2&&b.mode!=='owner'&&!hasRoom()){toast(boxFullMsg());return;}}
  if(b.kind==='lot'){G.flags.boughtLot=1;const l=G.sale.lots[b.i],h=l.h;h.status=h.age<2?'breaking':'training';h.breakWeeks=12;h.saleGrad=G.sale.id;
    if(h.hit){h.loc=G.home;acquire(h,b.price,{mode:b.mode,share:b.share,ownerId:b.owner});if(!londonTakeOver(h))startImport(h,h.hit);}else{acquire(h,b.price,{mode:b.mode,share:b.share,ownerId:b.owner});if(G.sale.rg)saleImport(h,G.sale.rg);}}
  else{const m=G.market.splice(b.i,1)[0];acquire(m.h,m.price,{mode:b.mode,share:b.share,ownerId:b.owner});}
  UI.buy=null;checkGoals();closeSheet();saveGame();render();toast('Welcome to the stable.');
}

/* ---------- travel ---------- */
function travelHtml(){return travelPage24();}
function moveSheet(id){
  const h=hById(id);if(!h)return;
  openSheet(`${sheetHead('Move '+esc(h.name))}<p class="mute">From ${h.loc}. Travel costs money and knocks fitness for a few days (less for good travellers).</p>
  <div class="list">${STATES.filter(s=>s!==h.loc).map(s=>{const t=tripInfo(h.loc,s),f=travelFatigue(h,t.days);return `<div class="li"><div><div class="t">${s} · ${CONFIG.states[s].city}${myStables().includes(s)?' (your stable)':''}</div><div class="s">${esc(t.mode)} · ${t.days} day${t.days>1?'s':''} · fitness hit ~${Math.round(f*50)}%</div></div><button class="btn sm pri" data-act="move" data-id="${h.id}" data-v="${s}">${moneyK(t.cost)}</button></div>`;}).join('')}</div>`);
}
function osPlanSheet(k){
  const o=overseasRaces()[k];if(!o)return;
  const mine=myHorses();
  openSheet(`${sheetHead(esc(o.nm))}<div class="mute">${osCond(o)} · ${esc(o.tr)}, ${esc(o.rgn.name)} · ${wkTxt(o.wk)} · ${o.d}m · ${o.cur} ${o.p.toLocaleString()} (≈${moneyK(o.prizeAud)})</div>
  <div class="kpis"><div>${(o.depart-1)%52+1}<small>Leaves (week${o.depart>52?', next season':''})</small></div><div>${(o.back-1)%52+1}<small>Back in work (week${o.back>52?', next season':''})</small></div><div>${o.rgn.preQ}+${o.rgn.postQ}<small>Quarantine weeks</small></div><div>${moneyK(o.cost)}<small>Trip cost, one horse</small></div></div>
  <p class="note">Covers flights both ways, quarantine, local stabling and the nomination fee (all placeholders). The horse can't race at home from the day it leaves until it's back.</p>
  ${(()=>{const mt=tripMates(o),n=mt.length;return `<div class="wx">Take more than one: horses flying out together in ${wkTxt(o.depart)} share the flights, quarantine and stabling. 2 horses save 25% each, 3 save 35%, 4 or more save 40%. ${n?`<b>${esc(mt.length>1?mt.slice(0,-1).map(m=>m.name).join(', ')+' and '+mt[mt.length-1].name:mt[0].name)} ${n>1?'are':'is'} already booked on this flight</b>, so the next horse costs ${moneyK(tripCostFor(o,n+1))} and everyone travelling saves ${Math.round(tripGroupDisc(n+1)*100)}%.`:''}</div>`;})()}
  <p class="note" style="margin:10px 0 6px">Best fits first: horses the trip suits, then the strongest for the grade. Grade and trip are what you know about each horse so far.</p>
  <div class="list">${osPickOrder(mine,o).map(h=>{const why=canGoOverseas(h,o),cst=tripCostFor(o,tripMates(o).length+1);return `<div class="li ${why?'off':''}"><div><div class="t">${chip(h.silks)} ${esc(h.name)}</div>${osFitLine(h,o)}<div class="s">${h.rt?'Rated '+h.rt:'Maiden'}${why?' · '+esc(why==='Already has a trip booked'&&h.trip&&!tourWhy(h,o)?`Away for the ${h.trip.race}: add this to its tour`:why):''}${h.trip&&h.trip.rg===o.rg&&h.trip.depart===o.depart?` · <span class="gold">on this flight (${esc(h.trip.race)})</span>`:''}</div></div>${!why?`<button class="btn sm pri" data-act="bookTrip" data-k="${k}" data-id="${h.id}">Book · ${moneyK(cst)}</button>`:h.trip&&!tourWhy(h,o)?`<button class="btn sm pri" data-act="tourAdd" data-k="${k}" data-id="${h.id}">Add to tour · ${moneyK(tourExtra(h,o).all)}</button>`:''}</div>`;}).join('')}</div>`);
}

/* ---------- more ---------- */
function staffHtml(){
  return `${jockeyStaffHtml()}<div class="list">${Object.entries(CONFIG.staff).map(([k,S])=>{const cur=G.staff[k];return `<div class="card"><div class="row" style="justify-content:space-between"><div><b style="font-size:18px">${S.nm}</b><div class="note">${S.fx}</div></div>${cur?`<span class="pill g">${esc(cur.name)} · ${S.tiers[cur.tier][0]}</span>`:'<span class="pill">Vacant</span>'}</div>
  <div class="row" style="margin-top:8px">${S.tiers.map(([t,sk,w],i)=>`<button class="btn sm ${cur&&cur.tier===i?'pri':''}" data-act="hire" data-k="${k}" data-v="${i}">${t} · ${moneyK(w)}/wk</button>`).join('')}${cur?`<button class="btn sm ghost bad" data-act="fire" data-k="${k}">Let go</button>`:''}</div></div>`;}).join('')}</div>`;
}
function financeHtml(){
  const wk=G.weekLog||[],sum=a=>a.reduce((x,[,v])=>x+v,0);
  const block=(title,items)=>`<div class="card" style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><b>${title}</b><b class="${sum(items)<0?'bad':'good'}">${moneyK(sum(items))}</b></div>${items.length?`<table style="margin-top:6px"><tbody>${items.map(([l,v])=>`<tr><td>${esc(l)}</td><td class="n ${v<0?'bad':'good'}">${money(v)}</td></tr>`).join('')}</tbody></table>`:'<div class="note">Nothing yet.</div>'}</div>`;
  return `<div class="kpis" style="margin-bottom:14px"><div>${moneyK(G.money)}<small>Bank</small></div><div>${moneyK(G.stats.prize)}<small>Season prize money (all owners)</small></div><div>${moneyK(G.careerStats.prize)}<small>Career prize money</small></div></div>
  ${block(`This week so far (week ${G.week})`,wk)}${G.ledger.slice(0,8).map(L=>block(`Week ${L.w}, ${L.s}/${String(L.s+1).slice(2)}`,L.items)).join('')}`;
}
function honoursHtml(){
  return `${trophyHtml()}${legacyHtml()}${highlightsHtml()}${carnHonoursHtml()}${seasonChartsHtml()}${hofHtml()}${ownersRecHtml()}
  <h2 style="font-size:24px;margin:20px 0 8px">Seasons</h2>${G.awards.length?`<div class="list">${G.awards.map(a=>`<div class="li"><div><div class="t">${a.s}/${String(a.s+1).slice(2)}: ${a.wins} wins from ${a.starts} starts</div><div class="s">${G.home} premiership ${a.homePos?ordN(a.homePos-1):'—'} · national ${ordN(a.natPos-1)} · ${moneyK(a.prize)} prize money · champion trainer ${esc(a.champ)}</div></div></div>`).join('')}</div>`:'<div class="empty">Your first season is under way.</div>'}
  <div class="kpis" style="margin-top:16px"><div>${G.careerStats.w}-${G.careerStats.s}<small>Career wins-starts</small></div><div>${G.careerStats.g1}<small>Group 1s</small></div><div>${(G.trophies||[]).length}<small>Trophies</small></div></div>`;
}
function settingsHtml(){
  return `<div class="card"><b style="font-size:18px">Assistant trainer</b><p class="note">${assistOn()?'On: it suggests races and campaigns for horses without a plan, and spreads your stable across fields.':'Off: no race suggestions. Training on Auto still runs through the foreman.'}</p><button class="btn ${assistOn()?'':'pri'}" data-act="assistToggle">${assistOn()?'Switch it off':'Switch it on'}</button></div>
  <div class="card" style="margin-top:10px"><b style="font-size:18px">Racing colours</b><div class="row" style="margin-top:6px">${silksSvg(G.silks,56,true)}<div style="flex:1;min-width:150px"><p class="note" style="margin:0 0 8px">Body, pattern, sleeves and cap. Changing them re-dresses every horse running in your colours.</p><button class="btn" data-act="silkEdit">Change colours</button></div></div></div>
  <div class="card" style="margin-top:10px"><b style="font-size:18px">Your look</b><div class="row" style="margin-top:6px">${trainerSvg(lookOf(),64)}<button class="btn" data-act="lookEdit">Change your look</button></div></div>
  <div class="card" style="margin-top:10px"><b style="font-size:18px">Difficulty</b><p class="note">${DF().note}. You can change it any time.</p><div class="seg">${Object.entries(DIFFS).map(([k,d])=>`<button aria-pressed="${G.diff===k}" data-act="setDiff" data-v="${k}">${d.nm}</button>`).join('')}</div></div>
  <div class="card" style="margin-top:10px"><b style="font-size:18px">Guided first week</b><p class="note">Walks you through a horse, the calendar, race day and results.</p><button class="btn" data-act="tutRestart">Show the guide again</button></div>
  <div class="card" style="margin-top:10px"><b style="font-size:18px">Engine check</b><p class="note">Runs 1,000 AI-only races of a field from this week's card through the live race engine and compares each horse's win % with the race model's own odds.</p><button class="btn" data-act="engineCheck">Run engine check</button><div id="ecOut" style="margin-top:10px"></div></div>
  ${econHtml()}<div class="card" style="margin-top:10px"><b style="font-size:18px">Save</b><p class="note">The game saves itself in this browser${dbApi&&userId?' and to your Claude account':''} after every action. Copy a backup code to move it to another device.</p>
  <div class="row"><button class="btn" data-act="copySave">Copy backup code</button><button class="btn" data-act="pasteSave">Load from backup code</button></div><div class="row" style="margin-top:6px"><button class="btn" data-act="saveFile">Save backup file</button><label class="btn" style="cursor:pointer">Load backup file<input type="file" accept=".json,application/json" style="display:none" data-act="loadFile"></label></div><div id="saveBox"></div></div>
  <div class="card" style="margin-top:10px"><b style="font-size:18px">Placeholders</b><p class="note">Prize money, fees, travel costs, quarantine weeks and exchange rates come from one config block in the page and are placeholders. Ask Claude to change any of them.</p></div>
  <div class="card" style="margin-top:10px"><b style="font-size:18px">New game</b><p class="note">Starts over. Your current stable is replaced.</p><button class="btn bad" data-act="newGamePrompt">Start a new stable</button></div>`;
}
function awardsSheet(){
  const a=G.lastAwards;
  openSheet(`${sheetHead(`Season ${a.s}/${String(a.s+1).slice(2)}: awards night`)}
  <div class="kpis"><div>${a.wins}-${a.starts}<small>Wins-starts</small></div><div>${moneyK(a.prize)}<small>Prize money</small></div><div>${a.g1}<small>Group 1s</small></div><div>${a.homePos?ordN(a.homePos-1):'—'}<small>${G.home} premiership</small></div><div>${ordN(a.natPos-1)}<small>National</small></div></div>
  <h3 style="margin:16px 0 8px;font-size:22px">Awards night</h3>${awardsBody(a)}
  <p class="note">Every horse is a year older. A new crop of two-year-olds is coming through.</p><div class="row"><button class="btn pri" data-act="awardsSeen">Into the new season</button>${(G.hl||[]).some(c=>c.s===a.s)?`<button class="btn" data-act="reel" data-v="${a.s}">Watch the season highlights</button>`:''}</div>`);
}
function weekSummary(prev){
  const items=G.ledger[0]?G.ledger[0].items:[],inc=items.filter(x=>x[1]>0).reduce((a,x)=>a+x[1],0),out=items.filter(x=>x[1]<0).reduce((a,x)=>a+x[1],0);
  const nw=G.news.filter(n=>n.w===prev.w&&n.s===prev.s).slice(0,6);
  openSheet(`${sheetHead(`Week ${prev.w} wrapped`)}<div class="kpis"><div class="good">${moneyK(inc)}<small>In</small></div><div class="bad">${moneyK(out)}<small>Out</small></div><div>${moneyK(G.money)}<small>Bank</small></div></div>
  ${nw.length?`<div class="news" style="margin-top:12px">${nw.map(n=>`<div>${esc(n.t)}</div>`).join('')}</div>`:''}
  <div class="row" style="margin-top:14px"><button class="btn pri" data-act="close">Plan week ${G.week}</button></div>`);
}

function osCond(o){return [o.hcp?'Handicap':clsName(o.c||'G1'),o.age?`${o.age}YOs`:o.minAge?`${o.minAge}YO+`:'',o.sex==='F'?(o.age?'fillies':'fillies & mares'):''].filter(Boolean).join(' · ');}
