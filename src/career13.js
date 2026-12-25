/* ================= CAREER 13: market, families, insurance, bleeders, a steadier start ================= */

/* ---- racing families: a dam's foals carry her name and her record ---- */
function famNote(h,k,r){ // after any result: wins and stakes wins build the dam's family record
  if(!h||!h.dam||h.temp)return;const F=G.fam||(G.fam={}),f=F[h.dam]||(F[h.dam]={n:0,w:0,sw:0,best:'',bestV:0,names:[],q:0});
  if(!f.names.includes(h.name)){f.names.unshift(h.name);f.names=f.names.slice(0,4);f.n++;f.q=f.q?(f.q*.7+h.talent*.3):h.talent;}
  if(k===0){f.w++;if(['L','G3','G2','G1'].includes(r.cls)){f.sw++;const v={L:1,G3:2,G2:3,G1:4}[r.cls];if(v>=f.bestV){f.bestV=v;f.best=`${h.name} (${CONFIG.classes[r.cls].name} winner)`;}}}
  const ks=Object.keys(F);if(ks.length>400)for(const d of ks)if(!F[d].sw&&F[d].w<2)delete F[d];
}
function famLine(h){
  const f=(G.fam||{})[h.dam];if(!f||!f.names.length)return '';const sib=f.names.filter(n=>n!==h.name);if(!sib.length)return '';
  const mine=G.horses.find(x=>x.trainer==='me'&&sib.includes(x.name)&&x.dam===h.dam);
  return mine?`A sibling of your ${mine.name}`:`A sibling of ${sib.slice(0,2).join(' and ')}`;
}
function famLot(h){ // some sale lots come from families you know: same dam, a share of the family's quality
  const F=G.fam||{},ds=Object.entries(F).filter(([,f])=>f.w>=1||f.sw);if(!ds.length||!chance(.14))return;
  const [dam,f]=wpick(ds.map(([d,f])=>[[d,f],1+f.sw*3+f.w*.5]));
  h.dam=dam;h.talent=clamp(h.talent*.7+f.q*.3+(f.sw?2:0),36,130);h.damRec=f.best?`Dam of ${f.best}`:`Dam of ${f.w} winner${f.w>1?'s':''}`;h.fam=true;
}

/* ---- a deeper market of horses in training, spread across the states ---- */
function marketHorse(st){
  const age=chance(.1)?6:ri(3,5),star=chance(.1),h=genHorse({age,talent:star?80+rnd()*14:55+rnd()*30,loc:st,cond:ri(45,75)});h.trainer='market';
  h.rt=Math.round(clamp(abilityOf(h)-ri(-4,8),48,104));if(chance(.12)&&!star)h.rt=0;
  const s=ri(3,18);h.rec={s,w:h.rt?ri(1,Math.max(1,Math.round(s/4))):0,p:ri(0,3),t:ri(0,3)};
  h.form=Array.from({length:5},()=>String(ri(h.rt?1:2,9))).join('');if(h.rt&&!h.form.includes('1'))h.form=h.form.slice(0,-1)+'1';
  h.known.tal=.3;h.known.es=.35;h.known.temper=.25;h.lastRun=nowAbs()-ri(2,10);
  // its starts show roughly what trip and ground suit it
  h.known.stam=Math.max(h.known.stam||0,clamp(.22+s*.02,.22,.5));h.known.going=Math.max(h.known.going||0,s>=5?clamp(.12+s*.015,.12,.35):(h.known.going||0));
  eyeLook(h);return {h,price:Math.round(valueOf(h)*(.9+rnd()*.35)/1000)*1000};
}

