/* ================= CAREER 10: beating expectations ================= */
/* h.talent is what a horse was bred and expected to be. h.lift is class it has added (or lost) since:
   from racing well, steady conditioning, proper spells and gelding. h.ups is its hidden ceiling for that,
   so some horses go well past what anyone expected and others top out early. The higher the ceiling,
   the faster a horse improves towards it. */
function upsOf(h){if(h.ups==null){const u=(hash(String(h.id)+'up')%1000)/1000;h.ups=+(2.5+Math.pow(u,1.4)*13.5).toFixed(1);}return h.ups;}
function effTal(h){return h.talent+(h.lift||0);}
const liftAgeF=h=>{const a=h.age-(h.peak||4);return a<=-1?1.3:a===0?1:a===1?.7:a===2?.45:.2;};
const WORKLIFT={hard:1.5,trial:1.3,jumpout:1.1,hillreps:1.4,kick:1.3,speed:1.2,stay:1.1,gallop:1,company:1.1,wet:1,beach:.9,mate:1,swim:.5,easy:.4,settle:.6,gates:.5};
const LIFT_SRC={race:'Racing',work:'Work',spell:'Spells',geld:'Gelding'};
function liftAdd(h,src,d){
  if(h.trainer!=='me'||!d)return 0;
  const L=h.lift||0,ups=upsOf(h);
  if(d>0)d*=(src==='geld'?1:ups/8*(1+.06*rkE('lift')))*Math.max(0,1-Math.max(0,L)/ups);else d=Math.max(-4-L,d);
  if(Math.abs(d)<1e-4)return 0;
  h.lift=+(L+d).toFixed(3);const s=h.liftSrc||(h.liftSrc={});s[src]=+((s[src]||0)+d).toFixed(3);
  const a=Math.floor(L),b=Math.floor(h.lift);
  if(b>a&&b>=2)news(`${h.name} keeps improving: it's now ${b} points of Class above what the stable expected.`);
  else if(b<a&&b<=-2)news(`${h.name} has gone flat and lost some of its class. It needs an easier time and a break.`);
  return d;
}
const facLift=(h,k)=>(hasFac('hill',h)&&(k==='gallop'||k==='hard'||k==='hillreps')?.25:0)+(hasFac('pool',h)?.1:0)+(hasFac('walker',h)?.05:0);
/* every week in work: a fit, fresh horse in steady work keeps furnishing; one kept over the top goes flat */
function liftWeek(h){
  if(h.trainer!=='me')return;
  if(h.injury||h.status!=='training'){h.thr='';return;}
  const L=h.load||0,I=INTENSITY[h.training]||0;
  if(L>=85){h.thr='flat';liftAdd(h,'work',-.08);return;}
  if(h.cond>=65&&h.fatigue<.35&&I>=5){h.thr='up';liftAdd(h,'work',.017*(WORKLIFT[h.training]??(I>=14?1.2:I>=9?1:.6))*(1+.5*staffSkill('foreman'))*(1+facLift(h,h.training))*liftAgeF(h));return;}
  h.thr='';
}
/* each run: winning or placing against its own grade or better builds the most; bullying weak fields teaches little */
function liftRace(h,r,k,behind,abBefore){
  const rel=abBefore-r.par;
  let g=k===0?1:k<3?.6:behind<=3?.3:0;
  g*=rel<=-2?1.3:rel<=3?1:rel<=7?.7:.4;
  if((h.load||0)>=95)g=-.5;else if(behind>12)g-=.15;
  return liftAdd(h,'race',g*.21*liftAgeF(h));
}
/* a proper spell after a prep: young horses come back stronger */
function liftSpell(h,b){
  const served=b.total-Math.max(0,b.left||0);
  if(b.kind==='letup'||served<6)return;
  const d=liftAdd(h,'spell',((h.prep||0)>=2?1:.5)*Math.min(1.4,served/8)*liftAgeF(h)*.35);
  if(d>=.2)news(`${h.name} has come back from its spell a stronger, more furnished horse.`);
}
function liftGeld(h){
  const d=liftAdd(h,'geld',(1.5+(hash(String(h.id)+'gd')%100)/40)*liftAgeF(h));
  if(d>=.5)news(`Gelding looks to have helped ${h.name}: it's working with more purpose.`);
}
/* what the stable can tell about it */
function liftRoom(h){
  if((h.known.tal||0)<.3)return 'Too early to tell';
  if(h.age>h.peak+2)return 'At its age, little more to come';
  const fz=((hash(String(h.id)+'rm')%100)/100-.5)*3*(1-(h.known.tal||0)),rem=upsOf(h)-Math.max(0,h.lift||0)+fz;
  return rem>7?'Plenty more in it':rem>4?'Still more to come':rem>1.5?'Close to its ceiling':'Looks to have topped out';
}
function liftNote(h){const L=h.lift||0;return Math.abs(L)>=1?` · ${L>0?'+':'−'}${Math.abs(Math.round(L))} on expectations`:'';}
