/* ================= UI 30: a stable change you can't miss (a horse taken away by its owners) ================= */
function stableChgRows(L){return [...L].sort((a,b)=>(a.k==='kept')-(b.k==='kept')).map(x=>{const pct=Math.round((x.sh||0)*100);
  const t=x.k==='kept'?`${esc(x.name)} has new owners`:`${esc(x.name)} has left your stable`;
  const s=x.k==='kept'?`${esc(x.owner)} sold out. You own ${pct}%, so it stays with you and new partners take their share.`
    :x.k==='room'?`${esc(x.owner)} moved it out to make room for a new arrival.`
    :`${esc(x.owner)} moved it to another stable. ${x.paid?`You were paid ${moneyK(x.paid)} for your ${pct}%.`:'It was all theirs, so nothing comes back to you.'}`;
  return `<div class="r"><div>${silksSvg(x.silks||G.silks,44,true)}</div><div><b>${t}</b><div class="s">${s} <span style="white-space:nowrap">Week ${x.w}</span></div></div></div>`;}).join('');}
function stableChgHead(L){const n=L.filter(x=>x.k!=='kept').length;return n?`${n===1?'A horse has':`${n} horses have`} left your stable`:'Owners have changed';}
function stableChgHtml(){const L=stableChgNew();if(!L.length)return '';
  return `<section class="sec"><div class="schg" role="alert"><div class="hd">Stable change</div><div class="bd"><div class="big">${stableChgHead(L)}</div>${stableChgRows(L)}
    <div class="row"><button class="btn pri" data-act="schgSeen">Got it</button><button class="btn ghost" data-act="nav" data-v="more" data-m="owners">Owners</button></div></div></div></section>`;}
function stableChgShow(nx){const L=stableChgNew();if(!L.length)return false;UI.afterChg=nx||null;
  openSheet(`<div class="schg" style="margin:0" role="alert"><div class="hd">Stable change</div><div class="bd"><div class="big">${stableChgHead(L)}</div>${stableChgRows(L)}
    <p class="note" style="margin:10px 0 0">Unhappy owners warn you first, in the news and at the top of your to-do list. Racing and winning keeps them happy.</p>
    <button class="btn pri" data-act="schgOk">${nx&&nx.k==='week'?`OK, plan week ${G.week}`:nx&&nx.k==='skip'?'OK, see what happened':'OK'}</button></div></div>`);
  return true;}
WHATS_NEW.unshift(['Stable changes you can\u2019t miss','If an owner takes a horse away, a Stable change alert now pops up as soon as the week ends, and a red banner stays at the top of Home until you tap Got it. Skip ahead also stops when an owner warns you or a horse leaves.']);
WHATS_NEW.unshift(['Ranvet Stakes','The Group 1 at Rosehill in March is the Ranvet Stakes again: in the calendar, your honours, trophies and race history.']);
WHATS_NEW.unshift(['Slot deals run','When you agree to run a horse in another owner\u2019s slot, the race now goes straight into the horse\u2019s plan (runs too close to it come out), it\u2019s brought back from a spell in time, and it\u2019s entered in their slot in race week. Owners only offer slots to horses that are allowed in the race.']);
WHATS_NEW.unshift(['Victoria Derby trophy','The Victoria Derby has its own trophy in the cabinet and on the dais: a tall silver flute with a racing-green top and a gold collar.']);
WHATS_NEW.unshift(['Japan Cup trophy','The Japan Cup has its own trophy in the cabinet and on the dais: a tall gold covered cup with a laurel wreath, a horse on the lid and a crimson base ring.']);
