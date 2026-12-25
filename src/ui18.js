/* ================= UI 18: race conditions on screen, and the official programme in What's new ================= */
function condShort(r){   // short form for race lists: "3YO F · SW+P"
  if(!r||r.overseas||!r.feature)return '';
  const age=r.age?`${r.age}YO`:r.minAge?`${r.minAge}YO+`:r.maxAge===3?'2-3YO':'',sex=r.sex==='F'?(r.minAge>=4?'mares':'F'):r.sex==='C'?'C&G':'';
  const wt={WFA:'WFA',SW:'SW',SWP:'SW+P',Q:'Quality',H:'Hcp'}[r.wt]||'';
  return [[age,sex].filter(Boolean).join(' '),wt].filter(Boolean).join(' · ');
}
function raceCondLine(r){const t=condTxt(r);return t&&r.feature?`<div class="mute" style="margin:-2px 0 6px">${esc(t.charAt(0).toUpperCase()+t.slice(1))}</div>`:'';}
WHATS_NEW.unshift(['The official Group and Listed calendar','All 634 Group and Listed races from the 2026/27 calendar, run under their registered names with no sponsors, on their real days, tracks, distances and prize money. Each race has its real conditions: weight-for-age, set weights, set weights plus penalties, quality handicaps and handicaps, and age and sex limits such as mares or colts and geldings. Some races now carry their registered names, like the W.S. Cox Plate and the Golden Slipper Stakes.']);
WHATS_NEW.unshift(['Moonee Valley and the names you know','The King Charles III Stakes, the Champions Stakes, Champions Sprint and Champions Mile, and the Magic Millions and Inglis sale races are back under those names. The Cox Plate is back at Moonee Valley, along with every race the Valley ran in 2024/25: the Manikato night, the Moir, the Moonee Valley Gold Cup, the William Reid and the rest, at their Valley distances.']);
/* the grade of a starred feature race, said plainly: Group 1, Group 2, Group 3 or Listed (other features name their kind) */
const GRADE_CLS={G1:'gr-g1',G2:'gr-g2',G3:'gr-g3',L:'gr-l'};
function gradeTag(r){if(!r||!r.feature)return '';const c=r.cls||r.c;return `<span class="pill gr ${GRADE_CLS[c]||''}">${esc(clsName(c))}</span>`;}
WHATS_NEW.unshift(['Real track shapes, five new tracks and clear grades','28 tracks now have their real size, home straight and layout: Kembla Grange is built like Randwick, Hawkesbury, Gosford, Sale and Wagga are triangles, Kalgoorlie is a diamond and Pinjarra has a straight 1000m. Canberra, Albury, Wagga Wagga, Grafton and Oakbank are now full tracks with everyday meetings, and you can base your stable at them. Every starred race in the calendar now shows its grade: Group 1, Group 2, Group 3 or Listed.']);
