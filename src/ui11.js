/* ---------- where it likes to run: running position, spot in the run, finish and conditions ---------- */
const ZN=['B','M','P','L'],ZL={B:'Back',M:'Midfield',P:'On pace',L:'Lead'};
const esZone=v=>v>=ES_CUT.L?'L':v>=ES_CUT.P?'P':v>=ES_CUT.M?'M':'B';
const esX=v=>{v=clamp(v);const a=ES_CUT.M,b=ES_CUT.P,c=ES_CUT.L;return v<a?v/a*25:v<b?25+(v-a)/(b-a)*25:v<c?50+(v-b)/(c-b)*25:75+(v-c)/(1-c)*25;};
const seenQ=(h,k)=>(h.quirks||[]).some(q=>q.k===k&&q.seen);
function laneLike(h){const tp=est(h,'temper');
  if(seenQ(h,'crowd'))return {lane:1,txt:'Off the fence, about 2 wide, clear of traffic'};
  if(seenQ(h,'pulls')||(tp.v>.55&&tp.kn>.2))return {lane:0,txt:'On the rail with cover, tucked in behind a horse'};
  return {lane:null,txt:'Happy on the rail or out wide'};}
function finishLike(h){const e=est(h,'tof');if(e.kn<.1)return 'Not seen its finish yet';
  return e.v>.65?'Strong finishing kick: can sprint from a long way out':e.v<.4?'Short burst only: keep it handy and wait for the white line':'A fair finishing burst';}
function tripSpan(h){const st=est(h,'stam');if(st.kn<.1)return null;const bd=tripOf(st.v),tol=380+clamp(st.v)*350;
  return [Math.max(1000,Math.round((bd-.35*tol*1.4)/100)*100),Math.round((bd+.35*tol)/100)*100];}
function groundLike(h){const w=est(h,'going',(h.going[2]+h.going[3])/2);if(w.kn<.1)return null;return w.v>.6?'wet':w.v<.4?'dry':'any';}
function dirLike(h){const e=est(h,'dir',h.dir==='cw'?1:h.dir==='acw'?0:.5);return e.kn<.3?null:e.v>.66?'cw':e.v<.33?'acw':'any';}
function suitsBits(h){const tr=tripSpan(h),g=groundLike(h),d=dirLike(h),out=[];
  out.push(tr?`${tr[0]}–${tr[1]}m`:'trip not known yet');
  if(g)out.push(g==='wet'?'likes it wet':g==='dry'?'wants it dry':'Good to Soft');
  if(d)out.push(d==='any'?'either way round':d==='cw'?'clockwise':'anticlockwise');
  const tk=Object.entries(h.recT||{}).filter(([,o])=>o&&o.w>0).sort((a,b)=>b[1].w-a[1].w).slice(0,2).map(([t,o])=>`${t} (${o.w} win${o.w>1?'s':''})`);
  if(tk.length)out.push('won at '+tk.join(', '));
  return out.join(' · ');}
function todayFit(h,r){ // conditions today against what the stable knows it likes
  const tr=tripSpan(h),g=groundLike(h),d=dirLike(h),out=[];
  if(tr)out.push([`${r.d}m`,r.d>=tr[0]&&r.d<=tr[1]?'y':Math.abs(r.d-(r.d<tr[0]?tr[0]:tr[1]))<=200?'m':'n']);
  if(g&&r.going!=='Synthetic'){const wet=['Soft','Heavy'].includes(r.going);out.push([`${r.going}`,g==='any'?(r.going==='Heavy'?'m':'y'):g==='wet'?(wet?'y':'m'):(wet?'n':'y')]);}
  if(d&&!String(r.st).startsWith('OS:')){const cw=r.dir==='clockwise';out.push([cw?'clockwise':'anticlockwise',d==='any'?'y':(d==='cw')===cw?'y':'n']);}
  return out;}
function patternBar(h,o={}){
  const e=est(h,'es'),z=esZone(e.v),x=esX(e.v),lo=esX(e.v-e.spread),hi=esX(e.v+e.spread),pj=o.proj!=null?esX(o.proj):null;
  return `<div class="pbar" role="img" aria-label="Usually races ${ZL[z].toLowerCase()}${o.today&&o.today!==z?`, today likely ${ZL[o.today].toLowerCase()}`:''}">
  <div class="pz">${ZN.map(k=>`<span class="${k===z?'on':''}${o.today&&k===o.today&&k!==z?' td':''}">${ZL[k]}${o.today&&k===o.today&&k!==z?'<small>today</small>':''}</span>`).join('')}</div>
  <div class="pt">${hi-lo>3?`<i class="rg" style="left:${lo.toFixed(1)}%;width:${(hi-lo).toFixed(1)}%"></i>`:''}${pj!=null?`<i class="ln" style="left:${Math.min(x,pj).toFixed(1)}%;width:${Math.abs(pj-x).toFixed(1)}%"></i><i class="pj" style="left:${pj.toFixed(1)}%"></i>`:''}<i class="mk" style="left:${x.toFixed(1)}%"></i></div>
  <div class="pd"><span>Back of the field</span><span>Running this way →</span></div></div>`;
}
function workProj(h,k){ // where a session would take its early speed if kept up
  const T=CONFIG.training[k];if(!T||!T.dev)return null;const cap=CONFIG.devCap,e=est(h,'es').v;
  if(T.dev.es>0)return {v:clamp(e+Math.max(0,cap-Math.max(0,devOf(h,'es')))),T};
  if(T.dev.es<0){const m=Object.entries(T.dev).find(([,w])=>w>0);return {v:clamp(e+T.dev.es*Math.max(0,cap-Math.max(0,devOf(h,m[0])))),T};}
  return null;}
