/* ================= Real jockeys and trainers; Godolphin, Coolmore and Yulong =================
   Jockeys and rival stables carry real names (Mitchell's call, December 2026). Each person is named once, by rank
   within their group, so nobody changes name later; anyone added after (the Hong Kong roster, say) takes the next
   unused name. States have fewer real small yards than the game had: the spare yards are folded into the named
   ones, and this season's winners they had are shared out across the state's stables. Lists follow the 2025/26 premierships. Form and results in the
   game are simulated. */
const REAL_J={ // senior riders, best first
  NSW:['James McDonald','Nash Rawiller','Tyler Schiller','Zac Lloyd','Tommy Berry','Jason Collett','Adam Hyeronimus','Tim Clark','Dylan Gibbons','Aaron Bullock'],
  VIC:['Craig Williams','Jamie Mott','Mark Zahra','Damian Lane','Ethan Brown','John Allen','Harry Coffey','Daniel Stackhouse','Jamie Melham','Ben Allen'],
  QLD:['Ben Thompson','Angela Jones','Ryan Maloney','Sean Cormack','Ryan Wiggins','Brandon Lerena','Emily Lang','Justin Huxtable','Damien Thornton','Les Tilley'],
  SA:['Jason Holder','Jacob Opperman','Todd Pannell','Rochelle Milnes','Kayla Crowther','Campbell Rawiller','Teagan Voorham','Jake Toeroek','Brooke King','Taylor Johnstone'],
  WA:['William Pike','Holly Nottle','Chris Parnham','Lucy Fiore','Clint Johnston-Porter','Tash Faithfull','Brad Parnham','Natika Riordan','Laqdar Ramoly','Austin Galati'],
  TAS:['Erica Byrne Burke','Anthony Darmanin','Codi Jordan','Craig Newitt','Kelvin Sanderson','David Pires','Sam Kennedy','Chloe Wells','Troy Baker','Lauren Burke'],
  'OS:NZ':['Craig Grylls','Opie Bosson','Ryan Elliot','Michael McNab','Masa Hashizume','Warren Kennedy'],
  'OS:HK':['Zac Purton','Hugh Bowman','Andrea Atzeni','Karis Teetan','Vincent Ho','Alexis Badel','Brenton Avdulla','Richard Kingscote','James Orman','Jerry Chau',
    'Harry Bentley','Luke Ferraris','Lyle Hewitson','Ellis Wong','Angus Chung','Derek Leung','Alfie Chan','Keith Yeung','Matthew Chadwick','Matthew Poon'],
  'OS:JP':['Christophe Lemaire','Yuga Kawada','Takeshi Yokoyama','Yutaka Take','Keita Tosaki','Ryusei Sakai'],
  'OS:UAE':['Tadhg O\u2019Shea','Pat Dobbs','Connor Beasley','Sam Hitchcott','Bernardo Pinheiro','Antonio Fresu'],
  'OS:UK':['Ryan Moore','William Buick','Oisin Murphy','Tom Marquand','Rossa Ryan','Billy Loughnane'],
  'OS:IRE':['Colin Keane','Shane Foley','Wayne Lordan','Chris Hayes','Billy Lee','Gavin Ryan'],
  'OS:FR':['Mickael Barzalona','Maxime Guyon','Christophe Soumillon','Cristian Demuro','Stephane Pasquier','Aurelien Lemaitre'],
  'OS:USA':['Irad Ortiz Jr','Flavien Prat','Jose Ortiz','Tyler Gaffalione','Joel Rosario','John Velazquez']};
const REAL_A={ // apprentices, in the order the game hands out claims (3kg, 2kg, 1.5kg)
  NSW:['Claire Ramsbotham','Siena Grima','Braith Nock'],VIC:['Jackson Radley','Luke Cartwright','Logan Bates'],QLD:['Maddie Mankelow','Bella Youngberry','Jace McMurray'],
  SA:['Alana Livesey','Alysha Warren','Caitlin Tootell'],WA:['Sharni Webster','Chanel Cooper','Luke Campbell'],TAS:['Kirra-Lee Lane','Lauryn Bingley','Jabez Johnstone']};
