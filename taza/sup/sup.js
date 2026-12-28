(function(){
'use strict';
const KEYP='taza.v1', KEYS='taza.sup.v1', VER='v2.0 · 29 Dec';
const SUP={email:'salem@taza.app',name:'سالم',role:'مشرف جدة'};
const MARKETS=[
 {id:'m1',name:'بنده الرحاب',city:'جدة',ch:'KA',cust:'بنده'},
 {id:'m2',name:'كارفور السلامة',city:'جدة',ch:'KA',cust:'كارفور'},
 {id:'m3',name:'الدانوب الحمراء',city:'جدة',ch:'PS',cust:'الدانوب'},
 {id:'m4',name:'لولو التحلية',city:'جدة',ch:'PS',cust:'لولو'},
 {id:'m5',name:'العثيم الصفا',city:'جدة',ch:'Discounter',cust:'العثيم'},
 {id:'m6',name:'بنده أبحر',city:'جدة',ch:'KA',cust:'بنده'},
 {id:'m7',name:'التميمي النزهة',city:'جدة',ch:'WS',cust:'التميمي'},
 {id:'m8',name:'كارفور مكة',city:'مكة',ch:'KA',cust:'كارفور'}
];
const ITEMS=[
 {id:'i1',sku:'12409789',bar:'6281007031257',name:'ماجي مكس شاورما 10×40',cat:'ماجي',cs:10,ou:40,pc:40},
 {id:'i2',sku:'12409790',bar:'6281007031264',name:'ماجي مرقة دجاج 12×24',cat:'ماجي',cs:12,ou:24,pc:24},
 {id:'i3',sku:'6220716',bar:'6281007031271',name:'نسكافيه جولد 6×12',cat:'نسكافيه',cs:6,ou:12,pc:12},
 {id:'i4',sku:'6223516',bar:'6281007031288',name:'نسكافيه كلاسيك 6×12',cat:'نسكافيه',cs:6,ou:12,pc:12},
 {id:'i5',sku:'6221016',bar:'6281007031295',name:'كيت كات 24×9',cat:'كيت كات',cs:24,ou:9,pc:9},
 {id:'i6',sku:'12409801',bar:'6281007031301',name:'نيدو 12×900جم',cat:'نيدو',cs:12,ou:12,pc:1},
 {id:'i7',sku:'12409802',bar:'6281007031318',name:'سيريلاك قمح 12×250جم',cat:'سيريلاك',cs:12,ou:12,pc:1},
 {id:'i8',sku:'12409803',bar:'6281007031325',name:'مياه نستله 4×6',cat:'مياه',cs:4,ou:6,pc:6},
 {id:'i9',sku:'12409810',bar:'6281007031332',name:'نستله بيور لايف 12×330مل',cat:'مياه',cs:12,ou:12,pc:1},
 {id:'i10',sku:'12409811',bar:'6281007031349',name:'برينجلز أصلي 12×165جم',cat:'برينجلز',cs:12,ou:12,pc:1},
 {id:'i11',sku:'12409812',bar:'6281007031356',name:'قهوة نسكافيه 12×200جم',cat:'نسكافيه',cs:12,ou:12,pc:1},
 {id:'i12',sku:'12409813',bar:'6281007031363',name:'كيت كات وايت 24×9',cat:'كيت كات',cs:24,ou:9,pc:9}
];
const PROM0=[
 {emp:'1001',name:'سليم الحربي',markets:['m1','m2','m3'],active:true,code:'4417',lastLogin:'اليوم ٠٨:١٢',lastUse:'اليوم ١٣:٤٠'},
 {emp:'1002',name:'فهد العمري',markets:['m4','m5'],active:true,code:'3182',lastLogin:'اليوم ٠٧:٥٠',lastUse:'اليوم ١٢:٠٥'},
 {emp:'1003',name:'ماجد الزهراني',markets:['m6'],active:true,code:'9074',lastLogin:'أمس ١٦:٢٠',lastUse:'أمس ١٦:٤٠'},
 {emp:'1004',name:'عبدالله القحطاني',markets:['m7'],active:true,code:'2265',lastLogin:'اليوم ٠٩:٠١',lastUse:'اليوم ٠٩:١٥'},
 {emp:'1005',name:'يوسف الشريف',markets:['m8'],active:true,code:'5508',lastLogin:'قبل ٣ أيام',lastUse:'قبل ٣ أيام'}
];
const REASONS=['إجازة','مرض','سوق مغلق','لا يوجد صنف جديد','أخرى'];
const REJECTS=['الاسم فيه حجم','الاسم فيه عربي أو رموز','الباركود غلط','الصنف موجود بالفعل','بيانات ناقصة','صورة غير واضحة'];

function riyadhToday(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
function shift(n){const d=new Date(riyadhToday()+'T00:00:00+03:00');d.setDate(d.getDate()+n);return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(d)}
function daysLeft(d){const a=new Date(d+'T00:00:00+03:00'),b=new Date(riyadhToday()+'T00:00:00+03:00');return Math.round((a-b)/86400000)}
function statusOf(d){const n=daysLeft(d);if(n<0)return{t:'منتهي',c:'r',k:'now'};if(n<=30)return{t:'٠–٣٠ يوم',c:'r',k:'b30'};if(n<=60)return{t:'٣١–٦٠ يوم',c:'a',k:'b60'};if(n<=90)return{t:'٦١–٩٠ يوم',c:'g',k:'b90'};return{t:'سليم',c:'g',k:'ok'}}
function fmtDate(d){if(!d)return'';const p=String(d).split('-');return p.length===3?p[2]+'/'+p[1]+'/'+p[0]:String(d)}
const ar=n=>String(n==null?'':n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const app=document.getElementById('app');
function toast(t){const el=$('#toast span');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove('on'),2200)}
function greet(){const h=Number(new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hour12:false,timeZone:'Asia/Riyadh'}).format(new Date()));return h<12?'صباح الخير':h<17?'طاب يومك':'مساء الخير'}

/* ---------- data ---------- */
function seed(){
 const PAT=[9,21,33,44,57,68,88,130,210,-4,45,60,75];
 const counts={'1001':6,'1002':21,'1003':0,'1004':2,'1005':0};
 let entries=[],n=0;
 PROM0.forEach((p,pi)=>{
  for(let k=0;k<counts[p.emp];k++){
   const it=ITEMS[(k+pi)%ITEMS.length],mk=MARKETS.find(m=>m.id===p.markets[k%p.markets.length]);
   entries.push({id:'s'+(n++),itemId:it.id,emp:p.emp,marketId:mk.id,expiry:shift(PAT[(k+pi)%PAT.length]),q:{cs:1+(k%4),ou:k%3,pc:k%5},place:k%3?'رف':'مستودع',day:riyadhToday(),at:Date.now()-k*60000});
  }
  for(let d=1;d<=5;d++)for(let k=0;k<3;k++){
   const it=ITEMS[(k+pi+d)%ITEMS.length],mk=MARKETS.find(m=>m.id===p.markets[k%p.markets.length]);
   entries.push({id:'s'+(n++),itemId:it.id,emp:p.emp,marketId:mk.id,expiry:shift(PAT[(k+d)%PAT.length]),q:{cs:1+(k%3),ou:0,pc:k%4},place:'رف',day:shift(-d),at:Date.now()-d*86400000-k*60000});
  }
 });
 return {
  session:null,theme:'light',entries:entries,promoters:JSON.parse(JSON.stringify(PROM0)),
  followups:[
   {id:'f1',kind:'promoter',ref:'1003',name:'ماجد الزهراني',day:riyadhToday(),reason:'إجازة',from:shift(-1),to:shift(2),cover:'1001',state:'مسجل',at:Date.now()-3600000},
   {id:'f2',kind:'market',ref:'m8',name:'كارفور مكة',day:riyadhToday(),reason:'سوق مغلق للصيانة',state:'بدأ العمل',at:Date.now()-7200000},
   {id:'f3',kind:'promoter',ref:'1005',name:'يوسف الشريف',day:shift(-1),reason:'مرض',state:'مغلق',at:Date.now()-86400000,closedAt:Date.now()-43200000}
  ],
  itemReqs:[
   {id:'ir1',emp:'1004',name:'NESTLE PURE LIFE 40X330ML',barcode:'6281007039001',unit:'كرتون',pcs:40,size:330,su:'مل',at:'اليوم',status:'بانتظار المشرف'},
   {id:'ir2',emp:'1002',name:'PRINGLES ORIGINAL',barcode:'6281007039018',unit:'علبة',pcs:12,size:165,su:'جم',at:'أمس',status:'معتمد'}
  ],
  marketReqs:[{id:'mr1',emp:'1005',name:'كارفور مكة',marketId:'m8',kind:'إضافة',type:'تغطية',at:'اليوم',status:'بانتظار المشرف'}],
  special:[],log:[],
  goals:{'1001':12,'1002':20,'1003':12,'1004':12,'1005':12},
  msgs:[
   {id:'mg1',from:'الإدارة',body:'تقرير الأسبوع الماضي وصل — شكراً.',at:'اليوم ٠٨:٠٥',read:false},
   {id:'mg2',from:'فهد العمري',body:'سوق لولو التحلية يحتاج تغطية بكرة.',at:'اليوم ٠٩:٤٠',read:false},
   {id:'mg3',from:'الإدارة',body:'تذكير: جرد الأسواق قبل نهاية الشهر.',at:'أمس ١٦:١٠',read:true}
  ]
 };
}
let db=null;
try{db=JSON.parse(localStorage.getItem(KEYS)||'null')}catch(e){db=null}
if(!db||!db.entries){db=seed();}
if(!db.itemReqs)db.itemReqs=[];
if(!db.marketReqs)db.marketReqs=[];
if(!db.followups)db.followups=[];
if(!db.special)db.special=[];
if(!db.log)db.log=[];
if(!db.msgs)db.msgs=[];
if(!db.goals)db.goals={};
if(!db.theme)db.theme='light';
if(!db.promoters)db.promoters=JSON.parse(JSON.stringify(PROM0));
const PROMOTERS=db.promoters;
function persist(){try{localStorage.setItem(KEYS,JSON.stringify(db))}catch(e){toast('مساحة الجهاز امتلأت')}}
persist();
function loadP(){try{return JSON.parse(localStorage.getItem(KEYP)||'null')}catch(e){return null}}
function saveP(p){try{localStorage.setItem(KEYP,JSON.stringify(p))}catch(e){}}
function ensureP(){
 let p=loadP();
 if(!p||!p.entries){p={entries:[],session:null,requests:[],msgs:[],msgsRead:false,theme:'light',marketId:'m1',visit:null,withdrawals:[],items:[]};saveP(p)}
 if(!p.items)p.items=[];
 if(!p.msgs)p.msgs=[];
 if(!p.requests)p.requests=[];
 return p;
}
function logIt(kind,text){db.log.unshift({id:'l'+Date.now(),kind:kind,text:text,at:Date.now()});db.log=db.log.slice(0,200)}

/* ---------- derived ---------- */
function marketOf(id){return MARKETS.find(m=>m.id===id)||{name:'—',city:'',ch:''}}
function promoterOf(emp){return PROMOTERS.find(p=>p.emp===emp)||{name:emp,markets:[]}}
function promoterName(emp){return promoterOf(emp).name}
function itemOf(id){
 let it=ITEMS.find(i=>i.id===id);
 if(!it){const p=loadP();if(p&&p.items)it=p.items.find(i=>i.id===id)}
 return it||{name:'صنف محذوف',sku:'',cat:'',cs:0,ou:0,pc:0};
}
function allEntries(){
 const p=loadP(),out=db.entries.map(e=>({id:e.id,itemId:e.itemId,emp:e.emp,marketId:e.marketId,expiry:e.expiry,day:e.day,q:e.q,place:e.place,at:e.at,src:'seed'}));
 if(p&&Array.isArray(p.entries))p.entries.forEach(e=>out.push({id:e.id,itemId:e.itemId,emp:'1001',marketId:e.marketId,expiry:e.expiry,day:e.day,q:e.q||{},place:e.place,at:e.at,src:'live'}));
 return out.sort((a,b)=>(b.at||0)-(a.at||0));
}
function qtyText(q){q=q||{};const p=[];if(q.cs)p.push(ar(q.cs)+' كرتون');if(q.ou)p.push(ar(q.ou)+' أوتر');if(q.pc)p.push(ar(q.pc)+' حبة');return p.join(' · ')||'—'}
function todayCount(emp){const t=riyadhToday();return allEntries().filter(e=>e.emp===emp&&e.day===t).length}
function cases(){
 const t=riyadhToday(),es=allEntries(),out=[];
 PROMOTERS.filter(p=>p.active).forEach(p=>{
  const has=es.some(e=>e.emp===p.emp&&e.day===t);
  const done=db.followups.some(f=>f.day===t&&f.kind==='promoter'&&f.ref===p.emp);
  if(!has&&!done)out.push({kind:'promoter',ref:p.emp,name:p.name});
 });
 MARKETS.forEach(m=>{
  const has=es.some(e=>e.marketId===m.id&&e.day===t);
  const done=db.followups.some(f=>f.day===t&&f.kind==='market'&&f.ref===m.id);
  if(!has&&!done)out.push({kind:'market',ref:m.id,name:m.name});
 });
 return out;
}
function unread(){return db.msgs.filter(m=>!m.read).length}
function reqItems(){
 const p=loadP(),shared=(p&&p.requests)||[];
 const a=shared.map(r=>({id:r.id,emp:'1001',name:r.name,barcode:r.barcode,unit:r.unit,pcs:r.pcs,size:r.size,su:r.su,at:r.at,status:r.status||'بانتظار المشرف',reason:r.reason||'',src:'p'}));
 const b=db.itemReqs.map(r=>({id:r.id,emp:r.emp,name:r.name,barcode:r.barcode,unit:r.unit,pcs:r.pcs,size:r.size,su:r.su,at:r.at,status:r.status,reason:r.reason||'',src:'s'}));
 return a.concat(b);
}

/* ---------- shell ---------- */
let ui={drawer:false,sheet:''};
let flt={q:'',city:'',ch:'',cust:'',market:'',emp:'',cat:'',period:'',status:''};
let reqTab='items';
let sp={step:1,city:'جدة',date:riyadhToday(),markets:[],emps:[]};

function topbar(){
 return '<div class="topbar">'
 +'<button class="tb" data-go="#/messages">💬'+(unread()?'<i class="dot"></i>':'')+'</button>'
 +'<button class="tb" data-act="drawer">☰</button></div>';
}
function dock(a){
 const c=cases().length;
 return '<div class="dock"><div class="dock-in">'
 +'<button data-go="#/home" class="'+(a==='home'?'on':'')+'">الرئيسية</button>'
 +'<button data-go="#/entries" class="'+(a==='entries'?'on':'')+'">الإدخالات</button>'
 +'<button data-go="#/follow" class="'+(a==='follow'?'on':'')+'">المتابعة'+(c?'<i class="bdg">'+ar(c)+'</i>':'')+'</button>'
 +'<button data-go="#/promoters" class="'+(a==='promoters'?'on':'')+'">المروجون</button>'
 +'<button data-go="#/requests" class="'+(a==='requests'?'on':'')+'">الطلبات</button>'
 +'</div></div>';
}
function drawer(){
 return '<div class="scrim '+(ui.drawer?'on':'')+'" data-act="closedrawer"></div>'
 +'<div class="drawer '+(ui.drawer?'on':'')+'">'
 +'<h3>'+esc(SUP.name)+'</h3><div class="ver">TaZa · '+VER+'</div>'
 +'<div class="dr" data-go="#/reports"><div class="lead"><span class="em">📊</span>التقارير</div><span class="pill">فتح</span></div>'
 +'<div class="dr" data-go="#/goals"><div class="lead"><span class="em">🎯</span>الأهداف</div><span class="pill">فتح</span></div>'
 +'<div class="dr" data-go="#/heroes"><div class="lead"><span class="em">🏆</span>أبطال الفريق</div><span class="pill">فتح</span></div>'
 +'<div class="dr" data-go="#/special"><div class="lead"><span class="em">📄</span>طلب خاص للإدارة</div><span class="pill">فتح</span></div>'
 +'<div class="dr" data-act="theme"><div class="lead"><span class="em">🌙</span>الوضع الليلي</div><span class="sw '+(db.theme==='dark'?'on':'')+'"></span></div>'
 +'<div class="dr" data-go="/taza/app/"><div class="lead"><span class="em">↔</span>صفحة المروج</div><span class="pill">فتح</span></div>'
 +'<div class="dr danger" data-act="logout"><div class="lead"><span class="em">⏻</span>تسجيل الخروج</div><span class="pill r">خروج</span></div>'
 +'</div>';
}
function sheetHost(){return ui.sheet?('<div class="scrim on" data-act="closesheet"></div>'+ui.sheet):''}
function openSheet(html){ui.sheet='<div class="sheet on">'+html+'</div>';render()}
function closeSheet(){ui.sheet='';render()}

/* ---------- login ---------- */
function loginView(){
 return '<div class="login"><div class="box"><div class="logo">TZ</div><h1>TaZa — المشرف</h1><p class="sub">نسخة تجريبية — بيانات على الجهاز فقط</p>'
 +'<div class="card"><label>البريد الإلكتروني</label><input id="em" type="email" inputmode="email" placeholder="salem@taza.app" autocomplete="username" spellcheck="false">'
 +'<label>كلمة المرور</label><input id="pw" type="password" placeholder="••••••" autocomplete="current-password">'
 +'<div class="err" id="lerr"></div><div class="btns"><button class="b1" data-act="login">دخول المشرف</button></div>'
 +'<p class="sub" style="margin:12px 0 0">تجريبي: salem@taza.app وأي كلمة مرور</p></div>'
 +'<p class="sub" style="text-align:center;margin-top:14px"><a href="/taza/app/" style="color:var(--green);text-decoration:none">دخول المروج ←</a></p>'
 +'<p class="sub" style="text-align:center;margin-top:6px">'+VER+'</p></div></div>';
}

/* ---------- home ---------- */
function kpi(c,v,l){return '<div class="kpi '+c+'"><b>'+ar(v)+'</b><span>'+l+'</span></div>'}
function critRow(e){
 const it=itemOf(e.itemId),mk=marketOf(e.marketId),n=daysLeft(e.expiry);
 return '<div class="erow"><div style="min-width:0"><div class="t">'+esc(it.name)+'</div><div class="s">'+esc(mk.name)+' · '+esc(promoterName(e.emp))+' · '+qtyText(e.q)+'</div></div>'
 +'<span class="pill r">'+(n<0?'منتهي':'باقي '+ar(n)+' يوم')+'</span></div>';
}
function caseSummary(){
 const c=cases().length,open=db.followups.filter(f=>f.state!=='مغلق');
 const wait=open.filter(f=>f.state==='مسجل').length,started=open.filter(f=>f.state==='بدأ العمل').length;
 const closed=db.followups.filter(f=>f.state==='مغلق').length;
 return '<div class="erow"><div class="t">بانتظار سبب</div><span class="pill r">'+ar(c)+'</span></div>'
 +'<div class="erow"><div class="t">سبب مسجل — بانتظار بدء العمل</div><span class="pill a">'+ar(wait)+'</span></div>'
 +'<div class="erow"><div class="t">بدأ العمل</div><span class="pill">'+ar(started)+'</span></div>'
 +'<div class="erow"><div class="t">مغلقة</div><span class="pill g">'+ar(closed)+'</span></div>';
}
function homeView(){
 const es=allEntries(),t=riyadhToday(),cnt={now:0,b30:0,b60:0,b90:0,ok:0};
 es.forEach(e=>{const k=statusOf(e.expiry).k;cnt[k]=(cnt[k]||0)+1});
 const seen={},crit=[];
 es.filter(function(e){return daysLeft(e.expiry)<=30}).sort(function(a,b){return daysLeft(a.expiry)-daysLeft(b.expiry)}).forEach(function(e){
  const k=e.itemId+'|'+e.marketId;
  if(!seen[k]){seen[k]=1;crit.push(e)}
 });
 const critRows=crit.slice(0,6).map(critRow).join('');
 const prows=PROMOTERS.filter(p=>p.active).map(p=>{
  const c=todayCount(p.emp);
  const lab=c===0?['بلا إدخال','r']:c<20?['قليل','a']:['ممتاز','g'];
  return '<div class="prow"><div style="min-width:0;flex:1"><div class="nm2">'+esc(p.name)+'</div><div class="sub">'+esc(p.markets.map(function(id){return marketOf(id).name}).join(' · '))+'</div></div>'
  +'<div class="cnt">'+ar(c)+'</div><span class="pill '+lab[1]+'">'+lab[0]+'</span>'
  +'<button class="rem" data-act="remind" data-emp="'+p.emp+'">تذكير</button></div>';
 }).join('');
 return '<div class="app sup">'
 +'<div class="hd"><div><div class="hi">'+esc(SUP.role)+' · '+esc(fmtDate(t))+'</div><div class="nm">'+esc(greet())+'، '+esc(SUP.name)+'</div></div>'+topbar()+'</div>'
 +'<div class="kpis">'+kpi('r',cnt.now+cnt.b30,'حرج ≤ ٣٠ يوم')+kpi('a',cnt.b60,'قريب ٣١–٦٠')+kpi('',cnt.b90,'متابعة ٦١–٩٠')+kpi('',cnt.ok,'سليم')+'</div>'
 +'<div class="home-grid"><div>'
 +'<div class="sect"><h2>الحرج أولاً</h2><a data-go="#/entries">كل الإدخالات</a></div>'
 +'<div class="card">'+(critRows||'<div class="empty">ما فيه أصناف حرجة</div>')+'</div>'
 +'<div class="sect"><h2>الحالات</h2><a data-go="#/follow">المتابعة</a></div>'
 +'<div class="card">'+caseSummary()+'</div>'
 +'</div><div>'
 +'<div class="sect"><h2>مروجو اليوم</h2><a data-go="#/promoters">المروجون</a></div>'
 +'<div class="card">'+prows+'</div>'
 +'</div></div>'
 +dock('home')+drawer()+sheetHost()+'</div>';
}

/* ---------- entries ---------- */
function filtered(){
 let es=allEntries();const f=flt,t=riyadhToday();
 if(f.q){const q=f.q.trim().toLowerCase();es=es.filter(function(e){const it=itemOf(e.itemId),mk=marketOf(e.marketId);return (it.name+' '+(it.sku||'')+' '+mk.name+' '+mk.city+' '+promoterName(e.emp)).toLowerCase().indexOf(q)>=0})}
 if(f.city)es=es.filter(function(e){return marketOf(e.marketId).city===f.city});
 if(f.ch)es=es.filter(function(e){return marketOf(e.marketId).ch===f.ch});
 if(f.cust)es=es.filter(function(e){return marketOf(e.marketId).cust===f.cust});
 if(f.market)es=es.filter(function(e){return e.marketId===f.market});
 if(f.emp)es=es.filter(function(e){return e.emp===f.emp});
 if(f.cat)es=es.filter(function(e){return itemOf(e.itemId).cat===f.cat});
 if(f.period==='today')es=es.filter(function(e){return e.day===t});
 else if(f.period==='7'){const from=shift(-6);es=es.filter(function(e){return e.day>=from})}
 else if(f.period==='30'){const from=shift(-29);es=es.filter(function(e){return e.day>=from})}
 if(f.status)es=es.filter(function(e){return statusOf(e.expiry).k===f.status});
 return es;
}
function fchips(){
 const f=flt,out=[];
 function add(k,v){out.push('<button class="tag" data-act="fdel" data-k="'+k+'">'+esc(v)+' ✕</button>')}
 if(f.q)add('q','بحث: '+f.q);
 if(f.city)add('city',f.city);
 if(f.ch)add('ch',f.ch);
 if(f.cust)add('cust',f.cust);
 if(f.market)add('market',marketOf(f.market).name);
 if(f.emp)add('emp',promoterName(f.emp));
 if(f.cat)add('cat',f.cat);
 if(f.period)add('period',({today:'اليوم','7':'آخر ٧ أيام','30':'آخر ٣٠ يوم'})[f.period]||'');
 if(f.status)add('status',({now:'منتهي',b30:'٠–٣٠ يوم',b60:'٣١–٦٠ يوم',b90:'٦١–٩٠ يوم',ok:'سليم'})[f.status]||'');
 return out.length?'<div class="tags">'+out.join('')+'</div>':'';
}
function entriesView(){
 const rows=filtered();
 const cards=rows.slice(0,150).map(function(e){
  const it=itemOf(e.itemId),mk=marketOf(e.marketId),st=statusOf(e.expiry),n=daysLeft(e.expiry);
  return '<div class="ecard"><div class="ec-top"><div class="t">'+esc(it.name)+'</div><span class="pill '+st.c+'">'+st.t+'</span></div>'
  +'<div class="s">'+esc(mk.name)+' · '+esc(mk.city)+' · '+esc(mk.ch)+' · '+esc(promoterName(e.emp))+'</div>'
  +'<div class="ec-bot"><span>'+qtyText(e.q)+'</span><span>'+(n<0?'انتهى '+ar(-n)+' يوم':'باقي '+ar(n)+' يوم')+' · '+esc(fmtDate(e.expiry))+'</span></div></div>';
 }).join('');
 const trs=rows.slice(0,400).map(function(e){
  const it=itemOf(e.itemId),mk=marketOf(e.marketId),st=statusOf(e.expiry);
  return '<tr><td class="n">'+esc(fmtDate(e.day))+'</td><td>'+esc(it.name)+'</td><td class="n">'+esc(mk.name)+'</td><td class="n">'+esc(mk.city)+'</td><td class="n">'+esc(mk.ch)+'</td><td class="n">'+esc(promoterName(e.emp))+'</td><td class="n">'+qtyText(e.q)+'</td><td class="n">'+esc(fmtDate(e.expiry))+'</td><td><span class="pill '+st.c+'">'+st.t+'</span></td></tr>';
 }).join('');
 return '<div class="app sup">'
 +'<div class="hd"><div><div class="hi">'+esc(SUP.role)+'</div><div class="nm">الإدخالات</div></div>'+topbar()+'</div>'
 +'<div class="fbar noprint"><input id="q" placeholder="ابحث بالصنف أو السوق أو المروج" value="'+esc(flt.q)+'"><button class="btn-f" data-act="filters">تصفية</button></div>'
 +fchips()
 +'<div class="count">'+ar(rows.length)+' إدخال · '+esc(fmtDate(riyadhToday()))+'</div>'
 +'<div class="fbar noprint"><button class="btn-f" data-act="csv" style="flex:1">تصدير Excel</button><button class="btn-f" data-act="print" style="flex:1">تصدير PDF</button></div>'
 +'<div class="only-m">'+(cards||'<div class="empty">ما فيه إدخالات بهذا الفلتر</div>')+(rows.length>150?'<div class="count">يظهر أول ١٥٠ — ضيّق الفلتر أو صدّر للكل</div>':'')+'</div>'
 +'<div class="only-d"><h2 style="font-size:15px;margin:6px 0 10px">إدخالات الفريق — '+esc(fmtDate(riyadhToday()))+'</h2>'
 +'<table class="tbl"><thead><tr><th>التاريخ</th><th>الصنف</th><th>السوق</th><th>المدينة</th><th>القناة</th><th>المروج</th><th>الكمية</th><th>الانتهاء</th><th>الحالة</th></tr></thead><tbody>'+(trs||'<tr><td colspan="9" class="empty">ما فيه إدخالات بهذا الفلتر</td></tr>')+'</tbody></table></div>'
 +dock('entries')+drawer()+sheetHost()+'</div>';
}

/* ---------- follow up ---------- */
function followView(){
 const cs=cases();
 const caseCards=cs.map(function(c){
  return '<div class="casecard"><div class="ch"><div><div class="cn">'+esc(c.name)+'</div><div class="cd">'+(c.kind==='promoter'?'مروج بلا إدخال اليوم':'سوق بلا إدخال اليوم')+'</div></div><span class="pill r">بلا سبب</span></div>'
  +'<div class="cb"><button data-act="reason" data-kind="'+c.kind+'" data-ref="'+esc(c.ref)+'" data-name="'+esc(c.name)+'">تسجيل سبب</button></div></div>';
 }).join('');
 const open=db.followups.filter(function(f){return f.state!=='مغلق'}).map(function(f){
  const st=f.state==='بدأ العمل'?['بدأ العمل','']:['بانتظار بدء العمل','a'];
  return '<div class="casecard"><div class="ch"><div><div class="cn">'+esc(f.name)+'</div><div class="cd">'+esc(f.reason)+(f.from?' · من '+esc(fmtDate(f.from))+' إلى '+esc(fmtDate(f.to)):'')+(f.cover?' · تغطية: '+esc(promoterName(f.cover)):'')+'</div><div class="cd">'+esc(fmtDate(f.day))+'</div></div><span class="pill '+st[1]+'">'+st[0]+'</span></div>'
  +'<div class="cb">'+(f.state==='مسجل'?'<button data-act="start" data-id="'+f.id+'">بدأ العمل</button>':'')+'<button data-act="close" data-id="'+f.id+'">إغلاق الحالة</button></div></div>';
 }).join('');
 const closed=db.followups.filter(function(f){return f.state==='مغلق'}).slice(0,5).map(function(f){
  return '<div class="erow"><div><div class="t">'+esc(f.name)+'</div><div class="s">'+esc(f.reason)+' · '+esc(fmtDate(f.day))+'</div></div><span class="pill g">مغلق</span></div>';
 }).join('');
 return '<div class="app sup">'
 +'<div class="hd"><div><div class="hi">'+esc(SUP.role)+'</div><div class="nm">المتابعة</div></div>'+topbar()+'</div>'
 +'<div class="sect"><h2>تحتاج سبب</h2><span class="pill r">'+ar(cs.length)+'</span></div>'
 +(caseCards||'<div class="card"><div class="empty">كل المروجين والأسواق مسجلين اليوم</div></div>')
 +'<div class="sect"><h2>مفتوحة</h2></div>'
 +(open||'<div class="card"><div class="empty">ما فيه حالات مفتوحة</div></div>')
 +'<div class="sect"><h2>مغلقة</h2></div>'
 +'<div class="card">'+(closed||'<div class="empty">ما فيه حالات مغلقة</div>')+'</div>'
 +dock('follow')+drawer()+sheetHost()+'</div>';
}
function reasonSheet(kind,ref,name){
 const t=riyadhToday();
 const cover=PROMOTERS.filter(function(p){return p.active}).map(function(p){return '<option value="'+p.emp+'">'+esc(p.name)+'</option>'}).join('');
 openSheet('<h3>سبب عدم الإدخال</h3>'
 +'<div class="note">'+esc(name)+' — '+esc(fmtDate(t))+'</div>'
 +'<label>السبب</label><select id="rsn">'+REASONS.map(function(r){return '<option>'+r+'</option>'}).join('')+'</select>'
 +'<div id="leave" class="hide"><label>من تاريخ</label><input id="lfrom" type="date" value="'+t+'">'
 +'<label>إلى تاريخ</label><input id="lto" type="date" value="'+shift(2)+'">'
 +'<label>المروج المكلف بالتغطية</label><select id="lcover">'+cover+'</select></div>'
 +'<label>ملاحظة (اختياري)</label><textarea id="rnote" rows="2"></textarea>'
 +'<div class="btns"><button class="b1" data-act="reasonsave" data-kind="'+kind+'" data-ref="'+esc(ref)+'" data-name="'+esc(name)+'">حفظ السبب</button></div>'
 +'<button class="backlink" data-act="closesheet">إلغاء</button>');
}
function closeSheetFor(id){
 const f=db.followups.find(function(x){return x.id===id});if(!f)return;
 openSheet('<h3>إغلاق الحالة</h3><div class="note">'+esc(f.name)+' — '+esc(f.reason)+'</div>'
 +'<label style="display:flex;align-items:center;gap:9px;font-size:13.5px;color:var(--txt)"><input type="checkbox" id="stock" style="width:20px;height:20px;flex:0 0 auto">تم جرد السوق كامل</label>'
 +'<div class="hint">الحالة ما تنغلق إلا بعد اكتمال جرد السوق.</div>'
 +'<div class="btns"><button class="b1" data-act="closeyes" data-id="'+id+'">إغلاق الحالة</button></div>'
 +'<button class="backlink" data-act="closesheet">رجوع</button>');
}

/* ---------- promoters ---------- */
function promotersView(){
 const rows=PROMOTERS.map(function(p){
  const c=todayCount(p.emp);
  const lab=c===0?['بلا إدخال','r']:c<20?['قليل','a']:['ممتاز','g'];
  return '<div class="card"><div class="prow" style="border:0;padding:0"><div style="min-width:0;flex:1">'
  +'<div class="nm2">'+esc(p.name)+' <span class="pill">'+esc(p.emp)+'</span>'+(p.active?'':' <span class="pill r">موقوف</span>')+'</div>'
  +'<div class="sub">'+esc(p.markets.map(function(id){return marketOf(id).name}).join(' · '))+'</div>'
  +'<div class="sub">آخر دخول: '+esc(p.lastLogin)+' · آخر استخدام: '+esc(p.lastUse)+'</div></div>'
  +'<div class="cnt">'+ar(c)+'</div><span class="pill '+lab[1]+'">'+lab[0]+'</span></div>'
  +'<div class="casecard" style="border:0;padding:0;margin:9px 0 0"><div class="cb">'
  +'<button data-act="resetcode" data-emp="'+p.emp+'">إعادة تعيين الرمز</button>'
  +'<button data-act="toggle" data-emp="'+p.emp+'">'+(p.active?'إيقاف':'تفعيل')+'</button>'
  +'</div></div></div>';
 }).join('');
 return '<div class="app sup">'
 +'<div class="hd"><div><div class="hi">'+esc(SUP.role)+'</div><div class="nm">المروجون</div></div>'+topbar()+'</div>'
 +'<div class="count">'+ar(PROMOTERS.length)+' مروج · '+ar(PROMOTERS.filter(function(p){return p.active}).length)+' نشط</div>'
 +rows
 +'<div class="btns"><button class="b1" data-act="addprom">إضافة مروج</button></div>'
 +dock('promoters')+drawer()+sheetHost()+'</div>';
}
function addPromSheet(){
 const mk=MARKETS.map(function(m){return '<button class="chip" data-pmk="'+m.id+'">'+esc(m.name)+'</button>'}).join('');
 openSheet('<h3>إضافة مروج</h3>'
 +'<label>الاسم</label><input id="pn" placeholder="اسم المروج">'
 +'<label>رقم الموظف</label><input id="pe" inputmode="numeric" maxlength="6" placeholder="1006">'
 +'<label>أسواقه</label><div class="chips" id="pmk">'+mk+'</div>'
 +'<div class="err" id="perr"></div>'
 +'<div class="btns"><button class="b1" data-act="addpromsave">إضافة</button></div>'
 +'<button class="backlink" data-act="closesheet">إلغاء</button>');
}

/* ---------- requests ---------- */
function reqCard(r){
 const pend=r.status==='بانتظار المشرف';
 return '<div class="reqcard"><div class="rh"><div><div class="rname">'+esc(r.name)+'</div>'
 +'<div class="rmeta">باركود '+esc(r.barcode)+' · '+esc(r.unit||'')+(r.pcs?' · '+ar(r.pcs)+' بالكرتون':'')+(r.size?' · '+ar(r.size)+' '+esc(r.su||''):'')+'</div>'
 +'<div class="rmeta">من: '+esc(promoterName(r.emp))+' · '+esc(r.at||'')+'</div>'
 +(r.reason?'<div class="rmeta">سبب الرفض: '+esc(r.reason)+'</div>':'')+'</div>'
 +'<span class="pill '+(pend?'a':r.status==='معتمد'?'g':'r')+'">'+esc(r.status)+'</span></div>'
 +(pend?'<div class="racts"><button class="ok" data-act="approve" data-id="'+esc(r.id)+'" data-src="'+r.src+'">اعتماد</button><button class="no" data-act="reject" data-id="'+esc(r.id)+'" data-src="'+r.src+'">رفض</button></div>':'')
 +'</div>';
}
function marketReqCard(m){
 const pend=m.status==='بانتظار المشرف';
 return '<div class="reqcard"><div class="rh"><div><div class="rname">'+esc(m.name)+'</div>'
 +'<div class="rmeta">'+esc(m.kind)+' سوق · '+esc(m.type||'')+' · من '+esc(promoterName(m.emp))+' · '+esc(m.at||'')+'</div></div>'
 +'<span class="pill '+(pend?'a':m.status==='معتمد'?'g':'r')+'">'+esc(m.status)+'</span></div>'
 +(pend?'<div class="racts"><button class="ok" data-act="mapprove" data-id="'+esc(m.id)+'">اعتماد</button><button class="no" data-act="mreject" data-id="'+esc(m.id)+'">رفض</button></div>':'')
 +'</div>';
}
function requestsView(){
 const items=reqItems(),mks=db.marketReqs;
 const pendI=items.filter(function(r){return r.status==='بانتظار المشرف'}).length;
 const pendM=mks.filter(function(r){return r.status==='بانتظار المشرف'}).length;
 const body=reqTab==='items'
  ? (items.map(reqCard).join('')||'<div class="card"><div class="empty">ما فيه طلبات أصناف</div></div>')
  : (mks.map(marketReqCard).join('')||'<div class="card"><div class="empty">ما فيه طلبات أسواق</div></div>');
 return '<div class="app sup">'
 +'<div class="hd"><div><div class="hi">'+esc(SUP.role)+'</div><div class="nm">طلبات المروجين</div></div>'+topbar()+'</div>'
 +'<div class="seg"><button class="'+(reqTab==='items'?'on':'')+'" data-act="reqtab" data-tab="items">أصناف جديدة'+(pendI?' · '+ar(pendI):'')+'</button>'
 +'<button class="'+(reqTab==='market'?'on':'')+'" data-act="reqtab" data-tab="market">أسواق'+(pendM?' · '+ar(pendM):'')+'</button></div>'
 +body
 +'<div class="hint">اعتماد الصنف يضيفه لأصناف التطبيق فيقدر المروج يمسحه أو يبحث عنه. الرفض يحتاج سبب، ويوصل للمروج في الرسائل.</div>'
 +dock('requests')+drawer()+sheetHost()+'</div>';
}
function rejectSheet(id,src){
 openSheet('<h3>سبب الرفض</h3><div class="hint">السبب إلزامي — ويوصل للمروج في الرسائل.</div>'
 +'<div class="chips">'+REJECTS.map(function(r){return '<button class="chip" data-rj="'+esc(r)+'">'+esc(r)+'</button>'}).join('')+'</div>'
 +'<label>سبب الرفض</label><textarea id="rjr" rows="3" placeholder="اكتب السبب"></textarea>'
 +'<div class="err" id="rjerr"></div>'
 +'<div class="btns"><button class="b1" data-act="rejectsave" data-id="'+esc(id)+'" data-src="'+src+'">رفض الطلب</button></div>'
 +'<button class="backlink" data-act="closesheet">إلغاء</button>');
}

/* ---------- messages ---------- */
function messagesView(){
 const rows=db.msgs.map(function(m){
  return '<div class="mrow '+(m.read?'':'unread')+'"><div style="flex:1;min-width:0"><div class="mt">'+esc(m.from)+'</div><div class="mb">'+esc(m.body)+'</div><div class="ma">'+esc(m.at)+'</div></div>'
  +'<button class="msgdel" data-act="msgdel" data-id="'+esc(m.id)+'">🗑</button></div>';
 }).join('');
 return '<div class="app sup">'
 +'<div class="hd"><div><div class="hi">'+esc(SUP.role)+'</div><div class="nm">الرسائل</div></div>'+topbar()+'</div>'
 +'<div class="card">'+(rows||'<div class="empty">ما فيه رسائل</div>')+'</div>'
 +(unread()?'<div class="btns"><button class="b2" data-act="msgread">تحديد الكل كمقروء</button></div>':'')
 +'<div class="btns"><button class="b2" data-go="#/home">رجوع للرئيسية</button></div>'
 +dock('home')+drawer()+sheetHost()+'</div>';
}

/* ---------- reports ---------- */
function reportsView(){
 const es=allEntries(),byMk={},byEmp={},bySt={now:0,b30:0,b60:0,b90:0,ok:0};
 es.forEach(function(e){byMk[e.marketId]=(byMk[e.marketId]||0)+1;byEmp[e.emp]=(byEmp[e.emp]||0)+1;bySt[statusOf(e.expiry).k]++});
 const mkMax=Math.max(1,Math.max.apply(null,Object.keys(byMk).map(function(k){return byMk[k]}).concat([1])));
 const mkRows=Object.keys(byMk).sort(function(a,b){return byMk[b]-byMk[a]}).map(function(id){
  return '<div class="erow"><div style="min-width:0;flex:1"><div class="t">'+esc(marketOf(id).name)+'</div><div class="bar"><i style="width:'+Math.round(byMk[id]/mkMax*100)+'%"></i></div></div><span class="pill">'+ar(byMk[id])+'</span></div>';
 }).join('');
 const days=[];for(let i=6;i>=0;i--)days.push(shift(-i));
 const dmax=Math.max(1,Math.max.apply(null,days.map(function(d){return es.filter(function(e){return e.day===d}).length}).concat([1])));
 const dayRows=days.map(function(d){
  const c=es.filter(function(e){return e.day===d}).length;
  return '<div class="dayrow"><b>'+ar(c)+'</b><div class="bar"><i style="width:'+Math.round(c/dmax*100)+'%"></i></div><span>'+esc(fmtDate(d).slice(0,5))+'</span></div>';
 }).join('');
 const empRows=PROMOTERS.map(function(p){
  return '<div class="erow"><div class="t">'+esc(p.name)+'</div><span class="pill">'+ar(byEmp[p.emp]||0)+' إدخال</span></div>';
 }).join('');
 return '<div class="app sup">'
 +'<div class="hd"><div><div class="hi">'+esc(SUP.role)+'</div><div class="nm">التقارير</div></div>'+topbar()+'</div>'
 +'<div class="kpis">'+kpi('r',bySt.now+bySt.b30,'حرج ≤ ٣٠')+kpi('a',bySt.b60,'٣١–٦٠')+kpi('',bySt.b90,'٦١–٩٠')+kpi('',bySt.ok,'سليم')+'</div>'
 +'<div class="sect"><h2>آخر ٧ أيام</h2><span class="pill">'+ar(es.length)+' إدخال</span></div>'
 +'<div class="card">'+dayRows+'</div>'
 +'<div class="sect"><h2>الإدخالات حسب السوق</h2></div>'
 +'<div class="card">'+mkRows+'</div>'
 +'<div class="sect"><h2>حسب المروج</h2></div>'
 +'<div class="card">'+empRows+'</div>'
 +'<div class="btns noprint"><button class="b2" data-act="csv">تصدير Excel</button><button class="b2" data-act="print">تصدير PDF</button></div>'
 +'<div class="verline">'+VER+'</div>'
 +dock('home')+drawer()+sheetHost()+'</div>';
}

/* ---------- goals ---------- */
function goalsView(){
 const rows=PROMOTERS.map(function(p){
  const c=todayCount(p.emp),g=db.goals[p.emp]||12;
  const pct=Math.min(100,Math.round(c/Math.max(1,g)*100));
  return '<div class="card"><div class="prow" style="border:0;padding:0"><div style="flex:1;min-width:0"><div class="nm2">'+esc(p.name)+'</div>'
  +'<div class="bar" style="margin-top:6px"><i style="width:'+pct+'%"></i></div></div>'
  +'<span class="pill '+(pct>=100?'g':'a')+'">'+ar(c)+' / '+ar(g)+'</span></div>'
  +'<label>هدف اليوم</label><input id="g_'+p.emp+'" inputmode="numeric" value="'+g+'"></div>';
 }).join('');
 return '<div class="app sup">'
 +'<div class="hd"><div><div class="hi">'+esc(SUP.role)+'</div><div class="nm">الأهداف</div></div>'+topbar()+'</div>'
 +'<div class="hint" style="margin-bottom:10px">هدف اليوم لكل مروج — يظهر له في «أهدافي».</div>'
 +rows
 +'<div class="btns"><button class="b1" data-act="savegoal">حفظ الأهداف</button></div>'
 +dock('home')+drawer()+sheetHost()+'</div>';
}

/* ---------- heroes ---------- */
function heroesView(){
 const es=allEntries(),cnt={};
 es.forEach(function(e){cnt[e.emp]=(cnt[e.emp]||0)+1});
 const top=PROMOTERS.slice().sort(function(a,b){return (cnt[b.emp]||0)-(cnt[a.emp]||0)});
 const rows=top.map(function(p,i){
  return '<div class="erow"><div><div class="t">'+ar(i+1)+'. '+esc(p.name)+'</div><div class="s">'+esc(p.markets.map(function(id){return marketOf(id).name}).join(' · '))+'</div></div><span class="pill '+(i===0?'g':'')+'">'+ar(cnt[p.emp]||0)+' إدخال</span></div>';
 }).join('');
 return '<div class="app sup">'
 +'<div class="hd"><div><div class="hi">'+esc(SUP.role)+'</div><div class="nm">أبطال الفريق</div></div>'+topbar()+'</div>'
 +'<div class="card">'+rows+'</div>'
 +'<div class="hint">ترتيب فريقي بالإدخالات. شهادات الأبطال تصدرها الإدارة، وترتيب المشرفين ما يظهر داخل التطبيق.</div>'
 +dock('home')+drawer()+sheetHost()+'</div>';
}

/* ---------- special request ---------- */
function specialView(){
 let body='';
 if(sp.step===1){
  body='<div class="card"><label>المدينة</label><select id="spcity">'+['جدة','مكة','المدينة','الطائف','ينبع'].map(function(c){return '<option'+(sp.city===c?' selected':'')+'>'+c+'</option>'}).join('')+'</select>'
  +'<label>التاريخ</label><input id="spdate" type="date" value="'+esc(sp.date)+'"></div>'
  +'<div class="btns"><button class="b1" data-act="spnext">التالي: الأسواق والمروجون</button></div>';
 }else if(sp.step===2){
  const mks=MARKETS.filter(function(m){return m.city===sp.city});
  body='<div class="card"><div class="sect" style="margin-top:0"><h2>الأسواق</h2><span class="pill">'+ar(sp.markets.length)+'</span></div>'
  +'<div class="chips" style="flex-wrap:wrap">'+mks.map(function(m){return '<button class="chip'+(sp.markets.indexOf(m.id)>=0?' on':'')+'" data-act="spmk" data-id="'+m.id+'">'+esc(m.name)+'</button>'}).join('')+'</div>'
  +'<div class="sect"><h2>المروجون</h2><span class="pill">'+ar(sp.emps.length)+'</span></div>'
  +'<div class="chips" style="flex-wrap:wrap">'+PROMOTERS.filter(function(p){return p.active}).map(function(p){return '<button class="chip'+(sp.emps.indexOf(p.emp)>=0?' on':'')+'" data-act="spemp" data-emp="'+p.emp+'">'+esc(p.name)+'</button>'}).join('')+'</div></div>'
  +'<div class="btns"><button class="b1" data-act="spnext">التالي: المراجعة</button></div><button class="backlink" data-act="spback">رجوع</button>';
 }else{
  body='<div class="card"><div class="erow"><div class="t">المدينة</div><span class="pill">'+esc(sp.city)+'</span></div>'
  +'<div class="erow"><div class="t">التاريخ</div><span class="pill">'+esc(fmtDate(sp.date))+'</span></div>'
  +'<div class="erow"><div class="t">الأسواق</div><span class="pill">'+ar(sp.markets.length)+'</span></div>'
  +'<div class="erow"><div class="t">المروجون</div><span class="pill">'+ar(sp.emps.length)+'</span></div></div>'
  +'<div class="card"><div class="s">الأسواق: '+esc(sp.markets.map(function(id){return marketOf(id).name}).join(' · '))+'</div>'
  +'<div class="s" style="margin-top:6px">المروجون: '+esc(sp.emps.map(promoterName).join(' · '))+'</div></div>'
  +'<div class="btns"><button class="b1" data-act="spsend">إرسال للإدارة</button></div><button class="backlink" data-act="spback">رجوع</button>';
 }
 const sent=db.special.slice(0,5).map(function(s){
  return '<div class="erow"><div><div class="t">'+esc(s.city)+' · '+esc(fmtDate(s.date))+'</div><div class="s">'+ar(s.markets.length)+' سوق · '+ar(s.emps.length)+' مروج</div></div><span class="pill a">'+esc(s.status)+'</span></div>';
 }).join('');
 return '<div class="app sup">'
 +'<div class="hd"><div><div class="hi">الخطوة '+ar(sp.step)+' من ٣</div><div class="nm">طلب خاص للإدارة</div></div>'+topbar()+'</div>'
 +body
 +'<div class="sect"><h2>المرسل</h2></div><div class="card">'+(sent||'<div class="empty">ما فيه طلبات مرسلة</div>')+'</div>'
 +dock('home')+drawer()+sheetHost()+'</div>';
}

/* ---------- filter sheet ---------- */
function sel(id,label,opts,val){
 return '<div><label>'+label+'</label><select id="'+id+'"><option value="">الكل</option>'
 +opts.map(function(o){return '<option value="'+esc(o.v)+'"'+(val===o.v?' selected':'')+'>'+esc(o.t)+'</option>'}).join('')+'</select></div>';
}
function uniq(a){const o=[];a.forEach(function(x){if(o.indexOf(x)<0)o.push(x)});return o}
function filterSheet(){
 const cities=uniq(MARKETS.map(function(m){return m.city})).map(function(c){return {v:c,t:c}});
 const chs=uniq(MARKETS.map(function(m){return m.ch})).map(function(c){return {v:c,t:c}});
 const custs=uniq(MARKETS.map(function(m){return m.cust})).map(function(c){return {v:c,t:c}});
 const mks=MARKETS.map(function(m){return {v:m.id,t:m.name}});
 const emps=PROMOTERS.map(function(p){return {v:p.emp,t:p.name}});
 const cats=uniq(ITEMS.map(function(i){return i.cat})).map(function(c){return {v:c,t:c}});
 const pers=[{v:'today',t:'اليوم'},{v:'7',t:'آخر ٧ أيام'},{v:'30',t:'آخر ٣٠ يوم'}];
 const sts=[{v:'now',t:'منتهي'},{v:'b30',t:'٠–٣٠ يوم'},{v:'b60',t:'٣١–٦٠ يوم'},{v:'b90',t:'٦١–٩٠ يوم'},{v:'ok',t:'سليم'}];
 openSheet('<h3>تصفية الإدخالات</h3><div class="fgrid">'
 +sel('fcity','المدينة',cities,flt.city)+sel('fch','القناة',chs,flt.ch)
 +sel('fcust','العميل',custs,flt.cust)+sel('fmarket','السوق',mks,flt.market)
 +sel('femp','المروج',emps,flt.emp)+sel('fcat','الفئة',cats,flt.cat)
 +sel('fperiod','الفترة',pers,flt.period)+sel('fstatus','الحالة',sts,flt.status)
 +'</div><div class="btns"><button class="b1" data-act="fapply">تطبيق</button></div>'
 +'<button class="backlink" data-act="fclear">مسح كل الفلاتر</button>');
}
function applyFilters(){
 ['city','ch','cust','market','emp','cat','period','status'].forEach(function(k){
  const el=$('#f'+k);if(el)flt[k]=el.value;
 });
 closeSheet();toast('تمت التصفية');
}

/* ---------- exports ---------- */
function exportCsv(){
 const rows=[['التاريخ','الصنف','SKU','السوق','المدينة','القناة','المروج','الكمية','الانتهاء','الأيام','الحالة']];
 filtered().forEach(function(e){
  const it=itemOf(e.itemId),mk=marketOf(e.marketId),st=statusOf(e.expiry);
  rows.push([e.day,it.name,it.sku||'',mk.name,mk.city,mk.ch,promoterName(e.emp),qtyText(e.q),e.expiry,daysLeft(e.expiry),st.t]);
 });
 const csv='\ufeff'+rows.map(function(r){return r.map(function(v){return '"'+String(v==null?'':v).replace(/"/g,'""')+'"'}).join(',')}).join('\r\n');
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
 a.download='taza-entries-'+riyadhToday()+'.csv';
 document.body.appendChild(a);a.click();a.remove();
 toast('تم تصدير Excel (CSV)');
}

/* ---------- actions ---------- */
function doLogin(){
 const em=(($('#em')||{}).value||'').trim(),pw=(($('#pw')||{}).value||'');
 const er=$('#lerr');
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){if(er)er.textContent='اكتب بريد إلكتروني صحيح';return}
 if(pw.length<1){if(er)er.textContent='اكتب كلمة المرور';return}
 db.session=em;persist();ui.drawer=false;ui.sheet='';location.hash='#/home';render();toast('أهلاً '+SUP.name);
}
function remindSheet(emp){
 const p=promoterOf(emp);
 openSheet('<h3>تذكير '+esc(p.name)+'</h3><div class="note">يوصل للمروج في الرسائل: «ما فيه إدخالات اليوم — لا تنسى رفع إدخالات السوق».</div>'
 +'<div class="btns"><button class="b1" data-act="remindyes" data-emp="'+esc(emp)+'">إرسال التذكير</button></div>'
 +'<button class="backlink" data-act="closesheet">إلغاء</button>');
}
function sendRemind(emp){
 const p=ensureP();
 p.msgs.unshift({id:'m'+Date.now(),from:'المشرف',body:'ما فيه إدخالات اليوم — لا تنسى رفع إدخالات السوق.',at:'اليوم',read:false});
 p.msgsRead=false;saveP(p);
 logIt('remind','تذكير: '+promoterName(emp));
 persist();closeSheet();toast('أُرسل التذكير');
}
function saveReason(el){
 const kind=el.getAttribute('data-kind'),ref=el.getAttribute('data-ref'),name=el.getAttribute('data-name');
 const reason=(($('#rsn')||{}).value||'أخرى'),note=(($('#rnote')||{}).value||'').trim();
 const f={id:'f'+Date.now(),kind:kind,ref:ref,name:name,day:riyadhToday(),reason:reason+(note?' — '+note:''),state:'مسجل',at:Date.now()};
 if(reason==='إجازة'){f.from=(($('#lfrom')||{}).value||'');f.to=(($('#lto')||{}).value||'');f.cover=(($('#lcover')||{}).value||'')}
 db.followups.unshift(f);logIt('follow','سبب: '+name+' — '+reason);persist();closeSheet();toast('انحفظ السبب');
}
function startCase(id){
 const f=db.followups.find(function(x){return x.id===id});if(!f)return;
 f.state='بدأ العمل';persist();render();toast('بدأ العمل');
}
function closeCase(id){
 const box=$('#stock');
 if(!box||!box.checked){toast('ما ينغلق إلا بعد جرد السوق كامل');return}
 const f=db.followups.find(function(x){return x.id===id});if(!f)return;
 f.state='مغلق';f.closedAt=Date.now();persist();closeSheet();toast('انغلقت الحالة');
}
function resetSheet(emp){
 const p=promoterOf(emp);
 openSheet('<h3>إعادة تعيين الرمز</h3><div class="note">'+esc(p.name)+' — ينشئ رمز جديد ويوقف القديم.</div>'
 +'<div class="btns"><button class="b1" data-act="resetcodeyes" data-emp="'+esc(emp)+'">تعيين رمز جديد</button></div>'
 +'<button class="backlink" data-act="closesheet">إلغاء</button>');
}
function doReset(emp){
 const p=PROMOTERS.find(function(x){return x.emp===emp});if(!p)return;
 p.code=String(Math.floor(1000+Math.random()*9000));persist();
 openSheet('<h3>الرمز الجديد</h3><div class="note">'+esc(p.name)+'</div>'
 +'<div style="text-align:center;font-size:34px;font-weight:800;letter-spacing:6px;color:var(--navy);margin:6px 0 10px">'+ar(p.code)+'</div>'
 +'<div class="hint">يظهر مرة واحدة — وصّله للمروج. الدخول التجريبي ما يتحقق من الرمز.</div>'
 +'<div class="btns"><button class="b2" data-act="closesheet">تم</button></div>');
}
function toggleProm(emp){
 const p=PROMOTERS.find(function(x){return x.emp===emp});if(!p)return;
 p.active=!p.active;persist();render();toast(p.active?'تم التفعيل':'تم الإيقاف');
}
function addPromSave(){
 const name=(($('#pn')||{}).value||'').trim(),emp=(($('#pe')||{}).value||'').replace(/\D/g,'');
 const mks=Array.prototype.slice.call(document.querySelectorAll('#pmk .chip.on')).map(function(b){return b.getAttribute('data-pmk')});
 const er=$('#perr');
 function fail(m){if(er)er.textContent=m;toast(m)}
 if(name.length<3)return fail('اكتب اسم المروج');
 if(!/^\d{4,6}$/.test(emp))return fail('رقم الموظف من ٤ إلى ٦ أرقام');
 if(PROMOTERS.some(function(p){return p.emp===emp}))return fail('رقم الموظف مستخدم');
 if(!mks.length)return fail('اختر سوق واحد على الأقل');
 PROMOTERS.push({emp:emp,name:name,markets:mks,active:true,code:String(Math.floor(1000+Math.random()*9000)),lastLogin:'لم يدخل بعد',lastUse:'—'});
 db.goals[emp]=12;logIt('promoter','إضافة مروج: '+name);persist();closeSheet();toast('أُضيف المروج');
}
function approveReq(id,src){
 const r=reqItems().find(function(x){return x.id===id});if(!r)return;
 const p=ensureP();
 if(src==='p'){const i=p.requests.findIndex(function(x){return x.id===id});if(i>=0)p.requests[i].status='معتمد'}
 else{const i=db.itemReqs.findIndex(function(x){return x.id===id});if(i>=0)db.itemReqs[i].status='معتمد'}
 p.items=p.items||[];
 p.items.push({id:'ni'+Date.now(),sku:'جديد',bar:r.barcode,name:r.name,cat:'جديد',cs:Number(r.pcs)||1,ou:Number(r.pcs)||1,pc:1});
 p.msgs.unshift({id:'m'+Date.now(),from:'المشرف',body:'تم اعتماد الصنف '+r.name+' — صار متاح في البحث والمسح.',at:'اليوم',read:false});
 p.msgsRead=false;saveP(p);
 logIt('item','اعتماد صنف: '+r.name);persist();render();toast('اعتُمد الصنف وأُرسل للمروج');
}
function doReject(el){
 const id=el.getAttribute('data-id'),src=el.getAttribute('data-src');
 const reason=(($('#rjr')||{}).value||'').trim();
 if(reason.length<3){const e=$('#rjerr');if(e)e.textContent='سبب الرفض إلزامي';toast('اكتب سبب الرفض');return}
 const r=reqItems().find(function(x){return x.id===id});if(!r)return;
 const p=ensureP();
 if(src==='p'){const i=p.requests.findIndex(function(x){return x.id===id});if(i>=0){p.requests[i].status='مرفوض';p.requests[i].reason=reason}}
 else{const i=db.itemReqs.findIndex(function(x){return x.id===id});if(i>=0){db.itemReqs[i].status='مرفوض';db.itemReqs[i].reason=reason}}
 p.msgs.unshift({id:'m'+Date.now(),from:'المشرف',body:'تم رفض الصنف '+r.name+' — السبب: '+reason+'. أعد إدخاله بالشكل الصحيح.',at:'اليوم',read:false});
 p.msgsRead=false;saveP(p);
 logIt('item','رفض صنف: '+r.name+' — '+reason);persist();closeSheet();toast('انرفض الطلب');
}
function approveMarket(id){
 const m=db.marketReqs.find(function(x){return x.id===id});if(!m)return;
 m.status='معتمد';
 const p=PROMOTERS.find(function(x){return x.emp===m.emp});
 if(p&&m.marketId&&p.markets.indexOf(m.marketId)<0)p.markets.push(m.marketId);
 const pd=ensureP();
 pd.msgs.unshift({id:'m'+Date.now(),from:'المشرف',body:'تم اعتماد طلب السوق: '+m.name+'.',at:'اليوم',read:false});
 pd.msgsRead=false;saveP(pd);
 logIt('market','اعتماد سوق: '+m.name);persist();render();toast('اعتُمد السوق');
}
function marketRejectSheet(id){
 openSheet('<h3>سبب رفض السوق</h3><div class="hint">السبب إلزامي.</div>'
 +'<label>سبب الرفض</label><textarea id="mrjr" rows="3" placeholder="اكتب السبب"></textarea>'
 +'<div class="err" id="mrerr"></div>'
 +'<div class="btns"><button class="b1" data-act="mrejectsave" data-id="'+esc(id)+'">رفض</button></div>'
 +'<button class="backlink" data-act="closesheet">إلغاء</button>');
}
function doMarketReject(id){
 const reason=(($('#mrjr')||{}).value||'').trim();
 if(reason.length<3){const e=$('#mrerr');if(e)e.textContent='سبب الرفض إلزامي';toast('اكتب السبب');return}
 const m=db.marketReqs.find(function(x){return x.id===id});if(!m)return;
 m.status='مرفوض';m.reason=reason;
 const p=ensureP();
 p.msgs.unshift({id:'m'+Date.now(),from:'المشرف',body:'تم رفض طلب السوق '+m.name+' — السبب: '+reason+'.',at:'اليوم',read:false});
 p.msgsRead=false;saveP(p);
 logIt('market','رفض سوق: '+m.name+' — '+reason);persist();closeSheet();toast('انرفض الطلب');
}
function delMsg(id){
 const i=db.msgs.findIndex(function(m){return m.id===id});
 if(i<0)return;
 openSheet('<h3>حذف الرسالة</h3><div class="note">'+esc(db.msgs[i].body)+'</div>'
 +'<div class="btns"><button class="b1" data-act="msgdelyes" data-id="'+esc(id)+'">حذف</button></div>'
 +'<button class="backlink" data-act="closesheet">إلغاء</button>');
}
function saveGoals(){
 PROMOTERS.forEach(function(p){
  const el=$('#g_'+p.emp);if(!el)return;
  const v=Number(el.value);if(v>=1&&v<=200)db.goals[p.emp]=v;
 });
 persist();toast('انحفظت الأهداف');
}
function spNext(){
 if(sp.step===1){sp.city=(($('#spcity')||{}).value||'جدة');sp.date=(($('#spdate')||{}).value||riyadhToday());sp.step=2;sp.markets=[];sp.emps=[]}
 else if(sp.step===2){
  if(!sp.markets.length||!sp.emps.length){toast('اختر سوق ومروج على الأقل');return}
  sp.step=3;
 }
 render();
}
function spSend(){
 db.special.unshift({id:'sp'+Date.now(),city:sp.city,date:sp.date,markets:sp.markets.slice(),emps:sp.emps.slice(),at:Date.now(),status:'بانتظار موافقة الإدارة'});
 logIt('special','طلب خاص: '+sp.city+' · '+fmtDate(sp.date));
 sp={step:1,city:'جدة',date:riyadhToday(),markets:[],emps:[]};
 persist();render();toast('أُرسل للإدارة');
}

/* ---------- router ---------- */
const VIEWS={home:homeView,entries:entriesView,follow:followView,promoters:promotersView,requests:requestsView,messages:messagesView,reports:reportsView,goals:goalsView,heroes:heroesView,special:specialView};
function render(){
 document.documentElement.setAttribute('data-theme',db.theme);
 if(!db.session){app.innerHTML=loginView();return}
 const r=(location.hash||'#/home').replace(/^#\//,'').split('?')[0]||'home';
 app.innerHTML=(VIEWS[r]||homeView)();
}
function act(name,el){
 switch(name){
  case 'drawer':ui.drawer=true;render();break;
  case 'closedrawer':ui.drawer=false;render();break;
  case 'theme':db.theme=db.theme==='dark'?'light':'dark';persist();render();break;
  case 'logout':db.session=null;persist();ui.drawer=false;ui.sheet='';render();break;
  case 'closesheet':closeSheet();break;
  case 'login':doLogin();break;
  case 'filters':filterSheet();break;
  case 'fapply':applyFilters();break;
  case 'fclear':flt={q:'',city:'',ch:'',cust:'',market:'',emp:'',cat:'',period:'',status:''};closeSheet();break;
  case 'fdel':flt[el.getAttribute('data-k')]='';render();break;
  case 'csv':exportCsv();break;
  case 'print':window.print();break;
  case 'remind':remindSheet(el.getAttribute('data-emp'));break;
  case 'remindyes':sendRemind(el.getAttribute('data-emp'));break;
  case 'reason':reasonSheet(el.getAttribute('data-kind'),el.getAttribute('data-ref'),el.getAttribute('data-name'));break;
  case 'reasonsave':saveReason(el);break;
  case 'start':startCase(el.getAttribute('data-id'));break;
  case 'close':closeSheetFor(el.getAttribute('data-id'));break;
  case 'closeyes':closeCase(el.getAttribute('data-id'));break;
  case 'resetcode':resetSheet(el.getAttribute('data-emp'));break;
  case 'resetcodeyes':doReset(el.getAttribute('data-emp'));break;
  case 'toggle':toggleProm(el.getAttribute('data-emp'));break;
  case 'addprom':addPromSheet();break;
  case 'pmk':el.classList.toggle('on');break;
  case 'addpromsave':addPromSave();break;
  case 'reqtab':reqTab=el.getAttribute('data-tab');render();break;
  case 'approve':approveReq(el.getAttribute('data-id'),el.getAttribute('data-src'));break;
  case 'reject':rejectSheet(el.getAttribute('data-id'),el.getAttribute('data-src'));break;
  case 'rj':$('#rjr').value=el.getAttribute('data-rj');break;
  case 'rejectsave':doReject(el);break;
  case 'mapprove':approveMarket(el.getAttribute('data-id'));break;
  case 'mreject':marketRejectSheet(el.getAttribute('data-id'));break;
  case 'mrejectsave':doMarketReject(el.getAttribute('data-id'));break;
  case 'msgread':db.msgs.forEach(function(m){m.read=true});persist();render();break;
  case 'msgdel':delMsg(el.getAttribute('data-id'));break;
  case 'msgdelyes':db.msgs=db.msgs.filter(function(m){return m.id!==el.getAttribute('data-id')});persist();closeSheet();toast('انحذفت');break;
  case 'savegoal':saveGoals();break;
  case 'spnext':spNext();break;
  case 'spback':sp.step=Math.max(1,sp.step-1);render();break;
  case 'spsend':spSend();break;
  case 'spmk':{const id=el.getAttribute('data-id'),i=sp.markets.indexOf(id);if(i>=0)sp.markets.splice(i,1);else sp.markets.push(id);render();break}
  case 'spemp':{const e2=el.getAttribute('data-emp'),i=sp.emps.indexOf(e2);if(i>=0)sp.emps.splice(i,1);else sp.emps.push(e2);render();break}
 }
}
document.addEventListener('click',function(ev){
 const g=ev.target.closest('[data-go]');
 if(g){const to=g.getAttribute('data-go');ui.sheet='';ui.drawer=false;if(to.charAt(0)==='/'){location.href=to}else{if(location.hash===to){render()}else{location.hash=to}}return}
 const el=ev.target.closest('[data-act]');
 if(el){act(el.getAttribute('data-act'),el)}
});
document.addEventListener('change',function(ev){
 if(ev.target.id==='rsn'){const l=$('#leave');if(l)l.classList.toggle('hide',ev.target.value!=='إجازة')}
});
document.addEventListener('input',function(ev){
 if(ev.target.id==='q'){
  flt.q=ev.target.value;
  const pos=ev.target.selectionStart;
  render();
  const q=$('#q');if(q){q.focus();try{q.setSelectionRange(pos,pos)}catch(e){}}
 }
});
window.addEventListener('hashchange',function(){ui.sheet='';ui.drawer=false;render()});
render();
})();
