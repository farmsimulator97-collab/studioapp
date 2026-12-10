const Dash={thumb:d=>`<svg viewBox="0 0 ${d.w} ${d.h}" preserveAspectRatio="xMidYMid meet">${E.page(d)}</svg>`,
async render(){const all=(await DB.all('projects')).sort((a,b)=>b.updated-a.updated),ps=all.filter(d=>!d.isTpl),tp=all.filter(d=>d.isTpl);
$('#tpls').innerHTML=`<div class="card new" data-n="blank"><div class="pv plus">＋</div><b>تصميم فارغ</b><small>اختر الحجم</small></div>`+Tpl.map((t,i)=>{const d=Cert.doc(t.f);return`<div class="card" data-t="${i}"><div class="pv">${this.thumb(d)}</div><b>${t.n}</b><small>${t.d}</small></div>`}).join('');
$('#cnt').textContent=ps.length?`(${ps.length})`:'';
$('#projs').innerHTML=ps.map(d=>`<div class="card" data-o="${d.id}"><div class="pv">${this.thumb(d)}</div><b>${E.esc(d.name)}</b><small>${new Date(d.updated).toLocaleDateString('ar-IQ')}</small><div class="acts"><button data-a="dup" title="نسخ">⧉</button><button data-a="del" title="حذف">🗑</button></div></div>`).join('')||'<p class="hint">لا توجد مشاريع بعد — ابدأ من قالب جاهز بالأعلى.</p>';
$('#myt').hidden=$('#mytpls').hidden=!tp.length;$('#mytpls').innerHTML=tp.map(d=>`<div class="card" data-m="${d.id}"><div class="pv">${this.thumb(d)}</div><b>${E.esc(d.name)}</b><small>قالب محفوظ</small><div class="acts"><button data-a="del" title="حذف">🗑</button></div></div>`).join('');
$$('#mytpls .card').forEach(c=>c.onclick=async ev=>{const d=tp.find(x=>x.id==c.dataset.m);if(ev.target.dataset.a=='del'){await DB.del('projects',d.id);return this.render()}const n=JSON.parse(JSON.stringify(d));n.id=uid();delete n.isTpl;n.name=n.name.replace(/ \(قالب\)$/,'');n.updated=Date.now();App.open(n)});
$$('#tpls .card').forEach(c=>c.onclick=()=>{if(c.dataset.n){const k=prompt('الحجم:\n'+Object.keys(Sizes).map((s,i)=>(i+1)+'- '+s).join('\n'),'1');const s=Object.keys(Sizes)[(+k||1)-1]||'A4 أفقي';App.open(Docs.blank('تصميم جديد',...Sizes[s]))}else{const t=Tpl[c.dataset.t];App.open(Cert.doc(t.f,t.n))}});
$$('#projs .card').forEach(c=>c.onclick=async ev=>{const id=c.dataset.o,d=ps.find(x=>x.id==id),a=ev.target.dataset.a;
if(a=='del'){if(confirm('حذف المشروع نهائياً؟')){await DB.del('projects',id);this.render()}}else if(a=='dup'){const n=JSON.parse(JSON.stringify(d));n.id=uid();n.name+=' نسخة';n.updated=Date.now();await DB.put('projects',n);this.render()}else App.open(d)})}};

