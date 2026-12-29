/* ================= UI 24: the Travel page, rebuilt: your string at a glance, trips under way, horses by location,
   overseas races by country (with flags), and your stables ================= */
const FLAG={AU:'🇦🇺',NZ:'🇳🇿',HK:'🇭🇰',JP:'🇯🇵',UAE:'🇦🇪',UK:'🇬🇧',IRE:'🇮🇪',FR:'🇫🇷',USA:'🇺🇸',KSA:'🇸🇦'};
const STAGE_NM={booked:'Booked',pre:'In quarantine',abroad:'Overseas',return:'Quarantine at home'};
const tvStatus=h=>h.injury?'Injured':({training:`In work, fitness ${Math.round(h.cond)}%`,spelling:'Spelling',breaking:'Being broken in',quarantine:'In quarantine',overseas:'Overseas',farm:'On the farm',pretrain:'Pre-training'})[h.status]||h.status;
function tvLocKey(h){const rg=regionOf(h.loc);return rg?'OS:'+rg:h.loc;}
function tvLocLabel(k){if(k.startsWith('OS:')){const rg=k.slice(3);return `${FLAG[rg]||''} ${CONFIG.regions[rg].name}`;}return `${k} · ${CONFIG.states[k].city}`;}
function tvTripHtml(h){const t=h.trip,rg=t.rg,tour=isTour(h)||!!(t.done&&t.done.length),races=tour?tourAll(h):[{race:t.race,rg:t.rg,wk:t.wk}],nd=(t.done||[]).length;
  const steps=[...(tour?[]:[['booked','Booked',null]]),['pre','Quarantine',t.depart],...races.map((x,i)=>['r'+i,tour?(FLAG[x.rg]||'Race'):'Race day',x.wk]),['return','Home',t.back]];
  const cur=t.stage==='abroad'?steps.findIndex(s=>s[0]==='r'+nd):steps.findIndex(s=>s[0]===t.stage),canTour=!!tourGroup(rg)&&t.stage!=='return'&&(tour||tourCands(h).length),tn=tourName(h);
  return `<div class="tvtrip"><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><div class="t">${chip(h.silks)} ${esc(h.name)}</div><span class="tvflag">${tour?[...new Set(races.map(x=>FLAG[x.rg]||''))].join(''):FLAG[rg]||''}</span></div>
  <div class="s">${tour?`${tn} · ${races.length} races · `:`${esc(t.race)} · ${esc(CONFIG.regions[rg].name)} · `}${STAGE_NM[t.stage]||t.stage}</div>
  <div class="tvtl" style="grid-template-columns:repeat(${steps.length},1fr)">${steps.map((s,i)=>`<div class="${cur<0?'':i<cur?'done':i===cur?'now':''}"><i></i><b>${s[1]}</b><span>${s[2]!=null?'wk '+(((s[2]-1)%52+52)%52+1):''}</span></div>`).join('')}</div>
  ${tour?tourListHtml(h,false):''}${canTour?`<button class="btn sm tourbtn" data-act="tourSheet" data-id="${h.id}">${tour?'Plan the tour':`Make it ${/^[AEIOU]/.test(tn)?'an':'a'} ${tn}`}</button>`:''}</div>`;}
function tvRaceRow(o,k){const mates=tripMates(o),closed=G.week>o.depart,away=o.wk-G.week;
  return `<div class="tvrace${closed?' off':''}"><div class="tvr1"><b>${esc(o.nm)}</b>${o.hcp?'<span class="pill">Hcp</span>':`<span class="pill gr ${(o.c||'G1').toLowerCase()}">${esc(clsName(o.c||'G1').replace('Group ','G'))}</span>`}</div>
    <div class="s">${esc(o.tr)} · ${o.d}m · ≈${moneyK(o.prizeAud)}${osCond(o).includes('YO')||osCond(o).includes('fillies')?' · '+esc(osCond(o).split(' · ').filter(x=>!/^Group|^Handicap/.test(x)).join(' · ')):''} · ${wkTxt(o.wk)} <span class="mute">(${away===1?'next week':`in ${away} wks`})</span></div>
    <div class="tvr3"><span>✈️ leaves ${wkTxt(o.depart).replace('week','wk')}</span><span>🏠 back ${wkTxt(o.back).replace('week','wk')}</span><span>${o.rgn.preQ}+${o.rgn.postQ} wks quarantine</span><span>≈${moneyK(o.cost)} a horse</span></div>
    ${mates.length?`<div class="s gold">${mates.length} booked on this flight: the next horse costs ${moneyK(tripCostFor(o,mates.length+1))}</div>`:''}
    <div class="tvbtn">${closed?'<span class="mute">Closed</span>':`<button class="btn sm pri" data-act="osPlan" data-k="${k}">Plan</button>`}</div></div>`;}
