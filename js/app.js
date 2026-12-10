function toast(m){const t=$('#toast');t.textContent=m;t.className='on';clearTimeout(t._t);t._t=setTimeout(()=>t.className='',2200)}
const App={async init(){await Fonts.load();await Cert.loadFrames();Ed.bind();
$('#tools').innerHTML=[['text','نص','T'],['rect','مستطيل','▭'],['ellipse','دائرة','◯'],['line','خط','—'],['image','صورة','🖼'],['multi','تحديد متعدد','☑'],['font','رفع خط','Aa']].map(t=>`<button data-t="${t[0]}"><i>${t[2]}</i><span>${t[1]}</span></button>`).join('');
$$('#tools button').forEach(b=>b.onclick=()=>{if(b.dataset.t=='multi'){Ed.multiMode=!Ed.multiMode;b.classList.toggle('on',!!Ed.multiMode);toast(Ed.multiMode?'اضغط العناصر لإضافتها للتحديد':'تم إيقاف التحديد المتعدد')}else if(b.dataset.t=='font'){$('#ffile').click()}else Ed.add(b.dataset.t)});
$('#ffile').onchange=async e=>{if(e.target.files[0]){const n=await Fonts.add(e.target.files[0]);toast('تمت إضافة الخط: '+n);Panels.props()}};
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('on',x==b));['props','layers','cert'].forEach(t=>$('#p-'+t).hidden=t!=b.dataset.t)});
$('#back').onclick=()=>this.home();$('#snap').onclick=e=>{Ed.snapOn=!Ed.snapOn;e.currentTarget.classList.toggle('on',Ed.snapOn);toast(Ed.snapOn?'الانجذاب: تشغيل':'الانجذاب: إيقاف')};$('#undo').onclick=()=>History.go(-1);$('#redo').onclick=()=>History.go(1);$('#zin').onclick=()=>Ed.zoom(1.2);$('#zout').onclick=()=>Ed.zoom(1/1.2);$('#zfit').onclick=()=>Ed.fit();
$('#pname').oninput=e=>{Ed.doc.name=e.target.value;History.save()};
$('#savetpl').onclick=async()=>{const c=JSON.parse(JSON.stringify(Ed.doc));c.id=uid();c.isTpl=1;c.name=Ed.doc.name+' (قالب)';c.updated=Date.now();await DB.put('projects',c);toast('تم حفظ التصميم كقالب')};$('#exp').onclick=()=>$('#exd').showModal();$('#exno').onclick=()=>$('#exd').close();
$('#exok').onclick=async()=>{$('#exd').close();toast('جارٍ التجهيز…');try{await Exp.run(Ed.doc,$('#exf').value,+$('#exs').value);toast('تم التصدير ✓')}catch(e){toast('تعذر التصدير')}};
if('serviceWorker'in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register('./sw.js');this.home()},
open(d){$('#dash').hidden=true;$('#ed').hidden=false;DB.put('projects',d);Ed.open(d);requestAnimationFrame(()=>Ed.fit())},
async home(){if(Ed.doc){clearTimeout(History.t);Ed.doc.updated=Date.now();await DB.put('projects',Ed.doc)}$('#ed').hidden=true;$('#dash').hidden=false;Dash.render()}};
addEventListener('DOMContentLoaded',()=>App.init());
