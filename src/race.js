/* ================= RACE VIEW CONTROLLER ================= */
const STEP=1/60;let rafId=0,lastNow=0,threeReady=null,octx=null,outCv=null,recorder=null,recBlob=null,recExt='webm';
function ensureThree(){if(!threeReady)threeReady=loadThree().then(()=>init3D());return threeReady;}
/* phone jockey view: the 3D canvas fills the space above the controls instead of a small 16:9 strip */
function fitStage(){
  const cv=$('#out'),scr=$('#raceScreen');if(!cv||!scr)return;
  const fill=scr.classList.contains('jmode')||(RV&&RV.phase==='present');   // riding, and the trophy presentation, use the whole phone screen
  const port=fill&&innerWidth/Math.max(1,innerHeight)<1.25;scr.classList.toggle('jport',port);
  let w=1280,h=720,ov=0;
  if(port){const b=scr.querySelector('.screen').getBoundingClientRect();if(b.width>60&&b.height>60){w=Math.round(Math.min(900,b.width*Math.min(2,devicePixelRatio||1)));h=Math.round(w*b.height/b.width);ov=Math.round(46*w/b.width);}}
  OVTOP=ov;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;if(outCv===cv)setTarget(cv);}
}
addEventListener('resize',()=>{const scr=$('#raceScreen');if(scr&&!scr.classList.contains('hidden')&&(scr.classList.contains('jmode')||scr.classList.contains('jport')||(RV&&RV.phase==='present')))fitStage();});
function setTarget(cv){outCv=cv;octx=cv.getContext('2d');W3=cv.width;H3=cv.height;if(R3){R3.renderer.setSize(W3,H3,false);R3.cam.aspect=W3/H3;R3.cam.updateProjectionMatrix();}}
function rmsg(t){const m=$('#rmsg');if(t==null){m.classList.add('hidden');return;}m.textContent=t;m.classList.remove('hidden');}
const WHY3D={lib:'The 3D library did not load. Check your connection or any content blocker, then try again. You can still take an instant result.',webgl:'This browser has 3D graphics (WebGL) turned off. Turn on hardware acceleration and reload, or take an instant result.'};

async function openRace(rid,mode,rewatch){
  if(!rewatch){prepRace(rid);ensureBooked(rid);}const r=raceById(rid),d=rewatch?UI.rd[rid]:prepRace(rid);if(!r||!d)return;
  const myIdx=UI.rideIdx[rid]??d.field.findIndex(e=>e.mine);
  $('#raceScreen').classList.remove('hidden');document.body.style.overflow='hidden';$('#rClose').hidden=false;
  $('#raceScreen').classList.remove('jmode','jport');fitStage();setTarget($('#out'));$('#rCtrls').innerHTML='';rmsg('Loading the track…');
  const ok=await ensureThree();if(ok!==true){rmsg(WHY3D[ok]||WHY3D.lib);$('#rCtrls').innerHTML=rewatch?'':`<button class="btn pri" data-act="go" data-v="instant">Instant result</button>`;return;}
  rmsg(null);setTarget($('#out'));setTrackShape(trackFor(r));audioInit();
  const seed=(Date.now()%100000)+hash(rid),mods=rewatch?null:raceMods(d.field,d.an,seed);
  RV={r,field:d.field,an:d.an,tips:d.tips,D:r.d,dir:r.dir,n:d.field.length,mode:rewatch?'rewatch':mode,myIdx,follow:myIdx,
    R:rewatch?null:makeRace(d.an,r.d,{seed,mods,track:d.field.map((e,i)=>e.mine?i:-1).filter(i=>i>=0)}),frames:rewatch?d.frames:[],phase:rewatch?'rewatch':mode==='jockey'?'count':UI.opts.intro?'intro':'live',
    pt:0,acc:0,speed:1,cam:mode==='jockey'?'chase':'broadcast',tags:true,snap:true,post:[],result:rewatch?d.res:null,rec:false,replayOpt:UI.opts.replay};
  if(mode==='jockey'&&!rewatch){const h=d.field[myIdx].h,md=mods[myIdx];takeControl(RV.R,myIdx,Math.min(1,h.temper*(h.gear&&h.gear.bl?.5:1)+(md&&md.pulls?.3:0)),h.tof);RV.R.ctrl.jsk=(d.field[myIdx].j&&d.field[myIdx].j.skill)||.6;}
  if(!rewatch&&royalOn(r)){RV.after=RV.phase;RV.phase='royal';}   // Royal Ascot: the procession first
  if(!rewatch&&yardOn(r)){RV.yardAfter=RV.phase;RV.phase='yard';yardStart();}   // the big races: the mounting yard before anything else
  if(R3.worldKey!==worldKey())buildWorld();buildDyn();buildHorses();
  raceCtrls();if(UI.opts.record&&!rewatch)startRec();
  if(RV.phase==='live')bell();
  loopStart();
}
function loopStart(){if(!rafId){lastNow=performance.now();rafId=requestAnimationFrame(loop);}}
function liveFS(){const H=RV.R.horses;return {d:H.map(h=>h.d),L:H.map(h=>h.L),moving:RV.R.rt>0,phase:RV.phase==='live'?'live':RV.phase};}
/* the photo is taken as the winner's nose touches the line: a horse's position is the middle of its body, and its nose runs about
   two metres ahead of that at full stretch, so the old frame (body on the line) showed it nearly a length past the post */
