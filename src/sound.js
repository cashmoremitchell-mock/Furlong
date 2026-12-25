/* ---- race sounds: synthesised in the browser (no audio files), so they work on phones too ----
   hooves: a four-beat gallop for each horse, scheduled stride by stride from how fast the field is moving
   start:  the barrier bell and the gates crashing open
   everything runs through a compressor so it never distorts */
let AC=null,SND=null;
const FOOT=[0,.11,.27,.38],FOOTA=[.72,.84,1,.9];      // transverse gallop: four footfalls, then the moment of suspension
const HOOFCAM={chase:{bus:.5,focus:1,pack:.32,lp:2600,wind:.05},broadcast:{bus:.34,focus:.5,pack:.46,lp:1150,wind:0},
  headon:{bus:.42,focus:.7,pack:.5,lp:1600,wind:.015},overhead:{bus:.22,focus:.4,pack:.42,lp:800,wind:0}};

function audioInit(){
  if(!UI.opts.sound)return;
  try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();}catch(e){AC=null;return;}
  if(SND)return;
  const comp=AC.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=10;comp.ratio.value=5;comp.attack.value=.006;comp.release.value=.3;
  const out=AC.createGain();out.gain.value=1.15;out.connect(comp);comp.connect(AC.destination);
  const bus=(g,to)=>{const n=AC.createGain();n.gain.value=g;n.connect(to);return n;};
    const hoofLP=AC.createBiquadFilter();hoofLP.type='lowpass';hoofLP.frequency.value=1500;hoofLP.Q.value=.4;hoofLP.connect(out);
  const hoof=bus(0,hoofLP);
  const pans=[-.5,-.18,.18,.5].map(p=>{if(!AC.createStereoPanner)return hoof;const sp=AC.createStereoPanner();sp.pan.value=p;sp.connect(hoof);return sp;});
  const wsrc=AC.createBufferSource();wsrc.buffer=noiseBuf(3);wsrc.loop=true;
  const wbp=AC.createBiquadFilter();wbp.type='bandpass';wbp.frequency.value=380;wbp.Q.value=.5;const wind=bus(0,out);wsrc.connect(wbp).connect(wind);wsrc.start();
  SND={out,comp,hoof,hoofLP,pans,wind,thuds:makeThuds(),startBuf:makeStart(),horses:null,last:null,vel:0};
}
function noiseBuf(sec){const sr=AC.sampleRate,b=AC.createBuffer(1,Math.floor(sr*sec),sr),d=b.getChannelData(0);let b0=0,b1=0,b2=0;
  for(let i=0;i<d.length;i++){const w=Math.random()*2-1;b0=.99765*b0+w*.099;b1=.963*b1+w*.2965;b2=.57*b2+w*1.0526;d[i]=(b0+b1+b2+w*.1848)*.11;}
  const x=Math.floor(sr*.25);for(let i=0;i<x;i++){const a=i/x;d[i]=d[i]*a+d[d.length-x+i]*(1-a);}   // seamless loop
  return b;}
/* one hoof landing on turf: a short low thump with a soft scuff of ground, a few variations */
function makeThuds(){const sr=AC.sampleRate,n=Math.floor(sr*.13),out=[];
  for(let v=0;v<5;v++){const b=AC.createBuffer(1,n,sr),d=b.getChannelData(0);let ph=0,lp=0,lp2=0;const f0=118+v*11,f1=52+v*3,sc=.45+v*.08;
    for(let i=0;i<n;i++){const t=i/sr,f=f1+(f0-f1)*Math.exp(-t/.016);ph+=2*Math.PI*f/sr;
      const w=Math.random()*2-1;lp+=(w-lp)*.22;lp2+=(lp-lp2)*.35;
      d[i]=(Math.sin(ph)*Math.exp(-t/.03)*.85+lp2*Math.exp(-t/.011)*sc*2.2)*Math.min(1,t/.0012);}
    out.push(b);}
  return out;}
