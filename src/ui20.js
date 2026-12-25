/* ================= UI 20: estates, legacy honours, the owners' record, news tabs, the week in brief ================= */
function estatesHtml(){
  if(level()<10)return '';
  return `<h2 style="font-size:24px;margin:22px 0 6px">Estate</h2><p class="note" style="margin:0 0 10px">The big projects for a stable at the top of the game.</p>
  <div class="facs">${Object.entries(ESTATES).map(([k,E])=>{const have=hasEst(k),lock=level()<E.lv;
    return `<div class="fac ${have?'have':''}"><svg class="fi" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 40V20l16-12 16 12v20z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="28" width="8" height="12" fill="currentColor"/></svg>
      <div class="fb"><b>${E.nm}</b><p>${E.note}</p><div class="s">${have?'<span class="good">Yours</span>':`${moneyK(E.cost)}`}${E.upkeep?` · ${moneyK(E.upkeep)}/wk upkeep`:''}</div></div>
      ${have?'':lock?`<span class="note">Level ${E.lv}</span>`:`<button class="btn sm ${G.money>=E.cost?'pri':''}" data-act="buyEst" data-v="${k}" ${G.money>=E.cost?'':'disabled'}>Buy</button>`}</div>`;}).join('')}</div>`;
}
function medalSvg(n){return `<svg viewBox="0 0 48 56" width="40" height="46" aria-hidden="true"><path d="M14 2h20l-6 18h-8z" fill="#1d5e47"/><path d="M14 2l10 18M34 2L24 20" stroke="#f4efe1" stroke-width="2"/><circle cx="24" cy="36" r="16" fill="#e6bd4f" stroke="#a8811f" stroke-width="3"/><text x="24" y="42" text-anchor="middle" font-size="16" font-weight="800" fill="#6b4e10">${n}</text></svg>`;}
function legacyHtml(){
  const L=GOALS.filter(g=>g.legacy);if(level()<15&&!L.some(g=>G.goals[g.id]))return '';
  return `<h2 style="font-size:24px;margin:20px 0 6px">Legacy honours</h2><div class="list">${L.map((g,i)=>{const d=G.goals[g.id];
    return `<div class="li ${d?'':'off'}" style="grid-template-columns:44px 1fr;align-items:center"><div>${d?medalSvg(i+1):`<span class="mute" style="font-size:22px">○</span>`}</div><div><div class="t">${esc((n=>n[0].toUpperCase()+n.slice(1))(g.nm.replace(/^Legacy: /,'')))}</div><div class="s">${d?`Won ${d.s}/${String(d.s+1).slice(2)}`:g.prog?g.prog():'Not yet'} · ${moneyK(g.cash)} bonus</div></div></div>`;}).join('')}</div>`;
}
function ownersRecHtml(){
  const st=G.famous||{},rows=Object.entries(FAMOUS).filter(([n])=>st[n]&&st[n].rec&&st[n].rec.s);
  return `<h2 style="font-size:24px;margin:20px 0 6px">The owners you've trained for</h2>
  <div class="row" style="gap:10px;align-items:center;margin-bottom:8px">${silksSvg(G.silks,44,true)}<span class="note" style="margin:0">${esc(G.stable)}'s record for the big owners.</span></div>
  ${rows.length?`<div class="list">${rows.map(([n,F])=>{const R=st[n].rec;return `<div class="li" style="grid-template-columns:46px 1fr;align-items:center"><div>${silksSvg(F.silks,44,true)}</div><div><div class="t">${esc(n)}</div><div class="s">${R.w} win${R.w===1?'':'s'} from ${R.s} start${R.s===1?'':'s'} · ${moneyK(R.prize)}${R.g1.length?`<br>Group 1: ${R.g1.map(esc).join('; ')}`:''}</div></div></div>`;}).join('')}</div>`:'<div class="empty">Train a horse for one of the well-known owners and their record starts here.</div>'}`;
}
/* ---- news, with tabs ---- */
function newsKind(t){
  if(/ wins | won |finish|ran (second|third|\d)|placed|runner-up|photo/i.test(t))return 'results';
  const own=Object.keys(FAMOUS).concat(ownersList().map(o=>o.name));if(/owner|wish|syndicate|members|offers? you|would like you to train|send you/i.test(t)||own.some(n=>t.includes(n)))return 'owners';
  return 'other';}
function newsHtml(){
  const f=UI.newsF||'all',mine=myHorses().map(h=>h.name),hit=n=>f==='all'||(f==='horses'?mine.some(m=>n.t.includes(m)):newsKind(n.t)===f);
  const tabs=[['all','All'],['horses','Your horses'],['results','Results'],['owners','Owners'],['other','Other']];
  const list=G.news.filter(hit);
  return `<div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px">${tabs.map(([k,l])=>`<button class="btn sm ${f===k?'pri':'ghost'}" data-act="newsF" data-v="${k}">${l}</button>`).join('')}</div>
  ${list.length?`<div class="news">${list.map(n=>`<div><small>${n.s}/${String(n.s+1).slice(2)} wk ${n.w}</small>${esc(n.t)}</div>`).join('')}</div>`:'<div class="empty">Nothing here yet.</div>'}`;
}
/* ---- the week in brief, on Home ---- */
function weekSummaryHtml(){
  const pw=G.week>1?G.week-1:52,ps=G.week>1?G.season:G.season-1,runs=[];
  for(const h of myHorses())for(const x of h.hist||[])if(x.s===ps&&x.w===pw)runs.push({h,x});
  const w=runs.filter(r=>r.x.pos===1),prize=runs.reduce((a,r)=>a+(r.x.prize||0),0),best=[...w].sort((a,b)=>(b.x.prize||0)-(a.x.prize||0))[0];
  const due=Object.entries(G.wishes||{}).filter(([n,x])=>x.k&&!x.done&&x.by-nowAbs()<=3).length,offers=(G.offers||[]).length;
  if(!runs.length&&!due&&!offers)return '';
  const bits=[];if(runs.length)bits.push(`<b>Last week:</b> ${w.length} win${w.length===1?'':'s'} from ${runs.length} start${runs.length===1?'':'s'}, ${moneyK(prize)}${best?` · ${esc(best.h.name)} won ${theR(best.x.nm)}`:''}`);
  if(due)bits.push(`<b>${due} owner wish${due===1?'':'es'}</b> due within three weeks`);if(offers)bits.push(`<b>${offers} horse${offers===1?'':'s'}</b> offered to you`);
  return `<section class="sec"><h2>The week in brief</h2><div class="card">${bits.map(b=>`<div style="margin:2px 0">${b}</div>`).join('')}</div></section>`;
}
WHATS_NEW.unshift(['Estates, legacy goals and more','Rich late careers can buy an estate on the Facilities page: an equine hospital, a charity foundation, a stud farm, a private training track, a champion stallion, a racing museum and a private jet. Ellerslie has four more Group 1s: the Zabeel Classic, Railway Stakes (NZ), New Zealand Stakes and Auckland Cup. The big owners’ colours now turn up on rival horses in the big races. Jackets show their design front and back. The awards night names an Owner of the Year. The Honours page has legacy honours (the Sydney Triple Crown, the spring treble, a premiership in every state, every well-known owner, every Australian Group 1) and your record for each big owner. Big breeders send mares to your stallions and may offer you a homebred yearling before the sales. An owner who takes their horses away stays away for two seasons. News has tabs, and Home has the week in brief.']);
