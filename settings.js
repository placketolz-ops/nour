
function clearData(){if(confirm('هل أنت متأكد؟ سيتم مسح كل بياناتك المحلية.')){localStorage.clear(); alert('تم المسح'); location.reload();}}
function resetSettings(){NoorStore.del('noor_theme'); NoorStore.del('noor_city'); NoorStore.del('noor_method'); alert('تمت استعادة الإعدادات الافتراضية'); location.reload();}
document.addEventListener('DOMContentLoaded',()=>{document.getElementById('clearBtn')?.addEventListener('click',clearData); document.getElementById('resetBtn2')?.addEventListener('click',resetSettings); document.getElementById('notifBtn')?.addEventListener('click',async()=>{let p=await Notification.requestPermission(); alert(p==='granted'?'تم تفعيل التنبيهات':'لم يتم السماح بالتنبيهات')});});
