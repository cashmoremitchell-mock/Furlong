/* ================= UI 33: country flags on overseas wins in the honours ================= */
// the country a win came from: stored on new trophies, worked out from the race or track for older ones
function winRg(t){
  if(!t)return 'AU';if(t.rg)return t.rg;
  if(t.st&&String(t.st).startsWith('OS:'))return String(t.st).slice(3);
  const o=CONFIG.overseas.find(f=>f.nm===t.nm);if(o)return o.rg;   // overseas race names are unique (Ascot is shared with Perth, so the track alone isn't enough)
  if(t.tr==='Sha Tin'||t.tr==='Happy Valley')return 'HK';
  return 'AU';}
const winHome=()=>G.hk?'HK':'AU';
// a little flag before a race name when the win was outside the trainer's home country
function winFlag(t){const rg=winRg(t);return rg!==winHome()&&FLAG[rg]?`<span class="wflag" title="${esc((CONFIG.regions[rg]||{}).name||'Australia')}">${FLAG[rg]}</span>`:'';}
WHATS_NEW.unshift(['Flags on overseas wins','In your honours, wins outside Australia now show the countryu2019s flag beside the race name: in the trophy list, every win, the trophy page and the season highlights. The special cabinet stays as it is.']);
WHATS_NEW.unshift(['Preakness and Belmont trophies','The Preakness Stakes and Belmont Stakes now have their own trophies in the special cabinet: a tall tiered silver vase with a horse and rider on top, and a covered silver bowl carried by three horses. That makes 22.']);
WHATS_NEW.unshift(['Four more tracks built','Monmouth Park, Saratoga, Goodwood and Sandown Park now have their own scenery: Monmouthu2019s balconied stand and green-edged roof, Saratogau2019s spires, striped awnings, gold-ball pole and infield canoe (painted in your colours once you win the Travers), Goodwoodu2019s scalloped canopies and the Downs behind, and Sandownu2019s long slatted canopy and red boards.']);
WHATS_NEW.unshift(['Newmarket built','The Rowley Mile has its own scenery now: the grandstand under its four arched canopies, the gold horse and rider on the winning post, and navy and blue boards carrying the tracku2019s name.']);
WHATS_NEW.unshift(['Stars abroad fixed','The worldu2019s stars no longer turn up in every big race everywhere: each runs at most six times a year, mostly at home, travels abroad at most twice (for the richest Group 1s), and only at trips that suit. A star you buy comes off the stars list, so a copy of it canu2019t be raced abroad in your name, and horses trained abroad now have names from their own country.']);
WHATS_NEW.unshift(['Ohi built','Ohi has its own scenery: the big stand under its floating roof and floodlights, red seats, the dark arch with the rainbow edge at the post, and Tokyo lit up behind. The Tokyo Daishoten now runs under the lights, and night floodlight towers no longer stand in front of a tracku2019s own stand.']);
WHATS_NEW.unshift(['Nakayama built','Nakayama has its own scenery: the long white stand with its blocks of coloured seats, teal glass and deep roof, the hoop and blue paddles at the post, a red board with the dayu2019s race, flower beds, and the dirt and steeplechase courses in the infield.']);
WHATS_NEW.unshift(['Group 1 checklist in colour','In the Group 1 checklist, races youu2019ve won are now green and races you havenu2019t are red, at home and abroad.']);
