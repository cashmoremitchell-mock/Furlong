/* ================= Country and provincial pathways in every state =================
   1. Showcase races: like NSW's Highways and Midways, every other state's Saturday metro card carries a race for
      country-trained horses most weeks and one for provincial-trained horses every second week.
   2. Series: heats at the state's country or provincial tracks; the first two in each heat qualify for a final at a
      metro track. Only horses trained in that state's country (or provincial) yards can run in them. Where the
      state already had a final (Victoria's Country Series, Queensland's Battle of the Bush, WA's championships,
      SA's country sprint and mile) it now has heats too. */
Object.assign(CONFIG.classes,{
  CSH:{name:'Country Showcase',par:66,band:70},      // country-trained horses, Saturday metro meetings outside NSW
  PSH:{name:'Provincial Showcase',par:71,band:74}});  // provincial-trained horses, every second Saturday
const SHOWCASE_P={VIC:[100000,100000],QLD:[75000,75000],SA:[50000,50000],WA:[60000,60000],TAS:[35000,35000]};
const SERIES18=[
  {k:'nswprov',st:'NSW',tier:'provincial',nm:'Provincial Championships',final:{wk:36,tr:'Royal Randwick',nm:'Provincial Championships Final',d:1400,p:300000,pa:-6},heats:{wk:26,n:8,d:1400,p:50000,pa:-12}},
  {k:'viccty',st:'VIC',tier:'country',nm:'Country Series',final:{nm:'Country Series Final'},heats:{wk:7,n:8,d:1400,p:40000,pa:-14}},
  {k:'vicprov',st:'VIC',tier:'provincial',nm:'Victorian Provincial Series',heatNm:'Provincial Series',final:{wk:34,tr:'Caulfield',nm:'Victorian Provincial Series Final',d:1400,p:200000,pa:-8},heats:{wk:26,n:8,d:1400,p:40000,pa:-12}},
  {k:'botb',st:'QLD',tier:'country',nm:'Battle of the Bush',final:{nm:'Battle of the Bush Final'},heats:{wk:39,n:8,d:1200,p:30000,pa:-14}},
  {k:'qldprov',st:'QLD',tier:'provincial',nm:'Queensland Provincial Series',heatNm:'Provincial Series',final:{wk:44,tr:'Doomben',nm:'Queensland Provincial Series Final',d:1350,p:150000,pa:-9},heats:{wk:36,n:8,d:1350,p:30000,pa:-13}},
  {k:'sacs',st:'SA',tier:'country',nm:'Country Sprint Series',heatNm:'Country Sprint',final:{nm:'Country Sprint Final'},heats:{wk:9,n:4,step:2,d:1200,p:25000,pa:-16}},
  {k:'sacm',st:'SA',tier:'country',nm:'Country Mile Series',heatNm:'Country Mile',final:{nm:'Country Mile Final'},heats:{wk:10,n:4,step:2,d:1600,p:25000,pa:-16}},
  {k:'saprov',st:'SA',tier:'provincial',nm:'SA Provincial Series',heatNm:'Provincial Series',final:{wk:38,tr:'Morphettville',nm:'SA Provincial Series Final',d:1400,p:100000,pa:-12},heats:{wk:30,n:8,d:1400,p:25000,pa:-15}},
  {k:'wacty',st:'WA',tier:'country',nm:'Regional Championship',final:{nm:'Regional Championship Final'},heats:{wk:10,n:8,d:1200,p:30000,pa:-16}},
  {k:'waprov',st:'WA',tier:'provincial',nm:'Provincial Championship',final:{nm:'Provincial Championship Final'},heats:{wk:36,n:8,d:1400,p:30000,pa:-14}},
  {k:'tascty',st:'TAS',tier:'country',nm:'Tasmanian Country Series',heatNm:'Country Series',final:{wk:28,tr:'Hobart',nm:'Tasmanian Country Series Final',d:1200,p:60000,pa:-16},heats:{wk:20,n:8,d:1200,p:20000,pa:-18}},
  {k:'tasprov',st:'TAS',tier:'provincial',nm:'Tasmanian Provincial Series',heatNm:'Provincial Series',final:{wk:41,tr:'Launceston',nm:'Tasmanian Provincial Series Final',d:1400,p:60000,pa:-14},heats:{wk:33,n:8,d:1400,p:20000,pa:-16}}];
for(const S of SERIES18){
  const tracks=CONFIG.states[S.st].tracks[S.tier],H=S.heats,qual=[];
  for(let i=0;i<H.n;i++){const tr=tracks[i%tracks.length],nm=`${S.heatNm||S.nm} Heat ${i+1} (${tr})`;qual.push(nm);
    CONFIG.features.push({wk:H.wk+i*(H.step||1),st:S.st,tr,nm,d:H.d,c:'RST',p:H.p,pa:H.pa,hcp:true,field:12,tier:S.tier,rest:S.tier,restSt:S.st,heat:S.k});}
  let f=CONFIG.features.find(x=>x.nm===S.final.nm);
  if(!f){f={wk:S.final.wk,st:S.st,tr:S.final.tr,nm:S.final.nm,d:S.final.d,c:'RST',p:S.final.p,pa:S.final.pa,hcp:true,tier:'metro'};CONFIG.features.push(f);}
  Object.assign(f,{qual:S.k,field:16,rest:S.tier,restSt:S.st});
  CONFIG.champs[S.k]={nm:S.nm,final:S.final.nm,qual,wild:null,wild2:false,rest:S.tier,st:S.st};
}

/* the Showcase races, added to each state's Saturday metro card */
function restCardAll(season,wk,races,metroM){
  const prev=rndSrc;rndSrc=mulberry(hash(G.seed+':rsa:'+season+':'+wk));
  try{for(const st of Object.keys(SHOWCASE_P)){const m=metroM[st+':metro:6'];if(!m)continue;const S=CONFIG.states[st],{M,tr,gg}=m,[pc,pp]=SHOWCASE_P[st];let i=0;
    const ctyFinal=SERIES18.find(x=>x.st===st&&x.tier==='country'),fw=ctyFinal?(CONFIG.features.find(f=>f.nm===ctyFinal.final.nm)||{}).wk:0;
    const add=(cls,d,p,rest)=>{const C=CONFIG.classes[cls];races.push({id:`${season}-${wk}-y${st}${i++}`,season,wk,dow:M.dow,st,tier:'metro',tr,mid:false,nm:`${C.name} ${d}m`,cls,d,...gg,dir:trackDir(st,tr),
      prize:Math.round(p*DF().prize/500)*500,par:racePar(bmCap(cls,C.par+CONFIG.tierPar.metro+S.strength),{},wk),age:null,field:ri(10,14),hcp:true,rest,restSt:st,order:M.dow*1000+300+50+i});};
    if(wk<=46&&wk!==fw)add('CSH',pick([1000,1100,1200,1200,1300,1400,1600]),pc,'country');
    if(wk<=46&&wk%2===1)add('PSH',pick([1100,1200,1400,1500,1600]),pp,'provincial');}
  }finally{rndSrc=prev;}}