const PHOTO_NOSE=1.95;
function photoTime(w){const F=RV.frames,line=RV.D-PHOTO_NOSE;
  if(F&&F.length>1)for(let k=1;k<F.length;k++){const a=F[k-1].d[w],b=F[k].d[w];if(b>=line&&a<line){const t=(line-a)/(b-a||1);return F[k-1].rt+(F[k].rt-F[k-1].rt)*t;}}
  return RV.R&&RV.R.horses[w].fin!=null?RV.R.horses[w].fin:tLeaderAt(RV.D);}
function frameAt(rt){
  const F=RV.frames;if(!F.length)return {d:RV.field.map(()=>0),L:RV.field.map(()=>1),moving:false};
  let lo=0,hi=F.length-1;if(rt<=F[0].rt)return {d:[...F[0].d],L:[...F[0].L],moving:false};if(rt>=F[hi].rt)return {d:[...F[hi].d],L:[...F[hi].L],moving:true};
  while(hi-lo>1){const m=(lo+hi)>>1;if(F[m].rt<rt)lo=m;else hi=m;}
  const a=F[lo],b=F[hi],t=(rt-a.rt)/(b.rt-a.rt||1);return {d:Array.from(a.d,(v,i)=>v+(b.d[i]-v)*t),L:Array.from(a.L,(v,i)=>v+(b.L[i]-v)*t),moving:true};
}
function tLeaderAt(dd){const F=RV.frames;for(const f of F){if(Math.max(...f.d)>=dd)return f.rt;}return F.length?F[F.length-1].rt:0;}
function loop(now){
  rafId=0;if(!RV)return;
  const dt=Math.min(.05,(now-lastNow)/1000);lastNow=now;let fs;
  if(RV.mode==='demo'){RV.acc+=dt;while(RV.acc>=STEP){stepRace(RV.R,STEP);RV.acc-=STEP;}if(RV.R.done){RV.wait=(RV.wait||0)+dt;if(RV.wait>1.5){newDemoRace();}}
    fs=liveFS();fs.phase='live';updateScene(fs,dt);octx.drawImage(R3.renderer.domElement,0,0,W3,H3);rafId=requestAnimationFrame(loop);return;}
  const ph=RV.phase;RV.pt+=dt;
  if(RV.mode==='reel'){
    if(ph==='title'){fs={...frameAt(0),phase:'title',pt:RV.pt,moving:false};if(RV.pt>3.2){RV.phase='rewatch';RV.pt=0;RV.snap=true;}}
    else if(ph==='rewatch'){const end=RV.frames.length?RV.frames[RV.frames.length-1].rt:0;fs={...frameAt(RV.pt),phase:'live'};if(RV.pt>end+.4){if(RV.ci+1<RV.clips.length)reelLoad(RV.ci+1);else{RV.phase='end';RV.pt=0;raceCtrls();}}}
    else{fs={...frameAt(1e9),phase:'end',pt:RV.pt,moving:false};if(RV.pt>4.5&&recorder&&recorder.state==='recording')recorder.stop();}
    updateScene(fs,dt);octx.drawImage(R3.renderer.domElement,0,0,W3,H3);drawOverlay(octx,fs);soundTick(fs);rafId=requestAnimationFrame(loop);return;
  }
  if(ph==='yard'){fs={...liveFS(),phase:'yard',pt:RV.pt,moving:false};if(RV.pt>yardLen())yardEnd();}
  else if(ph==='royal'){fs={...liveFS(),phase:'royal',pt:RV.pt,moving:false};if(RV.pt>ROYAL_LEN)royalEnd();}
  else if(ph==='intro'){fs={...liveFS(),phase:'intro',pt:RV.pt};if(RV.pt>3.4){RV.phase='live';RV.pt=0;bell();}}
  else if(ph==='count'){fs={...liveFS(),phase:'count',pt:RV.pt};if(RV.pt>=3.4){RV.phase='live';RV.pt=0;bell();}}
  else if(ph==='live'){
    const R=RV.R;RV.acc+=dt*RV.speed;let steps=0;
    while(RV.acc>=STEP&&!R.done&&steps<8){stepRace(R,STEP);RV.acc-=STEP;steps++;const H=R.horses;RV.frames.push({rt:R.rt,d:Float32Array.from(H,h=>h.d),L:Float32Array.from(H,h=>h.L)});}
    fs=liveFS();fs.phase='live';callerTick();
    if(R.done)finishLive(false);
  }
  else if(ph==='rewatch'){const end=RV.frames.length?RV.frames[RV.frames.length-1].rt:0;fs={...frameAt(RV.pt*RV.speed),phase:'live'};if(RV.pt*RV.speed>end){nextPost(['results']);}}
  else if(ph==='replay'){const rt=RV.tA+RV.pt*.4;fs={...frameAt(rt),phase:'replay'};if(rt>RV.tB)nextPost();}
  else if(ph==='protest'){fs={...frameAt(RV.tw??1e9),phase:'protest',pt:RV.pt,moving:false,still:true};if(RV.pt>6.4)nextPost();}
  else if(ph==='photo'){const len=.35/.12;if(RV.pt<len)fs={...frameAt(RV.tw-.35+RV.pt*.12),phase:'photo',frozen:false};else{fs={...frameAt(RV.tw),phase:'photo',frozen:true,ft:RV.pt-len};if(RV.pt-len>3.6)nextPost();}fs.moving=!fs.frozen;}
  else if(ph==='present'){fs={...frameAt(1e9),phase:'present',pt:RV.pt,moving:false};if(RV.pt>PRES_LEN)nextPost();}
  else if(ph==='results'){fs={...frameAt(1e9),phase:'results',pt:RV.pt,moving:false};if(recorder&&recorder.state==='recording'&&RV.pt>2.5)recorder.stop();}
  updateScene(fs,dt);octx.drawImage(R3.renderer.domElement,0,0,W3,H3);drawOverlay(octx,fs);soundTick(fs);
  if(RV.mode==='jockey'&&(ph==='live'||ph==='count'))hudTick();
  rafId=requestAnimationFrame(loop);
}
function finishLive(fast){
  const R=RV.R,res=raceResult(R),d=UI.rd[RV.r.id];RV.result=res;
  try{stewards(RV.r,RV.field,res,R,RV.frames);}catch(e){console.warn('stewards',e);}
  const lines=applyResult(RV.r,RV.field,res);
  lines.forEach(l=>{const i=RV.field.findIndex(e=>e.h===l.h);try{l.note=postRaceNote(RV.field[i],l.k,R,i,RV.r);}catch(e){console.warn('note',e);l.note=null;}});try{attachDebriefs(RV.r,RV.field,lines);}catch(e){console.warn('debrief',e);}
  d.res=res;d.lines=lines;d.frames=RV.frames;try{saveHighlight(RV.r,RV.field,res,RV.frames);}catch(e){console.warn('highlight',e);}try{resSnap(RV.r.id);}catch(e){}tutStep(4);saveGame();
  if(fast){closeRace(true);return;}
  const q=[];if(RV.replayOpt)q.push('replay');if(res.margins[1]<.35)q.push('photo');if(res.stew&&res.stew.protest)q.push('protest');if((RV.field[res.order[0]].mine&&RV.r.cls==='G1')||isMajorTrophy(RV.r))q.push('present');q.push('results');
  RV.post=q;nextPost();
}
function nextPost(force){
  if(force)RV.post=force;
  const p=RV.post.shift()||'results';RV.phase=p;RV.pt=0;RV.snap=true;
  if(p==='replay'){RV.tA=tLeaderAt(RV.D-110);const w=RV.result.order[0];RV.tB=(RV.R?RV.R.horses[w].fin:tLeaderAt(RV.D))+.9;}
  if(p==='protest'&&RV.tw==null){const w=RV.result.fpp??RV.result.order[0];RV.tw=photoTime(w);}
  if(p==='photo'){const w=RV.result.fpp??RV.result.order[0];RV.tw=photoTime(w);}
  raceCtrls();
}
function closeRace(toResult){
  if(RV&&RV.mode==='reel'){if(recorder&&recorder.state==='recording')recorder.stop();soundOff();RV=null;$('#raceScreen').classList.add('hidden');document.body.style.overflow='';render();return;}
  if(RV&&(RV.phase==='intro'||RV.phase==='count')&&!RV.result){ // not jumped yet: back to the form guide
    if(recorder&&recorder.state==='recording')recorder.stop();RV=null;$('#raceScreen').classList.add('hidden');document.body.style.overflow='';render();return;}
  if(RV&&RV.phase==='live'&&!RV.result&&RV.R){ // finish it off: the rest of the race runs itself
    const R=RV.R,c=R.ctrl;while(!R.done){if(c){c.effort=.5;if(c.goReady&&!c.gone&&c.range>=c.rem)c.go=true;}stepRace(R,1/30);const H=R.horses;RV.frames.push({rt:R.rt,d:Float32Array.from(H,h=>h.d),L:Float32Array.from(H,h=>h.L)});}
    finishLive(true);return;
  }
  stopCaller();soundOff();if(recorder&&recorder.state==='recording')recorder.stop();
  const rid=RV?RV.r.id:UI.rid,wasRewatch=RV&&RV.mode==='rewatch';
  RV=null;$('#raceScreen').classList.add('hidden');document.body.style.overflow='';
  if(!wasRewatch||toResult){UI.view='result';UI.rid=rid;}
  render();window.scrollTo(0,0);
}
function instantRace(rid){
  prepRace(rid);ensureBooked(rid);const r=raceById(rid),d=prepRace(rid);
  const seed=(Date.now()%100000)+hash(rid),R=makeRace(d.an,r.d,{seed,mods:raceMods(d.field,d.an,seed),track:d.field.map((e,i)=>e.mine?i:-1).filter(i=>i>=0)}),frames=[];
  while(!R.done){stepRace(R,1/30);const H=R.horses;frames.push({rt:R.rt,d:Float32Array.from(H,h=>h.d),L:Float32Array.from(H,h=>h.L)});}
  const res=raceResult(R);try{stewards(r,d.field,res,R,frames);}catch(e){console.warn('stewards',e);}
  const lines=applyResult(r,d.field,res);lines.forEach(l=>{const i=d.field.findIndex(e=>e.h===l.h);l.note=postRaceNote(d.field[i],l.k,R,i,r);});try{attachDebriefs(r,d.field,lines);}catch(e){console.warn('debrief',e);}
  d.res=res;d.lines=lines;d.frames=frames;try{saveHighlight(r,d.field,res,frames);}catch(e){console.warn('highlight',e);}try{resSnap(rid);}catch(e){}tutStep(4);
}

