/* ================= UI 8: horse portraits, renaming, jockey traits on screen ================= */
const HCOATS={
  bay:{nm:'Bay',b:['#ad6331','#713b1c'],pt:'#1a1310',mn:'#1a1310'},
  brown:{nm:'Brown',b:['#5b3520','#3a2214'],pt:'#140d09',mn:'#140d09'},
  chestnut:{nm:'Chestnut',b:['#c06a2e','#8a4519'],pt:null,mn:'#9c4a1a'},
  black:{nm:'Black',b:['#2c2a29','#151413'],pt:'#0e0d0c',mn:'#0e0d0c'},
  grey:{nm:'Grey',b:['#d4d3cd','#9d9c96'],pt:'#6f6e69',mn:'#e9e8e2',dap:true}
};
function looksOf(h){
  if(h.looks)return h.looks;const u=k=>(hash(h.id+':'+k)%1000)/1000;
  const r=u('coat'),coat=r<.38?'bay':r<.6?'brown':r<.82?'chestnut':r<.89?'black':'grey';
  const f=u('face'),face=f<.35?'none':f<.6?'star':f<.75?'stripe':'blaze';
  const sp=coat==='chestnut'?.32:.18,socks=[0,1,2,3].map(i=>u('sock'+i)<sp);
  const flax=coat==='chestnut'&&u('flax')<.25;
  return {coat,face,socks,flax};
}
function horseSvg(h,{w='100%',cloth=true}={}){
  const L=looksOf(h),C=HCOATS[L.coat]||HCOATS.bay,id='hp'+String(h.id).replace(/[^a-z0-9]/gi,''),mane=L.flax?'#e2c27f':C.mn,silk=h.silks||G.silks||{c1:'#ff6a3d',c2:'#fff'};
  const FL='M262 166C262 188 266 204 268 214L268 246C268 252 270 256 274 258L276 262 274 268 296 268 290 258C288 256 286 252 284 248L284 214C286 200 288 186 290 168Z';
  const HL='M92 150C90 176 96 196 104 206C108 210 110 214 110 220L112 248C112 254 114 258 118 260L120 262 118 268 140 268 134 258C132 256 130 252 128 248L126 222C126 210 132 196 136 178C138 170 136 164 132 158Z';
  const legs=[[FL,0,false,0],[FL,-24,true,1],[HL,0,false,2],[HL,22,true,3]]; // near front, far front, near hind, far hind
  const hoof=(dx,fr)=>fr?`<path d="M${274+dx} 262L${273+dx} 268 ${297+dx} 268 ${291+dx} 260Z" fill="#2b2522"/>`:`<path d="M${118+dx} 262L${117+dx} 268 ${141+dx} 268 ${135+dx} 260Z" fill="#2b2522"/>`;
  const legSvg=([p,dx,far,k])=>{const fr=k<2,cid=`${id}l${k}`;
    return `<g transform="translate(${dx} 0)"><clipPath id="${cid}"><path d="${p}"/></clipPath><path d="${p}" fill="url(#${id}${far?'f':'b'})"/>
      ${C.pt?`<rect x="0" y="${fr?216:222}" width="400" height="60" fill="${C.pt}" clip-path="url(#${cid})" opacity="${far?.92:1}"/>`:''}
      ${L.socks[k]?`<rect x="0" y="240" width="400" height="30" fill="#f2efe8" clip-path="url(#${cid})" opacity="${far?.85:1}"/>`:''}</g>${hoof(dx,fr)}`;};
  const face={none:'',star:'<path d="M333 40l4 5-4 5-4-5z" fill="#f4f1ea"/>',
    stripe:'<path d="M334 44C338 52 346 66 354 82L351 84C344 70 337 56 332 46Z" fill="#f4f1ea"/>',
    blaze:'<path d="M330 40C336 40 342 50 350 64C356 74 362 84 364 94C360 98 354 98 350 92C344 80 336 64 328 46Z" fill="#f4f1ea"/>'}[L.face]||'';
  const dap=C.dap?[[150,120],[175,138],[200,124],[130,132],[220,140],[160,152],[118,118],[245,128]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${7}" fill="#ffffff" opacity=".18"/>`).join(''):'';
  return `<svg viewBox="0 0 400 280" width="${w}" role="img" aria-label="${esc(h.name)}, ${HCOATS[L.coat].nm.toLowerCase()}${L.face!=='none'?` with a ${L.face}`:''}" style="display:block">
  <defs><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.b[0]}"/><stop offset="1" stop-color="${C.b[1]}"/></linearGradient>
  <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.b[1]}"/><stop offset="1" stop-color="${C.b[1]}"/></linearGradient>
  <radialGradient id="${id}g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="196" cy="268" rx="132" ry="9" fill="url(#${id}g)"/>
  ${legSvg(legs[1])}${legSvg(legs[3])}
  <path d="M96 108C76 116 64 150 70 196C72 212 78 224 86 232C86 216 86 198 90 178C94 152 100 128 106 112Z" fill="${mane}"/>
  <path d="M238 96C220 104 190 108 165 104C145 100 118 96 104 104C88 112 84 136 92 152C96 162 104 168 114 170L140 176C170 184 220 184 248 176C262 172 276 168 284 156C292 144 292 126 284 112C270 100 254 94 238 96Z" fill="url(#${id}b)"/>
  <path d="M232 100C250 76 274 52 302 38L322 50C318 72 306 98 290 132C282 122 262 106 232 100Z" fill="url(#${id}b)"/>
  ${dap}
  ${legSvg(legs[0])}${legSvg(legs[2])}
  <path d="M308 28L311 6 320 24Z" fill="${C.b[1]}"/><path d="M314 30L321 9 326 30Z" fill="url(#${id}b)"/>
  <path d="M300 38C312 26 330 30 340 42C350 56 362 76 368 90C371 98 366 106 356 106C346 106 338 100 332 92C326 82 320 70 318 62C314 56 308 48 300 38Z" fill="url(#${id}b)"/>
  ${face}
  <path d="M236 98C252 78 274 54 302 34C300 46 288 60 276 74C266 86 254 96 246 104Z" fill="${mane}"/><path d="M304 32C312 34 318 40 321 49C315 45 308 42 302 39Z" fill="${mane}"/>
  <circle cx="331" cy="51" r="3.2" fill="#0b0a09"/><circle cx="332" cy="50" r="1" fill="#fff" opacity=".7"/><ellipse cx="362" cy="94" rx="2.6" ry="1.8" fill="#0b0a09" opacity=".75"/>
  <path d="M318 44L346 88M340 84C346 90 356 92 364 88M354 100C330 108 280 112 248 104" fill="none" stroke="#2a1d16" stroke-width="2.2" stroke-linecap="round"/>
  ${cloth?`<path d="M172 104C190 108 214 106 236 100L240 148C216 154 194 154 174 150Z" fill="${silk.c1}" stroke="${silk.c2}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M186 100C200 92 222 92 232 98L230 106C216 102 200 102 188 106Z" fill="#3a2a20"/><path d="M212 104L215 178" stroke="#3a2a20" stroke-width="5"/>`:''}
  </svg>`;
}
function portraitHtml(h){
  const L=looksOf(h);
  return `<div class="portrait">${horseSvg(h)}<span class="ptag">${HCOATS[L.coat].nm}${L.flax?' with a flaxen mane':''}${L.face!=='none'?`, ${L.face}`:''}${L.socks.some(Boolean)?`, ${L.socks.filter(Boolean).length} white sock${L.socks.filter(Boolean).length>1?'s':''}`:''}</span></div>`;
}
/* ---- renaming ---- */
function renameSheet(id){
  const h=hById(id);if(!h)return;const sug=nameSuggestions(h,5);
  openSheet(`${sheetHead('Rename '+esc(h.name))}
  <label class="field">New name<input id="rnIn" maxlength="18" value="${esc(h.name)}" autocomplete="off" autocapitalize="words"></label>
  <p class="note" style="margin:4px 0 8px">Up to 18 letters and spaces. Names must be unique.</p>
  <div class="row" style="flex-wrap:wrap;gap:6px">${sug.map(n=>`<button class="btn sm" data-act="rnPick" data-v="${esc(n)}">${esc(n)}</button>`).join('')}<button class="btn sm ghost" data-act="rnMore" data-id="${id}">More ideas</button></div>
  <div class="row" style="margin-top:12px"><button class="btn pri" data-act="rnSave" data-id="${id}">Save name</button></div>`);
}
/* ---- jockey traits on screen ---- */
function traitPills(j,h,r,e){
  const ts=traitsOf(j),fit=h&&r?traitFits(j,h,r,e):[];
  return ts.map(k=>`<span class="pill ${fit.includes(k)?'y':''}" title="${esc(TRAITS[k].nm)}">${esc(TRAITS[k].short)}</span>`).join(' ');
}
