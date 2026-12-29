/* ================= CAREER 4: quirks, stable jockey, forecasts, carnivals, highlights, new training, private offers ================= */

/* ---- quirks: habits the stable finds out about over time ---- */
const QUIRKS={
  gates:{nm:'Plays up in the barriers',fix:'bb',hint:'Can miss the start badly',chance:.35,fixed:.08},
  slow:{nm:'Slow to begin',fix:null,hint:'Always gives the field a start. Jump-outs and trials help a little'},
  pulls:{nm:'Over-races',fix:'cn',hint:'Fights the jockey early and wastes energy',chance:.5,fixed:.15},
  hangs:{nm:'Hangs out in the straight',fix:'sw',hint:'Drifts off a straight line under pressure',chance:.45,fixed:.1},
  lazy:{nm:'Idles in front',fix:'vi',hint:'Switches off once it hits the lead',chance:.5,fixed:.15},
  fresh:{nm:'Goes best fresh',fix:null,hint:'Better first-up from a spell, flat by its third run'},
  crowd:{nm:'Hates being crowded',fix:null,hint:'Races better out wide than on the fence in traffic'}
};
const GEAR={bl:{nm:'Blinkers',note:'Helps a keen horse settle and concentrate'},tt:{nm:'Tongue tie',note:'Helps a horse with a breathing issue'},
  bb:{nm:'Barrier blanket',note:'Calms a horse that plays up in the barriers'},cn:{nm:'Cross-over nose band',note:'Stops a horse over-racing'},
  sw:{nm:'Side winkers',note:'Keeps a horse running straight'},vi:{nm:'Visors',note:'Keeps a lazy horse focused once it hits the front'}};
function rollQuirks(){const ks=Object.keys(QUIRKS),out=[],n=chance(.15)?2:chance(.55)?1:0;while(out.length<n){const k=pick(ks);if(!out.some(q=>q.k===k))out.push({k,seen:false});}return out;}
const hasQ=(h,k)=>!!(h.quirks&&h.quirks.some(q=>q.k===k));
const gearOn=(h,k)=>!!(k&&h.gear&&h.gear[k]);
function seeQuirk(h,k,how){const q=h.quirks&&h.quirks.find(x=>x.k===k);if(!q||q.seen)return false;q.seen=true;if(how)news(`${h.name} ${how}`);autoGear(h);return true;}
function raceMods(field,an,seed){
  const rr=mulberry((seed|0)*7+11),ch=p=>rr()<p;
  return field.map((e,i)=>{
    if(!e.mine||!e.h.quirks||!e.h.quirks.length)return null;
    const h=e.h,row=an.rows[i],m={startL:0,dP:0,hang:false,pulls:false,ev:[]};
    for(const q of h.quirks){const Q=QUIRKS[q.k];if(!Q)continue;const tr=1-.6*(q.prog||0),p=(Q.chance!=null?(gearOn(h,Q.fix)?Q.fixed:Q.chance):1)*tr;
      const gt=traitsOf(e.j).includes('gate')?.55:1,cm=traitsOf(e.j).includes('calm')?.5:1;
      if(q.k==='gates'&&ch(p)){const L=+((1.8+rr()*2.4)*gt).toFixed(1);m.startL+=L;m.dP-=L*.016;m.ev.push({k:'gates',L});}
      else if(q.k==='slow'){const L=+((.8+rr()*.8)*(h.trialled?.8:1)*gt*tr).toFixed(1);m.startL+=L;m.dP-=L*.012;m.ev.push({k:'slow',L});}
      else if(q.k==='pulls'&&ch(p*cm)){m.dP-=.032;m.pulls=true;m.ev.push({k:'pulls'});}
      else if(q.k==='hangs'&&ch(p)){m.dP-=.028;m.hang=true;m.ev.push({k:'hangs'});}
      else if(q.k==='lazy'&&['L','P'].includes(row.st)&&ch(p)){m.dP-=.024;m.ev.push({k:'lazy'});}
      else if(q.k==='fresh'){const prep=prepNext(h);if(prep===1){m.dP+=.03;m.ev.push({k:'fresh',up:1});}else if(prep>=3){m.dP-=.022;m.ev.push({k:'fresh',up:prep});}}
      else if(q.k==='crowd'&&row.sLane===0&&row.sRank>2&&rr()<tr){m.dP-=.03;m.ev.push({k:'crowd'});}}
    return m.ev.length?m:null;});
}
function quirkTrial(h,kind){ // jump-outs and trials can show up barrier habits
  for(const q of h.quirks||[]){if(q.seen)continue;
    if(q.k==='gates'&&chance(kind==='trial'?.6:.45))seeQuirk(h,'gates','played up in the barriers at the '+(kind==='trial'?'trial':'jump-out')+'. A barrier blanket might help.');
    else if(q.k==='slow'&&chance(.55))seeQuirk(h,'slow','was slow to begin again at the '+(kind==='trial'?'trial':'jump-out')+'.');
    else if(q.k==='pulls'&&chance(.3))seeQuirk(h,'pulls','over-raced at the '+(kind==='trial'?'trial':'jump-out')+'.');}
}

