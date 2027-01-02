/* ================= Career 35: the world's top 100 Group 1s (IFHA list, 2026), Germany, and tours in every part of the world =================
   Every race on the IFHA top 100 is now in the game: these are the ones that were missing. Weeks follow the 2026 dates; purses are
   each race's whole purse in local money, approximate, like the rest. New courses are fitted to their real circumference and straight.
   (The Hong Kong domestic Group 1s on the list, such as the Stewards' Cup, are on the Hong Kong card for trainers based there;
   the Verry Elleegant Stakes is in under its registered name, the Chipping Norton Stakes.) */
CONFIG.regions.GER={name:'Germany',flight:85000,preQ:2,postQ:2,qWeekly:4500,stable:5000,strength:3};
REAL_J['OS:GER']=['Bauyrzhan Murzabayev','Rene Piechulek','Thore Hammer-Hansen','Leon Wolff','Andrasch Starke'];
REAL_T['OS:GER']=['Peter Schiergen','Markus Klug','Henk Grewe','Andreas Wöhler','Sarah Steinberg'];
INTL_NAMES.GER=[['Rhein','Elbe','Donau','Schwarzwald','Kaiser','Adler','Iffezheim','Lindwurm','Sieger','Nordstern'],[' Prinz',' Glanz',' Sturm',' Held',' Traum',' Blitz',' Ritter',' Feuer',' Gold',' Stern']];
const TOP100=[
  // Japan
  {wk:30,dow:0,rg:'JP',tr:'Tokyo',nm:'February Stakes',d:1600,cur:'JPY',p:240000000,dir:'anticlockwise',dirt:true},
  {wk:38,dow:0,rg:'JP',tr:'Nakayama',nm:'Satsuki Sho',d:2000,cur:'JPY',p:400000000,dir:'clockwise',age:3},
  {wk:44,dow:0,rg:'JP',tr:'Tokyo',nm:'Tokyo Yushun',d:2400,cur:'JPY',p:600000000,dir:'anticlockwise',age:3},
  {wk:22,dow:2,rg:'JP',tr:'Ohi',nm:'Tokyo Daishoten',d:2000,cur:'JPY',p:200000000,dir:'clockwise',dirt:true,night:true},
  // the United States: the Triple Crown races and the big older-horse races on dirt, the Turf Classic
  {wk:40,rg:'USA',tr:'Churchill Downs',nm:'Churchill Downs Stakes',d:1400,cur:'USD',p:750000,dir:'anticlockwise',dirt:true},
  {wk:42,rg:'USA',tr:'Laurel Park',nm:'Preakness Stakes',d:1900,cur:'USD',p:2000000,dir:'anticlockwise',dirt:true,age:3},
  {wk:45,rg:'USA',tr:'Saratoga',nm:'Belmont Stakes',d:2000,cur:'USD',p:2000000,dir:'anticlockwise',dirt:true,age:3},
  {wk:45,rg:'USA',tr:'Saratoga',nm:'Metropolitan Handicap',d:1600,cur:'USD',p:1000000,dir:'anticlockwise',dirt:true},
  {wk:48,rg:'USA',tr:'Churchill Downs',nm:'Stephen Foster Stakes',d:1800,cur:'USD',p:1000000,dir:'anticlockwise',dirt:true},
  {wk:51,rg:'USA',tr:'Monmouth Park',nm:'Haskell Stakes',d:1800,cur:'USD',p:1000000,dir:'anticlockwise',dirt:true,age:3},
  {wk:2,rg:'USA',tr:'Saratoga',nm:'Whitney Stakes',d:1800,cur:'USD',p:1000000,dir:'anticlockwise',dirt:true},
  {wk:4,rg:'USA',tr:'Del Mar',nm:'Pacific Classic',d:2000,cur:'USD',p:1000000,dir:'anticlockwise',dirt:true},
  {wk:7,dow:5,rg:'USA',tr:'Belmont Park (USA)',nm:'Jockey Club Gold Cup',d:2000,cur:'USD',p:1000000,dir:'anticlockwise',dirt:true},
  {wk:9,dow:4,rg:'USA',tr:'Belmont Park (Turf)',nm:'Joe Hirsch Turf Classic',d:2400,cur:'USD',p:750000,dir:'anticlockwise',going:'Firm'},
  {wk:10,dow:0,rg:'USA',tr:'Keeneland',nm:'Spinster Stakes',d:1800,cur:'USD',p:1000000,dir:'anticlockwise',dirt:true,sex:'F'},
  // Ireland, France, Britain, Germany
  {wk:43,dow:0,rg:'IRE',tr:'The Curragh',nm:'Tattersalls Gold Cup',d:2100,cur:'EUR',p:500000,dir:'clockwise',minAge:4},
  {wk:48,rg:'IRE',tr:'The Curragh',nm:'Pretty Polly Stakes',d:2000,cur:'EUR',p:400000,dir:'clockwise',sex:'F'},
  {wk:50,dow:0,rg:'FR',tr:'Deauville',nm:'Prix Jean Prat',d:1400,cur:'EUR',p:400000,dir:'clockwise',age:3},
  {wk:6,dow:0,rg:'FR',tr:'ParisLongchamp',nm:'Prix du Moulin',d:1600,cur:'EUR',p:600000,dir:'clockwise'},
  {wk:52,dow:2,rg:'UK',tr:'Goodwood',nm:'Goodwood Cup',d:3200,cur:'GBP',p:500000,dir:'clockwise'},
  {wk:4,rg:'UK',tr:'York',nm:'City of York Stakes',d:1400,cur:'GBP',p:500000,dir:'anticlockwise'},
  {wk:6,dow:0,rg:'GER',tr:'Baden-Baden',nm:'Grosser Preis von Baden',d:2400,cur:'EUR',p:500000,dir:'anticlockwise'}];
