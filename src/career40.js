/* ================= CAREER 40: stars from abroad race like real ones; a horse you buy leaves the stars list ================= */
// The international stars were picked for any big race anywhere once they'd had a fortnight off: up to 19 runs a year across
// ten countries, a sprinter from 1000m to 1600m. Now each runs at most six times in any twelve months, in short preparations
// with spells between, mostly at home (Europe counts as one patch), travelling at most twice a year (Group 1s only, eight
// weeks apart), and only at trips that suit. A star you buy comes off the list, so the game no longer races a copy of it abroad in your name.
const INTL_YEAR_MAX=6,INTL_AWAY_MAX=2,INTL_EU=new Set(['UK','IRE','FR','GER']);
const intlRgOf=r=>r&&r.overseas?String(r.st).slice(3):'AU';
const intlZone=rg=>INTL_EU.has(rg)?'EU':rg;   // Britain, Ireland, France and Germany are one patch for a European star
function intlYear(h){const now=nowAbs();h.iR=(h.iR||[]).filter(x=>now-x[0]<52);return h.iR;}   // [week, away] for the last twelve months
function intlTripOK(h,r){const bd=h.bestDist||1600,d=r.d;if(d>=2800)return bd>=d-900;return Math.abs(bd-d)<=(d>=2200?400:300);}
function intlResting(h,r,relax){
  if(h.trainer==='me')return true;const now=nowAbs();if(h.iSpell&&now<h.iSpell)return true;if(h.lastRun!=null&&now-h.lastRun<(h.iGap||3))return true;
  const Y=intlYear(h);if(Y.length>=INTL_YEAR_MAX)return true;
  if(r&&!relax&&intlZone(intlRgOf(r))!==intlZone(h.flag)){const aw=Y.filter(x=>x[1]);if((r.cls||'G1')!=='G1'||(r.prize||0)<1.5e6||aw.length>=INTL_AWAY_MAX)return true;if(aw.length&&now-aw[aw.length-1][0]<8)return true;}
  return false;}
function intlRan(h,r){const now=nowAbs(),Y=intlYear(h);Y.push([now,r&&intlZone(intlRgOf(r))!==intlZone(h.flag)?1:0]);h.lastRun=now;h.iGap=ri(3,6);
  h.iPrep=(h.iPrep||0)+1;if(!h.iPrepLen)h.iPrepLen=ri(2,4);if(h.iPrep>=h.iPrepLen){h.iSpell=now+ri(8,14);h.iPrep=0;h.iPrepLen=ri(2,4);}}
function intlOut(h){   // a horse joining your stable stops being one of the world's stars
  if(!h)return false;const was=(G.intl||[]).some(x=>x===h||x.id===h.id);if(was)G.intl=G.intl.filter(x=>x!==h&&x.id!==h.id);const flagged=!!h.intl;h.intl=false;return was||flagged;}
const TEMP_INTL=new Set();
function tempIntlName(rg){if(TEMP_INTL.size>4000)TEMP_INTL.clear();const n=intlName(rg,TEMP_INTL);TEMP_INTL.add(n);return n;}   // horses trained abroad get names from their own country
function intl40Load(){G.flags=G.flags||{};if(G.flags.intl40||!G.intl)return false;G.flags.intl40=1;
  const mine=G.horses.filter(h=>h.trainer==='me'),fixed=[];
  for(const h of mine){const star=G.intl.find(x=>x.id===h.id||x.name===h.name);if(star){const used=new Set([...G.horses,...(G.elite||[]),...G.intl].map(x=>x.name));
      G.intl=G.intl.filter(x=>x!==star);G.intl.push(makeStar(star.cat||'mile',star.flag||'UK',clamp(Math.round(star.rt||120),116,126),ri(3,4),used));fixed.push(h.name);}
    if(h.intl)h.intl=false;}
  for(const h of G.intl){if(chance(.3))h.iSpell=nowAbs()+ri(1,9);}
  if(fixed.length)news(`${fixed.join(' and ')} ${fixed.length>1?'are':'is'} off the list of international stars, so the game no longer races a copy abroad in your name.`);
  news('The stars from abroad now race in proper campaigns: a handful of runs a season, mostly at home, and only at trips that suit.');
  return true;}