/* ---- stable jockey: a retainer, familiarity, form, suspensions and injuries ---- */
function jockeyById(id){for(const st of Object.keys(G.jockeys||{}))for(const j of G.jockeys[st])if(j.id===id)return j;return null;}
const retainFee=j=>Math.round((600+j.skill**3*5200)/100)*100;
function retained(){return G.retainer?jockeyById(G.retainer.jid):null;}
const isRetained=j=>!!(G.retainer&&j&&j.id===G.retainer.jid);
function famOf(h,j){return Math.min(1,((h.jr&&h.jr[j.id])||0)/3);}
function connBonus(e){const j=e.j||{};let b=.04*(j.form||0);if(e.mine)b+=.05*famOf(e.h,j)+(isRetained(j)?.03:0);return b;}
function signJockey(j){if(G.retainer)releaseJockey(true);G.retainer={jid:j.id,since:nowAbs(),fee:retainFee(j),rides:0,wins:0};news(`${j.name} signs on as ${G.stable}'s stable jockey (${moneyK(G.retainer.fee)} a week).`);}
function releaseJockey(quiet){const j=retained();if(!G.retainer)return;book(`${j?j.name:'Jockey'}: release payment`,-G.retainer.fee*2);if(!quiet&&j)news(`${j.name} is no longer ${G.stable}'s stable jockey.`);G.retainer=null;}
function jockeyWeekly(){
  for(const st of Object.keys(G.jockeys||{}))for(const j of G.jockeys[st]){
    j.form=+clamp((j.form||0)*.85+gauss()*.22,-1,1).toFixed(2);
    if(j.out){j.out.w--;if(j.out.w<=0){if(isRetained(j))news(`Your stable jockey ${j.name} is back riding.`);j.out=null;}continue;}
    const r=rnd();if(r<.006)j.out={k:'sus',w:ri(1,3)};else if(r<.009)j.out={k:'inj',w:ri(2,6)};
    if(j.out&&isRetained(j))news(`Your stable jockey ${j.name} has been ${j.out.k==='sus'?`suspended for ${j.out.w} week${j.out.w>1?'s':''} for careless riding`:`hurt in a fall and will miss about ${j.out.w} weeks`}.`);}
  if(G.retainer){const j=retained();if(!j){G.retainer=null;return;}book(`Stable jockey retainer: ${j.name}`,-G.retainer.fee*DF().cost);}
}
const formWord=f=>f>.45?'Red hot':f>.15?'In form':f<-.45?'Out of form':f<-.15?'Struggling':'Steady';

/* ---- track forecasts ---- */
function rainOf(r){
  if(!r||r.overseas)return null;
  const u=(hash(G.seed+':rain:'+r.season+':'+r.wk+':'+r.tr+':'+r.dow)%1000)/1000,band=wetOf(r.st,r.wk)*.42; // a rain band crosses some meetings; most weeks are fine
  let p=u<band?.4+u/band*.5:Math.pow((u-band)/(1-band),1.6)*.25;if(['Soft','Heavy'].includes(r.going))p=Math.min(.9,p+.08);
  return Math.round(p*20)*5;
}
function forecastOf(r){
  const p=rainOf(r);if(p==null)return null;const a=absWeek(r.season,r.wk);if(a<nowAbs()||a>nowAbs()+1)return null;
  if(r.was||(G.weatherWk===nowAbs()&&a===nowAbs()))return {p,txt:`Track rating confirmed: ${goingTxt(r)}`,wet:['Soft','Heavy'].includes(r.going),done:true};
  const gi=GOINGS.indexOf(r.going);
  if(p>=60){const ng=GOINGS[Math.min(3,gi+(p>=80?2:1))];return {p,wet:true,txt:`Rain likely (${p}%): could be ${ng} by race day`};}
  if(p>=30)return {p,wet:gi>=2,txt:`Showers possible (${p}%): ${r.going} now, could get softer`};
  if(gi>=2&&p<=15)return {p,wet:false,txt:`Fine (${p}% rain): the track should dry out`};
  return {p,wet:gi>=2,txt:`Fine (${p}% rain): expect ${r.going}`};
}

