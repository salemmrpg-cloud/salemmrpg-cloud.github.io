(function(){
'use strict';
const KEY='taza.v1';
const USERS=[
 {emp:'1001',name:'سليم الحربي',role:'promoter',markets:['m1','m2','m3'],goal:12},
 {emp:'2001',name:'مشرف تجريبي',role:'supervisor',markets:[]}
];
const MARKETS=[
 {id:'m1',name:'بنده الرحاب',city:'جدة'},
 {id:'m2',name:'كارفور السلامة',city:'جدة'},
 {id:'m3',name:'الدانوب الحمراء',city:'جدة'}
];
const ITEMS=[
 {id:'i1',sku:'12409789',bar:'6281007031234',name:'ماجي مكس شاورما 10×40',cs:10,ou:40,pc:40},
 {id:'i2',sku:'12409790',bar:'6281007031241',name:'ماجي مرقة دجاج 12×24',cs:12,ou:24,pc:24},
 {id:'i3',sku:'6220716',bar:'6281007031258',name:'نسكافيه جولد 6×12',cs:6,ou:12,pc:12},
 {id:'i4',sku:'6223516',bar:'6281007031265',name:'نسكافيه كلاسيك 6×12',cs:6,ou:12,pc:12},
 {id:'i5',sku:'6221016',bar:'6281007031272',name:'كيت كات 24×9',cs:24,ou:9,pc:9},
 {id:'i6',sku:'12409801',bar:'6281007031289',name:'نيدو 12×900جم',cs:12,ou:12,pc:1},
 {id:'i7',sku:'12409802',bar:'6281007031296',name:'سيريلاك قمح 12×250جم',cs:12,ou:12,pc:1},
 {id:'i8',sku:'12409803',bar:'6281007031302',name:'مياه نستله 4×6',cs:4,ou:6,pc:6}
];
const MSGS=[
 {from:'المشرف',body:'تذكير: رفع إدخالات سوق ٢ قبل نهاية الدوام.',at:'اليوم ١٤:٢٠'},
 {from:'الإدارة',body:'تحديث أسعار نسكافيه يبدأ الأحد.',at:'أمس ١٨:٠٥'}
];
function seed(){
 return {entries:[],session:null,requests:[],msgs:MSGS.slice()};
}
let db;
try{db=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){db=null}
if(!db||!db.entries){db=seed();persist()}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}}
const $=s=>document.querySelector(s);
const app=$('#app');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const user=()=>db.session?USERS.find(u=>u.emp===db.session):null;
const ar=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function greet(){const h=Number(new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hour12:false,timeZone:'Asia/Riyadh'}).format(new Date()));return h<12?'صباح الخير':h<17?'طاب يومك':'مساء الخير'}
function riyadhToday(){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Riyadh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());return p}
function daysLeft(d){const a=new Date(d+'T00:00:00+03:00'),b=new Date(riyadhToday()+'T00:00:00+03:00');return Math.round((a-b)/86400000)}
function statusOf(d){const n=daysLeft(d);if(n<0)return{t:'منتهي',c:'r'};if(n<=30)return{t:'٠–٣٠ يوم',c:'r'};if(n<=60)return{t:'٣١–٦٠ يوم',c:'a'};if(n<=90)return{t:'٦١–٩٠ يوم',c:'g'};return{t:'سليم',c:'g'}}
function fmtDate(d){if(!d)return'';const [y,m,dd]=d.split('-');return dd+'/'+m+'/'+y}
function item(id){return ITEMS.find(i=>i.id===id)||{name:'—',sku:''}}
function myEntries(){return db.entries.slice().sort((a,b)=>b.at-a.at)}
function todayEntries(){const t=riyadhToday();return myEntries().filter(e=>e.day===t)}
function toast(t){const el=$('#toast span');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove('on'),1800)}

let draft={itemId:null,q:{cs:0,ou:0,pc:0},day:'',month:'',year:'',place:'رف',notes:'',marketId:'m1'};

function dock(active){
 return '<div class="dock"><div class="dock-in">'
 +'<button data-go="#/home" class="'+(active==='home'?'on':'')+'"><span class="ic">🏠</span>الرئيسية</button>'
 +'<button data-go="#/entry" class="'+(active==='entry'?'on':'')+'"><span class="ic">✚</span>إدخال</button>'
 +'<button data-go="#/entries" class="'+(active==='entries'?'on':'')+'"><span class="ic">📋</span>إدخالاتي</button>'
 +'</div></div>';
}