const REAL_M={ // everyday riders
  NSW:['Pierre Boudvillain','Ashley Morgan','Ben Looker','Mitchell Bell','Keagan Latham','Luke Rolls','Grant Buckley','Mikayla Weir'],
  VIC:['Linda Meech','Lachlan Neindorf','Will Gordon','Luke Currie','Beau Mertens','Teo Nugent','Brad Rawiller','Jordan Childs'],
  QLD:['Lacey Morrison','Aidan Holt','Ashley Butler','Cejay Graham','Daniel Moor','Dylan Turner','Adam Sewell','Leah Martyn'],
  SA:['Connor Murtagh','Sophie Potter','Sairyn Fawke','Ben Price','Tala Hutchinson','Caitlin Jones','Isaac Sit','Harry Grace'],
  WA:['Steven Parnham','Jefferson Tsang','Rocky Cheung','Holly Watson','Troy Turner','Shaun O\u2019Donnell','Jason Whiting','Zephen Johnston-Porter'],
  TAS:['Bulent Muhcu','Shogo Nakano','Daniel Ganderton','Christopher Pang','Mehmet Ulucinar','Jett Stanley','Jamie Gibbons','Jason Maskiell']};
const REAL_T={ // big stables, strongest first
  NSW:['Chris Waller','Gai Waterhouse & Adrian Bott','Bjorn Baker','Annabel & Rob Archibald','John O\u2019Shea & Tom Charlton','Kris Lees','Matthew Dunn','Joseph Pride'],
  VIC:['Ciaron Maher','Ben, Will & JD Hayes','Anthony & Sam Freedman','Mick Price & Michael Kent Jnr','Peter Moody & Katherine Coleman','Tony & Calvin McEvoy','Gavin Bedggood','Patrick Payne'],
  QLD:['Tony Gollan','Chris & Corey Munce','Stuart Kendrick','Toby & Trent Edmonds','Robert Heathcote','David Vandyke','Kelly Schweida','Corey & Kylie Geran'],
  SA:['Phillip Stokes','Richard & Chantelle Jolly','Michael Hickmott','Will Clarken & Niki O\u2019Shea','Andrew Gluyas','Garret Lynch','Travis Doudle','John Hickmott & Carrina Riggs'],
  WA:['Grant & Alana Williams','Michael Grantham','Adam Durrant','Neville Parnham','Daniel & Ben Pearce','Simon Miller','Peter Fernie','Trevor Andrews'],
  TAS:['John Blacker','John Keys','Glenn Stevenson','Barry Campbell','Stuart Gandy','Adam Trinder','Jessie Bazan','Scott Brunton'],
  'OS:NZ':['Mark Walker','Lance O\u2019Sullivan & Andrew Scott','Roger James & Robert Wellwood','Graham & Debbie Rogerson','Allan Sharrock'],
  'OS:HK':['John Size','Francis Lui','Caspar Fownes','Pierre Ng','Mark Newnham','Ricky Yiu','Frankie Lor','David Hayes','Manfred Man','Jamie Richards','Douglas Whyte',
    'Cody Mo','David Eustace','Dennis Yip','Danny Shum','Tony Cruz','Chris So','Jimmy Ting','Kei Chiong','Benno Yung','Peter Ho','Me Tsui'],
  'OS:JP':['Yoshito Yahagi','Tetsuya Kimura','Noriyuki Hori','Tomokazu Takano','Mitsumasa Nakauchida'],
  'OS:UAE':['Bhupat Seemar','Doug Watson','Salem bin Ghadayer','Ahmad bin Harmash','Musabah Al Muhairi'],
  'OS:UK':['John & Thady Gosden','Charlie Appleby','Andrew Balding','William Haggas','Karl Burke'],
  'OS:IRE':['Aidan O\u2019Brien','Joseph O\u2019Brien','Ger Lyons','Jessica Harrington','Donnacha O\u2019Brien'],
  'OS:FR':['Andre Fabre','Francis-Henri Graffard','Jean-Claude Rouget','Christophe Ferland','Carlos Laffon-Parias'],
  'OS:USA':['Chad Brown','Todd Pletcher','Brad Cox','Bob Baffert','Steve Asmussen']};
