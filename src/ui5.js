/* ================= UI 5: campaigns, trophies, hall of fame, charts, vet calls, compare, save slots ================= */

/* ---- campaign planner ---- */
const clsName=c=>(CONFIG.classes[c]||{name:c}).name;
function campaignSheet(id,pick){
  const h=hById(id);if(!h)return;
  if(pick){
    const [a,rid]=pick,goal=cardAt(a).find(r=>r.id===rid);if(!goal)return;
    const steps=planCampaign(h,a,goal),why=targetWhy(h,goal);UI.campDraft={hid:id,steps};
    openSheet(`${sheetHead('Campaign: '+esc(goal.nm))}
    <p class="note" style="margin-top:0">${steps.length>1?`${steps.length-1} lead-up run${steps.length>2?'s':''} about three weeks apart, then the big one. Lead-ups stay where the horse is, moving at most once to the big race's state, and never to SA, WA or Tasmania unless the big race is there. Each run is set as a target, so training peaks for it, and the stable enters it for you in race week.${a-nowAbs()>12?' Until its build-up starts, about 8 weeks before the first run, it keeps racing as normal.':''}`:`It's too close for lead-up runs, so ${esc(h.name)} goes straight to the ${esc(goal.nm)}.`}</p>
    ${campTimeline(h,steps,-1,null,true)}
    ${why?`<p class="note gold">${esc(why)} today. It has to earn that in its lead-ups, or it will skip the ${esc(goal.nm)}.</p>`:''}
    ${h.campaign?`<p class="note">This replaces its current campaign.</p>`:''}
    <div class="row" style="margin-top:12px"><button class="btn pri" data-act="campStart" data-id="${id}">Start campaign</button><button class="btn ghost" data-act="campaign" data-id="${id}">Pick another race</button></div>`);
    return;
  }
  const list=bigRacesFor(h,30);
  openSheet(`${sheetHead('Plan a campaign')}
  <p class="note" style="margin-top:0">Pick a big race up to 30 weeks away for ${esc(h.name)}. The stable picks the lead-up runs and plans the training around them.</p>
  ${list.length?`<div class="list">${list.map(({a,r,why})=>`<button class="li lib" data-act="campPick" data-id="${id}" data-a="${a}" data-rid="${r.id}"><div>
    <div class="t"><span class="gold">★</span> ${esc(r.nm)}${gradeTag(r)}</div>
    <div class="s">${fmtDay(raceDate(r))} · in ${a-nowAbs()} weeks · ${esc(r.tr)}, ${r.st} · ${r.d}m · ${moneyK(r.prize)}${r.wt?' · '+esc(condShort(r)):''}</div>${why?`<div class="s gold">${esc(why)}</div>`:''}</div><span class="chev" aria-hidden="true">›</span></button>`).join('')}</div>`
  :`<div class="empty">No feature races suit ${esc(h.name)} in the next 30 weeks. Win a few races and the big ones open up.</div>`}`);
}
function campTimeline(h,steps,i,res,preview){
  return `<div class="camp">${steps.map((s,k)=>{const done=k<i,cur=k===i,r=res&&res[k];
    const when=k===0?(s.a-nowAbs()<=0?'this week':`in ${s.a-nowAbs()} week${s.a-nowAbs()===1?'':'s'}`):`${s.a-steps[k-1].a} weeks later`;
    const trv=preview&&k===0&&s.st!==h.loc?` · float to ${esc(s.st)} ${moneyK(tripInfo(h.loc,s.st).cost)}`:'';
    return `<div class="cs ${s.kind}${done?' done':''}${cur?' cur':''}"><i aria-hidden="true"></i><div>
      <div class="cn">${s.kind==='goal'?'The goal':'Lead-up '+(k+1)} · ${fmtDay(raceDate(s))} · ${done?'':when}</div>
      <b>${esc(s.nm)}</b><div class="s">${esc(s.tr)}, ${esc(s.st)} · ${s.d}m · ${clsName(s.cls)} · ${moneyK(s.prize)}${trv}</div>
      ${done?`<div class="s ${r&&r.pos===1?'good':''}">${r?`Ran ${ordN(r.pos-1)} of ${r.n}`:'Skipped'}</div>`:''}</div></div>`;}).join('')}</div>`;
}
function campaignHtml(h){
  const c=h.campaign;if(!c)return '';const goal=c.steps[c.steps.length-1];
  return `<div class="card campc"><div class="row" style="justify-content:space-between"><div><div class="note">Campaign · step ${c.i+1} of ${c.steps.length}</div><b style="font:700 22px 'Saira Condensed','Arial Narrow',sans-serif">Building to the ${esc(goal.nm)}</b></div>
  <button class="btn sm ghost" data-act="campCancel" data-id="${h.id}">End campaign</button></div>${campTimeline(h,c.steps,c.i,c.res,false)}</div>`;
}

