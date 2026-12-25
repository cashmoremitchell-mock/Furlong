/* ---------- breaks & race load, spell patterns, track bias, championships, consignments, owner wishes, awards night ---------- */
function loadCard(h){const L=loadOf(h),w=loadWord(L);
  return `<div class="ldc"><div class="row" style="justify-content:space-between"><span class="lbl">Race load</span><b class="ldw ${L>=85?'bad':L>=60?'warn':''}">${L} · ${w}</b></div>
  <div class="ldbar" role="img" aria-label="Race load ${L}: ${w}"><i style="width:${Math.min(100,L/1.2)}%"></i><s style="left:${35/1.2}%"></s><s style="left:${60/1.2}%"></s><s style="left:${85/1.2}%"></s></div>
  <div class="ldk"><span>Fresh</span><span>In work</span><span>Heavy</span><span>Over the top</span></div>
  <p class="note" style="margin:6px 0 0">${esc(loadAdvice(h))}</p></div>`;}
function breakCard(h){const b=h.brk;if(!b)return '';const B=BRK[b.kind],done=b.total-b.left;
  return `<div class="card brk"><div class="row" style="justify-content:space-between"><b style="font-size:18px">${B.nm}</b><span class="mute">week ${Math.min(b.total,done+1)} of ${b.total}${h.age<2?' · until it turns two':''}</span></div>
  <div class="bar" style="margin:8px 0"><i style="width:${Math.round(done/b.total*100)}%"></i></div>
  <p class="note" style="margin:0">${b.kind==='letup'?'A short break in the paddock: sheds race load and keeps most of its fitness. No x in its form.':b.kind==='farm'?'Spelling at the pre-training farm with light work: comes back half fit. An x goes in its form.':'In the paddock: fitness drops right away, race load clears and niggles heal. An x goes in its form and its next run is first-up.'}</p>
  <div class="row" style="margin-top:8px">${b.kind!=='letup'?`<button class="btn sm" data-act="brkExt" data-id="${h.id}">Add 2 weeks</button>`:''}${canCutBreak(h)?`<button class="btn sm" data-act="brkCut" data-id="${h.id}">${b.kind==='letup'?'Back in work now':'Changed my mind: back in work'}</button>`:''}</div></div>`;}
function breakOpts(h){
  return Object.entries(BRK).map(([k,B])=>{const T=CONFIG.training[k];
    return `<div class="opt bopt"><b>${B.nm}</b><span>${esc(T.note)}</span><div class="row" style="margin-top:6px">${B.weeks.map(n=>`<button class="btn sm" data-act="brk" data-id="${h.id}" data-k="${k}" data-v="${n}">${n} week${n>1?'s':''}</button>`).join('')}</div></div>`;}).join('');}
function prepHtml(h){
  const rows=prepRec(h),read=prepRead(h),nx=prepNext(h);
  return `<div class="preps"><div class="row" style="justify-content:space-between"><span class="lbl">Spell patterns</span><span class="mute">Next run: <b>${nx===1?'first-up':ordN(nx-1)+'-up'}</b></span></div>
  <div class="pgrid">${rows.map(({k,r})=>{const wp=r.s?Math.round(r.w/r.s*100):null;return `<div class="${k===nx?'nx':''}"><span>${k===4?'4th up+':ordN(k-1)+' up'}</span><b>${r.s?`${r.s}: ${r.w}-${r.p}-${r.t}`:'—'}</b><small>${wp!=null?`win ${wp}%`:'no runs'}</small></div>`;}).join('')}</div>
  <p class="note" style="margin:6px 0 0">${read?esc(read)+'.':h.rec.s<3?'Needs a few more runs before a pattern shows.':'No clear pattern yet.'}</p></div>`;}