const REAL_S={ // smaller yards
  NSW:['Matthew Smith','Brad Widdup','Michael Freedman','John Thompson','Barbara Joseph, Paul & Matt Jones','Clint Lundholm','Nathan Doyle','Jane Clement','Peter Snowden',
    'Michael, John & Wayne Hawkes','James Cummings','Connie Greig','Brett Robb','Matthew Dale','Nick Olive','Matthew Kelley','Brett & Georgie Cavanough','Gary Portelli',
    'Gerald Ryan & Sterling Alexiou','Mitchell Beer','Kim Waugh','Danny Williams'],
  VIC:['Symon Wilde','Tom Dabernig','Matt Laurie','Grahame Begg','Leon & Troy Corstens & Will Larkin','Trent Busuttin & Natalie Young','Danny O\u2019Brien','Nick Ryan',
    'Greg Eurell','Simon Zahra','Archie Alexander','Mike Moroney','Henry Dwyer','Andrew Noblet','Lee & Shannon Hope','Matt Cumani','Jason Warren','Matthew Williams'],
  QLD:['John Manzelmann','Lindsay Hatch','Clinton Taylor','Alwyn Bailey','Matthew Hoysted','Pat Webster','Stephen Massingham','Kevin Kemp','Raymond Williams','Tanya Parry',
    'Bryan Guy','Desleigh Forster','Michael Costa','Adam Campton','Jack Bruce'],
  SA:['Stephen Theodore','John Dunn & Krystal Bishop','David Jolly','Aaron Bain & Ned Taylor','Sarah Rutten','Shayne & Chelsea Cahill','Gordon Richards & Damien Moyle',
    'Matthew Seyers','Chris Bieg','Byron Cozamanis','Wayne Francis & Glen Kent'],
  WA:['Luke Fernie','Daniel Morton','Sean & Jake Casey','Josh Brown','Mitchell Pateman','Jim Taylor','Steve Wolfe','Ashley Maley','David Harrison','Donna Riordan',
    'Brett Pope','Michael Lane','Stefan Vahala','Roy Rogers'],
  TAS:['John Luttrell','Sigrid Carr','Jim F Taylor','Angela Brakey','Imogen Miller','Leanne Gaffney','Bill Hayes','Robert Keys','Trent Wells','Mark Ganderton',
    'Yassy Nishitani','Kelvin Hamilton','Rowan Hamer','Graeme McCulloch']};

/* name one group in rank order: people already named keep theirs */
function realNameGroup(list,names,onRename){
  if(!names||!list.length)return;const used=new Set(list.filter(p=>p.real).map(p=>p.name));let k=0;
  for(const p of list){if(p.real)continue;while(k<names.length&&used.has(names[k]))k++;if(k>=names.length)break;
    const old=p.name;p.name=names[k];p.real=1;used.add(p.name);k++;if(onRename&&old!==p.name)onRename(p,old);}
}
function realJockeys(){
  const fix=j=>{for(const h of G.horses||[])if(h.target&&h.target.jid===j.id)h.target.jn=j.name;if(G.agg&&G.agg.jn&&G.agg.jn[j.id])G.agg.jn[j.id]=j.name;};
  for(const [st,list] of Object.entries(G.jockeys||{})){
    const main=list.filter(j=>!j.claim&&!j.jm).sort((a,b)=>b.skill-a.skill),app=list.filter(j=>j.claim).sort((a,b)=>b.claim-a.claim),jm=list.filter(j=>j.jm).sort((a,b)=>b.skill-a.skill);
    realNameGroup(main,REAL_J[st],fix);realNameGroup(app,REAL_A[st],fix);realNameGroup(jm,REAL_M[st],fix);}
}
function realShare(st,ids){ // this season's wins and prize money of folded yards go to the state's stables, by their weight
  const rv=G.rivals.filter(x=>x.st===st),W=rv.reduce((a,x)=>a+rivalW(x),0)||1,t=G.prem&&G.prem[st];
  if(t){let D=0;for(const id of ids)if(t[id]){D+=t[id];delete t[id];}
    if(D){const got=rv.map(x=>({x,f:D*rivalW(x)/W})),fl=got.map(g=>Math.floor(g.f));let rest=D-fl.reduce((a,b)=>a+b,0);
      got.map((g,i)=>[i,g.f-fl[i]]).sort((a,b)=>b[1]-a[1]).forEach(([i])=>{if(rest>0){fl[i]++;rest--;}});
      got.forEach((g,i)=>{if(fl[i])t[g.x.id]=(t[g.x.id]||0)+fl[i];});}}
  let P=0;for(const id of ids)if(G.premP&&G.premP[id]){P+=G.premP[id];delete G.premP[id];}
  if(P)for(const x of rv)G.premP[x.id]=Math.round((G.premP[x.id]||0)+P*rivalW(x)/W);
}
function realRemap(map){ // point every horse that named a folded yard at the yard it joined
  if(!Object.keys(map).length)return;
  const walk=(o,depth)=>{if(!o||typeof o!=='object'||depth>7)return;if(Array.isArray(o)){for(const x of o)walk(x,depth+1);return;}
    for(const k of Object.keys(o)){const v=o[k];if(k==='trainer'&&typeof v==='string'&&map[v])o[k]=map[v];else if(v&&typeof v==='object')walk(v,depth+1);}};
  for(const key of ['horses','elite','card','noms','retired','hof','studs','mares'])walk(G[key],0);
  for(const t of Object.values(G.prem||{}))for(const [id,to] of Object.entries(map))if(t[id]){t[to]=(t[to]||0)+t[id];delete t[id];}   // only if a table elsewhere still holds one
}
function realTrainers(){
  G.flags=G.flags||{};const map={};
  for(const st of STATES){
    const big=G.rivals.filter(x=>x.st===st&&!x.small).sort((a,b)=>b.str-a.str);realNameGroup(big,REAL_T[st]);
    const names=REAL_S[st]||[],sm=G.rivals.filter(x=>x.st===st&&x.small).sort((a,b)=>b.str-a.str);
    if(!G.flags['rs17'+st]&&sm.length>names.length&&names.length){G.flags['rs17'+st]=1;
      const keep=sm.slice(0,names.length),drop=sm.slice(names.length);
      drop.forEach((x,i)=>{map[x.id]=keep[i%keep.length].id;});
      G.rivals=G.rivals.filter(x=>!drop.includes(x));realNameGroup(keep,names);realShare(st,drop.map(x=>x.id));}
    else realNameGroup(sm,names);}
  for(const rg of Object.keys(CONFIG.regions)){const os=G.rivals.filter(x=>x.st==='OS:'+rg).sort((a,b)=>b.str-a.str);realNameGroup(os,REAL_T['OS:'+rg]);}
  realRemap(map);
}
function real17(){if(!G||!G.rivals||!G.jockeys)return false;const before=JSON.stringify([G.rivals.length,G.rivals.filter(x=>x.real).length,Object.values(G.jockeys).flat().filter(j=>j.real).length]);
  realTrainers();realJockeys();
  return before!==JSON.stringify([G.rivals.length,G.rivals.filter(x=>x.real).length,Object.values(G.jockeys).flat().filter(j=>j.real).length]);}

