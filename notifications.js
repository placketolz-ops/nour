
function scheduleReminder(){ if(Notification.permission!=='granted') return alert('فعّل التنبيهات أولا من الإعدادات'); new Notification('نور | تذكير',{body:'حان وقت وردك اليومي من القرآن والذكر 🌿'}); }
