/* ---------- calendar: a bar for the horse you're placing ---------- */
function calHorseBar(h){
  const tr=tripSpan(h),g=groundLike(h),d=dirLike(h),e=est(h,'es'),last=h.hist.slice(-4).map(x=>x.pos>9?'0':String(x.pos)).join('-');
  const RUN={L:'Leader',P:'On-pace',M:'Midfield',B:'Backmarker'};
  const chip=(v,dim,tip)=>`<span class="hbc${dim?' dim':''}" title="${tip}">${v}</span>`;
  const chips=[
    chip(tr?`Best ${tr[0]}–${tr[1]}m`:'Trip unknown',!tr,'Distances it is best at'),
    chip(g?(g==='wet'?'Likes it wet':g==='dry'?'Wants it dry':'Good to Soft'):'Ground unknown',!g,'Track conditions it likes'),
    chip(e.kn<.08?'Style unknown':RUN[esZone(e.v)],e.kn<.08,'Where it races'),
    d?chip(d==='any'?'Either way':d==='cw'?'Clockwise':'Anticlockwise',false,'Which way round it likes to race'):''].join('');
  const rt=h.rt?`<b>${h.rt}</b><small>Rating</small>`:`<b class="nr">–</b><small>${h.rec.s?'Maiden':'Unraced'}</small>`;
  return `<div class="hbar click" data-act="horse" data-id="${h.id}" aria-label="${esc(h.name)}: open profile">
  <div class="hbpic">${horseSvg(h)}</div>
  <div class="hbm"><div class="hbn"><b>${esc(h.name)}</b></div>
    <div class="hbs">${h.age}yo ${SEXN[h.sex]} · ${typeOf(h)}${last?` · ${last}`:''}</div>
    <div class="hbs2">${statusPill(h)}<span>Fit ${Math.round(h.cond)}</span></div></div>
  <div class="hbr">${rt}</div>
  <div class="hbcs">${chips}</div></div>`;
}
/* keep sticky bars below the header (and the desktop tab bar) */
function stickyTop(){const mb=document.querySelector('.tabs [data-v="more"]');if(mb&&G)mb.classList.toggle('dot',tskPts()>0);const t=document.querySelector('.top'),tb=document.querySelector('.tabs');let y=t?t.offsetHeight:0;
  if(tb){const cs=getComputedStyle(tb);if(cs.position==='sticky'&&cs.bottom==='auto')y+=tb.offsetHeight;}
  document.documentElement.style.setProperty('--toph',y+'px');}

/* a tried horse on the market */
function marketView(){
  const i=(G.market||[]).findIndex(m=>m.h.id===UI.mid);
  if(i<0){const own=G.horses.find(x=>x.id===UI.mid&&x.trainer==='me');if(own){UI.view='horse';UI.hid=own.id;return profileHtml();}
    UI.view=null;UI.tab='sales';toast('That horse has left the market.');return salesHtml();}
  const m=G.market[i],h=m.h,room=hasRoom(),cash=G.money>=m.price;
  const acts=`<div class="row"><button class="btn pri" data-act="buyMarket" data-i="${i}" ${room?'':'disabled'}>Buy ${esc(h.name)}: ${moneyK(m.price)}</button></div>${room?'':'<p class="note bad" style="margin:6px 0 0">Your stable is full: sell or retire a horse to make room.</p>'}${room&&!cash?`<p class="note" style="margin:6px 0 0">You have ${moneyK(G.money)} in the bank: bring in owners to share the cost.</p>`:''}`;
  return prospectHtml(h,{back:'‹ Sales',backTab:'sales',tag:`<span class="pill b">For sale · ${moneyK(m.price)}</span>`,
    banner:`A tried horse for sale in ${esc(locName(h.loc))}. ${h.rec.s?`${h.rec.s} start${h.rec.s>1?'s':''}: ${h.rec.w} win${h.rec.w===1?'':'s'}, ${h.rec.p} second${h.rec.p===1?'':'s'}, ${h.rec.t} third${h.rec.t===1?'':'s'}.`:'Unraced.'} The market changes every two weeks.`,
    extra:[['Price',moneyK(m.price)]],note:'Buy it outright or bring in owners to share the cost, the same as at a sale.',acts});
}

/* calendar day dots: which kinds of race a day holds for this horse */
function calDots(h,ms,fits,mode){
  const k={feat:false,featOk:false,well:false,comp:false,other:false};
  for(const mt of ms)for(const r of mt.races){
    if(r.feature){k.feat=true;if(h&&fits(r,mode))k.featOk=true;}
    if(!h){if(!r.feature)k.other=true;continue;}
    if(!fits(r,mode))continue;
    const g=raceGrade(h,r);if(g==='well')k.well=true;else if(g==='comp')k.comp=true;else if(!r.feature)k.other=true;}
  if(!h)k.featOk=true;
  return k;}
function raceGrade(h,r){const ch=classHint(h,r);if(!ch.t)return '';const sp=est(h,'tal').spread*.8;return ch.d-sp>=4?'well':ch.d>=-5?'comp':'';}