/* ---- controls ---- */
function raceCtrls(){
  const el=$('#rCtrls');$('#raceScreen').classList.remove('jmode');$('#rSprint').innerHTML='';fitStage();if(!RV){el.innerHTML='';return;}
  if(RV.mode==='reel'){el.innerHTML=`<div class="row">${RV.phase!=='end'?`<button class="btn" data-act="reelSkip">Next highlight</button>`:''}<button class="btn pri" data-act="rContinue">Done</button>${recBlob&&!RV.recSaved?`<button class="btn" data-act="saveVid">Save video (${(recBlob.size/1048576).toFixed(1)} MB)</button>`:''}</div>${recorder&&recorder.state==='recording'?'<p class="note">Recording the reel… it stops at the season card.</p>':''}`;return;}
  const ph=RV.phase,me=RV.myIdx>=0?RV.field[RV.myIdx]:null;
  const CAMS=[['broadcast','Broadcast'],['chase',me?'Chase':'Chase'],['overhead','Overhead'],['headon','Head-on']],camN=(CAMS.find(c=>c[0]===RV.cam)||CAMS[0])[1];
  const tools=$('#rTools');if(tools)tools.innerHTML=RV.mode==='demo'?'':`<button class="btn" data-act="camCycle" aria-label="Change camera">Camera: ${camN}</button><button class="btn" data-act="soundToggle">${UI.opts.sound?'Sound on':'Sound off'}</button>${TTS?`<button class="btn" data-act="callerToggle">${UI.opts.caller?'Caller on':'Caller off'}</button>`:''}`;
  const camSel='';
  if(ph==='royal'){el.innerHTML=`<div class="row"><button class="btn pri" data-act="royalSkip">Skip the procession</button></div>`;return;}
  if(ph==='yard'){el.innerHTML=`<div class="row"><button class="btn pri" data-act="yardSkip">Skip the mounting yard</button></div>`;return;}
  if(ph==='present'){el.innerHTML=`<div class="row"><button class="btn pri" data-act="rSkip">Continue</button>${camSel.includes('chase')?'':''}</div>`;return;}
  if(ph==='replay'||ph==='photo'||ph==='results'){
    el.innerHTML=`<div class="row"><button class="btn" data-act="rReplay">Replay last 100m</button><button class="btn" data-act="rPhoto">Photo finish</button><button class="btn pri" data-act="rContinue">${RV.mode==='rewatch'?'Done':'Continue'}</button>${recBlob&&!RV.recSaved?`<button class="btn" data-act="saveVid">Save video (${(recBlob.size/1048576).toFixed(1)} MB)</button>`:''}</div>${recorder&&recorder.state==='recording'?'<p class="note">Recording… stops at the results card.</p>':''}`;
    return;
  }
  if(RV.mode==='jockey'){
    const lb=(k,l)=>`<button data-act="jPos" data-v="${k}" aria-pressed="false">${l}${RV.R.ctrl.s0===k?'<i>usual</i>':''}</button>`;
    el.innerHTML=`<div class="hud2"><span><b id="hPos">—</b><small>Position</small></span><span><b id="hTogo">—</b><small>To go</small></span><span><b id="hPace">${RV.an.scenario}</b><small>Pace</small></span><span><b id="hStyle">${SNAME[RV.R.ctrl.s0]}</b><small>Style</small></span></div>
    <div class="erow"><span>Energy <b id="hE" class="gold"></b></span><div class="energy"><i id="hEbar"></i><b id="hMark" title="Distance to go"></b></div><span id="hFlag" class="flag"></span></div>
    <div class="stline"><span id="hEff">Holding its natural spot</span> · <span id="hHint"></span></div>
    <div class="jgrid"><span class="jl">Position</span><div class="jseg" id="jPos">${lb('L','Leader')}${lb('P','On pace')}${lb('M','Midfield')}${lb('B','Back<wbr>marker')}</div>
    <span class="jl">Lane</span><div class="jseg" id="jLane">${[[0,'Rail'],[1,'2 wide'],[2,'3 wide'],[3,'4 wide']].map(([k,l])=>`<button data-act="jLane" data-v="${k}" aria-pressed="false">${l}${RV.myIdx>=0&&RV.field[RV.myIdx]&&laneLike(RV.field[RV.myIdx].h).lane===k?'<i>likes</i>':''}</button>`).join('')}</div>
    <span class="jl">Ride</span><div class="jseg jride" id="jEff">${[['push','Push forward'],['hold','Hold'],['back','Go back']].map(([k,l])=>`<button data-act="jEff" data-v="${k}" aria-pressed="${k==='hold'}">${l}</button>`).join('')}</div>
    <span class="jl">Moves</span><div class="jseg jmoves" id="jMoves"><button data-act="jSit" id="jSit" aria-pressed="false">Take a sit</button><button data-act="jRelax" id="jRelax">Switch off</button><button data-act="jGap" id="jGap">Go for a gap</button></div></div>
    <button class="go big" id="goBtn" data-act="goBtn">Sprint home</button>`;
    $('#raceScreen').classList.add('jmode');fitStage();
    return;
  }
  const callerBtn=`<button class="btn sm" data-act="soundToggle">${UI.opts.sound?'Sound off':'Sound on'}</button>`+(TTS?`<button class="btn sm" data-act="callerToggle">${UI.opts.caller?'Mute caller':'Race caller on'}</button>`:'');
  el.innerHTML=`<div class="row"><div class="seg">${[.5,1,1.5,2].map(s=>`<button aria-pressed="${RV.speed===s}" data-act="spd" data-v="${s}">${s}x</button>`).join('')}</div></div>
  <div class="row">${me&&RV.mode==='watch'&&RV.R&&RV.R.horses[RV.myIdx].fin==null?`<button class="btn pri" data-act="reins">Take the reins of ${esc(me.h.name)}</button>`:''}<label class="row note" style="cursor:pointer"><input type="checkbox" data-act="tags" ${RV.tags?'checked':''} style="width:20px;height:20px;accent-color:var(--gold)"> Number tags</label></div>`;
}
function hudTick(){
  const R=RV.R,c=R.ctrl,h=R.horses[RV.myIdx];if(!c||!$('#hPos'))return;
  let rank=1;for(const o of R.horses)if(o!==h&&o.d>h.d)rank++;
  $('#hPos').textContent=`${ordN(rank-1)}/${R.n}`;$('#hTogo').textContent=`${Math.max(0,Math.round(c.toGo??R.D-h.d))}m`;
  $('#hPace').textContent=R.scenario;$('#hStyle').textContent=SNAME[c.s1];
  $('#hE').textContent=Math.round(c.E*100)+'%';$('#hEbar').style.width=Math.round(clamp(c.E)*100)+'%';
  const rs=K.rsBase*(1.2-.4*c.tof),range=c.E/rs,rem=c.rem??R.D;
  $('#hMark').style.left=Math.round(clamp(rem*rs)*100)+'%';
  const flag=$('#hFlag');flag.className='flag';
  if(c.noteT>0&&c.note){flag.textContent=c.note;flag.classList.add(/Checked|early|late|Fighting/.test(c.note)?'k':'g');}
  else if(c.keen){flag.textContent='KEEN: switch off or find cover';flag.classList.add('k');}
  else if(c.blocked){flag.textContent='HELD UP: go for a gap';flag.classList.add('k');}
  else if(c.cover){flag.textContent='In cover';flag.classList.add('c');}
  else flag.textContent=c.outside==='room'?'Room outside':c.inside==='room'?'Room inside':'Boxed in';
  const eff=c.effort,PN={L:'the lead',P:'on the pace',M:'midfield',B:'the back'},LN=['the rail','2 wide','3 wide','4 wide'];
  const ln=Math.max(0,Math.round((h.L-.9)/1.5)),lw=ln===0?'on the rail':`${ln+1} wide`;
  $('#hEff').textContent=c.gone?`Flat out, ${lw}`:c.posT?(c.posOk?`Settled ${PN[c.posT]==='the lead'?'in front':PN[c.posT]==='the back'?'at the back':PN[c.posT]}, ${lw}`:`${c.effort>.6?'Pushing forward':'Easing back'} to ${PN[c.posT]}, ${lw}`):`${eff<.3?'Going back':eff<.45?'Easing':eff<.6?'Holding':eff<.8?'Riding forward':'Pushing hard'}, ${lw}${c.lane!=null&&c.waitLane?` (waiting for room to get ${LN[c.lane]==='the rail'?'to the rail':LN[c.lane]})`:''}`;
  document.querySelectorAll('#jPos button').forEach(b=>b.setAttribute('aria-pressed',c.posT===b.dataset.v));
  document.querySelectorAll('#jLane button').forEach(b=>b.setAttribute('aria-pressed',c.lane!=null&&String(c.lane)===b.dataset.v));
  document.querySelectorAll('#jEff button').forEach(b=>b.setAttribute('aria-pressed',!c.posT&&c.mode===b.dataset.v));
  {const sb=$('#jSit'),rb=$('#jRelax'),gp=$('#jGap');if(sb){sb.setAttribute('aria-pressed',!!c.sit);sb.disabled=!!c.gone;sb.textContent=c.sit?(c.sitGap!=null?'Sitting':'Looking for a sit'):'Take a sit';}
    if(rb){rb.disabled=!!c.gone||c.relaxCD>0&&!(c.relaxT>0);rb.textContent=c.relaxT>0?(c.relaxOk?'Settling…':'Fighting…'):'Switch off';rb.classList.toggle('hot',!!c.keen&&!c.gone);}
    if(gp){gp.disabled=c.gapCD>0;gp.classList.toggle('hot',!!c.boxed);}}
  const gb=$('#goBtn'),now=!c.gone&&range>=rem-25;gb.classList.toggle('perfect',!c.gone&&Math.abs(rem-range)<=15);gb.classList.toggle('ready',!c.gone);gb.classList.toggle('hot',now);gb.classList.toggle('gone',!!c.gone);gb.textContent=c.gone?'Sprinting':'Sprint home';
  $('#hHint').textContent=c.gone?(c.E<=0?'empty, hang on':c.timing==='perfect'?'perfectly timed: everything left for the line':'driving to the line'):Math.abs(rem-range)<=15?'NOW: perfect timing for a big finish':range>=rem-25?'enough left: sprint inside the next '+Math.max(0,Math.round(rem-range+15))+'m for the best finish':`sprint ~${Math.round(range)}m · wait for the white line`;
}
function startRec(){
  recBlob=null;const cv=$('#out');if(typeof MediaRecorder==='undefined'||!cv.captureStream){toast('Video recording isn’t supported in this browser.');return;}
  const type=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm','video/mp4'].find(x=>MediaRecorder.isTypeSupported(x));if(!type){toast('This browser can’t record video from the page.');return;}
  recExt=type.includes('mp4')?'mp4':'webm';const chunks=[];
  try{recorder=new MediaRecorder(cv.captureStream(60),{mimeType:type,videoBitsPerSecond:9e6});}catch(e){toast('Recording could not start.');return;}
  recorder.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
  recorder.onstop=()=>{recBlob=new Blob(chunks,{type:type.split(';')[0]});if(RV)raceCtrls();};
  recorder.start(250);
}
async function saveVideo(){
  if(!recBlob)return;if(!dl){toast('Saving files isn’t available in this view. Open the game on claude.ai in a browser.');return;}
  const name=RV.mode==='reel'?`furlong-highlights-${RV.clips[0].s}.${recExt}`:`${RV.r.nm.replace(/[^a-z0-9]+/gi,'-').toLowerCase()}-week-${G.week}.${recExt}`;
  try{await dl.save({filename:name,data:recBlob});RV.recSaved=true;raceCtrls();toast('Video saved.');}catch(e){toast(e&&e.code==='declined'?'Save cancelled.':'The video could not be saved here.');}
}

