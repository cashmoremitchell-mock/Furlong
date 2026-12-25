/* ================= UI 7: jockey bookings ================= */
function jockeyListHtml(h,r,win,booked,act){
  return jockeyOptions(h,r,win).map(({j,s})=>{const isB=booked===j.id,fx=[];
    fx.push(`lightest ${mwOf(j)}kg`);if(s.ok&&s.over>0)fx.push(`<span class="gold">rides ${s.over}kg over</span>`);const rn=relNote(j.id);if(rn)fx.push(rn);
    const st=isB?'<b class="good">Booked</b>':s.ok?(s.p>=.95?'Free to book':sayWord(s.p)):esc(s.why);
    return `<button class="opt jopt" data-act="${act}" data-v="${j.id}" aria-pressed="${isB}" ${s.ok&&!isB?'':isB?'':'disabled'}><b>${esc(j.name)}${isRetained(j)?' <span class="pill y">Stable jockey</span>':''}${j.claim?` <span class="pill y">a${j.claim}kg</span>`:''}${!r.overseas&&j.st!==r.st?` <span class="pill b">From ${esc(jockeyHome(j))}</span>`:''}</b>
      <span>${esc(jockeyLine(j,h,r))}</span><span class="tps">${traitPills(j,h,r,(UI.rd[r.id]&&UI.rd[r.id].field||[]).find(x=>x.h===h))}</span><span>${fx.join(' · ')}</span><em class="${isB?'good':s.ok&&s.p<.7?'gold':s.ok?'':'mute'}">${st}</em></button>`;}).join('');
}
function bookedLine(id,over){const j=id?jockeyById(id):null;return j?`<div class="jbk"><span>Booked</span><b>${esc(j.name)}</b>${over>0?`<em class="gold">rides ${over}kg over</em>`:''}</div>`:`<div class="jbk none"><span>No jockey booked yet</span></div>`;}
function refreshEntryJockeys(){
  const e=UI.entry,r=raceById(e.rid),h=hById(e.hid);if(!r||!h)return;
  const o=$('#jOpts');if(o)o.innerHTML=jockeyListHtml(h,r,e.win,e.jid,'askJ');
  const b=$('#jBooked');if(b){const s=e.jid?jockeyStatus(jockeyById(e.jid),h,r,e.win):null;b.innerHTML=bookedLine(e.jid,s?s.over:0);}
}
/* a booking sheet for a runner already entered this week, or a target race ahead */
function jockeySheet(kind,hid,rid){
  const h=hById(hid);if(!h)return;let r=null,booked=null;
  if(kind==='nom'){r=raceById(rid);const n=G.noms.find(x=>x.rid===rid&&x.hid===hid);if(!r||!n)return;booked=n.jid;}
  else{if(!h.target)return;r=findTargetRace(h.target);if(!r){toast('That race is not on the program yet.');return;}booked=h.target.jid||null;}
  if(kind==='nom')prepRace(r.id);const ent=kind==='nom'&&UI.rd[r.id].field.find(x=>x.mine&&x.h.id===hid),win=ent&&ent.row?ent.row.win/100:.08;const pv=ent?{odds:ent.odds}:null;UI.jctx={kind,hid,rid:r.id,win,a:absWeek(r.season,r.wk)};
  const s=booked?jockeyStatus(jockeyById(booked),h,r,win):null;
  openSheet(`${sheetHead(`Jockey for ${esc(h.name)}`)}
  <div class="mute">${esc(r.nm)} · ${esc(r.tr)} · ${fmtDay(raceDate(r))} · ${weightFor(h,r)}kg${pv?` · $${pv.odds} in the market`:''}</div>
  <div id="jBooked">${bookedLine(booked,s?s.over:0)}</div>
  <p class="note">Riders already on another horse in this race can't ride yours. Top jockeys choose their rides: a horse with a real chance in the market, a stable they ride for often and a trainer with a good name all help. Each jockey answers once per race. Riding fee ${money(CONFIG.jockeyFee)} plus 5% of prize money.</p>
  <div class="opts jopts" id="jOpts">${jockeyListHtml(h,r,win,booked,'askJ2')}</div>`);
}
function refreshJockeySheet(){
  const c=UI.jctx;if(!c)return;const h=hById(c.hid);if(!h)return;const r=c.kind==='nom'?raceById(c.rid):findTargetRace(h.target);if(!r)return;
  const booked=c.kind==='nom'?(G.noms.find(x=>x.rid===c.rid&&x.hid===c.hid)||{}).jid:h.target&&h.target.jid;
  const o=$('#jOpts');if(o)o.innerHTML=jockeyListHtml(h,r,c.win,booked,'askJ2');
  const b=$('#jBooked');if(b){const s=booked?jockeyStatus(jockeyById(booked),h,r,c.win):null;b.innerHTML=bookedLine(booked,s?s.over:0);}
}