function loginView(msg){
 return '<div class="login"><div class="box">'
 +'<div class="logo">TZ</div><h1>TaZa</h1><p class="sub">نسخة تجريبية — بيانات على الجهاز فقط</p>'
 +'<div class="card">'
 +'<label>رقم الموظف أو البريد</label><input id="emp" inputmode="numeric" placeholder="1001" autocomplete="username">'
 +'<label>كلمة المرور</label><input id="pw" type="password" placeholder="••••••" autocomplete="current-password">'
 +'<div class="err" id="lerr">'+esc(msg||'')+'</div>'
 +'<div class="btns"><button class="b1" data-act="login">دخول</button></div>'
 +'<p class="sub" style="margin:12px 0 0">تجريبي: 1001 وأي كلمة مرور</p>'
 +'</div></div></div>';
}

function homeView(){
 const u=user();const te=todayEntries();const uniq=new Set(te.map(e=>e.itemId)).size;
 const mk=MARKETS.find(m=>m.id===draft.marketId)||MARKETS[0];
 const last=myEntries().slice(0,4);
 const rows=last.length?last.map(e=>{const it=item(e.itemId);const st=statusOf(e.expiry);
   return '<div class="erow"><div><div class="t">'+esc(it.name)+'</div><div class="s">'+esc(fmtDate(e.expiry))+' · '+ar(e.q.cs)+' كرتون · '+esc(e.marketName||'')+'</div></div><span class="pill '+st.c+'">'+st.t+'</span></div>'}).join('')
  :'<div class="empty">ما فيه إدخالات بعد — ابدأ من زر «إدخال»</div>';
 return '<div class="app">'
 +'<div class="hd"><div><div class="hi">'+greet()+'</div><div class="nm">'+esc(u.name)+'</div></div><div class="ico">💬</div></div>'
 +'<div class="card visit"><div><div class="lbl">السوق الحالي</div><div class="mk">'+esc(mk.name)+'</div></div><button class="btn-scan" data-go="#/entry">امسح الباركود</button></div>'
 +'<div class="tiles">'
 +'<div class="tile"><b>'+ar(te.length)+'</b><span>إدخالات اليوم</span></div>'
 +'<div class="tile"><b>'+ar(uniq)+'</b><span>أصناف</span></div>'
 +'<div class="tile"><b>'+ar(u.markets.length)+'</b><span>أسواقي</span></div>'
 +'<div class="tile"><b>'+ar(u.goal)+'</b><span>الهدف</span></div>'
 +'</div>'
 +'<div class="sect"><h2>آخر إدخالاتك</h2><a href="#/entries" data-go="#/entries">الكل</a></div>'
 +'<div class="card">'+rows+'</div>'
 +'<div class="sect"><h2>تفاصيل إضافية</h2></div>'
 +'<div class="card" style="padding:6px 14px">'
 +'<div class="erow"><div class="t">طلب صنف جديد</div><span class="pill" data-go="#/request">فتح</span></div>'
 +'<div class="erow"><div class="t">الرسائل</div><span class="pill" data-go="#/messages">'+ar(db.msgs.length)+'</span></div>'
 +'<div class="erow"><div class="t">أهدافي</div><span class="pill" data-go="#/targets">فتح</span></div>'
 +'<div class="erow"><div class="t">الأبطال</div><span class="pill" data-go="#/heroes">فتح</span></div>'
 +'<div class="erow"><div class="t">خروج</div><span class="pill" data-act="logout">خروج</span></div>'
 +'</div>'
 +dock('home')+'</div>';
}

function entryView(){
 const sel=draft.itemId?item(draft.itemId):null;
 const found=sel?'<div class="card" style="margin:0 0 12px"><div class="erow"><div><div class="t">'+esc(sel.name)+'</div><div class="s">'+esc(sel.sku)+' · '+esc(sel.bar)+'</div></div><span class="pill g">محدد</span></div></div>':'';
 const q=draft.q;
 return '<div class="app">'
 +'<div class="hd"><div><div class="hi">إدخال جديد</div><div class="nm">'+esc((MARKETS.find(m=>m.id===draft.marketId)||MARKETS[0]).name)+'</div></div><div class="ico">📷</div></div>'
 +'<div class="scanbox" data-act="scan"><span class="big">▣</span>امسح الباركود أو اكتب الاسم أو الكود</div>'
 +'<label>الصنف</label><input id="q" placeholder="اكتب اسم الصنف أو الكود" value="">'
 +'<div id="hits"></div>'
 +found
 +'<label>تاريخ الانتهاء</label>'
 +'<div class="row">'
 +'<div class="col"><div class="cap">يوم</div><input id="d-day" inputmode="numeric" placeholder="يوم" value="'+esc(draft.day)+'" style="text-align:center"></div>'
 +'<div class="col"><div class="cap">شهر</div><input id="d-month" inputmode="numeric" placeholder="شهر" value="'+esc(draft.month)+'" style="text-align:center"></div>'
 +'<div class="col"><div class="cap">سنة</div><input id="d-year" inputmode="numeric" placeholder="سنة" value="'+esc(draft.year)+'" style="text-align:center"></div>'
 +'</div>'
 +'<label>الكمية</label>'
 +'<div class="row">'
 +'<div class="col"><div class="cap">حبة</div><div class="val">'+ar(q.pc)+'</div><div class="ops"><button data-q="pc" data-d="1">+</button><button data-q="pc" data-d="-1">−</button></div></div>'
 +'<div class="col"><div class="cap">أوتر</div><div class="val">'+ar(q.ou)+'</div><div class="ops"><button data-q="ou" data-d="1">+</button><button data-q="ou" data-d="-1">−</button></div></div>'
 +'<div class="col"><div class="cap">كرتون</div><div class="val">'+ar(q.cs)+'</div><div class="ops"><button data-q="cs" data-d="1">+</button><button data-q="cs" data-d="-1">−</button></div></div>'
 +'</div>'
 +'<details class="more"><summary>تفاصيل إضافية</summary>'
 +'<label>الموضع</label><select id="place"><option>رف</option><option>مستودع</option></select>'
 +'<label>ملاحظات</label><input id="notes" placeholder="اختياري" value="'+esc(draft.notes)+'">'
 +'</details>'
 +'<div class="btns"><button class="b1" data-act="save">حفظ ومسح التالي</button><button class="b2" data-go="#/home">رجوع للرئيسية</button></div>'
 +dock('entry')+'</div>';
}