/* ---- attract mode on the start screen ---- */
function demoField(){
  const n=10,ents=Array.from({length:n},(_,i)=>({n:i+1,h:{id:'demo'+i+Math.random(),name:'',silks:randSilks()},mine:false,b:i+1}));
  const an=analyse(ents.map(e=>({f:{form:rnd(),cls:rnd(),suit:rnd(),wt:rnd(),bar:rnd(),fit:rnd(),conn:rnd(),mkt:.5},avg:1+rnd()*9,b:e.b})),GAMEW,{sims:1});
  return {ents,an};
}
function newDemoRace(){const {ents,an}=demoField();const D=pick([1200,1400,1600]);setTrackShape(TIERTRACK.metro);Object.assign(RV,{field:ents,an,D,R:makeRace(an,D,{seed:Date.now()%9999}),acc:0,wait:0,dir:pick(['clockwise','anticlockwise'])});if(R3.worldKey!==worldKey())buildWorld();buildDyn();buildHorses();RV.snap=true;}
async function startDemo(){
  const cv=$('#demo');if(!cv)return;const ok=await ensureThree();if(ok!==true||!$('#demo')||G)return;
  setTarget($('#demo'));RV={mode:'demo',r:{nm:'',going:'Good'},cam:'broadcast',tags:false,snap:true,myIdx:-1,follow:-1,frames:[]};newDemoRace();loopStart();
}
function stopDemo(){if(RV&&RV.mode==='demo')RV=null;}