/* ---- trophies and hall of fame ---- */
const TROPHY={OFF:['#6a5d4f','#463c32'],G1:['#f2c14e','#b8862b'],G2:['#d7dde2','#98a3ab'],G3:['#d9955a','#9c5f2e'],L:['#9fc7b6','#5f8b79']};
function trophySvg(cls,s=56){const [a,b]=TROPHY[cls]||TROPHY.L,id='tg'+cls+s;
  return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
  <path d="M14 6h20v9c0 7-4.5 12-10 12S14 22 14 15z" fill="url(#${id})"/><path d="M14 9H8v3c0 5 3.5 8 7.5 8.5M34 9h6v3c0 5-3.5 8-7.5 8.5" fill="none" stroke="${b}" stroke-width="2.6"/>
  <rect x="21.5" y="26" width="5" height="8" fill="${b}"/><rect x="15" y="34" width="18" height="4.5" rx="1.5" fill="url(#${id})"/><rect x="12" y="38.5" width="24" height="4.5" rx="1.5" fill="${b}"/></svg>`;}
const SPECIAL_TRO=[['Epsom Handicap','epsom'],["Prix de l'Arc de Triomphe",'arc'],['The Everest','everest'],['King Charles III Stakes','kcs'],['Caulfield Cup','ccup'],['W.S. Cox Plate','plate'],['Golden Eagle','eagle'],['Victoria Derby','vderby'],['Melbourne Cup','mcup'],['Japan Cup','jcup'],['Hong Kong Vase','hkvase'],['Hong Kong Sprint','hksprint'],['Hong Kong Cup','hkcup'],['Saudi Cup','scup'],['New Zealand Derby','nzderby'],['Golden Slipper Stakes','slipper'],['Dubai World Cup','dwc'],['AJC Queen Elizabeth Stakes','qes'],['Kentucky Derby','kderby'],['Preakness Stakes','preak'],['Epsom Derby','ederby'],['Belmont Stakes','belmont'],['Gold Cup','ascot'],['Irish Derby','iderby']];   // in the order they come round each season
const TRO_PICS={};let troBusy=false;
const troPic=(k,nm,off)=>{const key=troKey(k,nm);return TRO_PICS[key]?(off?TRO_PICS[key+'~off']:TRO_PICS[key]):null;};
function troBake(key,src){ // the trophy photo with its shadow drawn in, and a grey, dimmed copy for the shelf when it hasn't been won
  const w=src.width,h=src.height,cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');
  c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=w*.05;c.shadowOffsetY=w*.025;c.drawImage(src,0,0,w,h*.975);TRO_PICS[key]=cv.toDataURL('image/png');
  try{const im=c.getImageData(0,0,w,h),d=im.data;for(let i=0;i<d.length;i+=4){const y=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)*.5;d[i]=y*1.06;d[i+1]=y;d[i+2]=y*.9;d[i+3]=d[i+3]*.62;}
    c.putImageData(im,0,0);TRO_PICS[key+'~off']=cv.toDataURL('image/png');}catch(e){TRO_PICS[key+'~off']=TRO_PICS[key];}}
const troShort=nm=>nm==='King Charles III Stakes'?'King Charles III':nm==='Gold Cup'?'Ascot Gold Cup':nm==='AJC Queen Elizabeth Stakes'?'Queen Elizabeth':nm==='W.S. Cox Plate'?'Cox Plate':nm==='Golden Slipper Stakes'?'Golden Slipper':nm==="Prix de l'Arc de Triomphe"?'Arc de Triomphe':nm.replace(/^The /,'');
// each feature trophy is photographed with the year it was last won (this season's, if it hasn't been)
function troYear(nm){const w=(G.trophies||[]).filter(t=>t.nm===nm).sort((a,b)=>b.s-a.s)[0];return w?w.s:G.season;}
const troKey=(k,nm)=>k+':'+troYear(nm);
function trophyHtml(){
  const T=G.trophies||[],cnt=c=>T.filter(t=>t.cls===c).length,yy=s=>`${s}/${String(s+1).slice(2)}`,ys=s=>`${String(s).slice(2)}/${String(s+1).slice(2)}`,SP=new Set(SPECIAL_TRO.map(x=>x[0]));
  const cell=([nm,k])=>{const won=T.filter(t=>t.nm===nm).sort((a,b)=>b.s-a.s),pic=troPic(k,nm,!won.length);
    return `<button class="tsp${won.length?'':' off'}" data-act="troOpen" data-v="${esc(nm)}"><span class="tpic" data-tk="${k}" data-nm="${esc(nm)}">${pic?`<img src="${pic}" alt="" width="112" height="144">`:trophySvg(won.length?'G1':'OFF',40)}</span>
      <b>${esc(nm==='Hong Kong Vase'?'HK Vase':nm==='Hong Kong Sprint'?'HK Sprint':nm==='Hong Kong Cup'?'HK Cup':troShort(nm))}</b><small>${won.length?`${won.length>1?`×${won.length} · `:''}${won.length>1?ys(won[0].s):yy(won[0].s)}`:'Not won'}</small></button>`;};
  const nS=Math.ceil(SPECIAL_TRO.length/5),base=Math.floor(SPECIAL_TRO.length/nS),xtra=SPECIAL_TRO.length%nS,rows=[];for(let i=0,r=0;i<SPECIAL_TRO.length;r++){const n=base+(r<xtra?1:0);rows.push(SPECIAL_TRO.slice(i,i+n));i+=n;}   // even shelves of up to five, in season order
  const shelves=rows.map(row=>`<div class="tshelf">${row.map(cell).join('')}</div>`).join('');
  const groups={};for(const t of T){if(SP.has(t.nm))continue;(groups[t.nm]=groups[t.nm]||[]).push(t);}
  const ord={G1:0,G2:1,G3:2,L:3},list=Object.values(groups).sort((a,b)=>(ord[a[0].cls]??4)-(ord[b[0].cls]??4)||b.length-a.length||b[0].s-a[0].s||a[0].nm.localeCompare(b[0].nm));
  const CAP=8,show=UI.troAll?list:list.slice(0,CAP);
  if(SPECIAL_TRO.some(([nm,k])=>!TRO_PICS[troKey(k,nm)]))setTimeout(troRender,60);
  return `<h2 style="font-size:24px;margin-bottom:4px">Trophy cabinet</h2>
  <div class="mute" style="margin-bottom:8px">${T.length?['G1','G2','G3','L','CUP'].filter(cnt).map(c=>`${cnt(c)} ${clsName(c)}`).join(' · '):'Win a Listed or Group race and its trophy goes here.'}</div>
  <div class="tcab">${shelves}</div>
  ${list.length?`<div class="tgrid">${show.map(g=>{const t=g[0];return `<button class="tt" data-act="troOpen" data-v="${esc(t.nm)}">${trophySvg(t.cls,26)}<div><b>${winFlag(t)}${esc(t.nm)}</b><small>${clsName(t.cls)} · ${g.length>1?`<span class="tx">×${g.length}</span>`:yy(t.s)}</small></div></button>`;}).join('')}</div>
  ${list.length>CAP?`<button class="btn ghost sm" style="margin-top:8px" data-act="troAll">${UI.troAll?'Show fewer':`Show all ${list.length} races`}</button>`:''}`:''}
  ${T.length?`<details class="tlog"><summary>Every win (${T.length})</summary>${T.map(t=>`<div><span>${yy(t.s)}</span><b>${winFlag(t)}${esc(t.nm)}</b><em>${esc(t.cls)}</em><i>${esc(t.h)}</i></div>`).join('')}</details>`:''}`;
}
// tap a trophy: the trophy large, and every time you've won it
function troSheet(nm){
  const T=(G.trophies||[]).filter(t=>t.nm===nm).sort((a,b)=>b.s-a.s),sp=SPECIAL_TRO.find(x=>x[0]===nm),pic=sp&&troPic(sp[1],nm,!T.length),yy=s=>`${s}/${String(s+1).slice(2)}`;
  const cls=T[0]?T[0].cls:'G1',prize=T.reduce((a,t)=>a+(t.prize||0),0);
  openSheet(`${sheetHead(sp?esc(troShort(nm)):winFlag(T[0]||{nm})+esc(nm))}<div class="trobig">${pic?`<img src="${pic}" alt="">`:trophySvg(T.length?cls:'OFF',110)}</div>
  <p class="note" style="text-align:center;margin:6px 0 10px">${T.length?`Won ${T.length===1?'once':T.length+' times'}${prize?` · ${moneyK(prize)} in prize money`:''}`:'Not won yet. Win it and it goes on the shelf in colour.'}</p>
  ${T.length?`<div class="list">${T.map(t=>`<div class="li"><div><div class="t">${esc(t.h)}</div><div class="s">${yy(t.s)} · ${esc(clsName(t.cls))}${t.prize?` · ${moneyK(t.prize)}`:''}</div></div></div>`).join('')}</div>`:''}`);
}
let TRO_STUDIO=null;
function troStudio(g){ // a neutral studio for the cabinet photos, so silver reads as silver rather than picking up the turf
  if(!TRO_STUDIO){TRO_STUDIO=texCanvas(512,256,(c,w,h)=>{const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#9aa0a8');gr.addColorStop(.42,'#eef0f2');gr.addColorStop(.5,'#ffffff');gr.addColorStop(.56,'#8a8f96');gr.addColorStop(1,'#33363b');c.fillStyle=gr;c.fillRect(0,0,w,h);
    c.fillStyle='rgba(255,255,255,.95)';c.fillRect(w*.18,h*.12,70,46);c.fillRect(w*.64,h*.2,54,30);c.fillStyle='rgba(30,32,36,.55)';c.fillRect(w*.42,h*.05,40,90);});TRO_STUDIO.mapping=THREE.EquirectangularReflectionMapping;}
  g.traverse(m=>{if(m.isMesh&&m.material&&m.material.envMap){m.material.envMap=TRO_STUDIO;m.material.needsUpdate=true;}});return g;}
async function troRender(){ // photograph the feature trophies from their 3D models, once a session, for the shelf
  if(troBusy||SPECIAL_TRO.every(([nm,k])=>TRO_PICS[troKey(k,nm)]))return;troBusy=true;let rd=null;
  try{await loadThree();if(!window.THREE)return;const T=THREE,W=112,H=144;
    try{rd=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});}catch(e){return;}
    rd.setPixelRatio(2);rd.setSize(W,H,false);rd.setClearColor(0x000000,0);
    const sc=new T.Scene();sc.add(new T.HemisphereLight('#ffffff','#5a4632',.85));const k1=new T.DirectionalLight('#fff4dc',1.15);k1.position.set(2,4,3);sc.add(k1);const k2=new T.DirectionalLight('#dfe8ff',.45);k2.position.set(-3,2,-1);sc.add(k2);
    const cam=new T.PerspectiveCamera(26,W/H,.01,60),tn=Math.tan(cam.fov*Math.PI/360);
    for(const [nm,k] of SPECIAL_TRO){const key=troKey(k,nm);if(TRO_PICS[key])continue;const g=troStudio(buildTrophy(k,{nm,yr:troYear(nm)}));for(const sp of g.userData.spark||[])g.remove(sp);g.rotation.y=-.3;sc.add(g);g.updateMatrixWorld(true);
      const bx=new T.Box3();g.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh){o.geometry.computeBoundingBox();bx.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));}});const c=bx.getCenter(new T.Vector3()),sz=bx.getSize(new T.Vector3()),d=Math.max(sz.y/(2*tn),Math.max(sz.x,sz.z)/(2*tn*cam.aspect))*1.1+sz.z/2;
      cam.position.set(c.x,c.y+sz.y*.14,c.z+d);cam.lookAt(c);rd.render(sc,cam);troBake(key,rd.domElement);
      sc.remove(g);}
    document.querySelectorAll('.tpic[data-tk]').forEach(el=>{const off=el.closest('.tsp')&&el.closest('.tsp').classList.contains('off'),p=troPic(el.dataset.tk,el.dataset.nm,off);if(p&&!el.querySelector('img'))el.innerHTML=`<img src="${p}" alt="" width="112" height="144">`;});
  }catch(e){console.warn('trophy pics',e);}finally{if(rd){rd.dispose();if(rd.forceContextLoss)rd.forceContextLoss();}troBusy=false;}}
const FATE={retired:'Retired',broodmare:'Broodmare',stud:'At stud',sold:'Sold',returned:'Back to its owner',moved:'Moved stables'};
function hofHtml(){
  const L=[...(G.hof||[])].sort((a,b)=>b.earn-a.earn);
  return `<h2 style="font-size:24px;margin:20px 0 6px">Hall of fame</h2><p class="note" style="margin:0 0 8px">Horses that have left your stable, ranked by prize money.</p>
  ${L.length?`<div class="list">${L.map((x,k)=>{const big=['G1','G2','G3'].filter(c=>x.wins[c]).map(c=>`${x.wins[c]} ${c}`).join(', ');
    return `<div class="li"><div><div class="t">${k<3?`<span class="gold">${k+1}.</span> `:''}${silksSvg(x.silks,22)} ${esc(x.name)}</div><div class="s">${x.rec.s} starts: ${x.rec.w}-${x.rec.p}-${x.rec.t} · ${moneyK(x.earn)} · best rating ${x.best||'—'}${big?` · ${big}`:''}</div><div class="s">${FATE[x.fate]||'Left'} ${x.s}/${String(x.s+1).slice(2)} · by ${esc(x.sire)}</div></div></div>`;}).join('')}</div>`
  :'<div class="empty">Horses join the hall of fame when they retire, go to stud or leave your stable.</div>'}`;
}

/* ---- season charts: two single-series bar lists (wins, prize), no dual axis ---- */
function seasonRows(){const rows=(G.seasonHist||[]).map(x=>({...x}));rows.push({s:G.season,w:G.stats.w,st:G.stats.s,prize:G.stats.prize,g1:G.stats.g1,now:true});return rows.slice(-8);}
function barList(rows,val,fmt,tip){const mx=Math.max(1,...rows.map(val));
  return `<div class="hbars">${rows.map(r=>`<div class="hb" tabindex="0" data-tip="${esc(tip(r))}"><span class="hl">${r.s}/${String(r.s+1).slice(2)}${r.now?' <em>so far</em>':''}</span><span class="ht"><i style="width:${Math.max(val(r)?2:0,val(r)/mx*100)}%"></i></span><b>${fmt(val(r))}</b></div>`).join('')}</div>`;}
function seasonChartsHtml(){
  const rows=seasonRows();
  return `<h2 style="font-size:24px;margin:20px 0 4px">Season by season</h2>
  <h3 class="h3">Wins</h3>${barList(rows,r=>r.w,v=>v,r=>`${r.w} wins from ${r.st} starts${r.st?` (${Math.round(r.w/r.st*100)}%)`:''}${r.g1?` · ${r.g1} Group 1`:''}`)}
  <h3 class="h3">Prize money</h3>${barList(rows,r=>r.prize,moneyK,r=>`${moneyK(r.prize)} from ${r.st} starts`)}`;
}

/* ---- rating history line chart (drawn at the real width after render) ---- */
function ratingChartHtml(h){
  const P=(h.rtHist||[]).filter(x=>x.rt>0);
  if(P.length<2)return `<p class="note" style="margin:6px 0 0">The rating chart fills in once it has raced a couple of times.</p>`;
  return `<div class="rtc" data-chart="rt" data-id="${h.id}" role="img" aria-label="Rating over its last ${P.length} runs, from ${P[0].rt} to ${P[P.length-1].rt}"></div>`;
}
function drawCharts(){
  document.querySelectorAll('[data-chart="rt"]').forEach(el=>{
    const h=hById(el.dataset.id);if(!h)return;const P=(h.rtHist||[]).filter(x=>x.rt>0);if(P.length<2)return;
    const W=Math.max(260,el.clientWidth),H=170,ml=40,mr=22,mt=12,mb=26,iw=W-ml-mr,ih=H-mt-mb;
    let lo=Math.min(...P.map(p=>p.rt)),hi=Math.max(...P.map(p=>p.rt));const pad=Math.max(3,(hi-lo)*.15);lo=Math.floor((lo-pad)/5)*5;hi=Math.ceil((hi+pad)/5)*5;
    const x=k=>ml+8+(P.length===1?(iw-16)/2:k/(P.length-1)*(iw-16)),y=v=>mt+(1-(v-lo)/(hi-lo))*ih;
    const step=(hi-lo)>30?10:5,ticks=[];for(let v=lo;v<=hi;v+=step)ticks.push(v);
    const d=P.map((p,k)=>`${k?'L':'M'}${x(k).toFixed(1)},${y(p.rt).toFixed(1)}`).join('');
    el.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      ${ticks.map(v=>`<line x1="${ml}" x2="${W-mr}" y1="${y(v)}" y2="${y(v)}" stroke="#235646" stroke-width="1"/><text x="${ml-6}" y="${y(v)+4}" text-anchor="end" fill="#9fbcae" font-size="11" font-family="Figtree,sans-serif">${v}</text>`).join('')}
      <text x="${ml}" y="${H-6}" fill="#9fbcae" font-size="11" font-family="Figtree,sans-serif">Wk ${P[0].w}, ${P[0].s}</text>
      <text x="${W-mr}" y="${H-6}" text-anchor="end" fill="#9fbcae" font-size="11" font-family="Figtree,sans-serif">Last run</text>
      <path d="${d}" fill="none" stroke="#ff6a3d" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
      ${P.map((p,k)=>`<circle cx="${x(k)}" cy="${y(p.rt)}" r="${p.pos===1?5:4}" fill="${p.pos===1?'#ff6a3d':'#133a2f'}" stroke="#ff6a3d" stroke-width="2"/>`).join('')}
      <line class="xh" x1="0" x2="0" y1="${mt}" y2="${mt+ih}" stroke="#9fbcae" stroke-width="1" stroke-dasharray="3 3" style="display:none"/>
      <text x="${x(P.length-1)}" y="${y(P[P.length-1].rt)-10}" text-anchor="end" fill="#f5efe1" font-size="12" font-weight="700" font-family="Figtree,sans-serif">${P[P.length-1].rt}</text></svg><div class="tipbox" hidden></div>`;
    const svg=el.querySelector('svg'),tip=el.querySelector('.tipbox'),xh=el.querySelector('.xh');
    const show=ev=>{const b=svg.getBoundingClientRect(),px=ev.clientX-b.left;let k=Math.round((px-ml-8)/(iw-16)*(P.length-1));k=clamp(k,0,P.length-1);const p=P[k];
      xh.setAttribute('x1',x(k));xh.setAttribute('x2',x(k));xh.style.display='';
      tip.hidden=false;tip.innerHTML=`<b>Rating ${p.rt}</b><span>${p.pos?ordN(p.pos-1)+' · ':''}week ${p.w}, ${p.s}/${String(p.s+1).slice(2)}</span>`;
      const tx=clamp(x(k)-tip.offsetWidth/2,0,W-tip.offsetWidth);tip.style.left=tx+'px';tip.style.top=Math.max(0,y(p.rt)-56)+'px';};
    svg.addEventListener('pointermove',show);svg.addEventListener('pointerdown',show);
    svg.addEventListener('pointerleave',()=>{tip.hidden=true;xh.style.display='none';});
  });
}
let chartRT=0;window.addEventListener('resize',()=>{clearTimeout(chartRT);chartRT=setTimeout(()=>{if(G)drawCharts();},150);});

