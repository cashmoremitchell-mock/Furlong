/* ================= EVENTS + BOOT ================= */
function confirmSheet(title,text,act,data,label){openSheet(`${sheetHead(title)}<p>${text}</p><div class="row"><button class="btn pri" data-act="${act}" ${Object.entries(data||{}).map(([k,v])=>`data-${k}="${esc(v)}"`).join(' ')}>${label||'Yes'}</button><button class="btn ghost" data-act="close">Cancel</button></div>`);}
function finishWeek(){
  for(const r of myRaces())if(!G.done[r.id]){prepRace(r.id);ensureBooked(r.id);instantRace(r.id);}
  tutStep(5);const prev={w:G.week,s:G.season};endWeek();UI.rd={};UI.rideIdx={};UI.view=null;UI.tab='home';saveGame();render();window.scrollTo(0,0);
  const nx=G.lastAwards&&!G.lastAwards.seen?null:{k:'week',prev};if(!stableChgShow(nx)&&nx)weekSummary(prev);
}
function startNewGame(){
  const s=UI.start;s.trainer=($('#sTrainer')||{}).value||s.trainer;s.stable=($('#sStable')||{}).value||s.stable;
  const slot=s.slot||freeSlot()||1;UI.rollback=UI.rollback||{};UI.rollback[slot]=true;
  newGame({slot,state:s.state,tier:s.tier||'metro',track:s.track,diff:s.diff||'normal',trainer:s.trainer.trim()||'You',stable:s.stable.trim()||'Paddock Lane Racing',silks:{...s.silks}});
  (G.flags=G.flags||{}).wnSeen=WHATS_NEW[0][0];UI.tab='home';UI.view=null;UI.rd={};saveGame();render();window.scrollTo(0,0);
  toast(`Welcome to ${G.stable}. Set training, then enter some races.`);
}
const ACT={
  tab:d=>{if(d.v==='calendar')tutStep(1);if(d.v==='travel'){UI.tab='more';UI.more='travel';}else{UI.tab=d.v;if(d.v==='more')UI.more='menu';}UI.view=null;render();window.scrollTo(0,0);},
  close:()=>closeSheet(),
  sheetBg:(d,e)=>{if(e.target.classList.contains('sheet')&&!AUC)closeSheet();},
  continue:()=>{const g=localSave();if(g)loadGame(g);},
  slotLoad:d=>{const n=+d.v,g=slotSave(n),cm=(UI.cloudMeta||{})[n];if(!g)return;
    if(cm&&saveProg(cm)>saveProg(g)&&!d.ok)return confirmSheet('Load the earlier copy?',`This device has ${esc(g.stable)} at ${saveWhen(g)}, but your Claude account has it further on, at ${saveWhen(cm)}. If you play on from the earlier copy, it will replace the later one in your account.`,'slotLoad',{v:n,ok:1},'Load the earlier copy');
    closeSheet();if(d.ok){UI.rollback=UI.rollback||{};UI.rollback[n]=true;}g.slot=n;loadGame(g);},
  slotCloud:async d=>{const c=await cloudLoad(+d.v);if(c){try{const g=JSON.parse(c.s);g.slot=+d.v;UI.rollback=UI.rollback||{};UI.rollback[+d.v]=true;loadGame(g);saveGame();if(!UI.loadErr)toast(c.older?`Your latest account upload was incomplete, so this is the copy just before it: ${saveWhen(g)}.`:`Loaded from your Claude account: ${saveWhen(g)}.`);}catch(e){console.error(e);toast(`That save could not be read (${String(e&&e.message||e).slice(0,120)}).`);}}else toast("Couldn't load that save from your account. Use the copy on this device, or ask Claude to repair it.");},
  slotDel:d=>{const sv=slotSave(+d.v)||(UI.cloudMeta||{})[+d.v];confirmSheet(`Delete slot ${d.v}?`,`${esc(sv?sv.stable:'This stable')} will be deleted from this device${dbApi?' and your Claude account':''}. This can't be undone.`,'slotDelYes',{v:d.v},'Delete');},
  slotDelYes:async d=>{const n=+d.v;try{localStorage.removeItem(slotKey(n));}catch(e){}if(UI.cloudMeta)delete UI.cloudMeta[n];if(UI.start.slot===n)UI.start.slot=null;closeSheet();render();
    if(dbApi&&userId){try{await dbApi.doc(`data/users/${userId}/${cloudPrefix(n)}savemeta`).set({n:0,ts:Date.now(),deleted:true});}catch(e){}}},
  pickSlot:d=>{UI.start.slot=+d.v;keepStartInputs();render();},
  cloudContinue:async()=>{const c=await cloudLoad();if(c){try{loadGame(JSON.parse(c.s));if(!UI.loadErr)toast('Loaded from your Claude account.');}catch(e){console.error(e);toast(`That save could not be read (${String(e&&e.message||e).slice(0,120)}).`);}}},
  pickState:d=>{UI.start.state=d.v;UI.start.track=null;keepStartInputs();render();},
  pickTier:d=>{UI.start.tier=d.v;UI.start.track=null;keepStartInputs();render();},
  pickTrack:d=>{UI.start.track=d.v;keepStartInputs();render();},
  baseMove:()=>baseMoveSheet(),
  baseGo:d=>{const w=moveBase(d.t,d.v);if(w){toast(w+'.');return;}closeSheet();saveGame();render();toast(`Moved to ${d.v}.`);},
  hkApply:()=>{if(!hkCanApply())return;hkOfferMake();saveGame();render();},
  hkAccept:()=>{const keep=[...document.querySelectorAll('input[name=hkKeep]:checked')].map(x=>x.value);if(keep.length>4){toast('Pick four at most.');return;}const w=hkAccept(keep);if(w){toast(w+'.');return;}saveGame();UI.tab='home';UI.view=null;render();window.scrollTo(0,0);toast('Welcome to Hong Kong.');},
  hkDecline:()=>{G.hkOffer=null;G.hkNo=nowAbs()+26;news('You turned down the Hong Kong licence.');saveGame();render();},
  hkLeave:()=>openSheet(`${sheetHead('Return to Australia?')}<p class="note" style="margin-top:0">Your Hong Kong owners keep their horses there with other trainers. Any of your own horses fly home, and your farm horses come back into the stable at ${esc(baseOf().tr)}.</p><div class="row"><button class="btn pri" data-act="hkLeaveYes">Go home</button><button class="btn" data-act="close">Stay</button></div>`),
  hkLeaveYes:()=>{hkLeave();closeSheet();saveGame();UI.tab='home';render();window.scrollTo(0,0);},
  brdAccept:()=>{const w=brdAccept();if(w){toast(w+'.');return;}saveGame();UI.tab='home';UI.view=null;render();window.scrollTo(0,0);toast('Contract signed.');},
  brdDecline:()=>{const o=G.brdOffer;if(o){(G.brdDeclined=G.brdDeclined||{})[o.k]=nowAbs()+52;news(`You declined ${brdOf(o.k).nm}'s offer.`);}G.brdOffer=null;G.brdNo=nowAbs()+12;saveGame();render();},
  brdEnd:()=>openSheet(`${sheetHead('Hand back the contract?')}<p class="note" style="margin-top:0">All of ${esc(brdOf(G.brd.k).nm)}'s horses leave the stable today, and walking out costs you some reputation. Other owners can send you horses again.</p><div class="row"><button class="btn pri" data-act="brdEndYes">Hand it back</button><button class="btn" data-act="close">Keep it</button></div>`),
  brdEndYes:()=>{brdEnd();closeSheet();saveGame();render();},
  silk:d=>{const S=silkTarget(d.ctx);if(d.v)S[d.k]=d.v;else delete S[d.k];silkAfter(d.ctx);},
  silkPart:d=>{UI.silkPart=d.v;silkAfter(d.ctx);},
  silkRand:d=>{const S=silkTarget(d.ctx),n=randSilks();for(const k of ['c1','c2','pat','sl','cp'])delete S[k];Object.assign(S,n);silkAfter(d.ctx);},
  silkEdit:()=>{UI.silkDraft={...G.silks};silkSheet();},
  silkSave:()=>{const n=applySilks(UI.silkDraft);closeSheet();saveGame();render();toast(`New colours on ${n} horse${n===1?'':'s'}.`);},
  silkPat:d=>{silkTarget(d.ctx).pat=d.v;silkAfter(d.ctx);},
  newGame:()=>startNewGame(),
  newGamePrompt:()=>confirmSheet('Start a new stable?','Your current stable will be replaced when you start the new one.','newGameYes'),
  newGameYes:()=>{closeSheet();saveGame();G=null;UI.start.slot=null;render();window.scrollTo(0,0);},
  raceday:()=>{tutStep(3);const wx=raceDayWeather();wx.forEach(w=>{for(const k of Object.keys(UI.rd)){const r=raceById(k);if(r&&r.tr===w.tr)delete UI.rd[k];}});UI.view='raceday';render();window.scrollTo(0,0);if(wx.length){saveGame();toast(wx.map(w=>w.msg).join(' '));}},
  back:d=>{UI.view=null;UI.tab=d&&d.v||'stable';render();},
  finishWeek:()=>{const unrun=G.noms.filter(n=>!G.done[n.rid]).map(n=>hById(n.hid)).filter(Boolean);
    if(unrun.length)return confirmSheet('Finish the week?',`${unrun.map(h=>esc(h.name)).join(', ')} ${unrun.length>1?"haven't":"hasn't"} raced yet this week. Finish anyway and ${unrun.length>1?'they':'it'} will miss ${unrun.length>1?'their races':'its race'}.`,'finishWeekYes',{},'Finish week anyway');
    const ready=myHorses().filter(h=>canRaceNow(h)&&h.cond>=70&&daysSince(h)>=14);
    if(!G.noms.length&&ready.length)confirmSheet('Finish the week?',`${ready.map(h=>esc(h.name)).join(', ')} ${ready.length>1?'are':'is'} fit and ready but not entered in a race.`,'finishWeekYes',{},'Finish week');else finishWeek();},
  finishWeekYes:()=>{closeSheet();finishWeek();},
  withdraw:d=>{if(G.done[d.rid])return;G.noms=G.noms.filter(n=>!(n.rid===d.rid&&n.hid===d.hid));delete UI.rd[d.rid];saveGame();render();toast('Withdrawn.');},
  horse:d=>{tutStep(0);closeSheet();UI.view='horse';UI.hid=d.id;UI.fullForm=false;render();window.scrollTo(0,0);},
  hsel:d=>{UI.hid=d.id;render();},
  fullForm:()=>{UI.fullForm=!UI.fullForm;render();},
  calFor:d=>{tutStep(1);UI.tab='calendar';UI.view=null;UI.calHorse=d.id;UI.calMonth=null;UI.calWeek=null;UI.calDay=null;render();window.scrollTo(0,0);},
  calMode:d=>{UI.calMode=d.v;render();},
  calMonth:d=>{UI.calMonth=+d.v;render();},
  calDay:d=>{if(d.a==='')return;const a=+d.a,day=d.d==='all'?null:+d.d;UI.calDay=(UI.calWeek===a&&UI.calDay===day)?null:day;UI.calWeek=a;render();const l=document.getElementById('wkList');if(l&&innerWidth<900)l.scrollIntoView({behavior:'smooth',block:'start'});},
  plan:d=>{const h=hById(d.id);if(!h)return;h.plan=d.v;if(d.v==='target'&&!h.target){saveGame();render();targetSheet(h.id);return;}saveGame();render();},
  pickTarget:d=>targetSheet(d.id),
  setTarget:d=>{const h=hById(d.id),a=+d.a,r=cardAt(a).find(x=>x.id===d.rid);if(!h||!r)return;h.campaign=null;setRaceTarget(h,a,r);saveGame();closeSheet();render();toast(`${h.name} is set for the ${r.nm}.`);},
  clearTarget:d=>{const h=hById(d.id);if(!h)return;if(h.campaign){const nm=h.target&&h.target.nm;advanceCampaign(h,null);toast(`Skipping the ${nm}.`);}else{h.target=null;h.plan='auto';}saveGame();render();},
  calWhere:d=>{UI.calWhere=d.v;render();},
  campaign:d=>campaignSheet(d.id),
  campPick:d=>campaignSheet(d.id,[+d.a,d.rid]),
  campStart:d=>{const h=hById(d.id),c=UI.campDraft;if(!h||!c||c.hid!==d.id)return;startCampaign(h,c.steps);UI.campDraft=null;saveGame();closeSheet();render();toast(`Campaign set: ${c.steps.length} run${c.steps.length>1?'s':''} to the ${c.steps[c.steps.length-1].nm}.`);},
  campCancel:d=>confirmSheet('End this campaign?','The current target race is cleared and the stable goes back to keeping it race-fit.','campCancelYes',{id:d.id},'End campaign'),
  campCancelYes:d=>{const h=hById(d.id);if(!h)return;h.campaign=null;h.target=null;h.plan='auto';saveGame();closeSheet();render();},
  vet:d=>{const h=hById(d.id);if(!h)return;const sur=d.v==='surgery';if(sur&&G.money<vetOptions(h).surgery.cost-50000){toast('Not enough money for surgery.');return;}vetChoose(h,d.v);saveGame();render();toast(sur?`${h.name} has had surgery.`:`${h.name} will rest.`);},
  compare:d=>compareSheet(d.id),
  buildBox:d=>{const err=buildBox();if(err){toast(err);return;}saveGame();render();toast(`Box ${G.boxes} built.`);},
  buildFac:d=>{const err=buyFacility(d.v);if(err){toast(err);return;}saveGame();render();toast(`${FACILITIES[d.v].nm} built.`);},
  ivAns:d=>{const dd=UI.rd[d.rid],r=raceById(d.rid);if(!dd||!r)return;answerInterview(dd,r,d.v);saveGame();render();},
  statScope:d=>{UI.statScope=d.v;render();},
  rename:d=>renameSheet(d.id),
  rnPick:d=>{const i=$('#rnIn');if(i){i.value=d.v;i.focus();}},
  rnMore:d=>renameSheet(d.id),
  rnSave:d=>{const h=hById(d.id),i=$('#rnIn');if(!h||!i)return;const err=renameHorse(h,i.value);if(err){toast(err);return;}saveGame();closeSheet();render();toast(`Renamed: ${h.name}.`);},
  compareRival:d=>{const m=myHorses().find(x=>x.age>=2);if(!m){toast('You need a horse of your own to compare.');return;}compareSheet(m.id,d.id);},
  jSign:d=>{const j=jockeyById(d.v);if(!j)return;signJockey(j);saveGame();render();toast(`${j.name} is your stable jockey.`);},
  jRelease:()=>confirmSheet('Release your stable jockey?',`It costs two weeks of the retainer (${moneyK((G.retainer||{}).fee*2)}).`,'jReleaseYes',{},'Release'),
  jReleaseYes:()=>{releaseJockey();saveGame();closeSheet();render();},
  useFarm:()=>{G.useFarm=!G.useFarm;saveGame();render();},
  carnSheet:d=>carnSheet(d.v),
  reel:d=>{closeSheet();openReel(+d.v,d.rec==='1');},
  reelSkip:()=>{if(RV&&RV.mode==='reel'){if(RV.ci+1<RV.clips.length)reelLoad(RV.ci+1);else{RV.phase='end';RV.pt=0;raceCtrls();}}},
  offer:d=>offerSheet(d.id),
  offerBuyer:d=>{if(UI.offer)offerSheet(UI.offer.id,d.v);},
  offerGo:d=>{const o=UI.offer;if(!o)return;const h=findAnyHorse(o.id);if(h&&h.trainer==='me'){closeSheet();render();return;}const amt=o.opts[+d.k],how=offerHow(o);if(!h||offerFunds(o)<amt)return;const res=makeOffer(h,amt);
    if(res.ok){buyFromRival(h,amt,how);saveGame();closeSheet();render();toast(how.mode==='owner'?`${h.name} is bought for ${h.owner} at ${moneyK(amt)}, and comes to you.`:`${h.name} is yours for ${moneyK(amt)}.`);}
    else if(res.counter){o.counter=res.counter;saveGame();openSheet(`${sheetHead('Counter-offer')}<p>${esc(h.name)}'s owners said no to ${moneyK(amt)}, but they would take <b class="gold">${moneyK(res.counter)}</b>.</p><div class="row"><button class="btn pri" data-act="counterYes" ${offerFunds(o)<res.counter?'disabled':''}>${how.mode==='owner'?'Buy for '+esc(((G.ownerReqs.find(x=>x.id===how.ownerId))||{}).name||'them')+' at ':'Pay '}${moneyK(res.counter)}</button><button class="btn ghost" data-act="close">Walk away</button></div>`);}
    else{saveGame();closeSheet();toast(`${h.name}'s owners turned down ${moneyK(amt)}.`);}},
  counterYes:()=>{const o=UI.offer,h=o&&findAnyHorse(o.id);if(h&&h.trainer==='me'){closeSheet();render();return;}if(!h||!o.counter||offerFunds(o)<o.counter||!hasRoom())return;const how=offerHow(o);buyFromRival(h,o.counter,how);saveGame();closeSheet();render();toast(how.mode==='owner'?`${h.name} is bought for ${h.owner} at ${moneyK(o.counter)}, and comes to you.`:`${h.name} is yours for ${moneyK(o.counter)}.`);},
  ownerShop:d=>ownerShopSheet(d.v),
  schgOk:()=>{stableChgSeen();saveGame();const nx=UI.afterChg;UI.afterChg=null;closeSheet();render();if(nx&&nx.k==='week')weekSummary(nx.prev);else if(nx&&nx.k==='skip')skipReview(nx.rev);},
  schgSeen:()=>{stableChgSeen();saveGame();render();},
  offerFor:d=>offerSheet(d.id,d.v),
  focus:d=>{const h=hById(d.id);if(!h)return;if(planOf(h)==='manual'&&d.v)h.training=d.v;else h.focus=d.v||null;saveGame();render();},
  train:d=>{const h=hById(d.id);if(!h)return;if(h.status==='spelling'&&h.brk){if(!canCutBreak(h)){toast(`${h.name} is spelling: back in work in ${h.brk.left} week${h.brk.left===1?'':'s'}.`);return;}endBreak(h,true);}h.plan='manual';h.training=d.v;saveGame();render();},
  brk:d=>{const h=hById(d.id);if(!h)return;startBreak(h,d.k,+d.v);saveGame();render();toast(`${h.name}: ${d.k==='letup'?'let-up':d.k==='farm'?'pre-training farm':'spell'} for ${d.v} week${+d.v===1?'':'s'}.`);},
  pickMate:d=>{const h=hById(d.id);if(!h)return;h.mateId=d.v;saveGame();render();},
  insure:d=>{const h=G.horses.find(x=>x.id===d.id);if(!h)return;const why=insure(h);if(why){toast(why);return;}saveGame();render();toast('Insured.');},
  uninsure:d=>{const h=G.horses.find(x=>x.id===d.id);if(!h)return;uninsure(h);saveGame();render();},
  buySlot:d=>{const why=buySlot(d.v);if(why){toast(why);return;}saveGame();render();toast('Slot bought.');},
  leaseSlot:d=>{const why=leaseSlot(d.v,+d.i);if(why){toast(why);return;}saveGame();render();toast('Slot leased.');},
  offerView:d=>{closeSheet();UI.view='offer';UI.oid=d.v;render();window.scrollTo(0,0);},
  assistApply:d=>{const h=hById(d.id),P=assistPlan(h);if(!h||!P||!P.main)return;const msg=assistUse(h,P.main,P.kind==='campaign');UI.assist={};saveGame();closeSheet();render();toast(msg);},
  assistAlts:d=>assistAltsSheet(d.id),
  assistPick:d=>{const h=hById(d.id),P=assistPlan(h),o=P&&P.alts[+d.i];if(!o)return;const msg=assistUse(h,o,o.r.feature&&STAKES.includes(o.r.cls)&&o.a-nowAbs()>=4);UI.assist={};saveGame();closeSheet();render();toast(msg);},
  tskUp:d=>{const s=TSK.find(x=>x.k===d.v);if(tskSpend(d.v)){toast(`${s.nm}: level ${rk(d.v)}`);saveGame();}render();},
  marketView:d=>{closeSheet();UI.tab='sales';UI.view='market';UI.mid=d.v;render();window.scrollTo(0,0);},
  offerFull:d=>{const o=(G.offers||[]).find(x=>x.id===d.v);if(!o)return;if(chance(.35)){declineOffer(d.v);news(`${o.name} wouldn't pay full fees and took ${o.h.name} elsewhere.`);toast(`${o.name} walked away.`);saveGame();render();return;}
    const why=acceptOffer(d.v);if(why){toast(why+'. Sell or retire a horse first.');return;}mood(o.name,-10);news(`${o.name} agreed to full fees for ${o.h.name}, grudgingly.`);saveGame();render();toast('Full fees agreed.');},
  offerYes:d=>{const o=(G.offers||[]).find(x=>x.id===d.v);if(o&&FAMOUS[o.name])o.h.feeCut=.2;const why=acceptOffer(d.v);if(why){toast(why+'. Sell or retire a horse first.');return;}if(UI.view==='offer'&&o){UI.view='horse';UI.hid=o.h.id;}saveGame();render();window.scrollTo(0,0);toast('Welcome to the stable.');},
  offerNo:d=>{declineOffer(d.v);if(UI.view==='offer')UI.view=null;saveGame();render();},
  ownerOffers:d=>{G.ownerOffers=d.v;if(d.v==='off')for(const o of [...(G.offers||[])])declineOffer(o.id);saveGame();render();toast(d.v==='auto'?'Your assistant will take good horses and pass on the rest.':d.v==='off'?'Owners won\'t offer you horses.':'Owners will ask before sending you horses.');},
  showDeep:()=>{UI.showDeep=!UI.showDeep;render();},
  brkCut:d=>{const h=hById(d.id);if(!h||!canCutBreak(h))return;endBreak(h,true);saveGame();render();toast(`${h.name} is back in work.`);},
  brkExt:d=>{const h=hById(d.id);if(!h||!h.brk)return;h.brk.left+=2;h.brk.total+=2;saveGame();render();},
  consignSheet:d=>consignSheet(d.id),
  csSet:d=>{const c=(UI.cs=UI.cs||{})[d.id]||(UI.cs[d.id]={});c[d.k]=d.k==='sale'?d.v:+d.v;consignSheet(d.id);},
  consignGo:d=>{const h=hById(d.id);if(!h)return;const c=UI.cs[d.id];consign(h,c.sale,+d.r,c.keep||0);closeSheet();saveGame();render();toast(`${h.name} is catalogued.`);},
  unconsign:d=>{const h=hById(d.id);if(!h)return;h.consign=null;saveGame();render();toast(`${h.name} is withdrawn from the sale.`);},
  raceFor:d=>{closeSheet();UI.calHorse=d.id;UI.calMode='can';UI.calMonth=null;UI.calWeek=null;UI.calDay=null;UI.tab='calendar';UI.view=null;render();const l=document.getElementById('wkList');if(l)l.scrollIntoView({block:'start'});else window.scrollTo(0,0);},
  moveSheet:d=>{const h=hById(d.id);if(G.hk&&h&&regionOf(h.loc)==='HK'){toast('Your horses are stabled at Sha Tin while you train in Hong Kong.');return;}moveSheet(d.id);},
  move:d=>{const h=hById(d.id),t=tripInfo(h.loc,d.v);hbook(h,`${h.name}: travel ${h.loc} → ${d.v}`,-t.cost);h.fatigue=clamp(h.fatigue+travelFatigue(h,t.days));
    G.noms=G.noms.filter(n=>n.hid!==h.id||G.done[n.rid]);h.loc=d.v;closeSheet();saveGame();render();toast(`${h.name} is on the way to ${d.v}.`);},
  sell:d=>{const h=hById(d.id),v=Math.round(valueOf(h)*h.share*.9);confirmSheet(h.share>0?`Sell ${esc(h.name)}?`:`Return ${esc(h.name)}?`,h.share>0?`You'll get ${money(v)} for your ${Math.round(h.share*100)}%.`:`${esc(h.owner||'The owner')} takes the horse back. Your reputation takes a small hit.`,'sellYes',{id:h.id},h.share>0?'Sell':'Return');},
  sellYes:d=>{const h=hById(d.id);if(!h)return;if(h.share>0)hbook(h,`Sold ${h.name}`,Math.round(valueOf(h)*h.share*.9));else repAdj(-1,'Sent a horse back');farewell(h,h.share>0?'sold':'returned');
    G.horses=G.horses.filter(x=>x!==h);G.noms=G.noms.filter(n=>n.hid!==h.id||G.done[n.rid]);news(`${h.name} leaves the stable.`);closeSheet();saveGame();render();},
  retire:d=>retireSheet(d.id),
  retireMare:d=>{const h=hById(d.id);if(!h)return;sendOff(h);const sh=myShare(h);toBroodmare(h);closeSheet();UI.view=null;saveGame();render();toast(sh>0?`${h.name} joins the broodmares.`:`${h.name} goes to its owners' breeding barn.`);},
  retireStud:d=>{const h=hById(d.id);if(!h)return;sendOff(h);const sh=myShare(h);standAtStud(h);closeSheet();UI.view=null;saveGame();render();toast(sh>0?`${h.name} retires to stud.`:`${h.name} retires to stud for its owners.`);},
  coverSheet:d=>coverSheet(+d.i),
  cover:d=>{const m=G.mares[+d.i];if(!m)return;bookCover(m,d.v);closeSheet();saveGame();render();},
  rival:d=>rivalSheet(d.id),
  goStud:()=>{UI.tab='more';UI.more='stud';UI.view=null;render();window.scrollTo(0,0);},
  gear:d=>{const h=hById(d.id);if(!h)return;const on=!(h.gear&&h.gear[d.k]);setGear(h,d.k,on);h.gearOff=h.gearOff||{};if(on)delete h.gearOff[d.k];else h.gearOff[d.k]=true;delete UI.rd[UI.rid];saveGame();render();},
  autoGearTog:()=>{G.flags=G.flags||{};G.flags.noAutoGear=!G.flags.noAutoGear;let n=0;if(!G.flags.noAutoGear)for(const h of G.horses)n+=autoGear(h);UI.rd={};saveGame();render();toast(G.flags.noAutoGear?'Auto gear off: suggestions are only flagged.':`Auto gear on${n?`: ${n} gear change${n>1?'s':''} made`:''}.`);},
  geld:d=>{const h=hById(d.id);confirmSheet(`Geld ${esc(h.name)}?`,`It will be calmer and a little sounder, but can never stand at stud. Two weeks out of work.`,'geldYes',{id:h.id},'Geld');},
  geldYes:d=>{const h=hById(d.id);if(!h)return;geld(h);closeSheet();saveGame();render();},
  scratchPick:d=>{const ns=G.noms.filter(n=>n.rid===d.rid);if(!ns.length)return;const r=raceById(d.rid);openSheet(`${sheetHead('Scratch from the '+esc(r.nm))}<p class="note" style="margin-top:0">Scratching costs ${money(CONFIG.costs.scratch)}. Owners don't mind if the track has turned against the horse; otherwise they're a bit disappointed.</p><div class="list">${ns.map(n=>{const h=hById(n.hid);return `<div class="li"><div class="t">${esc(h.name)}</div><button class="btn sm bad" data-act="scratchYes" data-rid="${n.rid}" data-hid="${n.hid}">Scratch</button></div>`;}).join('')}</div>`);},
  scratchYes:d=>{const n=G.noms.find(x=>x.rid===d.rid&&x.hid===d.hid);if(n)scratchRunner(n);delete UI.rd[d.rid];closeSheet();saveGame();render();},
  pickDiff:d=>{UI.start.diff=d.v;keepStartInputs();render();},
  setDiff:d=>{G.diff=d.v;saveGame();render();toast(`Difficulty: ${DIFFS[d.v].nm}.`);},
  tutSkip:()=>{G.tut=99;saveGame();render();},
  tutRestart:()=>{G.tut=0;UI.tab='home';UI.view=null;saveGame();render();window.scrollTo(0,0);},
  retireYes:d=>{const h=hById(d.id);if(!h)return;sendOff(h);farewell(h,'retired');G.horses=G.horses.filter(x=>x!==h);G.noms=G.noms.filter(n=>n.hid!==h.id||G.done[n.rid]);news(`${h.name} has been retired.`);closeSheet();saveGame();render();},
  rhorse:d=>{UI.raceHorse=d.id;const h=hById(d.id);if(h)UI.raceSt=regionOf(h.loc)?'OS':h.loc;render();},
  rst:d=>{UI.raceSt=d.v;render();},
  enter:d=>entrySheet(d.rid,d.hid),
  askJ:d=>{const e=UI.entry,r=raceById(e.rid),h=hById(e.hid),j=jockeyById(d.v);if(!r||!h||!j||e.jid===j.id)return;
    const s=jockeyStatus(j,h,r,e.win);if(!s.ok){toast(s.why);return;}
    if(s.p>=.95){e.jid=j.id;toast(`${j.name} is booked.`);}else{const res=askJockey(j,h,r,e.win);if(res.ok){e.jid=j.id;toast(`${j.name}'s agent says yes.`);}else toast(`${j.name} ${res.why}.`);}
    refreshEntryJockeys();},
  bookBest:()=>{const e=UI.entry,r=raceById(e.rid),h=hById(e.hid);if(!r||!h)return;const j=bookBest(h,r,e.win);e.jid=j.id;toast(`${j.name} is booked.`);refreshEntryJockeys();},
  askJ2:d=>{const c=UI.jctx,h=c&&hById(c.hid),j=jockeyById(d.v);if(!h||!j)return;const r=c.kind==='nom'?raceById(c.rid):findTargetRace(h.target);if(!r)return;
    const s=jockeyStatus(j,h,r,c.win);if(!s.ok){toast(s.why);return;}
    const ok=s.p>=.95||askJockey(j,h,r,c.win).ok;
    if(ok){if(c.kind==='nom'){setRunnerJockey(c.rid,c.hid,j);}else{h.target.jid=j.id;h.target.jn=j.name;}saveGame();toast(`${j.name} will ride ${h.name}.`);render();}
    else toast(`${j.name} said no.`);
    refreshJockeySheet();},
  jChange:d=>jockeySheet('nom',d.hid,d.rid),
  tJockey:d=>jockeySheet('target',d.id),
  pickT:d=>{UI.entry.tac=d.v;document.querySelectorAll('#tOpts button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===d.v));},
  confirmEntry:()=>confirmEntry(),
  form:d=>{UI.view='form';UI.rid=d.rid;render();window.scrollTo(0,0);},
  tac:d=>{const e=UI.rd[UI.rid].field[+d.i];e.tac=d.v==='auto'?null:d.v;const n=G.noms.find(x=>x.rid===UI.rid&&x.hid===e.h.id);if(n)n.tac=d.v;reanalyse(UI.rid);render();},
  go:d=>{const bk=ensureBooked(UI.rid);if(bk.length)toast(`The stable booked: ${bk.join(', ')}.`);if(d.v==='instant'){if(RV){RV=null;$('#raceScreen').classList.add('hidden');document.body.style.overflow='';}instantRace(UI.rid);saveGame();UI.view='result';render();window.scrollTo(0,0);return;}openRace(UI.rid,d.v);},
  showResult:d=>{UI.view='result';UI.rid=d.rid;render();window.scrollTo(0,0);},
  rewatch:d=>openRace(d.rid,'watch',true),
  simAll:()=>{for(const r of myRaces())if(!G.done[r.id]){prepRace(r.id);ensureBooked(r.id);instantRace(r.id);}saveGame();render();toast('All results are in.');},
  lot:d=>lotSheet(+d.i),
  auction:d=>{closeSheet();openSheet('');auctionSheet(+d.i);},
  bid:()=>bid(),
  buyPassed:d=>{const l=G.sale.lots[+d.i];l.state='mine';l.sold=l.reserve;closeSheet();buySheet('lot',+d.i,l.reserve);},
  buyMarket:d=>{const m=G.market[+d.i];if(!hasRoom()){toast(boxFullMsg());return;}buySheet('market',+d.i,m.price);},
  bOwn:(d,e)=>{UI.buy.mode='own';UI.buy.share=+d.v;UI.buy.owner=null;document.querySelectorAll('#bOpts .opt').forEach(b=>b.setAttribute('aria-pressed',b===e.target.closest('.opt')));},
  bOwner:(d,e)=>{UI.buy.mode='owner';UI.buy.owner=d.v;document.querySelectorAll('#bOpts .opt').forEach(b=>b.setAttribute('aria-pressed',b===e.target.closest('.opt')));},
  confirmBuy:()=>confirmBuy(),
  osPlan:d=>osPlanSheet(+d.k),
  tourSheet:d=>tourSheet(d.id),
  tourAdd:d=>{const o=overseasRaces()[+d.k],h=hById(d.id);if(!o||!h)return;const w=tourAdd(h,o);if(w){toast(w+'.');return;}saveGame();tourSheet(h.id);render();toast(`${o.nm} added to ${h.name}'s tour.`);},
  tourDrop:d=>{const h=hById(d.id);if(!h)return;tourDrop(h,+d.v);saveGame();tourSheet(h.id);render();},
  slotPick:d=>slotPickSheet(d.v),
  slotPickSet:d=>{const e=slotPickSet(d.v,d.id);if(e){toast(e);return;}closeSheet();saveGame();render();const h=hById(d.id);toast(`${h?h.name:'Your pick'} will run in your slot in ${theR(d.v)}.`);},
  slotPickClear:d=>{const e=slotPickClear(d.v);if(e){toast(e);return;}saveGame();render();toast(`Your slot in ${theR(d.v)} is open again.`);},
  bookTrip:d=>{const o=overseasRaces()[+d.k],h=hById(d.id);if(!o||!h||canGoOverseas(h,o))return;bookTrip(h,o);saveGame();render();const n=tripMates(o).length;toast(n>1?`${h.name} is booked for the ${o.nm}: ${n} on this flight, ${Math.round(tripGroupDisc(n)*100)}% off travel for each.`:`${h.name} is booked for the ${o.nm}. Book another on the same flight to save on travel.`);osPlanSheet(+d.k);
    const c=h.campaign;if(c&&c.steps.length>1)setTimeout(()=>toast(`${h.name}'s campaign is set: ${c.steps.length-1} run${c.steps.length>2?'s':''} at home, then the ${o.nm}.`),2600);},
  openSat:d=>{if(G.money<CONFIG.satellite.setup-200000){toast('Not enough money for a satellite stable.');return;}book(`Set up ${d.v} satellite stable`,-CONFIG.satellite.setup);G.sats.push(d.v);news(`${G.stable} opens a satellite stable in ${CONFIG.states[d.v].city}.`);saveGame();render();},
  more:d=>{UI.more=d.v;render();window.scrollTo(0,0);},
  hire:d=>{const S=CONFIG.staff[d.k],cur=G.staff[d.k];G.staff[d.k]={tier:+d.v,name:cur&&cur.tier===+d.v?cur.name:personName()};news(`${G.staff[d.k].name} joins as ${S.tiers[+d.v][0].toLowerCase()} ${S.nm.toLowerCase()}.`);saveGame();render();},
  fire:d=>{G.staff[d.k]=null;saveGame();render();},
  tableSt:d=>{UI.tableSt=d.v;render();},
  engineCheck:()=>engineCheck(),
  saveFile:()=>saveBackupFile(),
  g1All:d=>{UI.g1All=!!d.v;render();},
  g1Rg:d=>{UI.g1Rg=d.v||'';UI.g1All=false;render();},
  g1PlanOs:d=>{const k=overseasRaces().findIndex(o=>o.nm===d.v&&G.week<=o.depart);if(k<0){openSheet(`${sheetHead('Plan: '+esc(d.v))}<p class="note">Too late to make quarantine for this one, or too far off to plan yet: races abroad open for planning up to ${OS_AHEAD} weeks before they're run.</p>`);return;}osPlanSheet(k);},
  g1Plan:d=>g1PlanSheet(d.v),
  sgAuto:()=>{UI.sgPick=sgAuto();render();toast('The assistant picked three. Set them, or tap to change.');},
  econ:d=>{G.econ=d.v==='std'?undefined:d.v;saveGame();render();toast(`Money: ${ECON[d.v].nm}.`);},
  calG1:()=>{UI.calG1=!UI.calG1;render();},
  sgPick:d=>{const p=UI.sgPick||(UI.sgPick=[]);const i=p.indexOf(d.v);if(i>=0)p.splice(i,1);else if(p.length<3)p.push(d.v);else toast('Three goals at most: tap one to drop it first.');render();},
  sgSet:()=>{const e=sgSet(UI.sgPick||[]);if(e){toast(e);return;}UI.sgPick=[];saveGame();render();toast('Season goals set.');},
  skipAhead:()=>skipAhead(),
  shareCard:d=>shareCard(d.rid,d.id),
  buyMare:d=>{const e=buyMare(d.v);if(e)toast(e);else{saveGame();render();toast('She joins your broodmares.');}},
  retirePaddock:d=>{retireTo(hById(d.id),'paddock');closeSheet();UI.view=null;saveGame();render();},
  retireSchool:d=>{retireTo(hById(d.id),'school');closeSheet();UI.view=null;saveGame();render();},
  buyEst:d=>{const e=buyEstate(d.v);if(e)toast(e);else{saveGame();render();}},
  newsF:d=>{UI.newsF=d.v;render();},
  copySave:async()=>{const s=packGame();try{await navigator.clipboard.writeText(s);toast('Backup code copied.');}catch(e){$('#saveBox').innerHTML=`<textarea readonly style="width:100%;height:120px;margin-top:8px;background:#0f0e0c;color:var(--ink);border:1px solid var(--line);border-radius:8px">${esc(s)}</textarea>`;const t=$('#saveBox textarea');t.focus();t.select();toast('Copy the code from the box.');}},
  pasteSave:()=>{$('#saveBox').innerHTML=`<textarea id="pasteBox" placeholder="Paste a backup code" style="width:100%;height:120px;margin-top:8px;background:#0f0e0c;color:var(--ink);border:1px solid var(--line);border-radius:8px;font-size:16px"></textarea><button class="btn pri" data-act="loadPaste" style="margin-top:6px">Load it</button>`;},
  loadPaste:()=>{try{const g=JSON.parse($('#pasteBox').value);if(!g||!g.v||!Array.isArray(g.horses))throw 0;loadGame(g);saveGame();toast('Stable loaded.');}catch(e){toast('That code didn’t work. Check you copied all of it.');}},
  awardsSeen:()=>{G.lastAwards.seen=true;saveGame();closeSheet();},
  // race screen
  cam:d=>{if(!RV)return;RV.cam=d.v;RV.snap=true;raceCtrls();},
  camCycle:()=>{if(!RV)return;const L=['broadcast','chase','overhead','headon'];RV.cam=L[(L.indexOf(RV.cam)+1)%L.length];RV.snap=true;raceCtrls();},
  spd:d=>{if(!RV)return;RV.speed=+d.v;raceCtrls();},
  soundToggle:()=>{UI.opts.sound=!UI.opts.sound;if(UI.opts.sound)audioInit();else soundOff();raceCtrls();},
  callerToggle:()=>{UI.opts.caller=!UI.opts.caller;if(!UI.opts.caller)stopCaller();else if(RV&&RV.call&&RV.call.cap)speakCall(RV.call.cap,true,true);raceCtrls();},
  reins:()=>{if(!RV||!RV.R||RV.R.ctrl)return;const h=RV.field[RV.myIdx].h;takeControl(RV.R,RV.myIdx,h.temper*(h.gear&&h.gear.bl?.5:1),h.tof);RV.R.ctrl.jsk=(RV.field[RV.myIdx].j&&RV.field[RV.myIdx].j.skill)||.6;RV.mode='jockey';RV.cam='chase';RV.speed=1;RV.snap=true;raceCtrls();},
  laneIn:()=>jLaneStep(-1),
  laneOut:()=>jLaneStep(1),
  jPos:d=>{const c=RV&&RV.R&&RV.R.ctrl;if(!c)return;c.posT=c.posT===d.v?null:d.v;if(!c.posT){c.mode='hold';c.effort=.5;}},
  jLane:d=>{const c=RV&&RV.R&&RV.R.ctrl;if(!c)return;const k=+d.v;c.lane=c.lane===k?null:k;c.drift=0;c.laneOff=0;},
  jEff:d=>{const c=RV&&RV.R&&RV.R.ctrl;if(!c)return;c.posT=null;c.mode=d.v;c.effort={push:.85,hold:.5,back:.2}[d.v];},
  jSit:()=>{const c=RV&&RV.R&&RV.R.ctrl;if(!c||c.gone)return;c.sit=!c.sit;if(c.sit){c.posT=null;c.lane=null;c.laneOff=0;c.note='Looking for a horse to follow';c.noteT=1.6;}},
  jRelax:()=>{const c=RV&&RV.R&&RV.R.ctrl;if(!c||c.gone||c.relaxCD>0)return;c.posT=null;c.relaxT=3.2;c.relaxCD=6;c.relaxOk=Math.random()<clamp(1-c.temper*.7+c.jsk*.3,.25,.95);c.note=c.relaxOk?'Switched off nicely':'Fighting the rider';c.noteT=2.2;},
  jGap:()=>{const c=RV&&RV.R&&RV.R.ctrl;if(!c||c.gapCD>0||RV.phase!=='live')return;c.gapReq='auto';},
  drawOpen:d=>{const r=raceById(d.rid);if(!r)return;if(!G.drawing||G.drawing.rid!==r.id){prepRace(r.id);drawBegin(r);}drawSheet();},
  drawNext:()=>{drawStep();drawSheet();},
  drawRun:()=>drawRunOn(),
  drawDone:()=>{drawFinish();closeSheet();saveGame();render();},
  troOpen:d=>troSheet(d.v),
  helpGo:()=>{closeSheet();UI.tab='more';UI.more='help';UI.view=null;render();window.scrollTo(0,0);},
  slotDeal:d=>slotDealSheet(d.v),
  slotDealYes:d=>{const w=slotDealSay(d.v,'yes');if(w)toast(w+'.');saveGame();slotDealSheet(d.v);render();},
  slotDealNo:d=>{slotDealSay(d.v,'no');saveGame();closeSheet();render();},
  slotDealAsk:d=>{const w=slotDealSay(d.v,'counter',+d.a);if(w)toast(w+'.');saveGame();slotDealSheet(d.v);render();},
  satClose:d=>satCloseSheet(d.v),
  satCloseYes:d=>{const w=closeSat(d.v,!!d.home);if(w){toast(w+'.');return;}closeSheet();saveGame();render();toast(`${d.v} satellite closed.`);},
  goBtn:()=>{if(RV&&RV.R&&RV.R.ctrl&&!RV.R.ctrl.gone&&RV.phase==='live')RV.R.ctrl.go=true;},
  rReplay:()=>{if(!RV||!RV.frames.length)return;RV.post=[];nextPost(['replay','results']);},
  rPhoto:()=>{if(!RV||!RV.frames.length)return;RV.post=[];nextPost(['photo','results']);},
  rContinue:()=>closeRace(),
  rSkip:()=>{if(RV)nextPost();},
  nav:d=>{closeSheet();UI.tab=d.v;if(d.m)UI.more=d.m;if(d.f)UI.sf=d.f;UI.view=null;render();window.scrollTo(0,0);},
  lookEdit:()=>lookSheet(),
  lookSet:d=>{lookOf()[d.k]=d.v;saveGame();const p=$('#lookPrev');if(p)p.innerHTML=trainerSvg(G.look,150);document.querySelectorAll(`[data-act="lookSet"][data-k="${d.k}"]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===d.v));render();},
  sFilt:d=>{UI.sf=d.v;render();},
  assistToggle:()=>{G.flags=G.flags||{};G.flags.noAssist=!G.flags.noAssist;UI.assist={};saveGame();render();toast(`Assistant trainer ${G.flags.noAssist?'off':'on'}.`);},
  jSt:d=>{UI.jst=d.v;render();},
  jAll:()=>{UI.jall=!UI.jall;render();},
  tableK:d=>{UI.tableK=d.v;if(d.v==='jk'&&(UI.tableSt==='NAT'))UI.tableSt=null;render();},
  yardSkip:()=>{yardEnd();},
  royalSkip:()=>{royalEnd();},
  wrCat:d=>{UI.wrCat=d.v;render();},
  troAll:()=>{UI.troAll=!UI.troAll;render();},
  saveVid:()=>saveVideo()
};
function keepStartInputs(){const a=$('#sTrainer'),b=$('#sStable');if(a)UI.start.trainer=a.value;if(b)UI.start.stable=b.value;}
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;const a=t.dataset.act;if(t.type==='checkbox'||t.type==='radio')return;if(ACT[a]){e.preventDefault&&t.tagName!=='INPUT'&&e.preventDefault();ACT[a](t.dataset,e);}});
document.addEventListener('change',e=>{const t=e.target;const a=t.dataset&&t.dataset.act;
  if(a==='showAll'){UI.showAll=t.checked;render();}
  else if(a==='loadFile'){loadBackupFile(t);}
  else if(a==='offerMin'){G.offerMin=+t.value;saveGame();}
  else if(a==='opt'){UI.opts[t.dataset.k]=t.checked;}
  else if(a==='rideIdx'){UI.rideIdx[UI.rid]=+t.dataset.i;}
  else if(a==='tags'&&RV){RV.tags=t.checked;}
  else if(a==='hpick'){UI.hid=t.value;render();}
  else if(a==='cmpPick'&&UI.cmp){compareSheet(UI.cmp.a,t.value);}
  else if(a==='calHorse'){UI.calHorse=t.value||null;render();}
  else if(a==='sSort'){UI.ss=t.value;render();}});
document.addEventListener('input',e=>{if(e.target.id==='effort'&&RV&&RV.R&&RV.R.ctrl)RV.R.ctrl.effort=+e.target.value;});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('#sheetHost').innerHTML&&!AUC){closeSheet();return;}
  if(!RV||RV.mode!=='jockey'||!RV.R||!RV.R.ctrl)return;const c=RV.R.ctrl,k=e.key;
  if(k==='ArrowLeft'||k==='a'){jLaneStep(-1);e.preventDefault();}
  else if(k==='ArrowRight'||k==='d'){jLaneStep(1);e.preventDefault();}
  else if(k==='ArrowUp'||k==='w'){c.posT=null;c.mode=c.mode==='back'?'hold':'push';c.effort={push:.85,hold:.5,back:.2}[c.mode];e.preventDefault();}
  else if(k==='ArrowDown'||k==='s'){c.posT=null;c.mode=c.mode==='push'?'hold':'back';c.effort={push:.85,hold:.5,back:.2}[c.mode];e.preventDefault();}
  else if(k===' '){if(c.goReady)c.go=true;e.preventDefault();}
});
$('#rClose').addEventListener('click',()=>closeRace());
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveGame();});
window.addEventListener('pagehide',()=>{try{saveGame();}catch(e){}});   // iPhone often skips visibilitychange when an app is closed
function engineCheck(){
  const out=$('#ecOut');out.innerHTML='<p class="note">Running 1,000 races…</p>';
  setTimeout(()=>{const r=G.card.find(x=>x.tier==='metro'&&!x.overseas)||G.card[0],field=buildField(r,[]);
    const an=analyse(fieldInput(r,field),GAMEW,{sims:5000,seed:7}),N=1000,wins=new Array(field.length).fill(0),t0=performance.now();
    for(let s=0;s<N;s++)wins[quickRace(an,r.d,s+1).order[0]]++;
    const ms=Math.round(performance.now()-t0),rows=an.rows.map((h,i)=>({i,mc:h.win,lv:wins[i]/N*100})).sort((a,b)=>b.mc-a.mc).slice(0,8);
    const gap=Math.max(...an.rows.map((h,i)=>Math.abs(h.win-wins[i]/N*100)));
    out.innerHTML=`<p class="note">${esc(r.nm)} at ${esc(r.tr)} · pace ${an.scenario} · ${N} live races in ${ms} ms · largest gap <b class="gold">${gap.toFixed(1)} points</b></p><table><thead><tr><th>Horse</th><th class="n">Model win %</th><th class="n">Live win %</th></tr></thead><tbody>${rows.map(x=>`<tr><td>${esc(field[x.i].h.name)}</td><td class="n">${x.mc.toFixed(1)}</td><td class="n">${x.lv.toFixed(1)}</td></tr>`).join('')}</tbody></table>`;},30);
}
/* boot */
render();
if(document.fonts&&document.fonts.load)document.fonts.load('700 20px "Saira Condensed"').then(()=>{if(R3&&RV){buildDyn();buildHorses();}}).catch(()=>{});
try{if(window.claude&&claude.use){
  claude.use('downloads').then(x=>{dl=x||null;}).catch(()=>{});
  claude.use('tts').then(x=>{TTS=x||null;}).catch(()=>{});
  Promise.all([claude.use('db'),claude.use('user')]).then(async([db,user])=>{
    if(!db||!user)return;dbApi=db;userId=await user.id();if(!userId)return;
    cloudMetas();
  }).catch(()=>{});
}}catch(e){}
