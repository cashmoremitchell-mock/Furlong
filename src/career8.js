/* ---- skill work: training that develops one part of a horse, and works on its habits ---- */
const DEVK={es:'Early speed',stam:'Stamina',tof:'Finishing kick',temper:'Temperament',wet:'Wet tracks'};
const FIXBY={pulls:'settle',gates:'gates',slow:'gates',crowd:'company',lazy:'company',hangs:'company'};
const devOf=(h,k)=>(h.dev&&h.dev[k])||0;
const devPts=(h,k)=>Math.round(devOf(h,k)*100);
function devApply(h,k,d){ // returns the change that actually took (values stay within 0–1)
  if(k==='es'){const v=h.es;h.es=clamp(v+d);return h.es-v;}
  if(k==='tof'){const v=h.tof;h.tof=clamp(v+d);return h.tof-v;}
  if(k==='temper'){const v=h.temper;h.temper=clamp(v-d);return v-h.temper;}
  if(k==='stam'){const v=h.stam;h.stam=clamp(v+d);h.bestDist=clamp(Math.round(h.bestDist+(h.stam-v)*2000),1000,3200);return h.stam-v;}
  if(k==='wet'){const v=(h.going[2]+h.going[3])/2;h.going[2]=clamp(h.going[2]+d);h.going[3]=clamp(h.going[3]+d);return (h.going[2]+h.going[3])/2-v;}
  return 0;
}
const workAgeF=h=>h.age<=3?1.25:h.age<=5?1:.7;
function workWeek(h,k){ // called from the weekly loop after the fitness gain
  const T=CONFIG.training[k];if(!T||(!T.dev&&!T.fix))return;
  const fm=staffSkill('foreman'),cap=CONFIG.devCap,f=CONFIG.devRate*(1+.5*fm)*workAgeF(h)*(h.cond<50?.5:1)*tskDev(h);
  h.dev=h.dev||{};
  let main=0; // the trade-off (a negative weight) scales with what the main work actually gained
  for(const [a,w] of Object.entries(T.dev||{}).sort((x,y)=>y[1]-x[1])){
    const cur=h.dev[a]||0;let d;
    if(w>0){d=f*w*Math.max(0,1-Math.max(0,cur)/cap);main=Math.max(main,d);}else{d=Math.max(-cap-cur,w*main);}
    if(Math.abs(d)<1e-4)continue;
    d=devApply(h,a,d);if(Math.abs(d)<1e-4)continue;if(w>0)main=Math.min(main,d);
    const before=Math.floor(Math.max(0,cur)*20);h.dev[a]=+(cur+d).toFixed(4);
    reveal(h,a==='wet'?'going':a,.03);
    if(w>0&&Math.floor(Math.max(0,h.dev[a])*20)>before)news(`${h.name} is coming on from its ${T.nm.toLowerCase()}: ${DEVK[a].toLowerCase()} +${devPts(h,a)} so far.`);
  }
  for(const q of (h.quirks||[]))if((T.fix||[]).includes(q.k)){
    q.prog=Math.min(1,(q.prog||0)+(.08+.04*fm)*workAgeF(h)*(h.cond<50?.5:1)*(1+.08*rkE('dev')));
    if(q.prog>=1){h.quirks=h.quirks.filter(x=>x!==q);news(q.seen?`${h.name} has been cured of a habit by its ${T.nm.toLowerCase()}: no longer "${QUIRKS[q.k].nm.toLowerCase()}".`:`${h.name}'s ${T.nm.toLowerCase()} has ironed out a habit the stable hadn't spotted in races yet.`);}
  }
}
/* the race-program / foreman focus: which skill session replaces ordinary gallops */
function focusOk(h,k){const T=CONFIG.training[k];return !!T&&T.grp==='skill'&&(!T.fac||hasFac(T.fac,h));}
const focusOf=h=>h.focus&&focusOk(h,h.focus)?h.focus:null;
function focusSuggest(h){
  const seen=(h.quirks||[]).filter(q=>q.seen&&FIXBY[q.k]);
  if(seen.length){const q=seen[0];return {k:FIXBY[q.k],why:`it ${QUIRKS[q.k].nm.toLowerCase()}`};}
  const t=h.target,es=est(h,'es'),st=est(h,'stam'),wt=est(h,'going',(h.going[2]+h.going[3])/2),tp=est(h,'temper');
  if(t&&!String(t.st).startsWith('OS:')){const bd=Math.round((1000+clamp(st.v)*2000)/100)*100;
    if(t.d>=bd+200)return {k:hasFac('hill',h)?'hillreps':'stay',why:`the ${t.d}m target is past its best trip (about ${bd}m)`};
    if(t.d<=1300&&es.v<.55)return {k:'speed',why:`a ${t.d}m sprint needs a quick jump`};
    const w=t.wk;if((w>=44||w<=8)&&wt.v<.5)return {k:'wet',why:'its target falls in the wet winter months'};}
  if(tp.v>.6&&tp.kn>.2)return {k:'settle',why:'it can over-race'};
  if(es.v<.35&&es.kn>.2)return {k:'speed',why:'it tends to get back early'};
  return {k:hasFac('hill',h)?'hillreps':'kick',why:'a sharper finish helps in any race'};
}