function patternCard(h,o={}){
  const e=est(h,'es'),z=esZone(e.v),ln=laneLike(h);
  if(e.kn<.08&&!o.r)return `<div class="patc"><div class="row" style="justify-content:space-between"><span class="lbl">Where it likes to run</span><b>Not seen yet</b></div><p class="note" style="margin:4px 0 0">Jump-outs, trials and races will show its pattern.</p></div>`;
  let cap='',proj=null;
  if(o.work){const p=workProj(h,o.work);if(p&&Math.abs(p.v-e.v)>.005){proj=p.v;const z2=esZone(p.v);
    cap=`${p.T.nm} ${p.v>e.v?'moves it up':'drops it back'}${z2!==z?` towards <b>${ZL[z2].toLowerCase()}</b>`:' a little'} as it builds.`;}}
  const fit=o.r?todayFit(h,o.r):[];
  return `<div class="patc"><div class="row" style="justify-content:space-between"><span class="lbl">Where it likes to run</span><b class="pzb">${ZL[z]}${e.kn<.3?' <small>(still learning)</small>':''}</b></div>
  ${patternBar(h,{proj,today:o.e?o.e.nat:null})}${cap?`<p class="note pjn">${cap}</p>`:''}
  ${o.e?`<p class="ptoday">${esc(todayLine(h,o.e,o.n,z,ln))}</p>`:''}
  <dl class="patl"><div><dt>In the run</dt><dd>${esc(ln.txt)}</dd></div><div><dt>Finish</dt><dd>${esc(finishLike(h))}</dd></div><div><dt>Suits</dt><dd>${esc(suitsBits(h))}</dd></div>
  ${o.e&&o.r?prepRow(h)+trackRow(h,o.r,o.e):''}
  ${fit.length?`<div><dt>Today</dt><dd class="fits">${fit.map(([t,v])=>`<span class="ft ${v}">${v==='y'?'✓':v==='m'?'~':'✗'} ${esc(t)}</span>`).join('')}</dd></div>`:''}</dl></div>`;
}
function todayLine(h,e,n,z,ln){
  const nat=e.nat,row=e.row||{};let s=`Barrier ${e.b} of ${n}: `;
  s+=nat===z?`should get its usual ${ZL[z].toLowerCase()} spot.`:`likely ${ZL[nat].toLowerCase()} from this draw (usually ${ZL[z].toLowerCase()}).`;
  if(ln.lane===0&&row.sLane>=1)s+=' Could be caught wide without cover.';
  else if(ln.lane===1&&row.sLane===0&&row.sRank>2)s+=' Could get stuck on the fence in traffic.';
  else if(ln.lane===0&&row.sLane===0)s+=' Should find the rail and cover it likes.';
  return s;}
function patternLine(h){const e=est(h,'es');if(e.kn<.08)return 'Not seen its pattern yet';return `${ZL[esZone(e.v)]} · ${laneLike(h).txt.split(',')[0]} · ${suitsBits(h).split(' · ')[0]}`;}
/* race day: the model's win chance for each way of riding it */
function tacWins(r,d,i){
  const key=d.field.map(e=>e.tac||'').join(',')+'|'+d.field.map(e=>e.b).join(',');
  if(!d.tw||d.tw.key!==key)d.tw={key};if(d.tw[i])return d.tw[i];
  const e=d.field[i],keep=e.tac,out={};
  for(const k of ['L','P','M','B']){e.tac=k;out[k]=analyse(fieldInput(r,d.field),GAMEW,{sims:1000,seed:hash(r.id)}).rows[i].win;}
  e.tac=keep;fieldInput(r,d.field);return d.tw[i]=out;
}
const fmtW=w=>w>=1?Math.round(w)+'%':'<1%';
function tacsHtml(r,d,i){
  const e=d.field[i],tw=tacWins(r,d,i),cur=e.tac&&e.tac!=='auto'?e.tac:e.nat,best=ZN.reduce((a,k)=>tw[k]>tw[a]?k:a,e.nat);
  return `<div class="tacs">${['L','P','M','B'].map(k=>`<button aria-pressed="${cur===k}" data-act="tac" data-i="${i}" data-v="${k===e.nat?'auto':k}"><b>${{L:'Lead',P:'On pace',M:'Midfield',B:'Get back'}[k]}</b><small>${k===e.nat?'<em>Usual</em> · ':''}win ${fmtW(tw[k])}</small></button>`).join('')}</div>
  <p class="note" style="margin:4px 0 0">${cur!==e.nat?`Against its usual pattern: it burns energy ${SR[cur]<SR[e.nat]?'getting forward':'fighting the restraint'}, so it only pays if the pace suits.`:best!==e.nat&&tw[best]-tw[e.nat]>=2?`The pace (${d.an.scenario.toLowerCase()}) may suit ${ZL[best].toLowerCase()} better today, even with the energy it costs.`:'Its usual spot is the best plan today.'} Win chances from the race model.</p>`;
}