/* ---- three more breeding operations, real ones, in their own colours ---- */
BREEDERS.push(
  {k:'godolphin',nm:'Godolphin',where:'Hunter Valley, NSW',boss:'Andy Makiv',silks:{c1:'#4a7ff0',c2:'#4a7ff0',pat:'plain',cp:'#4a7ff0'},focus:'mile',
    blurb:'Sheikh Mohammed\u2019s global operation, in the royal blue. Milers and middle-distance horses bred to win anywhere.',goal:'Win two Group races at 1500\u20131800m'},
  {k:'coolmore',nm:'Coolmore',where:'Jerrys Plains, NSW',boss:'Tom Magnier',focus:'speed',
    sets:[{c1:'#0d2c52',c2:'#0d2c52',pat:'plain',cp:'#0d2c52'},
      {c1:'#0b66b8',c2:'#f9b84a',pat:'disc',sl:'#0b66b8',slp:'stripes',sl2:'#f9b84a',cp:'#0b66b8',cpp:'stripes',cp2:'#f9b84a'},
      {c1:'#673399',c2:'#ffffff',pat:'piping',sl:'#ffffff',slp:'stripes',sl2:'#673399',cp:'#673399'}],
    blurb:'The Magnier family\u2019s operation, racing in three sets of colours. Fast, early types for the Golden Slipper and The Everest.',goal:'Win a Group 1 at 1400m or shorter'},
  {k:'yulong',nm:'Yulong',where:'Nagambie, VIC',boss:'James Harron',silks:{c1:'#0e7d60',c2:'#ffffff',pat:'plain',sl:'#0e7d60',slp:'checks',sl2:'#ffffff',cp:'#ffffff'},focus:'stay',
    blurb:'Mr Zhang\u2019s operation, in jade green. Big buys at the sales, with an eye on the spring Cups.',goal:'Win a Group 1 at 2000m or further'});
for(const S of BREEDERS)if(S.sets&&!S.silks)S.silks=S.sets[0];
function brdSilks(S){return {...(S.sets?pick(S.sets):S.silks)};}   // Coolmore horses run in any of its three sets
