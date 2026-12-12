
let hadiths=[];
async function loadHadith(){ let r=await fetch('../data/hadith/hadith.json'); hadiths=await r.json(); renderHadith(hadiths); let daily=document.getElementById('dailyHadithBox'); if(daily && hadiths.length) daily.textContent=hadiths[new Date().getDate()%hadiths.length].text; }
function renderHadith(list){ let box=document.getElementById('hadithList'); if(!box) return; box.innerHTML=list.map((h,i)=>`<div class="card"><p style="line-height:2">${h.text}</p><div class="muted">${h.book} • ${h.chapter||''} • حديث رقم ${h.number} • ${h.source}</div><div class="row" style="margin-top:10px"><button class="btn2" onclick="copyHadith(${i})">نسخ</button><button class="btn2" onclick="favHadith(${i})">♥ مفضلة</button><button class="btn2" onclick="shareHadith(${i})">مشاركة</button></div></div>`).join('');}
function copyHadith(i){navigator.clipboard.writeText(hadiths[i].text+' - '+hadiths[i].source); alert('تم النسخ')}
function favHadith(i){let f=NoorStore.get('noor_fav_hadith',[]); f.push(hadiths[i]); NoorStore.set('noor_fav_hadith',f); alert('تمت الإضافة للمفضلة')}
function shareHadith(i){if(navigator.share) navigator.share({text:hadiths[i].text}); else copyHadith(i)}
function filterHadith(){let q=document.getElementById('hadithSearch').value; let b=document.getElementById('hadithBook').value; renderHadith(hadiths.filter(h=>(!b||h.book.includes(b)) && (!q||h.text.includes(q))))}
document.addEventListener('DOMContentLoaded',()=>{ if(document.getElementById('hadithList')) loadHadith();});