Dash.upload=function(){const f=$('#tfile');f.value='';f.onchange=async()=>{const file=f.files[0];if(!file)return;try{
if(/json$/i.test(file.name)||file.type=='application/json'){const j=JSON.parse(await file.text());if(!j||!(j.w>0&&j.h>0)||!Array.isArray(j.els))throw 0;
const T=['rect','ellipse','line','text','image','path'];const els=j.els.filter(e=>e&&T.includes(e.type)).map(e=>{const n=E.make(e.type,{});Object.assign(n,e,{id:uid()});if(n.type=='image'&&!/^data:image\//.test(n.src||''))n.src='';if(n.type=='path'&&/[^MmLlHhVvCcSsQqTtAaZz0-9eE.,\s-]/.test(n.d||''))n.d='';n.text=String(n.text??'');return n});
return App.open({id:uid(),name:String(j.name||'قالب مستورد').slice(0,80),w:Math.min(5000,+j.w),h:Math.min(5000,+j.h),bg:/^#[0-9a-f]{3,8}$/i.test(j.bg)?j.bg:'#ffffff',els,cert:j.cert&&typeof j.cert=='object'?j.cert:undefined,tpl:j.tpl,updated:Date.now()})}
const src=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(file)});
const im=new Image();im.src=src;await im.decode();let iw=im.naturalWidth||1169,ih=im.naturalHeight||827;const k=1169/Math.max(iw,ih),W=Math.round(iw*k),H=Math.round(ih*k);
const t=(name,text,y,fs,o={})=>E.make('text',{name,text,x:W/2-W*.4,y:H*y,w:W*.8,fs:Math.round(fs*W/1169),fill:'#14264a',...o});
const els=[E.make('image',{name:'قالب الشهادة',src,x:0,y:0,w:W,h:H,locked:1}),t('العنوان','شهادة شكر وتقدير',.17,60,{bold:1}),t('النص التمهيدي','تقدم هذه الشهادة إلى',.33,30),t('اسم المستفيد','اسم المستفيد',.42,60,{bold:1,fill:'#0f7a5a'}),t('نص الشهادة','تقديراً لجهوده المميزة وعطائه المتواصل',.56,28),
t('التوقيع 1','المدير\nالاسم',.78,26,{x:W*.08,w:W*.3}),t('التوقيع 2','المشرف\nالاسم',.78,26,{x:W*.62,w:W*.3})];
App.open({id:uid(),name:file.name.replace(/\.\w+$/,'').slice(0,60)||'قالب مرفوع',w:W,h:H,bg:'#ffffff',els,tpl:1,updated:Date.now()});toast('تم رفع القالب — عدّل النصوص وحرّكها')}catch(e){toast('تعذر قراءة الملف: ارفع صورة أو ملف JSON صالح')}};f.click()};
$('#upl').onclick=()=>Dash.upload();

Dash.clean=function(j){if(!j||!(j.w>0&&j.h>0)||!Array.isArray(j.els))return null;const T=['rect','ellipse','line','text','image','path'];
const els=j.els.filter(e=>e&&T.includes(e.type)).map(e=>{const n=E.make(e.type,{});Object.assign(n,e);if(n.type=='image'&&!/^data:image\//.test(n.src||''))n.src='';if(n.type=='path'&&/[^MmLlHhVvCcSsQqTtAaZz0-9eE.,\s-]/.test(n.d||''))n.d='';n.text=String(n.text??'');return n});
return{id:String(j.id||uid()).slice(0,40),name:String(j.name||'مشروع').slice(0,80),w:Math.min(5000,+j.w),h:Math.min(5000,+j.h),bg:/^#[0-9a-f]{3,8}$/i.test(j.bg)?j.bg:'#ffffff',els,cert:j.cert&&typeof j.cert=='object'?j.cert:undefined,tpl:j.tpl,isTpl:j.isTpl?1:undefined,updated:+j.updated||Date.now()}};
$('#bak').onclick=async()=>{const projects=await DB.all('projects'),fonts=await DB.all('fonts');Exp.dl(new Blob([JSON.stringify({dspBackup:1,date:Date.now(),projects,fonts})],{type:'application/json'}),'design-studio-backup-'+new Date().toISOString().slice(0,10)+'.json');toast(`تم تصدير ${projects.length} مشروع`)};
$('#rst').onclick=()=>{const f=$('#bfile');f.value='';f.onchange=async()=>{try{const j=JSON.parse(await f.files[0].text());if(!j.dspBackup||!Array.isArray(j.projects))throw 0;let n=0;
for(const p of j.projects){const c=Dash.clean(p);if(c){await DB.put('projects',c);n++}}
for(const ft of j.fonts||[]){if(ft&&typeof ft.name=='string'&&/^data:/.test(ft.data||'')){await DB.put('fonts',{name:ft.name,data:ft.data});try{const ff=new FontFace(ft.name,`url(${ft.data})`);await ff.load();document.fonts.add(ff);Fonts.list=Fonts.list.filter(x=>x.name!==ft.name).concat({name:ft.name,data:ft.data})}catch(e){}}}
toast(`تم استرجاع ${n} مشروع`);Dash.render()}catch(e){toast('ملف النسخة الاحتياطية غير صالح')}};f.click()};