/* ---- race caller: live call lines, captioned on screen and (if switched on) read aloud ---- */
let TTS=null;
const PACECALL={Hot:'They are going hard up front.',Even:'A nice even tempo.',Soft:'They are dawdling in front: a soft speed.'};
function callerTick(){
  if(!RV||!RV.R||RV.phase!=='live'||RV.mode==='demo')return;
  const R=RV.R,F=RV.field,D=R.D,H=R.horses,c=RV.call||(RV.call={said:{},cap:'',capT:0,pend:0});
  const ord=[...H.keys()].sort((a,b)=>(H[a].fin??1e9)-(H[b].fin??1e9)||H[b].d-H[a].d),nm=i=>F[i].h.name,dMax=H[ord[0]].d;
  const rankOf=i=>ord.indexOf(i),me=RV.myIdx>=0?RV.myIdx:-1,myN=me>=0?nm(me):'';
  const say=(key,txt,prio)=>{if(c.said[key])return;c.said[key]=1;c.cap=txt;c.capT=performance.now();(c.log=c.log||[]).push(txt);speakCall(txt,prio,key==='jump');};
  const snap=k=>{c[k]=ord.slice();};
  const gainer=(since,skip)=>{if(!c[since])return null;let best=null,bg=1;for(let i=0;i<H.length;i++){if(skip.includes(i))continue;const g=c[since].indexOf(i)-rankOf(i);if(g>bg){bg=g;best=i;}}return best;};
  if(R.rt>.5&&!c.said.jump){say('jump',`And they're racing in the ${RV.r.nm}!`,true);}
  if(dMax>Math.min(280,D*.2)&&!c.said.settle){snap('s0');say('settle',`${nm(ord[0])} leads, ${nm(ord[1])} sits second, then ${nm(ord[2])}. ${PACECALL[R.scenario]||''}${me>=0&&rankOf(me)>2?` ${myN} is ${ordN(rankOf(me))}.`:''}`);}
  if(D>=1400&&dMax>D-800&&!c.said.m800){say('m800',`800 to go. ${nm(ord[0])} still in front from ${nm(ord[1])}.${me>=0&&rankOf(me)>1?` ${myN} is ${ordN(rankOf(me))}.`:''}`);}
  if(dMax>D-560&&!c.said.turn){snap('s4');const g=gainer('s0',[ord[0]]);say('turn',`Around the home turn${g!=null?`, and ${nm(g)} is making a big move`:''}. ${nm(ord[0])} hangs on to the lead.`);}
  if(dMax>D-390&&!c.said.str){say('str',`Into the straight! ${nm(ord[0])}${callCol(F[ord[0]].h)?`, in ${callCol(F[ord[0]].h)},`:''} kicks for home, ${nm(ord[1])} and ${nm(ord[2])} chasing hard.`,true);}
  if(me>=0&&R.ctrl&&R.ctrl.blocked&&dMax>D-390&&!c.said.blk){c.blkT=(c.blkT||0)+1;if(c.blkT>40)say('blk',`${myN} is looking for runs. Held up!`);}
  if(dMax>D-210&&!c.said.m200){const g=gainer('s4',[ord[0],ord[1]]);say('m200',`200 to go! ${nm(ord[0])} by ${H[ord[1]].d<H[ord[0]].d-3?'a length':'a head'} from ${nm(ord[1])}${g!=null?`, and ${nm(g)} is flying home`:''}!`,true);}
  if(R.finished.length&&!c.said.fin){const w=R.finished[0],sec=ord[1],close=H[w].d-H[sec].d<1.8;
    say('fin',close?`It's a blanket finish! ${nm(w)} and ${nm(sec)} hit the line together. Photo!`:`${nm(w)} wins ${theR(RV.r.nm)}!${F[w].h.owner==='His Majesty The King'?' A royal winner!':callCol(F[w].h)?` A win for ${callCol(F[w].h)}.`:''}${F[w].mine?' What a ride!':''}`,true);}
  if(R.finished.length>=3&&!c.said.placings){say('placings',`${nm(R.finished[0])} first, ${nm(R.finished[1])} second, ${nm(R.finished[2])} third.${me>=0&&R.finished.indexOf(me)>2?` ${myN} ran ${ordN(R.finished.indexOf(me))}.`:''}`);}
}
function speakCall(txt,prio,first){
  if(!TTS||!UI.opts.caller||!RV)return;const c=RV.call;
  if(!first&&c.pend>1&&!prio)return;
  c.pend++;const p=first?TTS.speak(txt,{voice:'rounded',rate:1.2,language:'en'}):TTS.add(txt,{voice:'rounded',rate:1.2,language:'en'});
  p.then(()=>{if(RV&&RV.call===c)c.pend=Math.max(0,c.pend-1);}).catch(e=>{if(RV&&RV.call===c)c.pend=0;if(e&&(e.code==='not_granted'||e.code==='unavailable')){UI.opts.caller=false;}});
}
function stopCaller(){if(TTS)TTS.stop().catch(()=>{});}