/* ---- insurance: mortality and loss of use; a yearly premium of 4.5% of the sum insured ---- */
const INS_RATE=.045;
function insQuote(h){const v=Math.max(h.price||0,valueOf(h));return {sum:Math.round(v/5000)*5000,yr:Math.round(v*INS_RATE/100)*100};}
function insure(h){const q=insQuote(h);if((h.share??1)<=0)return 'The owner insures this one';if(q.sum<5000)return 'Not worth insuring yet';h.ins={sum:q.sum,yr:q.yr,from:nowAbs()};news(`${h.name} is insured for ${moneyK(q.sum)} (${moneyK(q.yr)} a year).`);return null;}
function uninsure(h){if(h.ins){news(`${h.name}'s insurance has lapsed.`);h.ins=null;}}
function insWeekly(){for(const h of G.horses)if(h.trainer==='me'&&h.ins){const w=Math.round(h.ins.yr/52*(h.share??1));if(w>0)hbook(h,`${h.name}: insurance`,-w);}}
function careerEnding(h,why){
  h.injury={type:why,weeks:999,decide:false,end:true};h.status='injured';G.noms=G.noms.filter(n=>n.hid!==h.id||G.done[n.rid]);
  if(h.ins){const pay=Math.round(h.ins.sum*(h.share??1));book(`Insurance payout: ${h.name}`,pay);news(`${h.name} will never race again: ${why}. The insurance pays ${moneyK(pay)}.`);h.ins=null;}
  else news(`${h.name} will never race again: ${why}. It wasn't insured.`);
}

/* ---- bleeders: a horse that bleeds is banned, then must pass a barrier trial; a third bleed ends its career ---- */
function bleedRoll(h,k,n,r){
  if(h.temp||h.elite||h.trainer!=='me'||h.bleed&&!h.bleed.ok)return;
  const p=((k>=n*.66?.0035:.0008)+((h.load||0)>80?.0015:0)+(h.age>=6?.0005:0))*tskCare(); // about 1 to 2 bleeds per 1,000 starts
  if(!chance(p))return;const b=h.bleed||(h.bleed={n:0});b.n++;b.ok=false;
  if(b.n>=3){careerEnding(h,'a third bleeding attack, which is a life ban');return;}
  const wks=b.n===1?13:26;b.until=nowAbs()+wks;
  news(`${h.name} bled in the ${r.nm} and is banned for ${wks===13?'three':'six'} months. It must pass a barrier trial before it can race again.`);
}
function bleedWhy(h){const b=h.bleed;if(!b||b.ok)return null;return nowAbs()<b.until?`Banned after bleeding: can trial from week ${((b.until-1)%52)+1}`:'Must pass a barrier trial after bleeding';}
function bleedWeekly(h){ // the trial after a ban: most pass
  const b=h.bleed;if(!b||b.ok||nowAbs()<b.until||h.training!=='trial'||h.injury)return;
  if(chance(.88)){b.ok=true;news(`${h.name} trialled cleanly after its bleeding ban and is free to race again.`);}
  else{b.n++;if(b.n>=3)careerEnding(h,'a third bleeding attack, which is a life ban');else{b.until=nowAbs()+26;news(`${h.name} bled again in its trial: banned for another six months.`);}}
}