/* ---- vet calls on serious injuries ---- */
function vetCallHtml(h){
  if(h.injury&&h.injury.end)return `<div class="card vetc"><b>${esc(h.name)} won't race again</b><p class="note" style="margin:4px 0 10px">${esc(h.injury.type)}. Retire it to the paddock, the breeding barn or a second career.</p><div class="row"><button class="btn pri" data-act="retire" data-id="${h.id}">Retire ${esc(h.name)}</button></div></div>`;
  if(!h.injury||!h.injury.decide)return '';const o=vetOptions(h);
  return `<div class="card vetc"><b>Vet's call: ${esc(h.name)} has ${esc(h.injury.type)}</b>
  <p class="note" style="margin:4px 0 10px">Surgery gets it back sooner but costs money and carries a small risk. Rest is free but slower, and leaves it a little less sound. If you don't choose this week, it rests.</p>
  <div class="row"><button class="btn pri" data-act="vet" data-id="${h.id}" data-v="surgery">Surgery: ${moneyK(o.surgery.cost)}, ~${o.surgery.weeks} weeks</button><button class="btn" data-act="vet" data-id="${h.id}" data-v="rest">Rest: ~${o.rest.weeks} weeks</button></div></div>`;
}

/* ---- side-by-side comparison ---- */
function scoutView(h){
  if(h.trainer==='me')return h;const k={tal:.65,es:.75,stam:.6,tof:.55,going:.45,temper:.35,travel:.25,sound:.2};
  return {...h,known:k,err:{}};
}
function compareSheet(id,other){
  const a=hById(id)||G.elite.find(x=>x.id===id);if(!a)return;
  const pool=[...myHorses().filter(x=>x!==a&&x.age>=2),...G.elite.filter(x=>x!==a)];
  const b=pool.find(x=>x.id===other)||pool[0];if(!b){toast('Nothing to compare with yet.');return;}
  UI.cmp={a:a.id,b:b.id};
  const A=scoutView(a),B=scoutView(b),list=['Class','Potential','Stamina','Early speed','Finishing kick','Wet tracks','Temperament','Soundness'];
  const head=(h)=>`<div class="cmph">${silksSvg(h.silks,30)}<b>${esc(h.name)}</b><span>${h.age}yo ${SEXN[h.sex]}${h.trainer==='me'?'':' · rival'}</span></div>`;
  const facts=[['Rating',h=>h.rt||'—',h=>h.rt||0],['Record',h=>`${h.rec.s}: ${h.rec.w}-${h.rec.p}-${h.rec.t}`,h=>h.rec.s?h.rec.w/h.rec.s:0],['Prize',h=>moneyK(h.earn||0),h=>h.earn||0],['Best trip',h=>`~${tripOf(scoutView(h)===h?est(h,'stam').v:h.stam)}m`,null]];
  const row=(nm,va,vb,sa,sb)=>`<div class="cmpr"><span class="cn">${nm}</span><b class="${sa!=null&&sa>sb?'win':''}">${va}</b><b class="${sb!=null&&sb>sa?'win':''}">${vb}</b></div>`;
  openSheet(`${sheetHead('Compare')}
  <label class="field" style="margin:0 0 10px">Compare ${esc(a.name)} with<select data-act="cmpPick">${pool.map(x=>`<option value="${x.id}" ${x===b?'selected':''}>${esc(x.name)}${x.trainer==='me'?'':' (rival)'}</option>`).join('')}</select></label>
  <div class="cmpr top"><span></span>${head(a)}${head(b)}</div>
  ${facts.map(([nm,f,sc])=>row(nm,f(a),f(b),sc?sc(a):null,sc?sc(b):null)).join('')}
  ${list.map(nm=>{const S=STATS.find(x=>x.nm===nm);if(!S)return '';const sa=statOf(A,S),sb=statOf(B,S);
    const cell=s=>`<span class="badge ${s.unknown?'':s.tier[2]}">${s.txt}</span>`;
    return `<div class="cmpr"><span class="cn">${nm}</span><b class="${!S.neutral&&!sa.unknown&&!sb.unknown&&sa.mid>sb.mid+2?'win':''}">${cell(sa)}</b><b class="${!S.neutral&&!sa.unknown&&!sb.unknown&&sb.mid>sa.mid+2?'win':''}">${cell(sb)}</b></div>`;}).join('')}
  <p class="note">Out of 99. Rivals are the stable's read from watching them race, so treat their numbers as rough. Ranges narrow as you learn more.</p>`);
}