function travelPage24(){
  const mine=myHorses().filter(h=>h.status!=='foal'),os=overseasRaces(),cand=mine.filter(h=>h.rt>=CONFIG.overseasMin.rating&&!h.trip),satOK=hasPerk('sat'),home=myStables();
  // where everyone is
  const groups={};for(const h of mine){const k=tvLocKey(h);(groups[k]=groups[k]||[]).push(h);}
  const keys=Object.keys(groups).sort((a,b)=>(a===G.home?-1:b===G.home?1:0)||(home.includes(b)-home.includes(a))||(a.startsWith('OS:')-b.startsWith('OS:'))||groups[b].length-groups[a].length);
  const trips=mine.filter(h=>h.trip);
  const strip=`<div class="tvchips">${keys.map(k=>`<span class="tvchip${home.includes(k)?' home':''}">${k.startsWith('OS:')?FLAG[k.slice(3)]||'':''}<b>${k.startsWith('OS:')?esc(CONFIG.regions[k.slice(3)].name):k}</b>${groups[k].length}</span>`).join('')}</div>`;
  const grpHtml=keys.map(k=>{const hs=groups[k].sort((a,b)=>(b.rt||0)-(a.rt||0)),sub=k===G.home?'home stable':home.includes(k)?'satellite stable':k.startsWith('OS:')?'overseas':`temporary stabling ${moneyK(CONFIG.costs.tempStabling*CONFIG.states[k].costMult)}/wk each`;
    return `<details class="tvgrp" ${hs.length<=6||UI.tvOpen===k?'open':''}><summary><span class="tvloc">${k.startsWith('OS:')?FLAG[k.slice(3)]||'':`<i class="stbadge">${k}</i>`}</span><span class="tvgt"><b>${esc(k.startsWith('OS:')?CONFIG.regions[k.slice(3)].name:CONFIG.states[k].city)}</b><small>${esc(sub)}</small></span><span class="tvn">${hs.length}</span></summary>
      <div class="list">${hs.map(h=>`<div class="li"><div><div class="t">${chip(h.silks)} ${esc(h.name)}</div><div class="s">${h.rt?'Rated '+h.rt:'Maiden'} · ${esc(tvStatus(h))}${h.trip?` · ${esc(h.trip.race)}`:''}</div></div>${!regionOf(h.loc)&&!h.trip&&h.status!=='quarantine'?`<button class="btn sm" data-act="moveSheet" data-id="${h.id}">Move</button>`:''}</div>`).join('')}</div></details>`;}).join('');
  // overseas races by country, soonest first
  const byRg={};os.forEach((o,k)=>{(byRg[o.rg]=byRg[o.rg]||[]).push([o,k]);});
  const nxt=rg=>Math.min(...byRg[rg].filter(([o])=>G.week<=o.depart).map(([o])=>o.wk)),rgs=Object.keys(byRg).sort((a,b)=>nxt(a)-nxt(b)||Math.min(...byRg[a].map(([o])=>o.wk))-Math.min(...byRg[b].map(([o])=>o.wk)));   // soonest race you can still make first
  const osHtml=rgs.map(rg=>{const L=byRg[rg].sort((x,y)=>(G.week>x[0].depart)-(G.week>y[0].depart)||x[0].wk-y[0].wk),open=L.filter(([o])=>G.week<=o.depart),nx=open[0]&&open[0][0];
    return `<details class="tvgrp" ${UI.tvRg===rg?'open':''}><summary><span class="tvloc tvflag">${FLAG[rg]||''}</span><span class="tvgt"><b>${esc(CONFIG.regions[rg].name)}</b><small>${open.length} race${open.length===1?'':'s'} open${nx?` · next: ${esc(nx.nm)}, leave by ${wkTxt(nx.depart).replace('week','wk')}`:''}</small></span><span class="tvn">${L.length}</span></summary>
      <div class="tvraces">${L.map(([o,k])=>tvRaceRow(o,k)).join('')}</div></details>`;}).join('');
  return `<section class="sec"><h2>Your string <small>${mine.length} horses</small></h2>${strip}</section>
  ${trips.length?`<section class="sec"><h2>On the move <small>${trips.length}</small></h2><div class="tvtrips">${trips.map(tvTripHtml).join('')}</div></section>`:''}
  <section class="sec"><h2>Where your horses are</h2>${grpHtml||'<div class="empty">No horses.</div>'}</section>
  <section class="sec"><h2>Overseas races</h2><p class="note" style="margin:0 0 8px">${hasPerk('overseas')?`Invitations come for horses rated ${CONFIG.overseasMin.rating}+. ${cand.length?`${cand.length} of yours qualify.`:'None of yours qualifies yet.'} Horses on the same flight share the costs.`:`Overseas invitations open at trainer level ${perkLv('overseas')} (you're level ${level()}).`}</p>
    ${osHtml||'<div class="empty">No more overseas races this season.</div>'}</section>
  <section class="sec"><h2>Stables</h2><div class="tvstables">${STATES.map(s=>{const isHome=s===G.home,sat=G.sats.includes(s),n=mine.filter(h=>h.loc===s).length;
    return `<div class="tvst${isHome?' home':sat?' sat':''}"><div class="row" style="justify-content:space-between;align-items:center"><i class="stbadge">${s}</i>${isHome?'<span class="pill g">Home</span>':sat?'<span class="pill b">Satellite</span>':''}</div>
      <b>${esc(CONFIG.states[s].city)}</b><small>${isHome||sat?`${n} horse${n===1?'':'s'} here${sat?` · ${moneyK(CONFIG.satellite.weekly)}/wk`:''}`:satOK?`${moneyK(CONFIG.satellite.setup)} to open, ${moneyK(CONFIG.satellite.weekly)}/wk, ${SAT_BOXES} boxes`:`Satellites open at level ${perkLv('sat')}`}</small>
      ${isHome?'':sat?`<button class="btn sm" data-act="satClose" data-v="${s}">Close</button>`:satOK?`<button class="btn sm pri" data-act="openSat" data-v="${s}">Open</button>`:''}</div>`;}).join('')}</div></section>`;
}
WHATS_NEW.unshift(['A new Travel page','Travel shows your string at a glance, trips under way with a timeline (booked, quarantine, race day, home), your horses grouped by where they are, overseas races grouped by country with flags and the soonest first, and your stables as tiles you can open or close.']);
