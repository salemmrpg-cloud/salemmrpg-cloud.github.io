(function(){
'use strict';
const KEY='taza.v1', VER='v1.7 · 29 Dec';
const USERS=[{emp:'1001',name:'سليم الحربي',role:'promoter',markets:['m1','m2','m3'],goal:12}];
const MARKETS=[{id:'m1',name:'بنده الرحاب',city:'جدة'},{id:'m2',name:'كارفور السلامة',city:'جدة'},{id:'m3',name:'الدانوب الحمراء',city:'جدة'}];
const ITEMS=[
 {id:'i1',sku:'12409789',bar:'6281007031257',name:'ماجي مكس شاورما 10×40',cs:10,ou:40,pc:40},
 {id:'i2',sku:'12409790',bar:'6281007031264',name:'ماجي مرقة دجاج 12×24',cs:12,ou:24,pc:24},
 {id:'i3',sku:'6220716',bar:'6281007031271',name:'نسكافيه جولد 6×12',cs:6,ou:12,pc:12},
 {id:'i4',sku:'6223516',bar:'6281007031288',name:'نسكافيه كلاسيك 6×12',cs:6,ou:12,pc:12},
 {id:'i5',sku:'6221016',bar:'6281007031295',name:'كيت كات 24×9',cs:24,ou:9,pc:9},
 {id:'i6',sku:'12409801',bar:'6281007031301',name:'نيدو 12×900جم',cs:12,ou:12,pc:1},
 {id:'i7',sku:'12409802',bar:'6281007031318',name:'سيريلاك قمح 12×250جم',cs:12,ou:12,pc:1},
 {id:'i8',sku:'12409803',bar:'6281007031325',name:'مياه نستله 4×6',cs:4,ou:6,pc:6}
];
const MSGS=[{from:'المشرف',body:'تذكير: رفع إدخالات سوق ٢ قبل نهاية الدوام.',at:'اليوم ١٤:٢٠'},{from:'الإدارة',body:'تحديث أسعار نسكافيه يبدأ الأحد.',at:'أمس ١٨:٠٥'}];
function seed(){return {entries:[],session:null,requests:[],msgs:MSGS.slice(),msgsRead:false,theme:'light',marketId:'m1',visit:null,withdrawals:[]}}
let db;try{db=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){db=null}
if(!db||!db.entries){db=seed();persist()}
if(!db.theme)db.theme='light';
if(!db.marketId)db.marketId='m1';
if(db.visit===undefined)db.visit=null;
if(!db.msgs)db.msgs=MSGS.slice();
if(db.msgsRead===undefined)db.msgsRead=false;
if(!db.withdrawals)db.withdrawals=[];
if(!db.items)db.items=[];
db.items.forEach(function(x){if(!ITEMS.some(function(i){return i.id===x.id}))ITEMS.push(x)});
function persist(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){toast('مساحة الجهاز امتلأت — احذف صور قديمة')}}
document.documentElement.setAttribute('data-theme',db.theme);
const $=s=>document.querySelector(s), app=$('#app');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const user=()=>db.session?USERS.find(u=>u.emp===db.session):null;
const ar=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const curMarket=()=>MARKETS.find(m=>m.id===db.marketId)||MARKETS[0];
function greet(){const h=Number(new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hour12:false,timeZone:'Asia/Riyadh'}).format(new Date()));return h<12?'صباح الخير':h<17?'طاب يومك':'مساء الخير'}
function riyadhToday(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
function daysLeft(d){const a=new Date(d+'T00:00:00+03:00'),b=new Date(riyadhToday()+'T00:00:00+03:00');return Math.round((a-b)/86400000)}
function statusOf(d){const n=daysLeft(d);if(n<0)return{t:'منتهي',c:'r'};if(n<=30)return{t:'٠–٣٠ يوم',c:'r'};if(n<=60)return{t:'٣١–٦٠ يوم',c:'a'};if(n<=90)return{t:'٦١–٩٠ يوم',c:'g'};return{t:'سليم',c:'g'}}
function dateCheck(d,m,y){
 if(d===''||m===''||y==='')return{ok:false,msg:'أكمل اليوم والشهر والسنة',empty:true};
 const dn=Number(d),mn=Number(m),yn=Number(y);
 if(!/^\d{1,2}$/.test(String(d))||!(dn>=1&&dn<=31))return{ok:false,msg:'اليوم لازم بين ١ و٣١'};
 if(!/^\d{1,2}$/.test(String(m))||!(mn>=1&&mn<=12))return{ok:false,msg:'الشهر لازم بين ١ و١٢'};
 if(!/^\d{4}$/.test(String(y))||!(yn>=2020&&yn<=2029))return{ok:false,msg:'السنة لازم ٤ أرقام بين ٢٠٢٠ و٢٠٢٩'};
 const dt=new Date(yn,mn-1,dn);
 if(dt.getFullYear()!==yn||dt.getMonth()!==mn-1||dt.getDate()!==dn)return{ok:false,msg:'هذا التاريخ غير موجود (مثل ٣١ فبراير)'};
 return{ok:true,msg:''};
}
function bucketOf(d){const n=daysLeft(d);if(n<0)return'now';if(n<=30)return'b30';if(n<=60)return'b60';if(n<=90)return'b90';return'ok'}
const BUCKETS={now:{t:'اسحب الحين',c:'t-now'},b30:{t:'خلال ٣٠ يوم',c:'t-30'},b60:{t:'٣١–٦٠ يوم',c:'t-60'},b90:{t:'٦١–٩٠ يوم',c:'t-90'}};
function fmtDate(d){if(!d)return'';const p=d.split('-');return p[2]+'/'+p[1]+'/'+p[0]}
const item=id=>ITEMS.find(i=>i.id===id)||{name:'—',sku:''};
const myEntries=()=>db.entries.slice().sort((a,b)=>b.at-a.at);
const todayEntries=()=>myEntries().filter(e=>e.day===riyadhToday());
function toast(t){const el=$('#toast span');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove('on'),2200)}
let draft={itemId:null,q:{cs:0,ou:0,pc:0},day:'',month:'',year:'',place:'رف',notes:'',batch:'',photos:[],unknown:''};
let ui={drawer:false,sheet:false,cam:null,mfr:null,stream:null,rankPreview:false};
let ni={barcode:'',name:'',unit:'كرتون'};

