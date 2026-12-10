const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const uid=()=>Math.random().toString(36).slice(2,9);
const E={
make(t,o={}){const b={id:uid(),type:t,x:100,y:100,w:240,h:140,rot:0,fill:'#c9a227',stroke:'',sw:0,op:1,hidden:0,locked:0,r:0};
const d={rect:{name:'مستطيل'},ellipse:{name:'دائرة'},line:{name:'خط',h:0,w:300,fill:'',stroke:'#c9a227',sw:4},text:{name:'نص',text:'نص جديد',fs:48,font:'Tajawal',fill:'#14264a',align:'c',bold:0,w:420},image:{name:'صورة',src:''},path:{name:'زخرفة',d:'',vw:100,vh:100,fill:'',stroke:'#c9a227',sw:3}}[t];
const e=Object.assign(b,d,o);if(t=='text')E.fit(e);return e},
esc:s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),
lines(e){const c=E._c||(E._c=document.createElement('canvas').getContext('2d'));c.font=`${e.bold?700:400} ${e.fs}px '${e.font}',Tahoma,sans-serif`;const o=[];for(const p of String(e.text).split('\n')){let cur='';for(const w of p.split(' ')){const t=cur?cur+' '+w:w;if(cur&&c.measureText(t).width>e.w){o.push(cur);cur=w}else cur=t}o.push(cur)}return o},
fit(e){e.h=Math.round(E.lines(e).length*e.fs*1.45)},
svg(e){if(e.hidden)return'';const cx=e.x+e.w/2,cy=e.y+e.h/2;
const g=`<g data-id="${e.id}" opacity="${e.op}" transform="rotate(${e.rot} ${cx} ${cy})">`,st=`fill="${e.fill||'none'}" stroke="${e.stroke||'none'}" stroke-width="${e.sw}"`;let b='';
if(e.type=='rect')b=`<rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" rx="${e.r}" ${st}/>`;
else if(e.type=='ellipse')b=`<ellipse cx="${cx}" cy="${cy}" rx="${e.w/2}" ry="${e.h/2}" ${st}/>`;
else if(e.type=='line')b=`<line x1="${e.x}" y1="${e.y}" x2="${e.x+e.w}" y2="${e.y}" stroke="${e.stroke}" stroke-width="${e.sw}" stroke-linecap="round"/><rect x="${e.x}" y="${e.y-10}" width="${e.w}" height="20" fill="transparent"/>`;
else if(e.type=='path')b=`<path d="${e.d}" transform="translate(${e.x} ${e.y}) scale(${e.w/e.vw} ${e.h/e.vh})" ${st} vector-effect="non-scaling-stroke" stroke-linecap="round"/><rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" fill="transparent"/>`;
else if(e.type=='image')b=e.src?`<image href="${e.src}" x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" preserveAspectRatio="xMidYMid meet"/>`:`<rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" fill="#ddd"/>`;
else if(e.type=='text'){const a={r:['start',e.x+e.w],c:['middle',cx],l:['end',e.x]}[e.align]||['middle',cx];
b=`<rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" fill="transparent"/><text direction="rtl" text-anchor="${a[0]}" font-family="'${e.font}',Tahoma,sans-serif" font-size="${e.fs}" font-weight="${e.bold?700:400}" fill="${e.fill}">${E.lines(e).map((l,i)=>`<tspan x="${a[1]}" y="${e.y+e.fs*(1.05+i*1.45)}">${E.esc(l)||' '}</tspan>`).join('')}</text>`}
return g+b+'</g>'},
page:d=>`<rect width="${d.w}" height="${d.h}" fill="${d.bg}"/>${d.els.map(E.svg).join('')}`};
