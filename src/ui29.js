/* ================= UI 29: buying from other trainers for owners who have enquired ================= */
/* which enquiries a rival's horse could fill: a yearling enquiry can't be met with a racehorse */
const ownerReqsFor=h=>(G.ownerReqs||[]).filter(o=>o.wants!=='yearling'&&(o.wants!=='tried'||(h.rec&&h.rec.s>0)));
const offerFunds=o=>{const q=o.buyer&&o.buyer!=='me'?G.ownerReqs.find(x=>x.id===o.buyer):null;return q?q.budget:G.money;};
const offerHow=o=>o.buyer&&o.buyer!=='me'&&G.ownerReqs.some(x=>x.id===o.buyer)?{mode:'owner',ownerId:o.buyer}:{mode:'own',share:1};
/* horses other trainers would sell, within an owner's budget */
function ownerShopSheet(reqId){const o=(G.ownerReqs||[]).find(x=>x.id===reqId);if(!o)return;
  const seen=new Set(),pool=[...(G.elite||[]),...Object.values(UI.rd||{}).flatMap(d=>(d.field||[]).map(e=>e.h))];   // other stables' stars, and horses seen in this week's fields
  const L=pool.filter(h=>h&&!seen.has(h.id)&&seen.add(h.id)&&h.trainer!=='me'&&G.rivals.some(r=>r.id===h.trainer)&&!h.retired&&h.status!=='retired'&&h.age>=2&&h.age<=7&&!regionOf(h.loc)&&(o.wants!=='tried'||(h.rec&&h.rec.s>0)))
    .map(h=>({h,ask:askOf(h)})).filter(x=>x.ask*.8<=o.budget).sort((a,b)=>(b.h.rt||0)-(a.h.rt||0)||a.ask-b.ask).slice(0,15);
  openSheet(`${sheetHead(`Horses for ${esc(o.name)}`)}<p class="note" style="margin:0 0 8px">${esc(o.name)} wants a ${o.wants==='tried'?'tried horse':'horse'}, up to ${moneyK(o.budget)}. These are other stables' horses, best rated first, with each trainer's asking price. Make an offer: ${esc(o.name)} pays, you train it and take 5%.</p>
  ${!hasRoom()?`<div class="empty" style="margin-bottom:8px">Your stable is full: free up a box before you buy.</div>`:''}
  ${L.length?`<div class="list">${L.map(({h,ask})=>{const tr=G.rivals.find(r=>r.id===h.trainer);return `<div class="li click" data-act="offerFor" data-id="${h.id}" data-v="${o.id}"><div><div class="t">${chip(h.silks)} ${esc(h.name)}</div><div class="s">${h.age}yo ${SEXN[h.sex]} · ${h.rt?'rated '+h.rt:'unraced'} · ${h.rec.s}: ${h.rec.w}-${h.rec.p}-${h.rec.t} · ~${Math.round((h.bestDist||1400)/100)*100}m · ${esc(tr?tr.name:'')} (${esc(locName(h.loc))})</div></div><b class="${ask<=o.budget?'':'mute'}">${moneyK(ask)}</b></div>`;}).join('')}</div>`
  :`<div class="empty">No trainer has a suitable horse for that money right now. Try the market or the next sale.</div>`}`);}
WHATS_NEW.unshift(['Buy from other trainers for your owners','Owner enquiries can now be filled by buying a horse from another stable. On Sales, tap From trainers on an enquiry to see horses within that owner’s budget, or choose who’s buying when you make an offer on any rival’s horse. The owner pays, you train it, and you take 5% commission.']);
WHATS_NEW.unshift(['Slot offers suit the trip','Slot holders only come for horses whose best trip suits their race, so the sprint slot races (The Everest, the Kosciuszko, the Supernova, the Sunlight Plate and the Quokka) no longer approach your stayers. Open offers for horses that don\u2019t suit have been withdrawn.']);
