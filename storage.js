
const NoorStore={get(k,d){try{let v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){alert('تعذر حفظ البيانات محليا');return false}},del(k){localStorage.removeItem(k)}};
function fmtTime(d){return d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'})}
function todayHijri(){try{return new Intl.DateTimeFormat('ar-SA-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'}).format(new Date())}catch(e){return ''}}
