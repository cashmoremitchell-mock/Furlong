/* ================= Career 30: campaigns that zig-zag between states, or run lead-ups off the target's coast, get one re-plan ================= */
/* a campaign zig-zags if its runs still to come touch more than two states, or go back to a state they left */
function campZigzag(h){const c=h.campaign;if(!c)return false;const sts=[h.loc,...c.steps.slice(c.i).map(s=>s.st)].filter(s=>!regionOf(s));
  const seen=new Set();let prev=null;for(const s of sts){if(s!==prev){if(seen.has(s))return true;seen.add(s);prev=s;}}return seen.size>2;}
const campOffCoast=h=>{const c=h.campaign;if(!c)return false;const g=c.steps[c.steps.length-1];return c.steps.slice(c.i,-1).some(s=>!campStateOK(h,s,g));};
function campFix30(){if((G.flags=G.flags||{}).camp31)return false;G.flags.camp31=true;let n=0;
  for(const h of G.horses||[]){const c=h.campaign;if(h.trainer!=='me'||!c||!(campZigzag(h)||campOffCoast(h)))continue;
    const g=c.steps[c.steps.length-1],ga=absWeek(g.season,g.wk),cur=c.steps[c.i];if(!cur||ga-nowAbs()<4)continue;
    if(G.noms.some(m=>m.hid===h.id))continue;   // already entered this week: leave it
    const goal=cardAt(ga).find(r=>r.id===g.rid);if(!goal)continue;
    try{const steps=planCampaign(h,ga,goal);h.campaign=null;startCampaign(h,steps);n++;}catch(e){console.warn('campFix30',e);}}
  if(n)news(`The assistant re-planned ${n} campaign${n>1?'s':''} so ${n>1?'they stay':'it stays'} where the horse is, then the big race's state, on the same coast.`);
  return n>0;}
