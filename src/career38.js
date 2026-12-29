/* ================= Career 38: one horse, once (December 2026) =================
   Buying a horse from another trainer crashed after the horse and the money had changed hands, so a second tap bought it
   again: saves can hold the same horse several times. Keep one, and pay back the extra purchases. */
function dupe38Load(){G.flags=G.flags||{};if(G.flags.dupe38)return false;G.flags.dupe38=1;
  const seen=new Map(),keep=[],fixed=[];
  for(const h of G.horses){if(!h||!h.id){keep.push(h);continue;}const k=seen.get(h.id);if(!k){seen.set(h.id,{h,n:1});keep.push(h);continue;}k.n++;}
  for(const {h,n} of seen.values()){if(n<2)continue;const extra=n-1,price=h.price||0,sh=h.share??1;
    const back=Math.round(sh>0?extra*price*sh:-extra*price*.05);   // bought outright or part-owned: the extra payments come back; bought for an owner: the extra commission goes
    if(back){book(`${back>0?'Refund':'Correction'}: ${h.name} was bought ${n} times by mistake`,back);if(h.pl){if(back>0)h.pl.o=Math.max(0,(h.pl.o||0)-back);else h.pl.i=Math.max(0,(h.pl.i||0)+back);}}
    fixed.push(`${h.name} (${n} copies${back>0?`, ${moneyK(back)} refunded`:''})`);}
  if(!fixed.length)return false;
  G.horses=keep;news(`Fixed: ${fixed.join(', ')} ${fixed.length>1?'were':'was'} in the stable more than once after a buying glitch. One of each stays.`);
  (G.toasts||(G.toasts=[])).push(`Fixed a buying glitch: ${fixed.join(', ')}.`);return true;}