/* the start: the gates crash open and the barrier bell rings */
function makeStart(){const sr=AC.sampleRate,n=Math.floor(sr*1.3),b=AC.createBuffer(1,n,sr),d=b.getChannelData(0);
  for(let g=0;g<5;g++){const t0=Math.floor(sr*(g*.009+Math.random()*.012)),fr=[290,470,780,1130,1720,2480].map(f=>f*(.92+Math.random()*.16));let lp=0;
    for(let i=0;t0+i<n&&i<sr*.45;i++){const t=i/sr;let s=0;fr.forEach((f,j)=>{s+=Math.sin(2*Math.PI*f*t+j)*Math.exp(-t/(.22/(1+j*.6)))*(1/(1+j*.5));});
      const w=Math.random()*2-1;lp+=(w-lp)*.5;d[t0+i]+=(s*.09+(w-lp)*Math.exp(-t/.035)*.22+Math.sin(2*Math.PI*62*t)*Math.exp(-t/.06)*.25)*.75;}}
  const P=[1,2.76,5.4,8.93],B=1180;
  for(let k=0;k<17;k++){const t0=Math.floor(sr*(.03+k/17)),amp=.16*(1-k/24)*(.85+Math.random()*.3);
    for(let i=0;t0+i<n&&i<sr*.5;i++){const t=i/sr;let s=0;P.forEach((p,j)=>{s+=Math.sin(2*Math.PI*B*p*t)*Math.exp(-t/[.32,.16,.08,.05][j])*[1,.55,.3,.18][j];});d[t0+i]+=s*amp*Math.min(1,t/.0008);}}
  return b;}

function bell(){
  if(!AC||!SND||!UI.opts.sound)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=SND.startBuf;g.gain.value=.85;s.connect(g).connect(SND.out);s.start();
}
function hoofHit(when,amp,dest,rate){const S=SND,s=AC.createBufferSource(),g=AC.createGain();
  s.buffer=S.thuds[(Math.random()*S.thuds.length)|0];s.playbackRate.value=rate*(.9+Math.random()*.2);g.gain.value=amp;
  s.connect(g).connect(dest);s.start(Math.max(when,AC.currentTime+.005));}

function soundTick(fs){
  if(!SND||!AC)return;const S=SND,t=AC.currentTime;let hoof=0,wind=0;
  const on=UI.opts.sound&&RV&&RV.mode!=='demo'&&fs&&fs.d&&fs.d.length;
  if(on){const ph=RV.phase,n=fs.d.length;
    // how fast the field is moving on screen (pauses, fast-forward and slow motion all follow from this)
    const now=performance.now()/1000;
    if(S.last&&S.last.n===n&&fs.moving){const dt=now-S.last.t;if(dt>0&&dt<.5){let dd=0;for(let i=0;i<n;i++)dd+=Math.max(0,fs.d[i]-S.last.d[i]);const v=dd/n/dt;S.vel+=(v-S.vel)*Math.min(1,dt*5);}}
    else if(!fs.moving)S.vel*=.8;
    S.last={t:now,d:fs.d.slice(),n};
    if(ph==='live'||ph==='replay'||ph==='rewatch'){
      const cam=HOOFCAM[RV.cam]||HOOFCAM.broadcast,spd=S.vel;
      hoof=spd>2?cam.bus*Math.min(1,spd/12):0;wind=cam.wind*Math.min(1,spd/16);
      S.hoofLP.frequency.setTargetAtTime(cam.lp,t,.15);
      const hz=Math.min(4.6,spd/7.2),rate=Math.min(1.15,Math.max(.65,Math.sqrt(spd/16.5)));
      const V=S.horses||(S.horses=Array.from({length:8},(_,k)=>({hz:.93+Math.random()*.14,next:0,pan:k%4})));
      const pack=Math.min(n-1,7),focus=RV.cam==='chase'&&RV.myIdx>=0;
      if(hz>.45&&hoof>0){
        V.forEach((h,k)=>{if(k>pack)return;const per=1/(hz*h.hz);
          if(!h.next||h.next<t-.25||h.next>t+2)h.next=t+.02+Math.random()*per;
          const amp=k===0?(focus?cam.focus:cam.focus*.8):cam.pack,dest=k===0?S.hoof:S.pans[h.pan];
          while(h.next<t+.14){const st=h.next;FOOT.forEach((f,j)=>hoofHit(st+f*per,amp*FOOTA[j]*(.82+Math.random()*.3),dest,rate));h.next+=per*(1+(Math.random()-.5)*.05);}
        });
      }else V.forEach(h=>h.next=0);
    }
  }
  S.hoof.gain.setTargetAtTime(hoof,t,.15);S.wind.gain.setTargetAtTime(wind,t,.3);
}
function soundOff(){if(SND&&AC){const t=AC.currentTime,S=SND;[S.hoof,S.wind].forEach(g=>g.gain.setTargetAtTime(0,t,.08));if(S.horses)S.horses.forEach(h=>h.next=0);S.last=null;S.vel=0;}}