function trackLine(r,cur){if(r.overseas)return '';const b=biasOf(r);return `Rail ${railOf(r)}${cur?` · ${BIAS[b].nm}`:''}`;}
function trackRow(h,r,e){
  const st=e.tac&&e.tac!=='auto'?e.tac:e.nat,fit=biasFits(r,st,e.b),b=biasOf(r);
  const lf=r.overseas&&!VENUES[venueKey(r)]?null:layoutFit(r,st,e.b,r.field);
  return `<div><dt>Track</dt><dd>Rail ${railOf(r)} · ${esc(BIAS[b].nm)}${fit?` <span class="ft ${fit}">${fit==='y'?'✓ suits':fit==='m'?'~ neutral for':'✗ against'} ${b==='inside'||b==='outside'?`barrier ${e.b}`:`its ${ZL[st].toLowerCase()} spot`}</span>`:''}</dd></div>
  ${lf?`<div><dt>Course</dt><dd>${esc(layoutNote(r))}${lf!=='m'?` <span class="ft ${lf}">${lf==='y'?'✓ suits':'✗ against'} its ${ZL[st].toLowerCase()} spot from barrier ${e.b}</span>`:''}</dd></div>`:''}`;}
function prepRow(h){const nx=prepNext(h),r=prepRec(h)[nx-1].r,L=loadOf(h);
  return `<div><dt>Prep</dt><dd>${nx===1?'First-up':ordN(nx-1)+'-up'}${r.s?` (${r.s}: ${r.w}-${r.p}-${r.t})`:''} · load ${L} ${loadWord(L).toLowerCase()}${daysSince(h)<=7&&h.lastRun!=null?' · backing up':''}</dd></div>`;}
/* championships */
function qualBadges(h){const out=[];for(const [k,S] of Object.entries(CONFIG.champs)){const q=((G.qual||{})[k]||{})[h.id];if(q&&q.s>=G.season)out.push(`Qualified for ${S.final}${q.s>G.season?' next season':''} (via the ${esc(q.via)})`);}return out;}
function champsHtml(){
  const mine=myHorses();return Object.entries(CONFIG.champs).map(([k,S])=>{const f=CONFIG.features.find(x=>x.nm===S.final),q=mine.filter(h=>qualified(h,k,G.season));
    const left=CONFIG.features.filter(x=>(S.qual.includes(x.nm)||S.wild===x.nm)&&x.wk>=G.week&&x.wk<f.wk);
    return `<div class="li"><div><div class="t">${esc(S.final)} <small class="mute">wk ${f.wk} · ${esc(f.tr)} · ${f.d}m · ${moneyK(f.p)}</small></div><div class="s">${q.length?`<span class="good">Qualified: ${q.map(h=>esc(h.name)).join(', ')}</span>`:'None of yours qualified yet'}${left.length&&f.wk>=G.week?` · ${left.length} qualifier${left.length>1?'s':''} left: ${left.slice(0,3).map(x=>`${esc(x.nm.replace('Country Championships ',''))} (wk ${x.wk})`).join(', ')}${left.length>3?'…':''}`:''}</div></div></div>`;}).join('');}
/* consignments */
function consignHtml(h){
  if(h.consign){const s=CONFIG.sales.find(x=>x.id===h.consign.sale);return `<section class="prof"><span class="lbl">Yearling sales</span><p class="note" style="margin:6px 0 0">Catalogued for the <b>${esc(s.nm)}</b> in week ${s.wk}${h.consign.reserve?`, reserve ${moneyK(h.consign.reserve)}`:', no reserve'}${h.consign.keep?`, keeping ${Math.round(h.consign.keep*100)}%`:''}.</p><button class="btn sm" data-act="unconsign" data-id="${h.id}" style="margin-top:6px">Withdraw</button></section>`;}
  if(!canConsign(h)||!consignSales(h).length)return '';
  const s=consignSales(h)[0],v=yearlingValue(h,s);
  return `<section class="prof"><span class="lbl">Yearling sales</span><p class="note" style="margin:6px 0">Bred by you: sell at a yearling sale, or keep it to race. Pedigree and type value it at about <b>${moneyK(Math.round(v*.75/1000)*1000)}–${moneyK(Math.round(v*1.35/1000)*1000)}</b> at the ${esc(s.nm)}.</p><button class="btn sm" data-act="consignSheet" data-id="${h.id}">Offer at a sale</button></section>`;}