for(const f of TOP100)if(!CONFIG.overseas.some(x=>x.nm===f.nm))CONFIG.overseas.push(f);
Object.assign(VENUES,{
  'Ohi':{c:1600,run:386,on:40,turns:OVAL},                       // Tokyo City Keiba's outer course: right-handed dirt, a 386m straight
  'Laurel Park':{c:1810,run:340,on:70,turns:OVAL},               // a mile and an eighth of dirt, a long stretch
  'Monmouth Park':{c:1609,run:260,on:42,turns:OVAL},             // a dirt mile by the shore
  'Del Mar':{c:1609,run:240,on:40,turns:OVAL},                   // a dirt mile, a short stretch
  'Belmont Park (USA)':{c:2414,run:300,on:34,turns:OVAL},        // Big Sandy: a mile and a half of dirt
  'Belmont Park (Turf)':{c:2112,run:300,on:34,turns:OVAL},       // the Widener turf course inside it
  'Keeneland':{c:1710,run:320,on:38,turns:OVAL},                 // a mile and a sixteenth of dirt
  'Baden-Baden':{c:2200,run:480,on:60,turns:[[1.3,0,1],[0,0,1.1]]}});   // Iffezheim: left-handed, a long straight
/* ---- tours anywhere: Europe, America and Asia each make one, moving between countries in the same part of the world ---- */
const TOUR_GROUPS={Europe:['UK','IRE','FR','GER'],America:['USA'],Asia:['JP','HK','UAE','KSA'],Oceania:['NZ']},TOUR_ADJ={Europe:'European',America:'American',Asia:'Asian',Oceania:'New Zealand'};
const tourGroup=rg=>Object.keys(TOUR_GROUPS).find(k=>TOUR_GROUPS[k].includes(rg))||null;
const tourName=h=>{const t=h.trip;if(!t)return 'Overseas tour';const gs=new Set([...(t.done||[]),{rg:t.rg},...(t.legs||[])].map(x=>tourGroup(x.rg)).filter(Boolean));return gs.size>1?'World tour':`${TOUR_ADJ[[...gs][0]]||'Overseas'} tour`;};
function tourHop(a,b){if(a===b)return 0;const A=CONFIG.regions[a],B=CONFIG.regions[b];   // a float in Europe, a short flight within Asia or America, a long-haul flight between continents
  if(tourGroup(a)!==tourGroup(b))return Math.round((A.flight+B.flight)/2*.55/500)*500;
  if(tourGroup(a)==='Europe')return TOUR_HOP;return Math.round(Math.min(A.flight,B.flight)*.35/500)*500;}
const tourFar=(a,b)=>!!a&&!!b&&tourGroup(a)!==tourGroup(b);   // flying on to another continent
const tourGapFor=(a,b)=>tourFar(a,b)?TOUR_GAP_FAR:TOUR_GAP;
const tourTravel=(a,b)=>tourGroup(a)==='Europe'&&tourGroup(b)==='Europe'?'float':'flight';
function top35Load(){let ch=false;   // older saves: Germany's riders and stables
  if(G.jockeys&&!G.jockeys['OS:GER']){G.jockeys['OS:GER']=Array.from({length:5},(_,k)=>({id:'jOS:GER'+k,name:personName(),skill:+clamp(.92-k*.05,.35,.95).toFixed(2),st:'OS:GER'}));ch=true;}
  if(G.rivals&&!G.rivals.some(x=>x.st==='OS:GER')){for(let i=0;i<5;i++)G.rivals.push({id:'rGER'+i,name:personName(),st:'OS:GER',str:clamp(.5+rnd()*.5),silks:randSilks()});ch=true;}
  return ch;}
