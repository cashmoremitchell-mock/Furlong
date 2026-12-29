/* ================= Career 39: rival horses race like real horses (December 2026) =================
   The week's stakes races are run behind the scenes in every state, and a rival star could be picked for any of them two
   weeks after its last run: they raced all year round, about 26 times a season (a 4yo with 65 starts). Now each star
   races in preparations of three to six runs two to four weeks apart, then spells for six to twelve weeks, with at
   most eleven starts a season (five for a two-year-old). Older saves have their stars' records scaled back to fit. */
const ELITE_STARTS={2:3,3:9,4:17,5:25,6:32,7:38,8:42};   // a typical career's starts by the end of each age
const eliteSeasonMax=h=>h.age<=2?5:11;
function eliteResting(h){const now=nowAbs();
  if(h.eSpell&&now<h.eSpell)return true;
  if(h.lastRun!=null&&now-h.lastRun<(h.eGap||2))return true;
  const S=h.eSeas;return !!(S&&S.s===G.season&&S.n>=eliteSeasonMax(h));}
function eliteRan(h){h.eGap=ri(2,4);h.ePrep=(h.ePrep||0)+1;if(!h.ePrepLen)h.ePrepLen=h.age<=2?ri(2,3):ri(3,6);
  const S=h.eSeas&&h.eSeas.s===G.season?h.eSeas:(h.eSeas={s:G.season,n:0});S.n++;
  if(h.ePrep>=h.ePrepLen){h.eSpell=eliteBackFor(h);h.ePrep=0;h.ePrepLen=h.age<=2?ri(2,3):ri(4,6);}}
function eliteBackFor(h){return nowAbs()+ri(6,12);}   // spells are staggered, so there are always stars somewhere in work
function eliteTooGood(h,r){   // a top star resumes in a lesser race, but mid-campaign it waits for the big ones
  if(!h.ePrep)return false;const rt=h.rt||0;return (r.cls==='L'&&rt>=110)||(r.cls==='G3'&&rt>=116);}
const eliteStartsFor=age=>age<=2?0:Math.round((ELITE_STARTS[Math.min(8,age)]||40)*(.7+rnd()*.5));
const rivalStarts=age=>age<=2?ri(1,4):age===3?ri(3,11):age===4?ri(6,18):age===5?ri(9,26):ri(12,34);   // a field horse's starts to date
function eliteCycleInit(h){h.ePrep=ri(0,3);h.ePrepLen=h.age<=2?ri(2,3):ri(3,6);h.eGap=ri(2,4);if(chance(.3))h.eSpell=nowAbs()+ri(1,10);}
function recTrim(h){   // scale an inflated record back to a believable number of starts for its age
  const cap=ELITE_STARTS[Math.min(8,Math.max(2,h.age||4))]||40,s=(h.rec&&h.rec.s)||0;if(s<=cap*1.3)return false;
  const ns=Math.max(1,Math.round(cap*(.8+rnd()*.4))),f=ns/s;
  const sc=o=>{if(!o||!o.s)return;const S=Math.max(1,Math.round(o.s*f));let w=Math.round((o.w||0)*f);if(o.w>0&&w===0)w=1;w=Math.min(w,S);
    const p=Math.min(Math.round((o.p||0)*f),S-w),t=Math.min(Math.round((o.t||0)*f),S-w-p);o.s=S;o.w=w;o.p=p;o.t=t;};
  sc(h.rec);for(const k of ['recD','recT','recG','recU','recC'])if(h[k])for(const kk of Object.keys(h[k]))sc(h[k][kk]);
  if(h.wins){for(const k of Object.keys(h.wins)){const v=h.wins[k];if(v>0)h.wins[k]=Math.max(1,Math.round(v*f));}
    const cw=Object.values(h.wins).reduce((a,b)=>a+(b||0),0);if(cw>h.rec.w){h.rec.w=cw;h.rec.s=Math.max(h.rec.s,cw+h.rec.p+h.rec.t);}}
  h.earn=Math.round((h.earn||0)*Math.max(f,.35));if(h.hist&&h.hist.length>ns)h.hist=h.hist.slice(0,ns);return true;}
function elite39Load(){G.flags=G.flags||{};if(G.flags.elite39)return false;G.flags.elite39=1;let n=0;
  for(const h of [...(G.elite||[]),...(G.intl||[])]){if(recTrim(h))n++;if(h.elite&&h.ePrepLen==null)eliteCycleInit(h);}
  if(n)news(`Rival horses' records have been corrected: ${n} star${n>1?'s were':' was'} shown with far more starts than a horse of that age could have had.`);
  return true;}