function consignSheet(id){const h=hById(id);if(!h)return;UI.cs=UI.cs||{};const sales=consignSales(h),c=UI.cs[id]||(UI.cs[id]={sale:sales[0].id,res:.8,keep:0});
  const s=CONFIG.sales.find(x=>x.id===c.sale)||sales[0],v=yearlingValue(h,s),reserve=c.res?Math.round(v*c.res/1000)*1000:0;
  openSheet(`${sheetHead('Offer '+esc(h.name))}<p class="note" style="margin-top:0">Valued at about ${moneyK(Math.round(v*.75/1000)*1000)}–${moneyK(Math.round(v*1.35/1000)*1000)} at this sale. On the day it sells to the highest bidder if the bidding reaches your reserve, less 7% in commission and fees. If not, it's passed in and comes home.</p>
  <div class="lbl">Sale</div><div class="seg">${sales.map(x=>`<button aria-pressed="${x.id===s.id}" data-act="csSet" data-id="${id}" data-k="sale" data-v="${x.id}">${esc(x.nm.replace(' Yearling Sale',''))} · wk ${x.wk}</button>`).join('')}</div>
  <div class="lbl" style="margin-top:10px">Reserve</div><div class="seg">${[[0,'No reserve'],[.6,'Low'],[.8,'Fair'],[1,'Full value']].map(([k,l])=>`<button aria-pressed="${c.res===k}" data-act="csSet" data-id="${id}" data-k="res" data-v="${k}">${l}${k?` ${moneyK(Math.round(v*k/1000)*1000)}`:''}</button>`).join('')}</div>
  <div class="lbl" style="margin-top:10px">Keep a share</div><div class="seg">${[[0,'Sell it all'],[.25,'Keep 25%'],[.5,'Keep 50%']].map(([k,l])=>`<button aria-pressed="${c.keep===k}" data-act="csSet" data-id="${id}" data-k="keep" data-v="${k}">${l}</button>`).join('')}</div>
  <p class="note">${c.keep?`The buyers own the rest and it stays in your stable for you to train.`:'It leaves your stable once sold.'}</p>
  <div class="row" style="margin-top:10px"><button class="btn pri" data-act="consignGo" data-id="${id}" data-r="${reserve}">Catalogue it for week ${s.wk}</button></div>`);}
/* owner wishes */
function wishOf(h){for(const [name,w] of Object.entries(G.wishes||{}))if(w.k&&WISH[w.k]&&!w.done&&w.hid===h.id)return {name,w};return null;}
function wishLine(name){const w=(G.wishes||{})[name];if(!w)return '';
  if(w.k&&!WISH[w.k])return '';
  if(w.k&&!w.done){const left=w.by-nowAbs();return `<div class="wish"><b>Wish:</b> ${esc(wishText(w))} <span class="${left<=3?'bad':'mute'}">· ${left} week${left===1?'':'s'} left</span>${w.k==='double'?` · ${w.n} of 2 so far`:''}${w.k==='prize'?` · ${moneyK(w.won||0)} so far`:''}</div>`;}
  if(w.met)return `<div class="wish good">Wish met. They'll have another before long.</div>`;return '';}