/* ---- season highlight reel ---- */
async function openReel(season,rec){
  const clips=(G.hl||[]).filter(c=>c.s===season).sort((a,b)=>a.w-b.w);if(!clips.length)return;
  $('#raceScreen').classList.remove('hidden');document.body.style.overflow='hidden';$('#rClose').hidden=false;
  $('#raceScreen').classList.remove('jmode','jport');fitStage();setTarget($('#out'));$('#rCtrls').innerHTML='';rmsg('Loading the highlights…');
  const ok=await ensureThree();if(ok!==true){rmsg(WHY3D[ok]||WHY3D.lib);return;}
  rmsg(null);setTarget($('#out'));audioInit();
  RV={mode:'reel',clips,ci:-1,frames:[],field:[],r:{nm:'',going:'Good'},phase:'title',pt:0,speed:1,cam:'broadcast',tags:true,snap:true,post:[],myIdx:-1,follow:-1,result:null};
  reelLoad(0);if(rec)startRec();loopStart();
}
function reelLoad(k){
  const c=RV.clips[k],r={id:'hl'+k,nm:c.nm,tr:c.tr,st:c.st,d:c.d,going:c.going,goingN:c.goingN,dir:c.dir,cls:c.cls,prize:c.prize,tier:'metro'};
  setTrackShape(trackFor(r));
  const field=c.field.map(f=>({n:f.n,mine:f.mine,b:f.n,h:{id:'hl'+f.name,name:f.name,silks:f.silks}}));
  Object.assign(RV,{ci:k,clip:c,r,field,D:c.d,dir:c.dir,n:field.length,frames:unpackClip(c),myIdx:c.winner,follow:c.winner,result:{order:c.order,margins:c.mg,scenario:''},phase:'title',pt:0,snap:true});
  if(R3.worldKey!==worldKey())buildWorld();buildDyn();buildHorses();raceCtrls();
}

function jLaneStep(dir){const c=RV&&RV.R&&RV.R.ctrl;if(!c)return;const h=RV.R.horses[RV.R.player];const cur=c.lane!=null?c.lane:Math.max(0,Math.round((h.L-.9)/1.5));c.lane=clamp(cur+dir,0,7);c.drift=0;c.laneOff=0;}
