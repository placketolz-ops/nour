
let adhkarData={}; let currentCat='morning';
async function loadAdhkar(){ let r=await fetch('../data/adhkar/adhkar.json'); adhkarData=await r.json(); renderCats(); renderAdhkar();}
function renderCats(){let c=document.getElementById('adhkarCats'); if(!c) return; c.innerHTML=Object.keys(adhkarData).map(k=>`<button class="chip" onclick="setCat('${k}')">${adhkarData[k].title}</button>`).join('')}
function setCat(k){currentCat=k; renderAdhkar()}
function renderAdhkar(){let box=document.getElementById('adhkarList'); if(!box) return; let items=adhkarData[currentCat]?.items||[]; box.innerHTML=`<h3>${adhkarData[currentCat].title}</h3>`+items.map((it,i)=>`<div class="card"><p style="line-height:2">${it.text}</p><div class="row space"><span class="muted">التكرار: ${it.repeat} • ${it.source||''}</span><button class="btn2" onclick="countDhikr(this)">أتممت ✓</button></div></div>`).join('')}
function countDhikr(btn){btn.textContent='تم ✓'; btn.style.background='#0f766e'; let st=NoorStore.get('noor_stats',{tasbeeh:0,adhkar:0,quranPages:0}); st.adhkar++; NoorStore.set('noor_stats',st)}
document.addEventListener('DOMContentLoaded',()=>{if(document.getElementById('adhkarList')) loadAdhkar()});