/* awards night */
function awardsBody(a){const S=a.stable||{};const aw=[];
  aw.push(['Champion trainer, national',`${esc(a.champ)}${a.champW?` (${a.champW} wins)`:''}`,a.natPos===1]);
  if(a.homeChamp)aw.push([`Champion trainer, ${G.home}`,`${esc(a.homeChamp)} (${a.homeChampW} wins)`,a.homePos===1]);
  if(a.hoty)aw.push(['Horse of the Year',esc(a.hoty.name)+(a.hoty.mine?' (yours)':''),a.hoty.mine]);
  if(S.hoty)aw.push(['Stable horse of the year',`${esc(S.hoty.name)}: ${S.hoty.w} win${S.hoty.w===1?'':'s'} from ${S.hoty.s}, ${moneyK(S.hoty.prize)}`,true]);
  if(S.best)aw.push(['Win of the season',`${esc(S.best.name)} in the ${esc(S.best.nm)} (${moneyK(S.best.prize)})`,true]);
  if(S.cup)aw.push(['Cup of the season',`${esc(S.cup.name)}, ${esc(S.cup.nm)}`,true]);
  if(S.imp)aw.push(['Most improved',`${esc(S.imp.name)}: rated ${S.imp.from} → ${S.imp.to}`,true]);
  if(a.sg)aw.push(['Season goals',`${a.sg.done} of ${a.sg.of} met`,a.sg.done>0]);
  if(a.rv)aw.push(['Rivalry of the season',`${esc(a.rv.name)}: ${a.rv.bw}-${a.rv.bl} in the big races`,a.rv.bw>=a.rv.bl]);
  if(S.ooty)aw.push(['Owner of the Year',`${esc(S.ooty.name)}: ${S.ooty.w} win${S.ooty.w===1?'':'s'}, ${moneyK(S.ooty.prize)}`,true]);
  if(S.jock)aw.push(['Stable jockey of the year',`${esc(S.jock.name)}: ${S.jock.w} win${S.jock.w===1?'':'s'} from ${S.jock.s} rides`,true]);
  return `<div class="aw">${aw.map(([t,v,m])=>`<div class="awi${m?' me':''}"><span>${t}</span><b>${v}</b></div>`).join('')}</div>
  ${S.happy||S.trophies?`<p class="note">${S.trophies?`${S.trophies} troph${S.trophies===1?'y':'ies'} for the cabinet. `:''}${S.happy?`${S.happy} delighted owner${S.happy===1?'':'s'}.`:''}${a.rep?` Reputation +${a.rep} from the awards.`:''}</p>`:''}`;}
/* horses owners want to send you */
function offerCard(o){const h=o.h,cl=est(h,'tal'),s=sireOf(h),left=o.until-nowAbs(),room=hasRoom();
  return `<div class="li offer"><div><div class="t click" data-act="offerView" data-v="${o.id}" style="cursor:pointer">${esc(h.name)} <small class="mute">from ${esc(o.name)}</small></div>
  <div class="s">${h.age}yo ${SEXN[h.sex]} by ${esc(s.name)} · ${h.rt?`rated ${h.rt}, ${h.rec.w} win${h.rec.w===1?'':'s'} from ${h.rec.s}`:h.rec.s?`maiden, ${h.rec.s} start${h.rec.s>1?'s':''}`:'unraced'}${cl.kn>=.1?` · about ${esc(gradeOf(cl.v))} standard`:''}</div>
  <div class="s">${FAMOUS[o.name]?`${esc(o.name)} wants 20% off your training fees. Hold out for full fees and the horse may go elsewhere.`:'The owner pays its fees; you earn the trainer\'s 10% of its prize money.'} ${left<=0?'Answer this week':`Answer within ${left+1} weeks`}${room?'':' · <span class="bad">your stable is full</span>'}.</div></div>
  <div class="row"><button class="btn sm" data-act="offerView" data-v="${o.id}">View profile</button><button class="btn sm pri" data-act="offerYes" data-v="${o.id}" ${room?'':'disabled'}>${FAMOUS[o.name]?'Accept at 20% off':'Accept'}</button>${FAMOUS[o.name]?`<button class="btn sm" data-act="offerFull" data-v="${o.id}" ${room?'':'disabled'}>Hold out for full fees</button>`:''}<button class="btn sm" data-act="offerNo" data-v="${o.id}">Decline</button></div></div>`;}