function msgBtn(){return '<button class="tb" data-go="#/messages">💬'+(db.msgsRead?'':'<i class="dot"></i>')+'</button>'}
function topbar(extra){
 return '<div class="topbar">'+(extra||'')+'<button class="tb" data-act="drawer">☰</button></div>';
}
function dock(a){
 return '<div class="dock"><div class="dock-in">'
 +'<button data-go="#/home" class="'+(a==='home'?'on':'')+'">الرئيسية</button>'
 +'<button data-go="#/entry" class="'+(a==='entry'?'on':'')+'">إدخال</button>'
 +'<button data-go="#/entries" class="'+(a==='entries'?'on':'')+'">إدخالاتي</button>'
 +'</div></div>';
}
function drawer(){
 return '<div class="scrim '+(ui.drawer?'on':'')+'" data-act="closedrawer"></div>'
 +'<div class="drawer '+(ui.drawer?'on':'')+'">'
 +'<h3>'+esc(user()?user().name:'TaZa')+'</h3><div class="ver">TaZa · '+VER+'</div>'
 +'<div class="dr" data-go="#/markets"><div class="lead"><span class="em">🏬</span>أسواقي والزيارات</div><span class="pill">فتح</span></div>'
 +'<div class="dr" data-go="#/items"><div class="lead"><span class="em">📦</span>أصناف السوق</div><span class="pill">فتح</span></div>'
 +'<div class="dr" data-act="theme"><div class="lead"><span class="em">🌙</span>الوضع الليلي</div><span class="sw '+(db.theme==='dark'?'on':'')+'"></span></div>'
 +'<div class="dr" data-act="update"><div class="lead"><span class="em">⟳</span>تحديث التطبيق</div><span class="pill">'+VER.split(' · ')[0]+'</span></div>'
 +'<div class="dr" data-go="#/request"><div class="lead"><span class="em">➕</span>طلب صنف جديد</div><span class="pill">فتح</span></div>'
 +'<div class="dr" data-go="#/targets"><div class="lead"><span class="em">🎯</span>أهدافي</div><span class="pill">فتح</span></div>'
 +'<div class="dr" data-go="#/heroes"><div class="lead"><span class="em">🏆</span>الأبطال</div><span class="pill">فتح</span></div>'
 +'<div class="dr danger" data-act="logout"><div class="lead"><span class="em">⏻</span>تسجيل الخروج</div><span class="pill r">خروج</span></div>'
 +'</div>';
}
function marketSheet(){
 if(!ui.sheet)return '';
 const rows=MARKETS.map(m=>'<div class="pick" data-market="'+m.id+'"><div><div>'+esc(m.name)+'</div><div class="s" style="font-size:11.5px;color:var(--mut)">'+esc(m.city)+'</div></div>'+(m.id===db.marketId?'<span class="pill g">الحالي</span>':'<span class="pill">اختيار</span>')+'</div>').join('');
 return '<div class="scrim on" data-act="closesheet"></div><div class="sheet on"><h3>اختيار السوق</h3>'+rows+'</div>';
}

