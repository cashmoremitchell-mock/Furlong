/* ================= UI 23: the review after skipping ahead: the weeks, the results and the money in and out ================= */
const MONEY_KIND=[   // the ledger's lines, grouped the way a trainer reads them
  [/: \d+(st|nd|rd|th) in /,'Prize money (your share)','in'],[/^Stud fees/,'Stud fees','in'],[/owners' training fees|Training fee margin/,'Owners\u2019 training fees','in'],[/Season goal|goal bonus|Goal bonus|bonus/i,'Bonuses','in'],
  [/: sold |Sold /,'Horse sales','in'],[/: (in work|spelling|breaking|pre-training|beach|swim|settling work|barrier practice|barrier trial|jump-out|gallop)/,'Horses in work and spelling','out'],[/travel|transport|flight|quarantine|stabling in/i,'Travel','out'],
  [/nomination|acceptance|entry/i,'Entries and nominations','out'],[/Stable foreman|Track rider|\bVet\b|Bloodstock agent|Travelling foreman|Stable jockey|Staff|wages/i,'Staff','out'],
  [/Upkeep|overheads|Hall of Fame paddock|Satellite stable rent|agistment/i,'Stable running costs','out'],[/jockey|riding fee/i,'Jockeys','out'],[/Bought|Broodmare:|Service fee|Built/,'Purchases','out']];
function moneyKind(label,amt){for(const [re,k] of MONEY_KIND)if(re.test(label))return k;return amt>=0?'Other income':'Other costs';}
function skipReview(rev){
  const runs=[];for(const h of myHorses())for(const x of h.hist||[]){const a=absWeek(x.s,x.w);if(a>=rev.a0&&a<rev.a1)runs.push({h,x});}
  const wins=runs.filter(r=>r.x.pos===1).sort((a,b)=>(b.x.prize||0)-(a.x.prize||0)),places=runs.filter(r=>r.x.pos>1&&r.x.pos<=3).length,prize=runs.reduce((a,r)=>a+(r.x.prize||0),0);
  const inn=rev.items.filter(x=>x[1]>0).reduce((a,x)=>a+x[1],0),out=rev.items.filter(x=>x[1]<0).reduce((a,x)=>a-x[1],0);
  const by={};for(const [l,amt] of rev.items){const k=moneyKind(l,amt);by[k]=(by[k]||0)+amt;}
  const rowsIn=Object.entries(by).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]),rowsOut=Object.entries(by).filter(([,v])=>v<0).sort((a,b)=>a[1]-b[1]);
  const ww=n=>`${n} week${n===1?'':'s'}`,wk=o=>`week ${o.w}${o.s!==rev.from.s||o.s!==rev.to.s?`, ${o.s}/${String(o.s+1).slice(2)}`:''}`;
  openSheet(`${sheetHead(`${ww(rev.n)} skipped`)}<p class="note" style="margin-top:0">From ${wk(rev.from)} to ${wk(rev.to)}.${rev.why?` Stopped because ${esc(rev.why)}.`:''}</p>
  <div class="kpis"><div>${wins.length}-${runs.length}<small>Wins-starts</small></div><div>${places}<small>Placings</small></div><div>${moneyK(prize)}<small>Prize money won</small></div></div>
  ${wins.length?`<p class="note" style="margin:8px 0 4px"><b>Winners</b></p><div class="list">${wins.slice(0,8).map(({h,x})=>`<div class="li"><div><div class="t">${chip(h.silks)} ${esc(h.name)}</div><div class="s">${esc(x.nm)} · ${esc(x.tr)} · week ${x.w}</div></div><b class="gold">${moneyK(x.prize||0)}</b></div>`).join('')}${wins.length>8?`<div class="note">and ${wins.length-8} more</div>`:''}</div>`:''}
  <p class="note" style="margin:12px 0 4px"><b>Money</b></p>
  <div class="kpis"><div class="good">${moneyK(inn)}<small>In</small></div><div class="bad">${moneyK(out)}<small>Out</small></div><div>${inn-out>=0?'+':''}${moneyK(inn-out)}<small>Net</small></div></div>
  <div class="scroll" style="margin-top:8px"><table><tbody>
    ${rowsIn.map(([k,v])=>`<tr><td>${esc(k)}</td><td class="n good">+${moneyK(v)}</td></tr>`).join('')}
    ${rowsOut.map(([k,v])=>`<tr><td>${esc(k)}</td><td class="n bad">${moneyK(v)}</td></tr>`).join('')}
  </tbody></table></div>
  <p class="note" style="margin-top:8px">Bank: ${moneyK(rev.bank0)} → <b>${moneyK(rev.bank1)}</b>. Every line is in Finance.</p>
  <div class="row" style="margin-top:8px"><button class="btn pri" data-act="close">Done</button></div>`);
}
