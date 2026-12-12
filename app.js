
document.addEventListener('DOMContentLoaded',()=>{
 const saved=NoorStore.get('noor_theme','dark'); if(saved==='light') document.body.classList.add('light');
 document.getElementById('themeBtn')?.addEventListener('click',()=>{document.body.classList.toggle('light');NoorStore.set('noor_theme',document.body.classList.contains('light')?'light':'dark')});
 const h=document.getElementById('hijriDate'); if(h) h.textContent=todayHijri()+' • '+new Date().toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 // daily content
 fetch('data/adhkar/daily.json').then(r=>r.json()).then(d=>{let el=document.getElementById('dailyAyah'); if(el) el.textContent=d.ayah; let h2=document.getElementById('dailyHadith'); if(h2) h2.textContent=d.hadith; let dh=document.getElementById('dailyDhikr'); if(dh) dh.textContent=d.dhikr;}).catch(()=>{});
 // stats
 let stats=NoorStore.get('noor_stats',{tasbeeh:0,adhkar:0,quranPages:0}); let sEl=document.getElementById('statsBox'); if(sEl) sEl.innerHTML=`<b>إجمالي التسبيح:</b> ${stats.tasbeeh} • <b>أذكار مكتملة:</b> ${stats.adhkar} • <b>صفحات قرآن:</b> ${stats.quranPages}`;
 // last reading
 let last=NoorStore.get('noor_last_reading',null); let lr=document.getElementById('lastReading'); if(lr) lr.textContent= last? `سورة ${last.surahName} - آية ${last.ayah} (صفحة ${last.page||'-'}) - اضغط للمتابعة` : 'ابدأ رحلتك من سورة الفاتحة';
 if(last){lr?.parentElement?.addEventListener('click',()=>location.href=`pages/quran.html?surah=${last.surah}`)}
});