/* ---- carnivals ---- */
const CARNIVALS=[{k:'spring',nm:'Spring Carnival',from:5,to:15},{k:'autumn',nm:'Autumn Carnival',from:29,to:37}];
const carnOf=wk=>CARNIVALS.find(c=>wk>=c.from&&wk<=c.to)||null;
function carnRecord(r,e,k,prize){
  const c=carnOf(r.wk);if(!c||r.overseas||!STAKES.includes(r.cls))return;
  const t=e.mine?'me':e.h.trainer;if(!t||(t!=='me'&&!G.rivals.some(x=>x.id===t)))return;
  const key=`${r.season}-${c.k}`,C=(G.carn=G.carn||{})[key]||(G.carn[key]={w:{},p:{},g1:{}});
  if(k===0){C.w[t]=(C.w[t]||0)+1;if(r.cls==='G1')C.g1[t]=(C.g1[t]||0)+1;}if(prize)C.p[t]=(C.p[t]||0)+prize;
}
function carnTable(key){
  const C=(G.carn||{})[key];if(!C)return [];const keys=new Set([...Object.keys(C.w),...Object.keys(C.p)]);
  return [...keys].map(t=>{const rv=G.rivals.find(x=>x.id===t);return {t,st:t==='me'?G.home:rv?rv.st:'',name:t==='me'?G.stable:(rv||{name:'Unknown stable'}).name,w:C.w[t]||0,g1:C.g1[t]||0,p:Math.round(C.p[t]||0)};}).sort((a,b)=>b.w-a.w||b.g1-a.g1||b.p-a.p);
}
function carnWeekly(){
  const c=CARNIVALS.find(x=>x.to===G.week);if(!c)return;const key=`${G.season}-${c.k}`,T=carnTable(key);if(!T.length)return;
  const pos=T.findIndex(x=>x.t==='me'),me=pos>=0?T[pos]:null;
  (G.carnAwards=G.carnAwards||[]).unshift({s:G.season,nm:c.nm,pos:pos+1,of:T.length,w:me?me.w:0,p:me?me.p:0,champ:T[0].name});G.carnAwards=G.carnAwards.slice(0,12);
  if(pos===0){addXp(300);book(`${c.nm}: leading stable bonus`,50000);news(`🏆 ${G.stable} is the leading stable of the ${c.nm} with ${me.w} stakes win${me.w===1?'':'s'}.`);(G.toasts||(G.toasts=[])).push(`Leading stable of the ${c.nm}!`);}
  else news(`${T[0].name} is the leading stable of the ${c.nm}${me&&me.w?`. ${G.stable} finished ${ordN(pos)}`:''}.`);
  for(const k of Object.keys(G.carn))if(+k.split('-')[0]<G.season-1)delete G.carn[k];
}

