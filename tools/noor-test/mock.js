(function(){
const now=new Date(new Date(Date.now()-6*36e5).toLocaleString('en-US',{timeZone:'Africa/Cairo'}));const f=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const D=n=>{const d=new Date(now);d.setDate(d.getDate()+n);return f(d)};const iso=n=>new Date(Date.now()+n*864e5).toISOString();
const names=[['سالم','Salem','m',9],['هناء','Hanaa','f',8],['بدر','Badr','m',15],['رقية','Ruqaya','f',14],['زياد','Ziad','m',11],['ليان','Layan','f',10]];
const S=names.map((n,i)=>({id:'s'+i,slug:'stu'+i,keys:['k'+i],name_ar:n[0],name_en:n[1],gender:n[2],age:n[3],lang:i%2?'en':'ar',active:i<5,portal_token:'tok'+i,notes:''}));
const hx=i=>('abcdef0123456789abcdef012345678'+i);
const L=[];S.forEach((s,i)=>[-9,-3,0,2].forEach((n,j)=>L.push({collection:'lessons',id:D(n)+'-'+s.slug,updated_at:iso(0),data:{title:'درس تجريبي '+(j+1)+': الفتحة والكسرة',date:D(n),url:'https://x/lessons/page.html?d=deck-'+(n===0&&i<2?'shared0':i+'-'+j)+'00000',hw:'https://x/app/hw.html?t='+hx(i),headlines:['نقطة أولى','نقطة ثانية'],homework:'اقرأ الصفحة',taught:j<1?D(n):undefined,created:iso(n-1),subject:'عربي'}})));
const tm=['16:00–17:00','16:00–17:00','19:00–20:30','20:15–21:00','غدًا الأحد 02:00–03:00'];
const days=[-1,0,1,2].map(n=>({collection:'days',id:D(n),data:{items:S.slice(0,5).map((s,i)=>({key:s.slug,slug:s.slug,name:s.name_ar,time:tm[i],link:i===4?'':'https://x/lessons/page.html?d=deck-'+(i<2?'shared0':i+'-2')+'00000',hw:'',need:i===4,note:'آخر تقرير: مراجعة الفتحة'}))}}));
const sub=(i,st)=>({id:'u'+i,submitted_at:iso(-i),status:st,score:7,max_score:10,answers:{mcq:[],recite:[{i:0,path:'p/'+i+'.webm',label:'اقرأ الكلمة'}],page:[]},audio_paths:['p/'+i+'.webm'],assignment_targets:{token:hx(i%5),students:S[i%5],assignments:{id:'a'+i,title:'واجب '+i,kind:'homework',content:{items:[{say:'اقرأ'}]}}}});
const T={students:S,docs:[...L,...days,...S.map((s,i)=>({collection:'plans',id:s.slug,updated_at:iso(0),state:{stopped_at:'سورة تجريبية ص '+i,next:'التالي',updated:D(-i*4),feedback:[{date:D(-3),text:'ممتاز'}]},data:{folder:s.name_ar,plan:'# خطة\n- بند',log:'سجل',state:{stopped_at:'سورة تجريبية ص '+i,next:'التالي',updated:D(-i*4),feedback:[]}}})),{collection:'bookprog',id:'stu0:menhaj',page:24,data:{page:24}}],
submissions:[0,1,2,3,4,5].map(i=>sub(i,i<5?'submitted':'reviewed')),
assignment_targets:S.map((s,i)=>({id:'t'+i,token:hx(i),released:i%2===0,sent_at:iso(-6),student_id:s.id,students:s,assignments:{title:'واجب '+i,kind:'homework',created_at:iso(-6)},submissions:i===1?[{id:'q',status:'submitted',score:8,max_score:10,submitted_at:iso(-1)}]:[]})),
assignments:[],session_reports:S.map(s=>({id:'r'+s.id,student_id:s.id,student_key:s.slug,report_date:D(-2),session:3,data:{arabic:['حرف الباء'],hw:['حفظ'],subject:'عربي'}})),kv:[{key:'portal_baseline',value:iso(-2)}]};
T.assignments=Array.from({length:40},(_,k)=>({id:'a'+k,title:'واجب رقم '+k,kind:'homework',subject:'عربي',created_at:iso(-k*2),assignment_targets:[Object.assign({},T.assignment_targets[k%6],{id:'at'+k})]}));
window.__log=[];
function Q(t){let rows=T[t]||[],one=0,w=null,cnt=0;const q=new Proxy({},{get(_,m){
 if(m==='then'){return (a,b)=>{let d=rows;if(w){window.__log.push([t,w[0],w[1]]);if(w[0]==='update')rows.forEach(r=>Object.assign(r,w[1]));if(w[0]==='insert')d=[].concat(w[1]).map(r=>Object.assign({id:'n'+Math.random()},r));}
  return Promise.resolve({data:cnt?null:one?(d[0]||null):d,count:d.length,error:null}).then(a,b)}}
 return (...a)=>{const g=(r,c)=>r[c];
 if(m==='select'&&a[1]&&a[1].head)cnt=1;if(m==='eq')rows=rows.filter(r=>g(r,a[0])===a[1]);if(m==='in')rows=rows.filter(r=>a[1].includes(g(r,a[0])));if(m==='gte')rows=rows.filter(r=>g(r,a[0])>=a[1]);if(m==='gt')rows=rows.filter(r=>g(r,a[0])>a[1]);if(m==='lte')rows=rows.filter(r=>g(r,a[0])<=a[1]);if(m==='lt')rows=rows.filter(r=>g(r,a[0])<a[1]);
 if(m==='like')rows=rows.filter(r=>String(g(r,a[0])).startsWith(a[1].replace(/[%*]$/,'')));if(m==='order'){const s=a[1]&&a[1].ascending===false?-1:1;rows=[...rows].sort((x,y)=>g(x,a[0])>g(y,a[0])?s:-s)}if(m==='limit')rows=rows.slice(0,a[0]);
 if(m==='single'||m==='maybeSingle')one=1;if(['insert','update','upsert'].includes(m))w=[m,a[0]];return q}}});return q}
window.supabase={createClient:()=>({from:Q,rpc:async(n,p)=>{window.__log.push([n,p]);if(n==='lesson_taught'){T.docs.filter(d=>d.collection==='lessons'&&d.data.url.includes(p.p_deck)).forEach(d=>d.data.taught=p.p_set?D(0):undefined);return{data:{found:1}}}return{data:n==='is_teacher'}},auth:{getSession:async()=>({data:{session:window.__noauth?null:{}}}),onAuthStateChange(){},signOut:async()=>{}},storage:{from:()=>({createSignedUrls:async a=>({data:a.map(p=>({path:p,signedUrl:'about:blank#'+p}))}),createSignedUrl:async()=>({error:null,data:{signedUrl:'/tmp-gen.html'}})})}})};
})();
