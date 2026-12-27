/* ================= UI 28: sales on the Home screen: a card while one is on, a heads-up for the next few weeks, a dot on the Sales tab ================= */
const saleOpen=()=>G.sale&&G.sale.season===G.season&&G.sale.wk===G.week?G.sale:null;
function nextSales(within){const out=[];for(const s of CONFIG.sales){let w=s.wk-G.week;if(w<=0)w+=52;if(w>=1&&w<=within)out.push({s,w});}return out.sort((a,b)=>a.w-b.w);}
const myConsigned=id=>G.horses.filter(h=>h.trainer==='me'&&h.consign&&h.consign.sale===id);
function saleNowHtml(){const s=saleOpen();if(!s)return '';
  const open=s.lots.filter(l=>l.state==='open'),heads=open.filter(l=>l.h.headline).length,top=open.reduce((m,l)=>Math.max(m,l.value),0),cons=myConsigned(s.id),reqs=(G.ownerReqs||[]).length;
  return `<section class="sec"><div class="salecard"><div class="salehd"><span class="saleic">${s.rg?FLAG[s.rg]:'🔨'}</span><div><small>${open.length?'On this week':'This week'}</small><b>${esc(s.nm)}</b></div></div>
    <div class="s">${open.length?`${open.length} of ${s.lots.length} lots to sell`:`All ${s.lots.length} lots sold`} · ${saleKind(s)}${s.rg?` · ${esc(s.st)}`:''}${open.length&&heads?` · ${heads} headline lot${heads>1?'s':''}`:''}${open.length&&top?` · top estimate ${moneyK(top)}`:''}</div>
    ${cons.length?`<div class="s gold">Your ${cons.map(h=>esc(h.name)).join(' and ')} ${cons.length>1?'go':'goes'} through the ring here this week.</div>`:''}
    ${open.length&&reqs?`<div class="s">${reqs} owner${reqs>1?'s want':' wants'} a new horse: you can buy for them here.</div>`:''}
    <div class="row" style="margin-top:10px"><button class="btn ${open.length?'pri':''}" data-act="nav" data-v="sales">${open.length?'Open the catalogue':'See how it went'}</button><span class="mute" style="font-size:13px">Bank ${moneyK(G.money)}</span></div></div></section>`;}
function saleSoonHtml(){const nx=nextSales(4).filter(x=>!(saleOpen()&&x.s.id===G.sale.id));if(!nx.length)return '';
  return `<section class="sec"><h2>Sales coming up</h2><div class="list">${nx.map(({s,w})=>{const c=myConsigned(s.id);
    return `<div class="li click" data-act="nav" data-v="sales"><div><div class="t">${s.rg?FLAG[s.rg]+' ':''}${esc(s.nm)}</div><div class="s">${w===1?'Next week':`In ${w} weeks`} (week ${s.wk}) · ${saleKind(s)}${c.length?` · <span class="gold">your ${c.map(h=>esc(h.name)).join(' and ')} ${c.length>1?'sell':'sells'} here</span>`:''}</div></div><span class="mute">›</span></div>`;}).join('')}</div></section>`;}
function tabDots(){const b=document.querySelector('#tabs button[data-v="sales"]');if(!b)return;const s=saleOpen();b.classList.toggle('dot',!!(s&&s.lots.some(l=>l.state==='open')));}
WHATS_NEW.unshift(['Sales on Home','When a sale is on, Home shows it at the top with the lots left, headline lots, the top estimate and a button straight to the catalogue, and the Sales tab gets a dot. Sales in the next four weeks are listed further down, with any of your yearlings consigned to them.']);