/* ---- save slots ---- */
const SLOTS=[1,2,3];
function slotSave(n){try{const s=localStorage.getItem(slotKey(n));if(!s)return null;const g=JSON.parse(s);return g&&g.v?g:null;}catch(e){return null;}}
function slotsHtml(){
  const any=SLOTS.some(n=>slotSave(n)||(UI.cloudMeta&&UI.cloudMeta[n]));
  if(!any)return '';
  return `<h2 style="font-size:26px;margin:0 0 10px">Your stables</h2><div class="slots">${SLOTS.map(n=>{const sv=slotSave(n),cm=UI.cloudMeta&&UI.cloudMeta[n],newer=cm&&(!sv||cm.ts>(sv.savedAt||0)+5000);
    if(!sv&&!cm)return `<div class="slot empty"><span class="sn">Slot ${n}</span><span class="mute">Empty</span></div>`;
    const lp=saveProg(sv),cp=saveProg(cm),same=sv&&cm&&cp===lp&&newer,acct=cm&&(cp>lp||same),s=acct?{stable:cm.stable,week:cm.week,season:cm.season}:sv;   // same week but saved later (another device, or changed for you): the account copy leads
    const both=sv&&cm&&cp!==lp?`<div class="note ${acct?'gold':''}">On this device: ${saveWhen(sv)} · In your Claude account: ${saveWhen(cm)}</div>`:same?`<div class="note gold">Your Claude account has a newer copy of this week (saved ${new Date(cm.ts).toLocaleString('en-AU',{weekday:'short',hour:'numeric',minute:'2-digit'})}).</div>`:'';
    return `<div class="slot"><span class="sn">Slot ${n}</span><div class="si"><b>${esc(s.stable)}</b><div class="mute">${saveWhen(s)}${!acct&&sv?` · ${moneyK(sv.money)} · ${sv.horses.filter(h=>h.trainer==='me').length} horses`:''}</div>${both}</div>
    <div class="row">${acct?`<button class="btn pri" data-act="slotCloud" data-v="${n}">Load from account</button>${sv?`<button class="btn sm" data-act="slotLoad" data-v="${n}">${same?"This device's copy":'Earlier copy'}</button>`:''}`
      :`${sv?`<button class="btn pri" data-act="slotLoad" data-v="${n}">Continue</button>`:''}`}<button class="btn sm ghost" data-act="slotDel" data-v="${n}" aria-label="Delete slot ${n}">Delete</button></div></div>`;}).join('')}</div>`;
}
function freeSlot(){return SLOTS.find(n=>!slotSave(n)&&!(UI.cloudMeta&&UI.cloudMeta[n]))||null;}
const cloudPrefix=n=>(n||1)===1?'':`s${n}`;
const saveProg=x=>x?(x.season||0)*100+(x.week||0):-1;
const saveWhen=x=>`Week ${x.week}, ${x.season}/${String(x.season+1).slice(2)}`;
async function cloudMetas(){
  if(!dbApi||!userId)return;UI.cloudMeta={};
  for(const n of SLOTS){try{const m=await dbApi.doc(`data/users/${userId}/${cloudPrefix(n)}savemeta`).get();if(m.exists){const d=m.data();if(d&&d.n)UI.cloudMeta[n]=d;}}catch(e){}}
  if(!G)render();
}