function entriesView(){
 const list=myEntries();
 const head='<div class="hd"><div><div class="hi">إجمالي '+ar(list.length)+'</div><div class="nm">إدخالاتي</div></div><div class="ico">📋</div></div>';
 if(!list.length)return '<div class="app">'+head+'<div class="card"><div class="empty">ما فيه إدخالات بعد</div></div>'+dock('entries')+'</div>';
 const rows=list.map(e=>{const it=item(e.itemId);const st=statusOf(e.expiry);
  return '<div class="erow"><div><div class="t">'+esc(it.name)+'</div><div class="s">'+esc(e.marketName||'')+' · '+esc(fmtDate(e.expiry))+' · '+ar(e.q.cs)+' كرتون '+ar(e.q.ou)+' أوتر '+ar(e.q.pc)+' حبة</div></div><span class="pill '+st.c+'">'+st.t+'</span></div>'}).join('');
 return '<div class="app">'+head+'<div class="card">'+rows+'</div>'+dock('entries')+'</div>';
}

function simple(title,body){
 return '<div class="app"><div class="hd"><div><div class="hi">تفاصيل إضافية</div><div class="nm">'+esc(title)+'</div></div><div class="ico">⋯</div></div>'+body
 +'<div class="btns"><button class="b2" data-go="#/home">رجوع للرئيسية</button></div>'+dock('home')+'</div>';
}
function requestView(){
 const list=db.requests.map(r=>'<div class="erow"><div><div class="t">'+esc(r.name)+'</div><div class="s">'+esc(r.at)+'</div></div><span class="pill a">بانتظار الإدارة</span></div>').join('');
 return simple('طلب صنف جديد','<div class="card"><label>اسم الصنف</label><input id="rname" placeholder="مثال: نسكافيه جولد ٢٠٠جم"><label>الباركود (اختياري)</label><input id="rbar" inputmode="numeric" placeholder=""><div class="btns"><button class="b1" data-act="req">إرسال الطلب</button></div></div><div class="card">'+(list||'<div class="empty">ما فيه طلبات</div>')+'</div>');
}
function messagesView(){
 const rows=db.msgs.map(m=>'<div class="erow"><div><div class="t">'+esc(m.from)+'</div><div class="s">'+esc(m.body)+'</div></div><span class="pill">'+esc(m.at)+'</span></div>').join('');
 return simple('الرسائل','<div class="card">'+(rows||'<div class="empty">ما فيه رسائل</div>')+'</div>');
}
function targetsView(){
 const u=user(),te=todayEntries().length,p=Math.min(100,Math.round(te/Math.max(1,u.goal)*100));
 return simple('أهدافي','<div class="card"><div class="erow"><div class="t">هدف اليوم</div><span class="pill '+(p>=100?'g':'a')+'">'+ar(te)+' / '+ar(u.goal)+'</span></div><div class="erow"><div class="t">نسبة الإنجاز</div><span class="pill">'+ar(p)+'٪</span></div></div>');
}
function heroesView(){
 const rows=[{n:'مروج أ',s:96},{n:'مروج ب',s:88},{n:'أنت',s:74}].map((h,i)=>'<div class="erow"><div class="t">'+esc(h.n)+'</div><span class="pill '+(i===0?'g':'')+'">'+ar(h.s)+'</span></div>').join('');
 return simple('الأبطال','<div class="card">'+rows+'</div>');
}

