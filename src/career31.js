/* ================= Career 31: owners who are going off you give warning, and never walk off with your share ================= */
/* idle time counts from the later of its last run and the day it joined you (or landed from quarantine) */
function idleDays(h){const j=h.joinedA!=null?(nowAbs()-h.joinedA)*7:1e9;return Math.min(daysSince(h),j);}
/* below leave + 8 they warn you (news, a toast and the to-do list); they can only go once they've warned you two weeks ago and are still below leave */
function ownerWarn(o,T,m){G.ownWarn=G.ownWarn||{};const w=G.ownWarn[o.name];
  if(m>=T.leave+12){if(w!=null)delete G.ownWarn[o.name];return false;}
  if(m<T.leave+8&&w==null){G.ownWarn[o.name]=nowAbs();const hs=o.hs.map(h=>h.name).join(' and ');
    news(`Warning: ${o.name} is unhappy and will move ${hs} to another stable within a few weeks unless things improve. Race ${o.hs.length>1?'them':'it'}, win, or keep ${o.hs.length>1?'them':'it'} busy.`);
    (G.toasts||(G.toasts=[])).push(`${o.name} is unhappy and may move ${hs} away. See Owners.`);return true;}
  return m<T.leave&&(w==null||nowAbs()-w<2);}
/* when they go: a horse you own half or more of stays, and their share goes to new partners; otherwise you're paid for your share */
function ownerLeaves(o){const gone=[],kept=[];let paid=0;if(G.ownWarn)delete G.ownWarn[o.name];
  for(const h of o.hs){const sh=h.share||0;
    if(sh>=.5){h.owner=`${h.name} Partners`;mood(h.owner,0);kept.push(h.name);stableChange({k:'kept',name:h.name,silks:h.silks,owner:o.name,sh});continue;}
    if(sh>0){const v=Math.round(valueOf(h)*sh*.9);hbook(h,`Sold your ${Math.round(sh*100)}% of ${h.name} to ${o.name}`,v);paid+=v;}
    farewell(h,'moved');G.horses=G.horses.filter(x=>x!==h);G.noms=G.noms.filter(n=>n.hid!==h.id||G.done[n.rid]);gone.push(h.name);
      stableChange({k:'gone',name:h.name,silks:h.silks,owner:o.name,sh,paid:sh>0?Math.round(valueOf(h)*sh*.9):0});}
  if(gone.length)news(`${o.name} has moved ${gone.join(' and ')} to another stable${paid?`, paying you ${moneyK(paid)} for your share`:''}.`);
  if(kept.length)news(`${o.name} sells out of ${kept.join(' and ')}. You own the most, so ${kept.length>1?'they stay':'it stays'} with you and new partners take their share.`);
  }   // no toast: the Stable change alert (ui30) shows it when the week ends
