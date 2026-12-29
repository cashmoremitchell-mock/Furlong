/* ================= CAREER 6: sensible horse names, jockey traits ================= */
const NAMEBANK={
  phrases:['Fair Dinkum','Tall Poppy','Bush Telegraph','Southern Cross','Harbour Lights','Coastal Breeze','Outback Legend','Red Centre','Larrikin Lad','Sundowner','Dusty Road','Long Paddock','Back Paddock','Top Paddock','Boundary Rider','Woolshed Dance','Gum Tree Lane','Billy Tea','Fair Go','True Blue','No Worries','Good Onya','Mates Rates','Bonzer','Big Smoke','Golden Wattle','Coolabah','Desert Oak','Kookaburra Call','Magpie Song','Brumby Run','Saltwater Creek',
    'Last Orders','Top Shelf','Double Down','High Stakes','Smooth Operator','Second Wind','Long Shot','Dark Horse','Bold Move','Lucky Break','Sweet Talk','Big Ambition','Fast Track','No Regrets','Sly Fox','Night Shift','Blue Moon','Open Road','Free Spirit','Golden Hour','Silver Lining','Morning Glory','Wild Card','Winning Streak','Cool Hand','Easy Money','Pocket Rocket','Full Throttle','Front Runner','Photo Finish','Home Straight','Inside Run','Clear Air','Fast Lane','Fair Weather','Silk Road','Gold Rush','Paper Trail','Quiet Achiever','Big Call','Brave Face','Money Talks','Royal Command','Second Chance','Final Say','Last Word','Straight Talk','Hot Property','Sure Thing','Safe Bet','Each Way','Short Odds','Hidden Talent','Rising Star','Shooting Star','North Star','Star Turn','Grand Plan','Master Plan','Game Changer','Head Start','Fresh Start','New Dawn','First Light','High Noon','Happy Hour','Rush Hour','Eleventh Hour','Extra Time','Victory Lap','Golden Ticket','Nest Egg','Pay Day','Weekend Warrior','Sunday Best','Friday Feeling','Boss Lady','Top Dog','Lone Wolf','Silver Fox','Cheeky Monkey','Busy Bee','Early Bird','Night Owl','Wise Owl','Black Swan','White Knight','Gallant Knight','Lionheart','Kingmaker','Peacemaker','Matchmaker','Trailblazer','Pathfinder','Showstopper','Heartbreaker','Highflyer','Daydreamer','Stargazer','Trendsetter','Pacesetter','Headliner','Crowd Pleaser','Local Hero','Hometown Hero','Golden Boy','Golden Girl','Lady Luck','Mister Lucky','Captain Courage','King Of Spades','Ace Of Diamonds','Jack Of Clubs','Full House','Royal Flush','Card Shark','Coin Toss','Heads Up','Fine Print','Quick Step','Easy Street','Main Event','Big League','Prime Time','Show Time','Spring Fever','Cabin Fever','Gold Standard','Bright Idea','Lucky Charm','Sea Breeze','Cool Change','Happy Days','Good Times','Summer Holiday','Road Trip','Cruise Control','Smooth Sailing','Plain Sailing','Fair Winds'],
  singles:['Larrikin','Bushranger','Swagman','Jackaroo','Firebrand','Moonshine','Wildfire','Daybreak','Starlight','Riverbend','Sundance','Sandstorm','Whirlwind','Tempest','Cyclone','Avalanche','Meteor','Solstice','Equinox','Horizon','Summit','Pinnacle','Zenith','Mirage','Oasis','Fable','Saga','Odyssey','Voyager','Navigator','Maverick','Renegade','Rebel','Outlaw','Rascal','Scallywag','Mischief','Dynamo','Torpedo','Javelin','Lodestar','Firefly','Dragonfly','Kestrel','Peregrine','Nightjar','Wanderlust','Serendipity','Jubilee','Bravado'],
  pairs:[
    [['Summer','Winter','Autumn','Midnight','Morning','Evening','Northern','Southern','Distant','Gentle','Silent','Rolling'],['Rain','Storm','Thunder','Breeze','Skies','Sun','Moon','Star','Light','Frost','Tide','Dawn','Showers','Wind']],
    [['Royal','Noble','Proud','Brave','Bold','Gallant','Dashing','Fearless','Loyal','Grand'],['Prince','Knight','Duke','Duchess','Lady','Baron','Captain','Admiral','Ranger','Warrior','Guardian','Heart','Spirit','Legend']],
    [['Swift','Flying','Rapid','Lightning','Speedy'],['Arrow','Comet','Flyer','Bolt','Runner','Express','Streak','Dash']],
    [['Outback','Coastal','Harbour','Bush','Desert','Highland','Riverside','Bayside','Island','Hinterland'],['Legend','Breeze','Lights','Ranger','Spirit','Song','Drover','Dancer','Wanderer','Star','Rose','Queen','King','Story','Girl','Boy']],
    [['Golden','Silver','Crystal','Velvet','Diamond','Emerald','Sapphire','Ivory','Copper','Satin'],['Crown','Charm','Slipper','Dream','Treasure','Touch','Spur','Sky','Rose','Girl','Boy','Hour','Mile','Lady','Glow']],
    [['Midnight','Moonlight','Jazz','Velvet','Saturday','Sunday','Summer'],['Waltz','Tango','Serenade','Rhythm','Blues','Shuffle','Encore','Melody','Dance','Song','Session','Groove']],
    [['Lucky','Double','High','Big','Easy','Smart','Top','Quick'],['Break','Charm','Stakes','Money','Bet','Call','Shot','Deal','Ticket','Pick','Play']]
  ],
  who:['Mum','Dad','Nanna','Pop','Molly','Charlie','Jack','Lily','Sally','Harry','Rosie','Murphy','Ollie','Annie','Teddy','Frankie','Maggie','Archie','Ruby','Billy',
    'Grandad','Uncle Ted','Aunty Jo','Kenny','Bazza','Shazza','Davo','Robbo','Macca','Jonesy','Stevo','Wazza','Hattie','Tilly','Ellie','Georgie','Sophie','Lucy','Tommy','Sam'],
  whose:['Secret','Shout','Dream','Pride','Joy','Choice','Promise','Delight','Luck','Legacy','Wish','Treasure','Gift','Girl','Boy','Pick','Rocket','Gold','Way','Turn',
    'Ticket','Chance','Fortune','Folly','Fancy','Flyer','Gamble','Hope','Jewel','Star','Charm','Quest','Glory','Rose','Angel','Comet','Lass','Lad','Return','Reward'],
  adj:['Velvet','Silver','Golden','Crimson','Scarlet','Amber','Ivory','Ebony','Copper','Bronze','Cobalt','Indigo','Jade','Emerald','Sapphire','Ruby','Crystal','Diamond','Satin','Silken',
    'Midnight','Moonlit','Starlit','Sunlit','Misty','Frosty','Stormy','Windy','Sunny','Rolling','Roaring','Racing','Flying','Soaring','Gliding','Dancing','Singing','Whispering','Shining','Blazing',
    'Glowing','Sparkling','Rebel','Rogue','Royal','Noble','Regal','Gallant','Valiant','Brave','Bold','Proud','Fearless','Mighty','Grand','Wild','Free','Lone','Restless','Rambling',
    'Wandering','Roving','Hidden','Secret','Magic','Mystic','Cosmic','Lunar','Solar','Polar','Northern','Southern','Eastern','Western','Coastal','Outback','Highland','Island','Harbour','Desert',
    'Prairie','Alpine','Tropical','Arctic','Ancient','Classic','Electric','Supersonic','Quick','Swift','Rapid','Lucky','Happy','Jolly','Cheeky','Sneaky','Clever','Smart','Sharp','Steady',
    'Gentle','Quiet','Silent','Distant','Endless','Timeless','Eternal','Sweet','Sugar','Honey','Cherry','Lemon','Mango','Peach','Plum','Saffron','Cinnamon','Hazel','Dusty','Rusty'],
  noun:['Comet','Rocket','Arrow','Bolt','Flash','Spark','Blaze','Flame','Fire','Storm','Thunder','Tempest','Cyclone','Breeze','Wind','Gale','Rain','Tide','Wave','River',
    'Creek','Canyon','Valley','Ridge','Summit','Peak','Horizon','Sky','Star','Moon','Sun','Dawn','Dusk','Twilight','Aurora','Nova','Meteor','Galaxy','Orbit','Eclipse',
    'Knight','Prince','Princess','Duke','Duchess','Baron','Lord','Lady','Queen','King','Captain','Admiral','General','Major','Ranger','Rider','Drover','Warrior','Hunter','Archer',
    'Bandit','Outlaw','Pirate','Legend','Hero','Champion','Spirit','Ghost','Phantom','Shadow','Echo','Whisper','Promise','Dream','Wish','Charm','Treasure','Jewel','Gem','Crown',
    'Shield','Sword','Lance','Spur','Melody','Rhythm','Harmony','Serenade','Ballad','Anthem','Tango','Waltz','Samba','Rumba','Jive','Groove','Rhapsody','Fiesta','Carnival','Parade',
    'Voyage','Journey','Quest','Mission','Odyssey','Gamble','Wager','Jackpot','Fortune','Bounty','Bonanza','Empire','Kingdom','Dynasty','Destiny','Glory','Honour','Valour','Courage','Rose',
    'Orchid','Lily','Daisy','Poppy','Tulip','Blossom','Willow','Cedar','Wattle','Falcon','Eagle','Hawk','Raven','Swallow','Kestrel','Mustang','Tiger','Panther','Wolf','Brumby']
};
function makeName(){
  if(typeof makeName37==='function'&&NAMEBANK.compA)return makeName37();   // career37's bigger spread
  const r=rnd();
  if(r<.22)return pick(NAMEBANK.phrases);
  if(r<.45){const [a,b]=pick(NAMEBANK.pairs);return pick(a)+' '+pick(b);}
  if(r<.8){const a=pick(NAMEBANK.adj),b=pick(NAMEBANK.noun);return a===b?a+' '+pick(NAMEBANK.noun):a+' '+b;}
  if(r<.93)return `${pick(NAMEBANK.who)}'s ${pick(NAMEBANK.whose)}`;
  return pick(NAMEBANK.singles);
}
function parentName(h){ // in the old tradition: a word from the dam with a word from the sire
  const s=(sireOf(h)||{}).name||'',d=h.dam||'',sw=s.split(' '),dw=d.split(' ');
  if(sw.length<2||dw.length<2)return null;const c=[`${dw[0]} ${sw[sw.length-1]}`,`${sw[0]} ${dw[dw.length-1]}`].filter(n=>n!==s&&n!==d&&n.length<=18&&!/'s$/.test(n.split(' ')[0]));
  return c.length?pick(c):null;
}
/* A name is taken while a horse carries it, and for two seasons after it was given out, so news and results don't repeat it too soon.
   Old saves kept every name ever made (value 1) and ran out; those reservations lapse. */
const NAME_KEEP=104;
const nameRecent=n=>{const w=G.names&&G.names[n];return !!w&&w>1&&nowAbs()-w<NAME_KEEP;};
const nameLive=n=>G.horses.some(h=>h.name===n)||(G.elite||[]).some(h=>h.name===n)||(G.market||[]).some(m=>m.h&&m.h.name===n)||(G.offers||[]).some(o=>o.h&&o.h.name===n)||
  !!(G.sale&&G.sale.lots&&G.sale.lots.some(l=>l.h&&l.h.name===n))||(G.mares||[]).some(m=>m.name===n)||(G.sires||[]).some(s=>s.name===n);
const nameTaken=n=>nameRecent(n)||nameLive(n);
function reserveName(n){G.names=G.names||{};G.names[n]=nowAbs();const ks=Object.keys(G.names);if(ks.length>4000)for(const k of ks)if(!nameRecent(k))delete G.names[k];}
function horseName(temp){
  for(let k=0;k<200;k++){const n=makeName();if(n.length<=18&&!nameTaken(n)&&!NAME_BLOCK.has(n)&&!nameRecentTemp(n)){if(!temp)reserveName(n);nameNoteTemp(n);return n;}}
  const A=NAMEBANK.adj,N=NAMEBANK.noun,s=Math.floor(rnd()*A.length*N.length); // pool all but used up: walk the word pairs for a free one
  for(let k=0;k<A.length*N.length;k++){const i=(s+k)%(A.length*N.length),n=A[i%A.length]+' '+N[Math.floor(i/A.length)];if(A[i%A.length]!==N[Math.floor(i/A.length)]&&n.length<=18&&!nameTaken(n)){if(!temp)reserveName(n);return n;}}
  return makeName();
}
/* saves from before this fix: any horse called "Runner" and a code gets a proper name, everywhere it appears */
function fixRunnerNames(){
  const re=/\bRunner [a-z0-9]{2,9}\b/g,str=JSON.stringify(G);if(!re.test(str))return;const map={};
  G=JSON.parse(str.replace(re,m=>map[m]||(map[m]=horseName())));
}
function nameSuggestions(h,n){const out=new Set();const p=parentName(h);if(p&&!nameTaken(p))out.add(p);for(let k=0;k<60&&out.size<n;k++){const x=makeName();if(x.length<=18&&!nameTaken(x)&&x!==h.name)out.add(x);}return [...out].slice(0,n);}
function cleanName(s){return String(s||'').replace(/[^A-Za-z' ]/g,'').replace(/\s+/g,' ').trim().split(' ').map(w=>w?w[0].toUpperCase()+w.slice(1):w).join(' ');}
function renameHorse(h,nm){
  nm=cleanName(nm);if(nm.length<2)return 'Pick a name of at least two letters.';if(nm.length>18)return 'Keep it to 18 letters and spaces.';
  if(nm===h.name)return 'That is already its name.';if(nameTaken(nm))return 'Another horse already has that name.';
  const old=h.name;delete G.names[old];reserveName(nm);h.name=nm;news(`${old} is now known as ${nm}.`);return null;
}
function renameWorld(){ // fresh, sensible names for the stars and stallions from older saves
  if(G.nm2)return;G.nm2=1;for(const h of G.elite||[]){const n=horseName();if(n)h.name=n;}for(const s of G.sires||[]){if(s.owned)continue;let n=makeName();for(let k=0;k<30&&(n.length>18||G.sires.some(x=>x.name===n));k++)n=makeName();s.name=n;}
}

/* ---- jockey traits ---- */
const TRAITS={
  lead:{nm:'Good from the front',short:'Leads'},pace:{nm:'Strong on the pace',short:'On pace'},mid:{nm:'Times runs from midfield',short:'Midfield'},back:{nm:'Patient from the back',short:'From back'},
  wet:{nm:'Wet-track specialist',short:'Wet tracks'},big:{nm:'Big-race rider',short:'Big races'},stay:{nm:'Strong on stayers',short:'Stayers'},sprint:{nm:'Sprint specialist',short:'Sprints'},
  young:{nm:'Good with young horses',short:'Young horses'},calm:{nm:'Settles keen horses',short:'Settles keen'},gate:{nm:'Quick out of the gates',short:'Gate speed'}
};
const TKEYS=Object.keys(TRAITS);
function traitsOf(j){if(!j||!j.id)return [];if(j.traits)return j.traits;const n=j.skill>=.75?2:j.claim||j.skill<.5?1:(hash(j.id+':tn')%2)+1,out=[];
  for(let k=0;out.length<n&&k<20;k++){const t=TKEYS[hash(j.id+':t'+k)%TKEYS.length];if(!out.includes(t)&&!(out.includes('lead')&&t==='back')&&!(out.includes('back')&&t==='lead')&&!(out.includes('stay')&&t==='sprint')&&!(out.includes('sprint')&&t==='stay'))out.push(t);}
  return out;}
function traitFits(j,h,r,e){
  const st=e&&e.tac&&e.tac!=='auto'?e.tac:e&&e.nat?e.nat:null,out=[];
  for(const t of traitsOf(j)){
    if((t==='lead'&&st==='L')||(t==='pace'&&st==='P')||(t==='mid'&&st==='M')||(t==='back'&&st==='B'))out.push(t);
    else if(t==='wet'&&['Soft','Heavy'].includes(r.going))out.push(t);
    else if(t==='big'&&STAKES.includes(r.cls))out.push(t);
    else if(t==='stay'&&r.d>=2000)out.push(t);
    else if(t==='sprint'&&r.d<=1200)out.push(t);
    else if(t==='young'&&h.age<=3)out.push(t);
    else if(t==='calm'&&(h.temper>.6||hasQ(h,'pulls')))out.push(t);
    else if(t==='gate'&&(st==='L'||st==='P'||hasQ(h,'slow')||hasQ(h,'gates')))out.push(t);}
  return out;
}
const traitBonus=e=>e&&e.j&&e.j.id?Math.min(.1,traitFits(e.j,e.h,e.r||{},e).length*.06):0;