/* ---- a steadier start: training fees on owners' horses carry a margin, and a couple of owners send horses early on ---- */
const FEE_MARGIN=160;
function marginWeekly(){let t=0;for(const h of G.horses)if(h.trainer==='me'&&!h.injury?.end&&(h.share??1)<1)t+=FEE_MARGIN*(1+.1*rkE('owners'))*(1-(h.share??1))*feeCut(h);if(t)book('Training fee margin on owners’ horses',Math.round(t));}
function earlyOffers(){
  if(G.season!==CONFIG.startSeason||![5,20].includes(G.week)||!hasRoom()||(G.offers||[]).length)return;
  if(G.week===20&&G.horses.filter(h=>h.trainer==='me').length>2)return;
  const h=genHorse({age:ri(2,4),talent:60+rnd()*14,loc:G.home,cond:45});offerHorse(personName(),h,'new');
}
function weekly13(){insWeekly();marginWeekly();earlyOffers();for(const h of G.horses)if(h.trainer==='me')bleedWeekly(h);}
/* ---- rival stables at the auction: each reads the lot's class through its own agent, so the best lots go dear ---- */
function auctionBidders(l){
  const h=l.h,lots=(G.sale&&G.sale.lots)||[l],mean=lots.reduce((a,x)=>a+x.h.talent,0)/lots.length,z=clamp((h.talent-mean)/9,-2,2);
  const pool=G.rivals.filter(r=>!r.st.startsWith('OS:')),n=ri(1,3)+(z>1.2?1:0),out=[];   // a little easier: fewer rival bidders
  for(let k=0;k<n;k++){const r=wpick(pool.map(x=>[x,x.str*x.str+.05]));if(out.some(o=>o.id===r.id))continue;
    out.push({id:r.id,name:`${r.name}'s stable`,max:l.value*Math.exp(gauss()*.16+.06*z*r.str-.09),keen:z*r.str>.5});}
  famousBid(l,z,out);
  if(!out.length)out.push({id:'x',name:'A private buyer',max:l.value*Math.exp(gauss()*.3)});
  return out.sort((a,b)=>b.max-a.max);
}
function insHtml(h){
  if(h.trainer!=='me'||(h.share??1)<=0||h.injury&&h.injury.end)return '';const q=insQuote(h);
  return `<section class="prof"><div class="row" style="justify-content:space-between"><span class="lbl">Insurance</span>${h.ins?'<span class="pill g">Insured</span>':''}</div>
  <p class="note" style="margin:6px 0 8px">${h.ins?`Insured for ${moneyK(h.ins.sum)} at ${moneyK(h.ins.yr)} a year${(h.share??1)<1?' (your share)':''}. Pays out if it dies or a career-ending injury stops it racing.`:`Cover it for ${moneyK(q.sum)} at ${moneyK(q.yr)} a year${(h.share??1)<1?` (you pay ${Math.round((h.share??1)*100)}%)`:''}. Pays out if it dies or a career-ending injury stops it racing. Bleeding bans aren't covered.`}</p>
  <div class="row">${h.ins?`<button class="btn sm" data-act="uninsure" data-id="${h.id}">Cancel cover</button>`:`<button class="btn sm pri" data-act="insure" data-id="${h.id}" ${q.sum<5000?'disabled':''}>Insure</button>`}</div></section>`;
}

/* ---- work mates: a better horse lifts a horse's class, a weaker one builds its confidence ---- */
function mateOf(h){const m=h.mateId&&G.horses.find(x=>x.id===h.mateId&&x.trainer==='me');return m&&m!==h&&!m.injury&&m.status==='training'?m:null;}
function mateRel(h,m){return est(m,'tal').v-est(h,'tal').v;}
function mateWeek(h){
  if(h.confi)h.confi=+(h.confi*.8).toFixed(3);
  if(h.training!=='mate')return;const m=mateOf(h);if(!m||h.cond<55)return;
  const rel=abilityOf(m)-abilityOf(h),fm=staffSkill('foreman');
  if(rel>=3){liftAdd(h,'work',.03*Math.min(1.6,rel/6)*(1+.5*fm)*liftAgeF(h));devAdd(h,'tof',.6);h.mateNote=`learning to quicken with ${m.name}`;}
  else if(rel<=-3){h.confi=Math.min(1,(h.confi||0)+.35);devAdd(h,'temper',.4);h.mateNote=`growing in confidence working over ${m.name}`;}
  else{liftAdd(h,'work',.008*(1+.5*fm)*liftAgeF(h));h.mateNote=`evenly matched with ${m.name}`;}
}
function devAdd(h,k,w){ // a share of a week's skill-work gain in one part of the horse
  const cap=CONFIG.devCap,cur=(h.dev=h.dev||{})[k]||0,f=CONFIG.devRate*(1+.5*staffSkill('foreman'))*workAgeF(h)*w*Math.max(0,1-Math.max(0,cur)/cap);
  const d=devApply(h,k,f);if(Math.abs(d)>1e-4)h.dev[k]=+(cur+d).toFixed(4);
}

/* starter horses: modest, but nothing that makes them hard work */
function starterize(h){
  h.temper=Math.min(h.temper,.5);h.sound=Math.max(h.sound,.68);h.travel=Math.max(h.travel,.45);h.tof=Math.max(h.tof,.4);
  h.going[2]=Math.max(h.going[2],.55);h.peak=Math.max(h.peak,4);
  h.quirks=(h.quirks||[]).filter(q=>QUIRKS[q.k].fix&&q.k!=='gates').slice(0,1);
  return h;}
