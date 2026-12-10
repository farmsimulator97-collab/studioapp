const DB=(()=>{let p;const open=()=>p||(p=new Promise((ok,no)=>{const r=indexedDB.open('dsp',1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('projects',{keyPath:'id'});d.createObjectStore('fonts',{keyPath:'name'})};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
const tx=async(s,m,f)=>{const d=await open();return new Promise((ok,no)=>{const t=d.transaction(s,m),q=f(t.objectStore(s));t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>no(t.error)})};
return{all:s=>tx(s,'readonly',o=>o.getAll()),put:(s,v)=>tx(s,'readwrite',o=>o.put(v)),del:(s,k)=>tx(s,'readwrite',o=>o.delete(k))}})();
const Fonts={list:[],B:[],
R:{arabic:'U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F',latin:'U+0000-00FF,U+2000-206F,U+20AC,U+2122'},
async load(){this.list=await DB.all('fonts');
for(const[fam,slug]of[['Tajawal','tajawal'],['Cairo','cairo'],['Amiri','amiri']])for(const w of[400,700])for(const sub of['arabic','latin']){try{const buf=await(await fetch(`./assets/fonts/${slug}-${sub}-${w}-normal.woff2`)).arrayBuffer();
const ff=new FontFace(fam,buf,{weight:''+w,unicodeRange:this.R[sub]});await ff.load();document.fonts.add(ff);
let b='';const u=new Uint8Array(buf);for(let i=0;i<u.length;i+=8192)b+=String.fromCharCode.apply(null,u.subarray(i,i+8192));
this.B.push({fam,w,r:this.R[sub],data:'data:font/woff2;base64,'+btoa(b)})}catch(e){}}
for(const f of this.list){try{const ff=new FontFace(f.name,`url(${f.data})`);await ff.load();document.fonts.add(ff)}catch(e){}}},
async add(file){const data=await new Promise(r=>{const x=new FileReader();x.onload=()=>r(x.result);x.readAsDataURL(file)});const name=file.name.replace(/\.\w+$/,'');const f={name,data};await DB.put('fonts',f);this.list=this.list.filter(x=>x.name!==name).concat(f);const ff=new FontFace(name,`url(${data})`);await ff.load();document.fonts.add(ff);return name},
css(used){return this.B.filter(b=>!used||used.has(b.fam)).map(b=>`@font-face{font-family:'${b.fam}';font-weight:${b.w};unicode-range:${b.r};src:url(${b.data})}`).join('')+this.list.filter(f=>!used||used.has(f.name)).map(f=>`@font-face{font-family:'${f.name}';src:url(${f.data})}`).join('')},
names(){return['Tajawal','Cairo','Amiri','Tahoma','Arial','Times New Roman'].concat(this.list.map(f=>f.name))}};