/* ---- season highlights: compact clips of your wins ---- */
const clipScore=r=>({G1:100,G2:70,G3:50,L:35}[r.cls]||Math.min(30,r.prize/20000));
function packClip(frames,D,n){
  let t0=null;for(const f of frames){let mx=-1e9;for(const v of f.d)if(v>mx)mx=v;if(mx>=D-480){t0=f.rt;break;}}if(t0==null)return null;
  const pick2=[];let next=t0;for(const f of frames){if(f.rt<t0)continue;if(f.rt>=next){pick2.push(f);next+=1/6;}}
  const per=1+2*n,arr=new Int16Array(pick2.length*per);
  pick2.forEach((f,k)=>{const o=k*per;arr[o]=Math.round((f.rt-t0)*100);for(let i=0;i<n;i++){arr[o+1+i]=Math.round((f.d[i]-(D-500))*10);arr[o+1+n+i]=Math.round(f.L[i]*40);}});
  const by=new Uint8Array(arr.buffer);let s='';for(let i=0;i<by.length;i+=8192)s+=String.fromCharCode.apply(null,by.subarray(i,i+8192));
  return btoa(s);
}
function unpackClip(c){
  const s=atob(c.data),by=new Uint8Array(s.length);for(let i=0;i<s.length;i++)by[i]=s.charCodeAt(i);
  const arr=new Int16Array(by.buffer),n=c.field.length,per=1+2*n,out=[];
  for(let o=0;o+per<=arr.length;o+=per){const d=new Float32Array(n),L=new Float32Array(n);for(let i=0;i<n;i++){d[i]=arr[o+1+i]/10+(c.d-500);L[i]=arr[o+1+n+i]/40;}out.push({rt:arr[o]/100,d,L});}
  return out;
}
function saveHighlight(r,field,res,frames){
  if(!frames||!frames.length)return;const w=res.order[0];if(!field[w]||!field[w].mine)return;
  const data=packClip(frames,r.d,field.length);if(!data)return;
  const clip={s:G.season,w:G.week,nm:r.nm,tr:r.tr,st:r.st,d:r.d,going:r.going,goingN:r.goingN,dir:r.dir,cls:r.cls,prize:r.prize,winner:w,
    order:res.order.slice(0,3),mg:res.margins.slice(0,3).map(x=>+x.toFixed(2)),score:clipScore(r),
    field:field.map(e=>({n:e.n,name:e.h.name,silks:e.h.silks,mine:!!e.mine})),data};
  G.hl=(G.hl||[]).filter(x=>!(x.s===clip.s&&x.w===clip.w&&x.nm===clip.nm));G.hl.push(clip);
  for(const s of new Set(G.hl.map(x=>x.s))){const mine=G.hl.filter(x=>x.s===s).sort((a,b)=>b.score-a.score||b.w-a.w);if(mine.length>6){const drop=new Set(mine.slice(6));G.hl=G.hl.filter(x=>!drop.has(x));}}
  G.hl=G.hl.filter(x=>x.s>=G.season-1);
}

/* ---- training extras: beach, swimming, the pre-training farm ---- */
function farmWeek(h){hbook(h,`${h.name}: pre-training farm`,-CONFIG.training.farm.cost*DF().cost);h.cond=h.cond>60?Math.max(60,h.cond-4):Math.min(60,h.cond+5);h.fatigue=Math.max(0,h.fatigue-.42);h.spellWk=(h.spellWk||0)+1;}

/* ---- private offers for other stables' horses ---- */
function askOf(h){return Math.round(valueOf(h)*(h.elite?1.6:1.25)/1000)*1000;}
const offerChance=(h,amt)=>clamp((amt/askOf(h)-.75)/.5);
function canOffer(h){return !h.offerWk||nowAbs()-h.offerWk>=4;}
function makeOffer(h,amt){
  h.offerWk=nowAbs();const p=offerChance(h,amt),yes=rnd()<p;
  if(yes)return {ok:true};
  const ask=askOf(h);if(amt>=ask*.85&&chance(.6))return {ok:false,counter:Math.round(ask*(.97+rnd()*.1)/1000)*1000};
  return {ok:false};
}
function buyFromRival(h,price,how){
  if(!h||h.trainer==='me'||G.horses.includes(h)||G.horses.some(x=>x.id===h.id))return false;   // already yours: a second tap mustn't buy it again
  const from=(G.rivals.find(x=>x.id===h.trainer)||{name:'its trainer'}).name;
  if(h.elite){G.elite=G.elite.filter(x=>x!==h);h.elite=false;}
  h.hist=h.hist||[];h.recD=h.recD||{};h.recT=h.recT||{};h.recG=h.recG||{};h.wins=h.wins||{};h.earn=h.earn||0;
  h.known=Object.fromEntries(KEYS.map(k=>[k,k==='tal'?.45:k==='dir'||k==='travel'?.1:.3]));h.err=Object.fromEntries(KEYS.map(k=>[k,rnd()*2-1]));
  h.quirks=h.quirks||rollQuirks();h.status='training';h.injury=null;h.training='gallop';h.cond=Math.max(55,h.cond||60);h.fatigue=Math.min(h.fatigue||0,.3);
  how=how||{mode:'own',share:1};if(how.mode==='own'&&(how.share??1)>=1)h.owner=null;   // yours outright: its old owners are gone
  const buyer=how.mode==='owner'?((G.ownerReqs.find(x=>x.id===how.ownerId)||{}).name||'an owner'):null;
  acquire(h,price,how);G.news.shift();news(buyer?`${from} sells ${h.name} to ${buyer} for ${moneyK(price)}. It moves to ${G.stable}.`:`${from} sells ${h.name} to ${G.stable} for ${moneyK(price)}.`);
}