function loginView(msg){
 return '<div class="login"><div class="box"><div class="logo">TZ</div><h1>TaZa</h1><p class="sub">نسخة تجريبية — بيانات على الجهاز فقط</p>'
 +'<div class="card"><label>رقم الموظف أو البريد</label><input id="emp" inputmode="numeric" placeholder="1001" autocomplete="username">'
 +'<label>كلمة المرور</label><input id="pw" type="password" placeholder="••••••" autocomplete="current-password">'
 +'<div class="err" id="lerr">'+esc(msg||'')+'</div><div class="btns"><button class="b1" data-act="login">دخول</button></div>'
 +'<p class="sub" style="margin:12px 0 0">تجريبي: 1001 وأي كلمة مرور</p></div>'
 +'<p class="sub" style="text-align:center;margin-top:14px">'+VER+'</p></div></div>';
}
const TILE_SUB={now:'منتهي أو خطر',b30:'تحتاج متابعة',b60:'',b90:''};
function homeView(){
 const last=myEntries().slice(0,4),total=myEntries().length;
 const cnt={now:0,b30:0,b60:0,b90:0};
 myEntries().forEach(e=>{const k=bucketOf(e.expiry);if(cnt[k]!==undefined)cnt[k]++});
 const tile=k=>'<div class="xtile '+BUCKETS[k].c+'" data-go="#/bucket/'+k+'"><b>'+ar(cnt[k])+'</b><div class="lbl">'+BUCKETS[k].t+'</div><div class="sub">'+(TILE_SUB[k]||'')+'</div></div>';
 const rows=last.length?last.map(e=>{const it=item(e.itemId),st=statusOf(e.expiry);
  return '<div class="erow"><div style="min-width:0"><div class="t">'+esc(it.name)+'</div><div class="s">'+ar(e.q.cs)+' كرتون · '+esc(fmtDate(e.expiry))+'</div></div><span class="pill '+st.c+'">'+st.t+'</span></div>'}).join('')
  :'<div class="empty">ما فيه إدخالات بعد — ابدأ من زر «إدخال»</div>';
 const v=db.visit;
 return '<div class="app"><div class="hd"><div><div class="hi">'+greet()+'</div><div class="nm">'+esc(user().name)+'</div></div>'
 +topbar(msgBtn())+'</div>'
 +'<div class="visit" data-go="#/markets"><div class="lbl">'+(v?'زيارتك الحالية · '+ar(Math.max(0,Math.round((Date.now()-v.startedAt)/60000)))+' دقيقة':'زيارتك الحالية')+'</div><div class="mk">'+esc(curMarket().name)+'</div><button class="btn-scan" data-go="#/entry">امسح الباركود</button></div>'
 +'<div class="tiles">'+tile('now')+tile('b30')+tile('b60')+tile('b90')+'</div>'
 +'<div class="sect"><h2>آخر إدخالاتك</h2><a href="#/entries" data-go="#/entries">'+ar(total)+' إدخال</a></div><div class="card">'+rows+'</div>'
 +'<div class="card heroMini" data-go="#/heroes"><div class="erow" style="border:0;padding:0"><div><div class="t">🏆 الأبطال</div><div class="s">ترتيبك '+ar(heroRank())+' من '+ar(HEROES.length)+' · '+ar((HEROES.find(h=>h.me)||{s:0}).s)+' نقطة</div></div><span class="pill g">عرض</span></div></div>'
 +dock('home')+drawer()+marketSheet()+'</div>';
}
function marketsView(){
 const v=db.visit;
 const rows=MARKETS.map(m=>{
  const mine=db.entries.filter(e=>e.marketId===m.id).length;
  const open=v&&v.marketId===m.id;
  const btn=open?'<button class="end" data-act="endvisit">إنهاء الزيارة</button>'
   :'<button class="go" data-start="'+m.id+'">ابدأ الزيارة</button>';
  return '<div class="mrow"><div><div class="nm2">'+esc(m.name)+'</div><div class="sub">'+esc(m.city)+' · '+ar(mine)+' إدخال'+(open?' · مفتوحة الآن':'')+'</div></div>'+btn+'</div>';
 }).join('');
 const reqs=db.requests.filter(r=>r.kind==='market-add'||r.kind==='market-change')
  .map(r=>'<div class="erow"><div><div class="t">'+esc(r.name)+'</div><div class="s">'+esc(r.at)+'</div></div><span class="pill a">بانتظار المشرف</span></div>').join('');
 return '<div class="app"><div class="hd"><div><div class="hi">أسواقي</div><div class="nm">اختيار السوق والزيارة</div></div>'+topbar()+'</div>'
 +'<div class="card">'+rows+'</div>'
 +'<div class="sect"><h2>طلب سوق</h2></div>'
 +'<div class="card"><label>اسم السوق</label><input id="msname" placeholder="مثال: بنده الأندلس">'
 +'<div class="chips" style="grid-template-columns:1fr 1fr"><button class="chip" data-act="reqadd">طلب إضافة سوق</button><button class="chip" data-act="reqchange">طلب تغيير سوق</button></div></div>'
 +'<div class="card">'+(reqs||'<div class="empty">ما فيه طلبات أسواق</div>')+'</div>'
 +'<div class="btns"><button class="b2" data-go="#/home">رجوع للرئيسية</button></div>'
 +dock('home')+drawer()+marketSheet()+'</div>';
}
function bucketView(k){
 const b=BUCKETS[k]||BUCKETS.b30;
 const list=myEntries().filter(e=>bucketOf(e.expiry)===k);
 const rows=list.length?list.map(e=>{const it=item(e.itemId),st=statusOf(e.expiry);
  return '<div class="erow"><div><div class="t">'+esc(it.name)+'</div><div class="s">'+esc(e.marketName||'')+' · '+esc(fmtDate(e.expiry))+' · '+ar(e.q.cs)+' كرتون</div></div><span class="pill '+st.c+'">'+st.t+'</span></div>'}).join('')
  :'<div class="empty">ما فيه أصناف في هذه الحالة</div>';
 return '<div class="app"><div class="hd"><div><div class="hi">'+ar(list.length)+' صنف</div><div class="nm">'+b.t+'</div></div>'+topbar()+'</div>'
 +'<div class="card">'+rows+'</div><div class="btns"><button class="b2" data-go="#/home">رجوع للرئيسية</button></div>'
 +dock('home')+drawer()+'</div>';
}
function itemsView(){
 const mk=curMarket();
 const today=db.entries.filter(e=>e.marketId===mk.id&&e.day===riyadhToday());
 const doneIds=new Set(today.map(e=>e.itemId));
 const done=today.length?today.map(e=>{const it=item(e.itemId),st=statusOf(e.expiry);
   return '<div class="erow"><div><div class="t">'+esc(it.name)+'</div><div class="s">'+esc(fmtDate(e.expiry))+' · '+ar(e.q.cs)+' كرتون</div></div><span class="pill '+st.c+'">'+st.t+'</span></div>'}).join(''):'<div class="empty">ما دخلت شي في هذا السوق اليوم</div>';
 const rest=ITEMS.filter(i=>!doneIds.has(i.id)).map(i=>'<div class="erow"><div><div class="t">'+esc(i.name)+'</div><div class="s">'+esc(i.sku)+'</div></div><span class="pill" data-pick2="'+i.id+'">إدخال</span></div>').join('');
 return '<div class="app"><div class="hd"><div><div class="hi">'+esc(mk.name)+'</div><div class="nm">أصناف السوق</div></div>'+topbar()+'</div>'
 +'<div class="sect"><h2>المدخل اليوم ('+ar(today.length)+')</h2></div><div class="card">'+done+'</div>'
 +'<div class="sect"><h2>الباقي ('+ar(ITEMS.length-doneIds.size)+')</h2></div><div class="card">'+rest+'</div>'
 +'<div class="btns"><button class="b1" data-go="#/entry">إدخال صنف</button><button class="b2" data-go="#/home">رجوع للرئيسية</button></div>'
 +dock('home')+drawer()+'</div>';
}
function entryView(){
 const sel=draft.itemId?item(draft.itemId):null;
 const q=draft.q;
 const thumbs=draft.photos.length?'<div class="thumbs">'+draft.photos.map((p,i)=>'<span class="del"><img src="'+p+'"><b data-photo="'+i+'">×</b></span>').join('')+'</div>':'';
 const qcard=(cap,key)=>'<div class="qcard"><div class="qcap">'+cap+'</div><button class="qplus" data-q="'+key+'" data-d="1">+</button><div class="qval">'+ar(q[key])+'</div><button class="qminus" data-q="'+key+'" data-d="-1">−</button></div>';
 return '<div class="app"><div class="hd"><div><div class="nm">إدخال صنف</div><div class="hi">خطوة واحدة في شاشة واحدة · '+esc(curMarket().name)+'</div></div>'+topbar(msgBtn())+'</div>'
 +'<div class="scanbox"><div class="sbTitle">امسح الباركود</div><div class="sbSub">أو اكتب الاسم أو الكود</div>'
 +'<div class="chips" style="justify-content:center;margin-top:10px"><button class="chip" data-act="cam">📷 الكاميرا</button><button class="chip" data-act="gallery">🖼 من الصور</button><button class="chip" data-act="scan">⌨ كتابة</button></div></div>'
 +'<input id="q" placeholder="اكتب اسم الصنف أو الكود" value=""><div id="hits"></div>'
 +(draft.unknown?'<div class="card unk"><div class="erow" style="border:0;padding:0"><div><div class="t">باركود غير مسجل</div><div class="s">'+esc(draft.unknown)+'</div></div><button class="pill g" data-act="newfrombarcode" style="border:0">سجّل صنف جديد</button></div></div>':'')
 +'<div class="itemcard'+(sel?'':' dim')+'"><div class="ic-lbl">الصنف</div><div class="ic-name">'+(sel?esc(sel.name):'لم تحدد الصنف بعد')+'</div>'+(sel?'<div class="ic-sub">'+esc(sel.sku)+' · '+esc(sel.bar)+'</div>':'')+'</div>'
 +'<div class="datecard"><div class="dc-h">تاريخ الانتهاء</div><div class="row3">'
 +'<div class="col"><input id="d-day" inputmode="numeric" maxlength="2" autocomplete="off" placeholder="يوم" value="'+esc(draft.day)+'" style="text-align:center"></div>'
 +'<div class="col"><input id="d-month" inputmode="numeric" maxlength="2" autocomplete="off" placeholder="شهر" value="'+esc(draft.month)+'" style="text-align:center"></div>'
 +'<div class="col"><input id="d-year" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="سنة" value="'+esc(draft.year)+'" style="text-align:center"></div></div>'
 +'<div class="err" id="derr"></div>'
 +'<div class="chips"><button class="chip" data-add="1">بعد شهر</button><button class="chip" data-add="3">بعد ٣ أشهر</button><button class="chip" data-add="6">بعد ٦ أشهر</button></div></div>'
 +'<div class="qgrid">'+qcard('حبة','pc')+qcard('أوتر','ou')+qcard('كرتون','cs')+'</div>'
 +'<details class="more"><summary>تفاصيل إضافية</summary>'
 +'<label>رقم التشغيلة (اختياري)</label><input id="batch" placeholder="يُقرأ من الصورة لاحقًا" value="'+esc(draft.batch)+'">'
 +'<label>الموضع</label><select id="place"><option '+(draft.place==='رف'?'selected':'')+'>رف</option><option '+(draft.place==='مستودع'?'selected':'')+'>مستودع</option></select>'
 +'<label>ملاحظات</label><input id="notes" placeholder="اختياري" value="'+esc(draft.notes)+'"></details>'
 +'<label>صور (حتى ٣)</label><div class="chips"><button class="chip" data-act="gallery">🖼 إضافة صورة</button></div>'+thumbs
 +'<div class="btns"><button class="b1" data-act="save">حفظ ومسح التالي</button></div>'
 +'<button class="backlink" data-go="#/home">رجوع للرئيسية</button>'
 +'<input type="file" id="ph" accept="image/*" multiple class="hide">'
 +'<video id="camv" autoplay playsinline muted class="hide" style="width:100%;border-radius:14px;margin-top:10px"></video>'
 +dock('entry')+drawer()+marketSheet()+'</div>';
}
let flt={market:'all',status:'all'};
function entriesView(){
 const all=myEntries();
 const list=all.filter(e=>(flt.market==='all'||e.marketId===flt.market)&&(flt.status==='all'||bucketOf(e.expiry)===flt.status));
 const head='<div class="hd"><div><div class="hi">إجمالي '+ar(all.length)+' · معروض '+ar(list.length)+'</div><div class="nm">إدخالاتي</div></div>'+topbar()+'</div>';
 const mchips='<div class="fchips"><button class="fchip '+(flt.market==='all'?'on':'')+'" data-fm="all">كل الأسواق</button>'+MARKETS.map(m=>'<button class="fchip '+(flt.market===m.id?'on':'')+'" data-fm="'+m.id+'">'+esc(m.name)+'</button>').join('')+'</div>';
 const schips='<div class="fchips"><button class="fchip '+(flt.status==='all'?'on':'')+'" data-fs="all">كل الحالات</button>'+Object.keys(BUCKETS).map(k=>'<button class="fchip '+(flt.status===k?'on':'')+'" data-fs="'+k+'">'+BUCKETS[k].t+'</button>').join('')+'<button class="fchip '+(flt.status==='ok'?'on':'')+'" data-fs="ok">سليم</button></div>';
 const rows=list.length?list.map(e=>{const it=item(e.itemId),st=statusOf(e.expiry),wd=db.withdrawals.some(w=>w.entryId===e.id);
  return '<div class="erow"><div><div class="t">'+esc(it.name)+'</div><div class="s">'+esc(e.marketName||'')+' · '+esc(fmtDate(e.expiry))+' · '+ar(e.q.cs)+' كرتون '+ar(e.q.ou)+' أوتر '+ar(e.q.pc)+' حبة</div>'
   +(wd?'<div class="s">مسحوب</div>':'<button class="wd" data-wd="'+e.id+'">تسجيل سحب</button>')+'</div><span class="pill '+st.c+'">'+st.t+'</span></div>'}).join('')
  :'<div class="empty">ما فيه إدخالات بهذا الفلتر</div>';
 return '<div class="app">'+head+mchips+schips+'<div class="card">'+rows+'</div>'+dock('entries')+drawer()+'</div>';
}
function simple(title,body){
 return '<div class="app"><div class="hd"><div><div class="hi">القائمة</div><div class="nm">'+esc(title)+'</div></div>'+topbar()+'</div>'+body
 +'<div class="btns"><button class="b2" data-go="#/home">رجوع للرئيسية</button></div>'+dock('home')+drawer()+marketSheet()+'</div>';
}
function requestView(){
 db.requests=db.requests||[];
 const list=db.requests.map(r=>'<div class="erow"><div style="min-width:0;flex:1"><div class="t">'+esc(r.name||'—')+'</div><div class="s">'+esc(r.barcode||'')+(r.unit?' · '+esc(r.unit):'')+(r.pcs?' · '+ar(r.pcs)+' بالكرتون':'')+(r.size?' · '+ar(r.size)+' '+esc(r.su||''):'')+'</div><div class="s">'+esc(r.at||'')+'</div>'+(r.reason?'<div class="s">السبب: '+esc(r.reason)+'</div>':'')+'</div><span class="pill '+(r.status==='معتمد'?'g':r.status==='مرفوض'?'r':'a')+'">'+esc(r.status||'بانتظار المشرف')+'</span></div>').join('');
 return simple('طلبات الأصناف','<div class="card"><div class="erow" style="border:0;padding:0"><div><div class="t">صنف غير مسجل؟</div><div class="s">امسح الباركود واكتب بياناته، ويروح للمشرف للاعتماد.</div></div><button class="pill g" data-go="#/newitem" style="border:0">سجّل صنف</button></div></div>'
  +'<div class="card">'+(list||'<div class="empty">ما فيه طلبات بعد</div>')+'</div>');
}
function messagesView(){
 if(!db.msgsRead){db.msgsRead=true;persist()}
 const rows=db.msgs.map(m=>'<div class="erow"><div><div class="t">'+esc(m.from)+'</div><div class="s">'+esc(m.body)+'</div></div><span class="pill">'+esc(m.at)+'</span></div>').join('');
 return simple('الرسائل','<div class="card">'+(rows||'<div class="empty">ما فيه رسائل</div>')+'</div>');
}
function targetsView(){
 const te=todayEntries().length,p=Math.min(100,Math.round(te/Math.max(1,user().goal)*100));
 return simple('أهدافي','<div class="card"><div class="erow"><div class="t">هدف اليوم</div><span class="pill '+(p>=100?'g':'a')+'">'+ar(te)+' / '+ar(user().goal)+'</span></div><div class="erow"><div class="t">نسبة الإنجاز</div><span class="pill">'+ar(p)+'٪</span></div></div>');
}

