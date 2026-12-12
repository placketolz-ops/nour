
let prayerTimes=null;
async function loadPrayer(){
 let city=NoorStore.get('noor_city','القاهرة'); let method=NoorStore.get('noor_method',5); let el=document.getElementById('prayerList'); let nextEl=document.getElementById('nextPrayer'); let cd=document.getElementById('countdown');
 document.getElementById('cityLabel')&&(document.getElementById('cityLabel').textContent=city);
 try{
  let res=await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=Egypt&method=${method}`);
  let j=await res.json(); prayerTimes=j.data.timings; let date=j.data.date;
  document.getElementById('hijriPrayer')&&(document.getElementById('hijriPrayer').textContent=date.hijri.day+' '+date.hijri.month.ar+' '+date.hijri.year+' هـ • '+date.gregorian.date);
 }catch(e){ // fallback Cairo approx
  prayerTimes={Fajr:"05:12",Sunrise:"06:42",Dhuhr:"11:52",Asr:"15:03",Maghrib:"17:28",Isha:"18:50"}; if(el) el.innerHTML+='<p class="muted">تعذر الاتصال - أوقات تقريبية للقاهرة. تحقق من الاتصال.</p>';
 }
 let names={Fajr:'الفجر',Sunrise:'الشروق',Dhuhr:'الظهر',Asr:'العصر',Maghrib:'المغرب',Isha:'العشاء'};
 let order=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'];
 if(el) el.innerHTML=order.map(k=>`<div class="row space list-item"><span>${names[k]}</span><b>${prayerTimes[k].slice(0,5)}</b></div>`).join('');
 updateCountdown();
}
function updateCountdown(){ if(!prayerTimes) return; let now=new Date(); let order=[['Fajr','الفجر'],['Sunrise','الشروق'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']]; let next=null;
 for(let [k,n] of order){let [h,m]=prayerTimes[k].slice(0,5).split(':').map(Number); let d=new Date(); d.setHours(h,m,0,0); if(d>now){next={name:n,time:d};break;}}
 if(!next){let [h,m]=prayerTimes.Fajr.slice(0,5).split(':').map(Number); let d=new Date(); d.setDate(d.getDate()+1); d.setHours(h,m,0,0); next={name:'الفجر',time:d};}
 let diff=next.time-now; let hh=Math.floor(diff/3600000), mm=Math.floor(diff%3600000/60000), ss=Math.floor(diff%60000/1000);
 document.querySelectorAll('#nextPrayerName').forEach(e=>e.textContent=next.name);
 document.querySelectorAll('#countdown').forEach(e=>e.textContent=`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`);
 document.querySelectorAll('#nextPrayerTime').forEach(e=>e.textContent=next.time.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}));
}
setInterval(updateCountdown,1000);
document.addEventListener('DOMContentLoaded',()=>{
 if(document.getElementById('prayerList')||document.getElementById('nextPrayer')) loadPrayer();
 document.getElementById('saveCity')?.addEventListener('click',()=>{let c=document.getElementById('cityInput').value.trim(); let m=document.getElementById('methodInput').value; if(c) NoorStore.set('noor_city',c); NoorStore.set('noor_method',Number(m)); loadPrayer(); alert('تم حفظ إعدادات المواقيت')});
 document.getElementById('geoBtn')?.addEventListener('click',()=>{if(!navigator.geolocation) return alert('المتصفح لا يدعم تحديد الموقع'); navigator.geolocation.getCurrentPosition(async p=>{try{let r=await fetch(`https://api.aladhan.com/v1/timings?latitude=${p.coords.latitude}&longitude=${p.coords.longitude}&method=5`); let j=await r.json(); prayerTimes=j.data.timings; updateCountdown(); let el=document.getElementById('prayerList'); if(el){let names={Fajr:'الفجر',Sunrise:'الشروق',Dhuhr:'الظهر',Asr:'العصر',Maghrib:'المغرب',Isha:'العشاء'}; el.innerHTML=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'].map(k=>`<div class="row space list-item"><span>${names[k]}</span><b>${prayerTimes[k].slice(0,5)}</b></div>`).join('');} alert('تم تحديد موقعك بنجاح')}catch(e){alert('تعذر جلب المواقيت')}},()=>alert('لم تسمح بالوصول للموقع'))});
});
