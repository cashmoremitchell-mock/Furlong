/* ---------- skill work: the training menu, work focus and what it has built ---------- */
function devNote(h,k){const a=k==='going'?'wet':k;if(!DEVK[a])return '';const p=devPts(h,a);return Math.abs(p)>=1?` · ${p>0?'+':'−'}${Math.abs(p)} from work`:'';}
function devLine(h,T){
  const capP=Math.round(CONFIG.devCap*100),out=[];
  for(const [a,w] of Object.entries(T.dev||{})){const p=devPts(h,a);
    out.push(w>0?`<span class="dv up">${DEVK[a]} ↑${p>0?` · +${p} of ${capP} so far`:''}</span>`:`<span class="dv dn">${DEVK[a]} ↓ a little${p<0?` · ${p} so far`:''}</span>`);}
  for(const q of (h.quirks||[]))if(q.seen&&(T.fix||[]).includes(q.k))out.push(`<span class="dv up">Fixing: ${esc(QUIRKS[q.k].nm.toLowerCase())}${q.prog?` · ${Math.round(q.prog*100)}%`:''}</span>`);
  if(T.fix&&!out.some(x=>x.includes('Fixing')))out.push(`<span class="dv">Works on: ${T.fix.map(k=>QUIRKS[k].nm.toLowerCase()).join(', ')}</span>`);
  return out.join('');
}
function trainOpt(h,k,t,fm){
  const proj=k==='spell'?Math.max(18,h.cond-12):clamp(h.cond+t.cond*(1+.4*fm)+facCondBonus(h,k),0,t.cap||100);
  const noFac=t.fac&&!hasFac(t.fac,h),dis=(t.minCond&&h.cond<t.minCond)||noFac;
  return `<button class="opt" aria-pressed="${h.training===k}" data-act="train" data-id="${h.id}" data-v="${k}" ${dis?'disabled':''}><b>${t.nm}</b><span>${noFac?'Needs the uphill gallop (More › Facilities)':t.minCond&&h.cond<t.minCond?`Needs ${t.minCond}% fitness`:`Fitness → ${Math.round(proj)}% · ${riskWord(k)}`}</span>${t.grp==='skill'?devLine(h,t):''}<span>${t.note}</span></button>`;
}
function manualTrainHtml(h){
  const fm=staffSkill('foreman');
  return [['fit','Fitness'],['skill','Skill work: fitness plus one part of the horse'],['test','Trials'],['rest','Breaks']].map(([g,l])=>
    `<div class="lbl tgl">${l}</div><div class="opts">${g==='rest'?breakOpts(h):Object.entries(CONFIG.training).filter(([,t])=>t.grp===g).map(([k,t])=>trainOpt(h,k,t,fm)).join('')}</div>${g==='fit'&&h.training==='mate'?mateHtml(h):''}`).join('');
}
function mateHtml(h){
  const ms=G.horses.filter(m=>m.trainer==='me'&&m!==h&&!m.injury&&m.status==='training');
  if(!ms.length)return `<p class="note">No stablemates in work to gallop with: this week counts as normal gallops.</p>`;
  return `<div class="lbl" style="margin-top:8px">Work mate</div><div class="list">${ms.map(m=>{const rel=mateRel(h,m),k=rel>=3?['up','Better: lifts its class and sharpens its kick']:rel<=-3?['dn','Weaker: builds its confidence and calms it']:['','Similar: a solid hit-out'];
    return `<div class="li${h.mateId===m.id?' on':''}"><div><div class="t">${esc(m.name)}${h.mateId===m.id?' <span class="pill g">Working together</span>':''}</div><div class="s">${k[1]}</div></div><button class="btn sm${h.mateId===m.id?'':' pri'}" data-act="pickMate" data-id="${h.id}" data-v="${m.id}" ${h.mateId===m.id?'disabled':''}>${h.mateId===m.id?'Chosen':'Choose'}</button></div>`;}).join('')}</div>`;
}
function focusText(h,T){
  const capP=Math.round(CONFIG.devCap*100),bits=Object.entries(T.dev||{}).map(([a,w])=>{const p=devPts(h,a);return w>0?`builds ${DEVK[a].toLowerCase()}${p>0?` (+${p} of ${capP} so far)`:''}`:`costs a little ${DEVK[a].toLowerCase()}${p<0?` (${p} so far)`:''}`;});
  if(T.fix)bits.push(`works on ${T.fix.map(k=>QUIRKS[k].nm.toLowerCase()).join(', ')}`);
  return bits.join(', ');
}
function focusHtml(h){
  const cur=focusOf(h),sug=focusSuggest(h),T=cur&&CONFIG.training[cur];
  const ks=Object.entries(CONFIG.training).filter(([k,t])=>t.grp==='skill'&&(!t.fac||hasFac(t.fac,h)));
  const chips=[['',planOf(h)==='auto'?'Assistant decides':'Fitness only'],...ks.map(([k,t])=>[k,t.fo])];
  return `<div class="focus"><span class="lbl">Work focus</span>
  <div class="fchips">${chips.map(([k,l])=>`<button aria-pressed="${(cur||'')===k}" class="${k===sug.k?'sug':''}" data-act="focus" data-id="${h.id}" data-v="${k}">${esc(l)}</button>`).join('')}</div>
  <p class="note" style="margin:0">${T?`Gallop weeks become <b>${esc(T.nm.toLowerCase())}</b> when its fitness allows: ${esc(focusText(h,T))}.`:planOf(h)==='auto'?'Once it is fit, the assistant picks its skill work and work mates itself. Choose a focus here to override it.':'Gallop weeks build fitness only.'}</p>
  ${sug.k!==cur?`<p class="note" style="margin:4px 0 0"><span class="sgdot"></span>Suggested: <b>${esc(CONFIG.training[sug.k].fo)}</b>, as ${esc(sug.why)}.</p>`:''}</div>`;
}