const HEROES=[
 {n:'خالد العمري',s:96,e:214},
 {n:'ماجد الشهري',s:88,e:196},
 {n:'سليم الحربي',s:74,e:151,me:true},
 {n:'فيصل القحطاني',s:71,e:143},
 {n:'سامي الزهراني',s:66,e:131},
 {n:'نواف الدوسري',s:61,e:124},
 {n:'تركي المالكي',s:57,e:118},
 {n:'ياسر الغامدي',s:52,e:109},
 {n:'بندر العتيبي',s:47,e:98},
 {n:'راشد الحربي',s:43,e:91},
 {n:'عبدالله السبيعي',s:38,e:84},
 {n:'مشعل الجهني',s:33,e:72}
];
const RANK_DAY=1;
function isRankDay(){
 if(ui.rankPreview)return true;
 const d=Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Riyadh',day:'2-digit'}).format(new Date()));
 return d===RANK_DAY;
}
function rankMsg(){
 const me=HEROES.find(h=>h.me)||{s:0,e:0},rk=heroRank();
 return {from:'الإدارة',kind:'rank',body:'ترتيبك في '+HERO_PERIOD+': '+ar(rk)+' من '+ar(HEROES.length)+' مروج · '+ar(me.s)+' نقطة. الترتيب الكامل معروض اليوم فقط في صفحة الأبطال.',at:'اليوم ٠٨:٠٠'};
}
const HERO_PERIOD='ديسمبر ٢٠٢٦';
function heroRank(){const i=HEROES.findIndex(h=>h.me);return i<0?0:i+1}
function heroesView(){
 const me=HEROES.find(h=>h.me)||{s:0,e:0},rk=heroRank(),lead=HEROES[0].s;
 const pct=Math.max(4,Math.min(100,Math.round(me.s/Math.max(1,lead)*100)));
 const medal=i=>i===0?'g1':i===1?'g2':i===2?'g3':'';
 const list=isRankDay()?('<div class="sect"><h2>ترتيب الشهر</h2><span class="s">معروض اليوم فقط</span></div>'
  +'<div class="card">'+HEROES.map((h,i)=>'<div class="erow'+(h.me?' me':'')+'"><div class="rank '+medal(i)+'">'+ar(i+1)+'</div>'
   +'<div style="flex:1;min-width:0"><div class="t">'+esc(h.n)+(h.me?' <span class="you">أنت</span>':'')+'</div>'
   +'<div class="s">'+ar(h.e)+' إدخال هذا الشهر</div></div>'
   +'<span class="pill '+(i<3?'g':'')+'">'+ar(h.s)+'</span></div>').join('')+'</div>'
  +'<div class="note">الترتيب الكامل يظهر يوم '+ar(RANK_DAY)+' من كل شهر فقط، وباقي الشهر تشوف ترتيبك أنت. تصلك رسالة بترتيبك يوم الإعلان.</div>'
  +(ui.rankPreview?'<div class="btns"><button class="b2" data-act="rankpreview">إخفاء المعاينة</button></div>':''))
  :('<div class="card"><div class="erow" style="border:0;padding:0"><div><div class="t">ترتيب الشهر</div><div class="s">يُعلن الترتيب الكامل يوم '+ar(RANK_DAY)+' من كل شهر، ويوصلك ترتيبك في رسالة.</div></div><button class="pill" data-act="rankpreview" style="border:0">معاينة (تجربة)</button></div></div>');
 return '<div class="app"><div class="hd"><div><div class="hi">ترتيب '+HERO_PERIOD+'</div><div class="nm">الأبطال</div></div>'+topbar()+'</div>'
  +'<div class="card heroMe"><div class="rankBig">'+ar(rk)+'</div>'
  +'<div class="rankOf">من '+ar(HEROES.length)+' مروج في منطقتك</div>'
  +'<div class="bar"><i style="width:'+pct+'%"></i></div>'
  +'<div class="erow" style="border:0;padding:8px 0 0"><div><div class="t">نقاطك</div><div class="s">'+ar(me.e)+' إدخال هذا الشهر</div></div><span class="pill g">'+ar(me.s)+' نقطة</span></div>'
  +'<div class="s" style="margin-top:6px">تفصلك '+ar(Math.max(0,lead-me.s))+' نقطة عن المركز الأول</div></div>'
  +list
  +'<div class="card"><div class="erow" style="border:0;padding:0"><div><div class="t">كيف تزيد نقاطك</div><div class="s">كل إدخال صحيح وكل زيارة مكتملة تضيف لك نقاطًا، ويُصفَّر الترتيب أول كل شهر.</div></div></div></div>'
  +'<div class="btns"><button class="b2" data-go="#/home">رجوع للرئيسية</button></div>'
  +dock('home')+drawer()+marketSheet()+'</div>';
}
function render(){
 const u=user(),r=(location.hash||'').replace('#','')||'/';
 if(!u){app.innerHTML=loginView();return}
 if(r==='/entry'){app.innerHTML=entryView();bindSearch();bindDates();return}
 if(r==='/entries'){app.innerHTML=entriesView();return}
 if(r==='/newitem'){app.innerHTML=newItemView();return}
 if(r==='/request'){app.innerHTML=requestView();return}
 if(r==='/messages'){app.innerHTML=messagesView();return}
 if(r==='/targets'){app.innerHTML=targetsView();return}
 if(r==='/heroes'){app.innerHTML=heroesView();return}
 if(r==='/markets'){app.innerHTML=marketsView();return}
 if(r.indexOf('/bucket/')===0){app.innerHTML=bucketView(r.split('/')[2]);return}
 if(r==='/items'){app.innerHTML=itemsView();return}
 app.innerHTML=homeView();
}
function bindDates(){
 const d=$('#d-day'),m=$('#d-month'),y=$('#d-year'),err=$('#derr');
 if(!d||!m||!y||!err)return;
 const run=()=>{
  const chk=dateCheck(d.value.trim(),m.value.trim(),y.value.trim());
  err.textContent=chk.ok||chk.empty?'':chk.msg;
  err.style.color=chk.ok||chk.empty?'':'#b3261e';
 };
 const go=el=>{ if(!el)return; try{el.focus();el.select()}catch(e){}
  setTimeout(()=>{try{el.focus();el.select()}catch(e){}},30); };
 [d,m,y].forEach(el=>{
  el.addEventListener('input',e=>{
   const del=e.inputType&&e.inputType.indexOf('delete')===0;
   el.value=el.value.replace(/[^0-9]/g,'');
   const lim=Number(el.getAttribute('maxlength'))||4;
   if(el.value.length>lim)el.value=el.value.slice(0,lim);
   if(el===d)draft.day=el.value;else if(el===m)draft.month=el.value;else draft.year=el.value;
   run();
   if(del)return;
   const v=el.value, full=v.length>=lim;
   const single=(el===d&&Number(v)>=4)||(el===m&&Number(v)>=2);
   if(el===d&&(full||(v.length===1&&single))){go(m);return}
   if(el===m&&(full||(v.length===1&&single))){go(y);return}
   if(el===y&&full){try{el.blur()}catch(e){}}
  });
  el.addEventListener('blur',run);
 });
 const pl=$('#place'),no=$('#notes'),ba=$('#batch');
 if(pl)pl.addEventListener('change',()=>{draft.place=pl.value});
 if(no)no.addEventListener('input',()=>{draft.notes=no.value});
 if(ba)ba.addEventListener('input',()=>{draft.batch=ba.value});
 run();
}
function bindSearch(){
 const q=$('#q');if(!q)return;
 q.addEventListener('input',()=>{
  const v=q.value.trim().toLowerCase(),box=$('#hits');if(!box)return;
  if(!v){box.innerHTML='';return}
  const hits=ITEMS.filter(i=>i.name.toLowerCase().includes(v)||i.sku.includes(v)||i.bar.includes(v)).slice(0,5);
  box.innerHTML=hits.length?hits.map(i=>'<div class="card" style="padding:10px 12px;margin:8px 0"><div class="erow"><div><div class="t">'+esc(i.name)+'</div><div class="s">'+esc(i.sku)+'</div></div><span class="pill" data-pick="'+i.id+'">اختيار</span></div></div>').join(''):'<div class="card" style="padding:12px;margin:8px 0"><div class="t">'+((/^\d{8,14}$/.test(v))?'باركود غير مسجل':'ما لقيت صنف بهذا الاسم')+'</div><div class="s" style="margin:4px 0 10px">إذا الصنف جديد سجّله ويروح للمشرف للاعتماد.</div><button class="pill g" data-act="newfromname" style="border:0">سجّل صنف جديد</button></div>';
 });
 const ph=$('#ph');if(ph)ph.addEventListener('change',onPhotos);
}
function onPhotos(e){
 const files=[...e.target.files||[]].slice(0,3-draft.photos.length);
 files.forEach(f=>{
  const img=new Image(),rd=new FileReader();
  rd.onload=()=>{img.onload=()=>{
    const mx=900,sc=Math.min(1,mx/Math.max(img.width,img.height)),cv=document.createElement('canvas');
    cv.width=Math.round(img.width*sc);cv.height=Math.round(img.height*sc);
    cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
    const du=cv.toDataURL('image/jpeg',.7);draft.photos.push(du);render();
    readBarcodeFromImage(img);
  };
  img.onerror=()=>toast('ما قدرت أفتح الصورة — جرّب صورة ثانية');
  img.src=rd.result};
  rd.readAsDataURL(f);
 });
 e.target.value='';
}
function drawScaled(img,maxDim,rot){
 const sc=Math.min(1,maxDim/Math.max(img.width,img.height));
 const w=Math.max(1,Math.round(img.width*sc)),h=Math.max(1,Math.round(img.height*sc));
 const turn=rot%180!==0;
 const cv=document.createElement('canvas');
 cv.width=turn?h:w;cv.height=turn?w:h;
 const ctx=cv.getContext('2d',{willReadFrequently:true});
 if(rot===90){ctx.translate(cv.width,0);ctx.rotate(Math.PI/2)}
 else if(rot===180){ctx.translate(cv.width,cv.height);ctx.rotate(Math.PI)}
 else if(rot===270){ctx.translate(0,cv.height);ctx.rotate(-Math.PI/2)}
 ctx.imageSmoothingEnabled=true;
 if('imageSmoothingQuality' in ctx)ctx.imageSmoothingQuality='high';
 ctx.drawImage(img,0,0,w,h);
 return cv;
}
function drawCrop(img,frac,maxDim){
 const sw=Math.max(1,Math.round(img.width*frac)),sh=Math.max(1,Math.round(img.height*frac));
 const sc=Math.min(1,maxDim/Math.max(sw,sh));
 const cw=Math.max(1,Math.round(sw*sc)),ch=Math.max(1,Math.round(sh*sc));
 const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;
 cv.getContext('2d',{willReadFrequently:true}).drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,0,0,cw,ch);
 return cv;
}
function decodeCanvas2(cv,global){
 if(!window.ZXing)return null;
 try{
  const src=new ZXing.HTMLCanvasElementLuminanceSource(cv);
  const bin=global?new ZXing.GlobalHistogramBinarizer(src):new ZXing.HybridBinarizer(src);
  const reader=new ZXing.MultiFormatReader();
  reader.setHints(zxHints());
  const res=reader.decode(new ZXing.BinaryBitmap(bin));
  return res&&res.getText?res.getText():null;
 }catch(e){return null}
}
function readBarcodeFromImage(img){
 const passes=[[2400,0],[2400,90],[2400,270],[1600,0],[1200,0],[2400,180]];
 let hit=null,cv=null;
 for(const p of passes){
  cv=drawScaled(img,p[0],p[1]);
  hit=decodeCanvas2(cv,false)||decodeCanvas2(cv,true);
  cv.width=0;cv.height=0;
  if(hit)break;
 }
 if(!hit){
  cv=drawCrop(img,0.6,1600);
  hit=decodeCanvas2(cv,false)||decodeCanvas2(cv,true);
  cv.width=0;cv.height=0;
 }
 if(hit){onCode(hit);return}
 toast('ما قدرت أقرأ الباركود من الصورة — جرّب صورة أقرب للباركود');
}
function decodePhoto(dataUrl){
 if(!window.ZXing)return;
 const im=new Image();
 im.onload=()=>readBarcodeFromImage(im);
 im.onerror=()=>toast('ما قدرت أفتح الصورة');
 im.src=dataUrl;
}
function zxHints(){
 const h=new Map();
 h.set(ZXing.DecodeHintType.POSSIBLE_FORMATS,[ZXing.BarcodeFormat.EAN_13,ZXing.BarcodeFormat.EAN_8,ZXing.BarcodeFormat.UPC_A,ZXing.BarcodeFormat.CODE_128,ZXing.BarcodeFormat.CODE_39,ZXing.BarcodeFormat.QR_CODE]);
 h.set(ZXing.DecodeHintType.TRY_HARDER,true);
 return h;
}
function decodeCanvas(cv){
 if(!window.ZXing)return null;
 try{
  if(!ui.mfr){ui.mfr=new ZXing.MultiFormatReader();ui.mfr.setHints(zxHints())}
  const src=new ZXing.HTMLCanvasElementLuminanceSource(cv);
  const bmp=new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(src));
  const res=ui.mfr.decode(bmp);
  return res&&res.getText?res.getText():null;
 }catch(e){return null}
}
function matchCode(raw){
 const c=String(raw||'').replace(/\D/g,'');
 if(!c)return null;
 return ITEMS.find(i=>i.bar===c||i.sku===c||i.bar.slice(-13)===c.slice(-13)||i.sku===c.slice(-7))||null;
}
function onCode(raw){
 const hit=matchCode(raw);
 if(hit){draft.itemId=hit.id;draft.unknown='';render();toast('انقرأ: '+hit.name);return true}
 const c=String(raw||'').replace(/\D/g,'');
 if(!c){toast('ما انقرأ باركود صحيح');return false}
 draft.unknown=c;render();
 toast('باركود غير مسجل: '+c+' — تقدر تسجّله كصنف جديد');
 return false;
}
function newItemView(){
 const u=['حبة','أوتر','كرتون'];
 return '<div class="app"><div class="hd"><div><div class="nm">صنف جديد</div><div class="hi">يُراجع من المشرف قبل ما يظهر في الأصناف</div></div>'+topbar()+'</div>'
  +'<div class="note">الاسم بالإنجليزي فقط: البراند + المنتج + النوع أو النكهة، بدون الحجم وبدون رموز.</div>'
  +'<div class="datecard"><label>الباركود (من العلبة)</label><input id="nb" inputmode="numeric" maxlength="14" placeholder="امسحه أو اكتبه" value="'+esc(ni.barcode)+'">'
  +'<label>الوحدة اللي عليها الباركود</label><div class="chips">'+u.map(x=>'<button class="chip'+(ni.unit===x?' on':'')+'" data-nu="'+x+'">'+x+'</button>').join('')+'</div>'
  +'<label>الاسم بالإنجليزي</label><input id="nn" placeholder="NESTLE CERELAC WHEAT" value="'+esc(ni.name)+'" autocomplete="off" spellcheck="false">'
  +'<label>قطع في الكرتون</label><input id="np" inputmode="numeric" maxlength="3" placeholder="12">'
  +'<label>حجم الوحدة</label><div class="row3"><div class="col"><input id="ns" inputmode="decimal" placeholder="900" style="text-align:center"></div>'
  +'<div class="col"><select id="nsu"><option>جم</option><option>مل</option></select></div></div>'
  +'<div class="err" id="nerr"></div></div>'
  +'<div class="btns"><button class="b1" data-act="newitem">سجّل كصنف جديد</button></div>'
  +'<button class="backlink" data-go="#/entry">رجوع للإدخال</button>'
  +dock('entry')+drawer()+marketSheet()+'</div>';
}
function saveNewItem(){
 const bar=String(($('#nb')||{}).value||''), nm=String(($('#nn')||{}).value||''), pcs=String(($('#np')||{}).value||''), size=String(($('#ns')||{}).value||''), su=(($('#nsu')||{}).value||'جم');
 const er=$('#nerr');
 const fail=m=>{if(er){er.textContent=m;er.style.color='#b3261e'}toast(m)};
 const digits=bar.replace(/\D/g,'');
 if(digits.length<8||digits.length>14)return fail('الباركود لازم من ٨ إلى ١٤ رقم');
 if(ITEMS.some(i=>i.bar===digits||i.bar.slice(-13)===digits.slice(-13)))return fail('هذا الباركود مسجل من قبل');
 if((db.requests||[]).some(r=>r.barcode===digits))return fail('سبق أرسلت هذا الباركود — بانتظار المشرف');
 const name=nm.trim().replace(/\s+/g,' ');
 if(!name)return fail('اكتب اسم الصنف بالإنجليزي');
 if(/[\u0600-\u06FF]/.test(name))return fail('الاسم بالإنجليزي فقط — بدون عربي');
 if(!/^[A-Za-z0-9 .&'\-]+$/.test(name))return fail('الاسم بحروف إنجليزية وأرقام فقط — بدون رموز');
 if(/\d+\s*[x×*]\s*\d+/i.test(name)||/\d+\s*(g|ml|kg|l|جم|مل)\b/i.test(name))return fail('لا تكتب الحجم في الاسم — له خانة تحت');
 if(name.replace(/[^A-Za-z]/g,'').length<6)return fail('الاسم قصير — اكتب البراند والمنتج والنوع');
 const p=Number(pcs);if(!(p>=1&&p<=999))return fail('قطع الكرتون من ١ إلى ٩٩٩');
 const sz=Number(size);if(!(sz>0&&sz<=100000))return fail('اكتب حجم الوحدة');
 db.requests=db.requests||[];
 db.requests.unshift({id:'r'+Date.now(),name:name.toUpperCase(),barcode:digits,unit:ni.unit,pcs:p,size:sz,su:su,at:'اليوم',status:'بانتظار المشرف'});
 persist();
 ni={barcode:'',name:'',unit:'كرتون'};
 draft.unknown='';
 location.hash='#/request';render();
 toast('أُرسل للاعتماد');
}
function openScanner(){
 const old=document.getElementById('scanov');if(old)old.remove();
 const d=document.createElement('div');
 d.className='scanov';d.id='scanov';
 d.innerHTML='<video id="camv" playsinline webkit-playsinline muted autoplay></video>'
  +'<div class="aim"></div>'
  +'<div class="top"><span>مسح الباركود</span><button class="b2" data-act="camclose" style="padding:8px 14px">إغلاق</button></div>'
  +'<div class="bar"><div class="hint">وجّه الكاميرا على الباركود</div><button data-act="camclose">إغلاق</button></div>';
 document.body.appendChild(d);
 return d.querySelector('#camv');
}
async function startCam(){
 if(!window.ZXing){toast('قارئ الباركود ما حمّل — اضغط تحديث التطبيق');return}
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast('الكاميرا غير متاحة — استخدم «من الصور»');return}
 stopCam();
 const v=openScanner();
 v.setAttribute('playsinline','true');v.setAttribute('webkit-playsinline','true');
 v.muted=true;v.autoplay=true;
 try{
  ui.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}},audio:false});
 }catch(err){
  const n=(err&&err.name)||'';
  stopCam();
  toast(n==='NotAllowedError'?'ما سُمح بالكاميرا — اسمح لها من إعدادات المتصفح':'ما قدرت أفتح الكاميرا ('+(n||'خطأ')+')');
  return;
 }
 v.srcObject=ui.stream;
 try{await v.play()}catch(e){}
 const cv=document.createElement('canvas'),ctx=cv.getContext('2d',{willReadFrequently:true});
 let n=0;
 ui.cam=setInterval(()=>{
  if(!document.getElementById('scanov')){stopCam();return}
  n++;
  if(n>200){stopCam();toast('ما لقيت باركود — قرّب الكاميرا أو استخدم «من الصور»');return}
  if(v.readyState<2||!v.videoWidth)return;
  const w=Math.min(v.videoWidth,960),h=Math.round(v.videoHeight*w/v.videoWidth);
  cv.width=w;cv.height=h;ctx.drawImage(v,0,0,w,h);
  const raw=decodeCanvas(cv);
  if(raw){stopCam();onCode(raw)}
 },300);
}
function stopCam(){
 if(ui.cam){clearInterval(ui.cam);ui.cam=null}
 if(ui.stream){try{ui.stream.getTracks().forEach(t=>t.stop())}catch(e){} ui.stream=null}
 const ov=document.getElementById('scanov');
 if(ov){const v=ov.querySelector('video');if(v){try{v.pause();v.srcObject=null}catch(e){}}ov.remove()}
}
function decodePhoto(dataUrl){
 if(!window.ZXing)return;
 const im=new Image();
 im.onload=()=>{
  const cv=document.createElement('canvas');
  const w=Math.min(im.width,1200),h=Math.round(im.height*w/im.width);
  cv.width=w;cv.height=h;
  cv.getContext('2d',{willReadFrequently:true}).drawImage(im,0,0,w,h);
  const raw=decodeCanvas(cv);
  if(raw)onCode(raw);
 };
 im.src=dataUrl;
}
async function doUpdate(){
 toast('جاري التحقق من التحديث…');
 try{const r=await navigator.serviceWorker.getRegistration();if(r)await r.update()}catch(e){}
 setTimeout(()=>location.reload(),700);
}
function addMonths(n){
 const d=new Date();d.setMonth(d.getMonth()+n);
 draft.day=String(d.getDate());draft.month=String(d.getMonth()+1);draft.year=String(d.getFullYear());render();
}
document.addEventListener('click',e=>{
 const g=e.target.closest('[data-go]');
 if(g){ui.drawer=false;location.hash=g.getAttribute('data-go');render();return}
 const a=e.target.closest('[data-act]');
 if(a){
  const act=a.getAttribute('data-act');
  if(act==='drawer'){ui.drawer=true;render();return}
  if(act==='closedrawer'){ui.drawer=false;render();return}
  if(act==='market'){ui.sheet=true;render();return}
  if(act==='rankpreview'){ui.rankPreview=!ui.rankPreview;render();return}
  if(act==='nu'){ni.unit=a.getAttribute('data-nu');render();return}
  if(act==='newitem'){saveNewItem();return}
  if(act==='newfrombarcode'){ni.barcode=draft.unknown||'';ni.name='';location.hash='#/newitem';render();return}
  if(act==='newfromname'){const qi=$('#q');const v=(qi&&qi.value||'').trim();const isBar=/^\d{8,14}$/.test(v);ni.barcode=isBar?v:'';ni.name=isBar?'':v;location.hash='#/newitem';render();return}
  if(act==='closesheet'){ui.sheet=false;render();return}
  if(act==='theme'){db.theme=db.theme==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',db.theme);persist();render();return}
  if(act==='update'){doUpdate();return}
  if(act==='login'){
   const emp=($('#emp').value||'').trim(),pw=$('#pw').value||'',u=USERS.find(x=>x.emp===emp);
   if(!u||!pw){$('#lerr').textContent='تحقق من رقم الموظف وكلمة المرور';return}
   db.session=u.emp;persist();location.hash='#/home';render();return;
  }
  if(act==='logout'){stopCam();db.session=null;ui.drawer=false;persist();location.hash='';render();return}
  if(act==='scan'){const q=$('#q');if(q)q.focus();return}
  if(act==='cam'){startCam();return}
  if(act==='camclose'){stopCam();return}
  if(act==='gallery'){const ph=$('#ph');if(ph)ph.click();return}
  if(act==='save'){saveEntry();return}
  if(act==='req'){const n=($('#rname').value||'').trim();if(!n){toast('اكتب اسم الصنف');return}
   db.requests.unshift({kind:'item',name:n,at:'الآن'});persist();render();toast('أُرسل الطلب (تجريبي)');return}
  if(act==='endvisit'){db.visit=null;persist();render();toast('انتهت الزيارة');return}
  if(act==='reqadd'||act==='reqchange'){const n=($('#msname').value||'').trim();if(!n){toast('اكتب اسم السوق');return}
   db.requests.unshift({kind:act==='reqadd'?'market-add':'market-change',name:n,at:'الآن'});persist();render();toast('أُرسل الطلب للمشرف');return}
 }
 const st2=e.target.closest('[data-start]');
 if(st2){const id=st2.getAttribute('data-start');db.marketId=id;db.visit={marketId:id,startedAt:Date.now()};persist();render();toast('بدأت الزيارة: '+curMarket().name);return}
 const fm=e.target.closest('[data-fm]');
 if(fm){flt.market=fm.getAttribute('data-fm');render();return}
 const fs2=e.target.closest('[data-fs]');
 if(fs2){flt.status=fs2.getAttribute('data-fs');render();return}
 const wd=e.target.closest('[data-wd]');
 if(wd){const id=wd.getAttribute('data-wd');if(!db.withdrawals.some(w=>w.entryId===id)){db.withdrawals.push({entryId:id,at:Date.now()});persist()}render();toast('سُجّل السحب');return}
 const p2=e.target.closest('[data-pick2]');
 if(p2){draft.itemId=p2.getAttribute('data-pick2');draft.q={cs:0,ou:0,pc:0};location.hash='#/entry';render();return}
 const mk=e.target.closest('[data-market]');
 if(mk){db.marketId=mk.getAttribute('data-market');ui.sheet=false;persist();render();toast('السوق: '+curMarket().name);return}
 const am=e.target.closest('[data-add]');
 if(am){addMonths(Number(am.getAttribute('data-add')));return}
 const p=e.target.closest('[data-pick]');
 if(p){draft.itemId=p.getAttribute('data-pick');draft.q={cs:0,ou:0,pc:0};render();return}
 const dl=e.target.closest('[data-photo]');
 if(dl){draft.photos.splice(Number(dl.getAttribute('data-photo')),1);render();return}
 const qb=e.target.closest('[data-q]');
 if(qb){const k=qb.getAttribute('data-q');draft.q[k]=Math.max(0,draft.q[k]+Number(qb.getAttribute('data-d')));render();return}
});
function saveEntry(){
 const day=($('#d-day')||{}).value,mon=($('#d-month')||{}).value,yr=($('#d-year')||{}).value;
 draft.place=($('#place')||{}).value||draft.place;draft.notes=($('#notes')||{}).value||'';draft.batch=($('#batch')||{}).value||'';
 if(!draft.itemId){toast('اختر الصنف أول');return}
 const chk=dateCheck(String(day||'').trim(),String(mon||'').trim(),String(yr||'').trim());
 if(!chk.ok){const er=$('#derr');if(er){er.textContent=chk.msg;er.style.color='#b3261e'}toast(chk.msg);return}
 const d=Number(day),m=Number(mon),y=Number(yr);
 const q=draft.q;if(!(q.cs+q.ou+q.pc>0)){toast('أدخل كمية');return}
 const expiry=y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');
 const dup=db.entries.some(e=>e.itemId===draft.itemId&&e.expiry===expiry&&e.day===riyadhToday()&&e.marketId===db.marketId);
 if(dup)toast('تنبيه: نفس التشغيلة مسجلة اليوم — انحفظت سطرًا ثاني');
 const mk=curMarket();
 db.entries.push({id:'e'+Date.now(),uuid:(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)),itemId:draft.itemId,expiry,day:riyadhToday(),marketId:mk.id,marketName:mk.name,q:{cs:q.cs,ou:q.ou,pc:q.pc},place:draft.place,notes:draft.notes,batch:draft.batch,photos:draft.photos.slice(),at:Date.now()});
 persist();
 stopCam();
 const keepMk=db.marketId;
 draft={itemId:null,q:{cs:0,ou:0,pc:0},day:'',month:'',year:'',place:'رف',notes:'',batch:'',photos:[],unknown:''};
 render();toast('انحفظ');
}
if(!db.msgs.some(m=>m.kind==='rank')){db.msgs.unshift(rankMsg());db.msgsRead=false;persist()}
window.addEventListener('hashchange',()=>{stopCam();render()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopCam()});
window.addEventListener('pagehide',stopCam);
window.addEventListener('blur',stopCam);
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('/taza/app/sw.js',{scope:'/taza/app/'}).catch(()=>{}))}
render();
})();
