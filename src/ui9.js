/* ================= UI 9: facilities, interviews, stable stats ================= */
function facilitiesHtml(){
  const owned=Object.keys(FACILITIES).filter(k=>hasFac(k)),up=owned.reduce((a,k)=>a+FACILITIES[k].upkeep,0);
  return `${boxesHtml()}<h2 style="font-size:24px;margin:0 0 6px">Facilities</h2>
  <p class="note" style="margin:0 0 10px">Built at your home stable in ${esc(G.home)}, so they help the horses stabled there.${owned.length?` Upkeep ${moneyK(up)} a week.`:''}</p>
  <div class="facs">${Object.entries(FACILITIES).map(([k,F])=>{const have=hasFac(k),lock=level()<F.lv;
    return `<div class="fac ${have?'have':''}">${facIcon(k)}<div class="fb"><b>${F.nm}</b><p>${F.note}</p><div class="s">${have?'<span class="good">Built</span>':`${moneyK(F.cost)} to build`} · ${moneyK(F.upkeep)}/wk upkeep</div></div>
    ${have?'':lock?`<span class="note">Level ${F.lv}</span>`:`<button class="btn sm ${G.money>=F.cost?'pri':''}" data-act="buildFac" data-v="${k}" ${G.money>=F.cost?'':'disabled'}>Build</button>`}</div>`;}).join('')}</div>${estatesHtml()}`;
}
function facIcon(k){
  const p={walker:'<circle cx="24" cy="24" r="14" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 10v28M10 24h28" stroke="currentColor" stroke-width="2.5"/><circle cx="24" cy="24" r="3" fill="currentColor"/>',
    beach:'<path d="M6 34c6-4 10-4 16 0s10 4 16 0" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="34" cy="14" r="6" fill="currentColor"/><path d="M6 40h36" stroke="currentColor" stroke-width="3"/>',
    pool:'<rect x="7" y="12" width="34" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M11 26c4-3 7-3 10 0s7 3 10 0 6-3 8-1" fill="none" stroke="currentColor" stroke-width="2.5"/>',
    hill:'<path d="M5 38L20 16l8 10 5-6 10 18z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M14 38c4-6 9-11 16-14" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/>'}[k]||'';
  return `<svg class="fi" viewBox="0 0 48 48" aria-hidden="true">${p}</svg>`;
}
/* ---- interview card on the result page ---- */
function interviewHtml(rid){
  const d=UI.rd[rid],r=raceById(rid);if(!d||!r)return '';
  if(d.iv===undefined)d.iv=interviewFor(d,r);const iv=d.iv;if(!iv)return '';const h=hById(iv.hid);if(!h)return '';
  if(iv.done){const D=iv.done,fx=[];if(D.own)fx.push(`owners ${D.own>0?'happier':'less happy'}`);if(D.rep)fx.push(`reputation ${D.rep>0?'+':''}${D.rep}`);if(D.hype)fx.push(`expectations raised for its next run`);
    return `<div class="card ivc"><div class="lbl">Post-race interview</div><p class="ivq">"${esc(D.q)}"</p>${fx.length?`<div class="note">${fx.join(' · ')}</div>`:''}</div>`;}
  return `<div class="card ivc"><div class="lbl">Post-race interview</div><p class="ivq">The track reporter asks: ${esc(IV[iv.kind].q(h))}</p>
  <div class="opts">${IV[iv.kind].a.map(A=>`<button class="opt" data-act="ivAns" data-v="${A.k}" data-rid="${rid}"><b>${A.l}</b><span>${esc(A.quote(h,((d.field.find(x=>x.h===h)||{}).j||{}).name||'the jockey'))}</span></button>`).join('')}</div>
  <p class="note" style="margin:8px 0 0">What you say moves your owners and your stable's reputation. Talking a horse up raises the stakes for its next run.</p></div>`;
}
/* ---- More › Stats ---- */
function statRows(obj,label,opts={}){
  const rows=Object.entries(obj||{}).map(([k,v])=>({k,s:v[0],w:v[1],p:v[2],pz:v[3]})).filter(x=>x.s>0);
  if(opts.sort==='order')rows.sort((a,b)=>opts.order.indexOf(a.k)-opts.order.indexOf(b.k));else rows.sort((a,b)=>b.s-a.s||b.w-a.w);
  const show=rows.slice(0,opts.max||8);if(!show.length)return '';
  return `<h3 class="h3">${label}</h3><div class="srows">${show.map(x=>{const sr=x.w/x.s,pl=x.p/x.s,nm=opts.name?opts.name(x.k):x.k;
    return `<div class="srow" tabindex="0" data-tip="${esc(`${nm}: ${x.w} wins and ${x.p} placings from ${x.s} starts, ${moneyK(x.pz)} prize money`)}"><span class="sk">${esc(nm)}</span><span class="sbar"><i style="width:${Math.max(sr?3:0,sr*100)}%"></i><em style="width:${Math.max(0,(pl-sr)*100)}%"></em></span><b>${Math.round(sr*100)}%</b><span class="sn">${x.w}/${x.s}</span></div>`;}).join('')}</div>`;
}
function statsHtml(){
  statBackfill();const scope=UI.statScope||('s'+G.season),A=(G.agg||{})[scope],jn=(G.agg||{}).jn||{};
  const seg=`<div class="seg" style="margin-bottom:10px">${[['s'+G.season,'This season'],['all','All time']].map(([k,l])=>`<button aria-pressed="${scope===k}" data-act="statScope" data-v="${k}">${l}</button>`).join('')}</div>`;
  const pl=myHorses().map(h=>({h,i:(h.pl||{}).i||0,o:(h.pl||{}).o||0})).map(x=>({...x,n:x.i-x.o})).sort((a,b)=>b.n-a.n);
  const plHtml=`<h2 style="font-size:24px;margin:20px 0 6px">Profit and loss by horse</h2><p class="note" style="margin:0 0 8px">Your share of prize money and owners' fees, less training, travel, vet, riding fees and what you paid. Counted from this version of the game on.</p>
  ${pl.length?`<div class="list">${pl.map(x=>`<div class="li"><div><div class="t">${esc(x.h.name)}</div><div class="s">In ${moneyK(x.i)} · out ${moneyK(x.o)}</div></div><b class="${x.n>=0?'good':'bad'}" style="font:700 20px 'Saira Condensed','Arial Narrow',sans-serif">${x.n>=0?'+':'−'}${moneyK(Math.abs(x.n))}</b></div>`).join('')}</div>`:'<div class="empty">No horses yet.</div>'}`;
  if(!A||!A.tot[0])return `<h2 style="font-size:24px;margin:0 0 8px">Stable stats</h2>${seg}<div class="empty">No runs yet${scope==='all'?'':' this season'}.</div>${plHtml}`;
  const t=A.tot;
  return `<h2 style="font-size:24px;margin:0 0 8px">Stable stats</h2>${seg}
  <div class="kpis"><div>${t[0]}<small>Starts</small></div><div>${t[1]}<small>Wins</small></div><div>${Math.round(t[1]/t[0]*100)}%<small>Strike rate</small></div><div>${Math.round(t[2]/t[0]*100)}%<small>Placed</small></div><div>${moneyK(t[3])}<small>Prize money</small></div></div>
  <div class="slegend"><span><i class="w"></i>Win rate</span><span><i class="p"></i>Placed (2nd or 3rd)</span></div>
  ${statRows(A.tr,'Tracks')}${statRows(A.db,'Distance',{sort:'order',order:['1000–1100m','1200–1300m','1400–1500m','1600–1800m','2000–2200m','2400m and up'],max:6})}
  ${statRows(A.go,'Track rating',{sort:'order',order:['Firm','Good','Soft','Heavy']})}${statRows(A.cl,'Grade',{sort:'order',order:['Maidens','Class races','Benchmark 50–64','Benchmark 68–78','Benchmark 80–88','Benchmark 90–100','Open Handicap','Country cups','Listed','Group']})}
  ${statRows(A.j,'Jockeys',{name:id=>jn[id]||'Jockey'})}${plHtml}`;
}
