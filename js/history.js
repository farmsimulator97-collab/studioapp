const History={s:[],i:-1,t:0,reset(d){this.s=[JSON.stringify(d)];this.i=0},
push(){const d=Ed.doc;this.s=this.s.slice(0,this.i+1);this.s.push(JSON.stringify(d));if(this.s.length>80)this.s.shift();this.i=this.s.length-1;this.save()},
go(n){const i=this.i+n;if(i<0||i>=this.s.length)return;this.i=i;Ed.doc=JSON.parse(this.s[i]);if(!Ed.el)Ed.sel=null;Ed.render();Panels.all();this.save()},
save(){clearTimeout(this.t);this.t=setTimeout(()=>{Ed.doc.updated=Date.now();DB.put('projects',Ed.doc)},400)}};