function offersHtml(){const os=G.offers||[];return os.length?`<section class="sec"><h2>Horses offered to you</h2><div class="list">${os.map(offerCard).join('')}</div></section>`:'';}
function offerSetting(){return `<div class="card" style="margin-bottom:10px"><b>New horses from owners</b><p class="note" style="margin:4px 0 8px">Happy owners, and people who like your results, offer you horses to train. You can accept or decline each one.</p>
  <div class="seg"><button aria-pressed="${!G.ownerOffers||G.ownerOffers==='ask'}" data-act="ownerOffers" data-v="ask">Ask me each time</button><button aria-pressed="${G.ownerOffers==='auto'}" data-act="ownerOffers" data-v="auto">Let the assistant decide</button><button aria-pressed="${G.ownerOffers==='off'}" data-act="ownerOffers" data-v="off">Don't offer me any</button></div>${autoOfferSettingHtml()}</div>`;}
/* an offered horse's profile: look before you accept */
function offerView(){
  const o=(G.offers||[]).find(x=>x.id===UI.oid);if(!o){UI.view=null;return stableHtml();}
  const h=o.h,left=o.until-nowAbs(),room=hasRoom();
  const why=o.why==='new'?'would like you to train it':o.why==='wish'?'wants to send it after you met their wish':'is delighted with your results and wants to send it';
  const acts=`<div class="row"><button class="btn pri" data-act="offerYes" data-v="${o.id}" ${room?'':'disabled'}>Accept ${esc(h.name)}</button><button class="btn" data-act="offerNo" data-v="${o.id}">Decline</button></div>${room?'':'<p class="note bad" style="margin:6px 0 0">Your stable is full: sell or retire a horse to make room.</p>'}`;
  return prospectHtml(h,{back:'‹ Stable',tag:'<span class="pill y">Offered to you</span>',banner:`${esc(o.name)} ${why}. ${left<=0?'Answer this week':`Answer within ${left+1} weeks`}.`,
    extra:[['Owner',o.name]],note:"The owner pays its training fees and costs; you earn the trainer's 10% of its prize money.",acts});
}
/* the profile of a horse you don't have yet: an owner's offer or a tried horse on the market */
function prospectHtml(h,{back,backTab='',tag,banner,extra=[],note='',acts=''}){
  const cl=statOf(h,STATS[0]),po=statOf(h,STATS[1]),es=statOf(h,STATS[2]),sire=sireOf(h);
  const grade=cl.unknown?'?':(GSHORT[gradeOf(cl.e.v)]||'')+(cl.sure?'':'?');
  const stars=po.unknown?'?':'★'.repeat(clamp(Math.round(po.mid/20),1,5))+'☆'.repeat(5-clamp(Math.round(po.mid/20),1,5));
  const chips=[['Trip',tripRange(h)],['Going',goingWord(h)],['Sits',es.unknown?'Unknown':SITS[styleWord(es.e.v)]],['Sire',sire.name],['Dam',h.dam||'—'],...extra];
  return `<section class="prof">
  <div class="row" style="justify-content:space-between;margin-bottom:10px"><button class="btn sm ghost" data-act="back"${backTab?` data-v="${backTab}"`:''}>${back}</button>${tag}</div>
  <div class="ph">${silksSvg(h.silks,64)}<div style="flex:1;min-width:0"><h1>${esc(h.name)}</h1><div class="sub">${h.age}yo ${SEXN[h.sex]} · ${typeOf(h)} · <span class="grade">${grade}</span> · ${h.rt?'Rated '+h.rt:h.rec.s?'Maiden':'Unraced'}</div></div></div>
  ${portraitHtml(h)}
  ${banner?`<div class="banner"><i></i>${banner}</div>`:''}
  <div class="chips">${chips.map(([k,v])=>`<span><em>${k}</em> ${esc(v)}</span>`).join('')}</div>
  <div class="cbars">${[['Fit',Math.round(h.cond)],['Fresh',Math.round(100*(1-h.fatigue))]].map(([k,v])=>`<div><div class="cbh"><span>${k}</span><b>${v}</b></div><div class="cbar"><i style="width:${v}%" class="${v<40?'lo':''}"></i></div></div>`).join('')}</div>
  ${note?`<p class="note" style="margin:8px 0 10px">${note}</p>`:''}${acts}
  </section>
  <section class="band2"><div class="row"><span class="lbl">Form</span><b class="formstr">${esc(h.form||'—')}</b></div>${recGrid(h)}${h.rec.s?prepHtml(h):''}</section>
  <section class="prof"><div class="row" style="justify-content:space-between"><span class="lbl">Ability</span><span class="pot">Potential <b>${stars}</b>${po.sure||po.unknown?'':' <small>(rough)</small>'}</span></div>
  <p class="profile" style="margin-top:8px">${esc(profileLine(h))}</p>
  <div class="ars">${abilityRows(h,['Class','Stamina','Finishing kick','Early speed'])}</div>
  <div class="lbl" style="margin-top:16px">Traits</div><div class="ars">${abilityRows(h,['Wet tracks','Temperament','Travel','Soundness'])}</div>
  <p class="note">Out of 99. This is a first look from its ${h.rec.s?'race replays and form':'breeding and paces'}: the ranges narrow once it's in work with you.</p></section>
  <section class="prof">${patternCard(h)}</section>
  ${acts?`<section class="prof">${acts}</section>`:''}`;
}
/* progress: how far a horse has gone past (or fallen short of) what was expected */
function progressHtml(h){
  if(h.age<2||h.status==='foal'||h.status==='breaking')return '';
  const L=h.lift||0,src=h.liftSrc||{},r=Math.round(L);
  const head=r>=1?`<span class="pill g">+${r} on expectations</span>`:r<=-1?`<span class="pill r">−${-r} on expectations</span>`:'<span class="pill">Running to expectations</span>';
  const trend=h.injury?'On hold while it recovers':h.status==='spelling'?'Spelling':h.thr==='up'?'Thriving in its work':h.thr==='flat'?'Gone flat: it is over the top':'Holding steady';
  const f=v=>v==null||Math.abs(v)<.05?'—':(v>0?'+':'−')+Math.abs(v).toFixed(1);
  const cells=Object.entries(LIFT_SRC).filter(([k])=>k!=='geld'||src.geld).map(([k,l])=>[l,src[k]]);
  return `<section class="prof"><div class="row" style="justify-content:space-between"><span class="lbl">Progress</span>${head}</div>
  <div class="recs">${cells.map(([l,v])=>`<div><span>${l}</span><b style="color:${v>=.05?'#7ee2a8':v<=-.05?'#ff9aa8':'inherit'}">${f(v)}</b></div>`).join('')}</div>
  <dl class="patl" style="margin-top:6px"><div><dt>Now</dt><dd>${esc(trend)}${h.confi>.15?` · ${h.confi>.5?'brimming with':'growing in'} confidence`:''}</dd></div><div><dt>Upside</dt><dd>${esc(liftRoom(h))}</dd></div>${trainGains(h)?`<div><dt>Training</dt><dd>${trainGains(h)}</dd></div>`:''}</dl>
  <p class="note">A horse can improve past what was expected of it, a young one most. Keep it fit and fresh in steady work, race it where it can win or place in its own grade, and give it a proper spell after a prep. Racing it while it's over the top sets it back.</p></section>`;
}
/* slot races: a reminder on the stable page, the full screen in More */
function raceSlotsHtml(){
  const due=slotFeatures().filter(f=>{const s=(G.slots||{})[`${G.season}|${f.nm}`];return s&&!s.lease&&G.week<=f.wk&&f.wk-G.week<=3;});
  return due.length?`<div class="banner" style="margin-top:10px"><i></i>${due.map(f=>`Your slot in ${esc(f.nm)} (week ${f.wk}): enter a horse when it comes up, or lease it in More, then Slot races.`).join(' ')}</div>`:'';
}
function slotsMoreHtml(){
  const fs=[...slotFeatures()].sort((a,b)=>a.wk-b.wk),cond=f=>`${f.rest?`${f.restSt||'NSW'} ${f.rest}-trained only`:f.age?f.age+'yo':'open'}${f.wfa?' · weight-for-age':f.hcp?' · handicap':''}${f.night?' · night':''}`;
  const card=f=>{const s=(G.slots||{})[`${G.season}|${f.nm}`],open=G.week<=f.wk-3,run=G.week>f.wk,dd=weekDate(G.season,f.wk);dd.setDate(dd.getDate()+((f.dow??6)-6));const date=fmtDay(dd);
    let st,act='';
    if(s&&s.lease)st=`<span class="pill y">Leased</span> to ${esc(s.lease.who)} for ${moneyK(s.lease.fee)} and ${Math.round(s.lease.share*100)}% of its prize money.`;
    else if(s&&run)st=`<span class="pill">Run</span> You held a slot this season.`;
    else if(s){st=`<span class="pill g">Slot held</span> ${f.rest&&restWhy({rest:f.rest,restSt:f.restSt||'NSW'})?`Only ${f.restSt||'NSW'} ${f.rest}-trained horses can run in it, so lease it to one of those stables:`:slotPickOf((slotRace(f.nm)||{}).r||{nm:f.nm,season:G.season})?'':`Pick your own runner now, or lease it to another stable:`}`;
      act=slotPickHtml(f)+(slotPickOf((slotRace(f.nm)||{}).r||{nm:f.nm,season:G.season})?'':leaseOffers(f.nm).map((o,i)=>`<div class="row" style="justify-content:space-between;margin-top:6px"><span class="s">${esc(o.who)}: ${moneyK(o.fee)} now + ${Math.round(o.share*100)}% of prize money</span><button class="btn sm" data-act="leaseSlot" data-v="${esc(f.nm)}" data-i="${i}">Lease</button></div>`).join(''));}
    else if(open){st=`On sale until week ${f.wk-3}.`;act=`<div class="row" style="margin-top:8px"><button class="btn sm pri" data-act="buySlot" data-v="${esc(f.nm)}" ${G.money<f.slot?'disabled':''}>Buy a slot: ${moneyK(f.slot)}</button>${G.money<f.slot?'<span class="note">Not enough in the bank</span>':''}</div>`;}
    else st=run?'Run for this season. Slots for next season go on sale in week 1.':'Slots have closed for this season.';
    return `<div class="card" style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><b style="font-size:18px">${esc(f.nm)}</b><span class="gold">${moneyK(f.p)}</span></div>
      <div class="note">${esc(f.tr)} · ${f.d}m · ${cond(f)} · week ${f.wk} (${date}) · ${f.field||12} slots at ${moneyK(f.slot)}</div>
      <div class="s" style="margin-top:6px">${st}</div>${act}${slotFieldHtml(f)}</div>`;};
  return `${slotDealsHtml()}<p class="note" style="margin:0 0 10px">Buy a slot and you choose who runs in it: one of your own horses, whatever its rating, or another stable's horse that leases your slot for a fee and a share of the prize money. An unused slot earns nothing. Bank ${moneyK(G.money)}.</p>${fs.map(card).join('')}`;
}
function trainGains(h){ // what skill work has built so far, in points out of 99
  const d=h.dev||{},bits=Object.entries(DEVK).map(([k,nm])=>{const p=Math.round((d[k]||0)*100);return p?`${nm} ${p>0?'+':'−'}${Math.abs(p)}`:'';}).filter(Boolean);
  return bits.length?esc(bits.join(' · ')):'';
}

/* in race week: the whole field and whose slot each runner is in */
function slotFieldHtml(f){const r=(G.card||[]).find(x=>x.slot&&x.nm===f.nm);if(!r)return '';
  let d;try{d=prepRace(r.id);}catch(e){return '';}const SH=slotHolders(r,d.field);
  return `<div class="lbl" style="margin:10px 0 4px">The field</div><div class="list">${[...d.field].sort((a,b)=>a.b-b.b).map(e=>`<div class="li"><div><div class="t">${chip(e.h.silks)} ${esc(e.h.name)}${e.mine?' <span class="pill y">Yours</span>':''}</div><div class="s">B${e.b} · ${esc(e.trName||'')} · rated ${e.h.rt||'—'} · $${e.odds}</div><div class="s gold">Slot: ${esc(SH[e.h.id]||'—')}</div></div></div>`).join('')}</div>`;}