function render(){
 const u=user();
 const r=(location.hash||'').replace('#','')||'/';
 if(!u){app.innerHTML=loginView();return}
 if(r==='/entry'){app.innerHTML=entryView();bindSearch();return}
 if(r==='/entries'){app.innerHTML=entriesView();return}
 if(r==='/request'){app.innerHTML=requestView();return}
 if(r==='/messages'){app.innerHTML=messagesView();return}
 if(r==='/targets'){app.innerHTML=targetsView();return}
 if(r==='/heroes'){app.innerHTML=heroesView();return}
 app.innerHTML=homeView();
}

function bindSearch(){
 const q=$('#q');if(!q)return;
 q.addEventListener('input',()=>{
  const v=q.value.trim().toLowerCase();
  const box=$('#hits');if(!box)return;
  if(v.length<1){box.innerHTML='';return}
  const hits=ITEMS.filter(i=>i.name.toLowerCase().includes(v)||i.sku.includes(v)||i.bar.includes(v)).slice(0,5);
  box.innerHTML=hits.length?hits.map(i=>'<div class="card" style="padding:10px 12px;margin:8px 0"><div class="erow"><div><div class="t">'+esc(i.name)+'</div><div class="s">'+esc(i.sku)+'</div></div><span class="pill" data-pick="'+i.id+'">اختيار</span></div></div>').join(''):'<div class="empty">ما لقيت صنف بهذا الاسم</div>';
 });
}

document.addEventListener('click',e=>{
 const g=e.target.closest('[data-go]');
 if(g){location.hash=g.getAttribute('data-go');return}
 const a=e.target.closest('[data-act]');
 if(a){
  const act=a.getAttribute('data-act');
  if(act==='login'){
   const emp=($('#emp').value||'').trim(),pw=$('#pw').value||'';
   const u=USERS.find(x=>x.emp===emp);
   if(!u||!pw){$('#lerr').textContent='تحقق من رقم الموظف وكلمة المرور';return}
   db.session=u.emp;persist();location.hash='#/home';render();return;
  }
  if(act==='logout'){db.session=null;persist();location.hash='';render();return}
  if(act==='scan'){toast('الكتابة في خانة الصنف تعمل بدل الماسح في النسخة التجريبية');const q=$('#q');if(q)q.focus();return}
  if(act==='save'){saveEntry();return}
  if(act==='req'){
   const n=($('#rname').value||'').trim();if(!n){toast('اكتب اسم الصنف');return}
   db.requests.unshift({name:n,at:'الآن'});persist();render();toast('أُرسل الطلب (تجريبي)');return;
  }
 }
 const p=e.target.closest('[data-pick]');
 if(p){draft.itemId=p.getAttribute('data-pick');draft.q={cs:0,ou:0,pc:0};render();return}
 const qb=e.target.closest('[data-q]');
 if(qb){const k=qb.getAttribute('data-q'),d=Number(qb.getAttribute('data-d'));draft.q[k]=Math.max(0,draft.q[k]+d);render();return}
});

function saveEntry(){
 const u=user();
 const day=($('#d-day')||{}).value,mon=($('#d-month')||{}).value,yr=($('#d-year')||{}).value;
 const place=($('#place')||{}).value||'رف',notes=($('#notes')||{}).value||'';
 if(!draft.itemId){toast('اختر الصنف أول');return}
 const d=Number(day),m=Number(mon),y=Number(yr);
 if(!(d>=1&&d<=31&&m>=1&&m<=12&&y>=2020&&y<=2100)){toast('تحقق من تاريخ الانتهاء');return}
 const q=draft.q;
 if(!(q.cs+q.ou+q.pc>0)){toast('أدخل كمية');return}
 const expiry=y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');
 const dup=db.entries.some(e=>e.itemId===draft.itemId&&e.expiry===expiry&&e.day===riyadhToday()&&e.marketId===draft.marketId);
 if(dup)toast('تنبيه: نفس التشغيلة مسجلة اليوم — انحفظت سطرًا ثاني');
 const mk=MARKETS.find(x=>x.id===draft.marketId)||MARKETS[0];
 db.entries.push({id:'e'+Date.now(),uuid:(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)),itemId:draft.itemId,expiry,day:riyadhToday(),marketId:mk.id,marketName:mk.name,q:{cs:q.cs,ou:q.ou,pc:q.pc},place,notes,at:Date.now()});
 persist();
 draft={itemId:null,q:{cs:0,ou:0,pc:0},day:'',month:'',year:'',place:'رف',notes:'',marketId:draft.marketId};
 render();toast('انحفظ');
}

window.addEventListener('hashchange',render);
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('/taza/app/sw.js',{scope:'/taza/app/'}).catch(()=>{}))}
render();
})();
