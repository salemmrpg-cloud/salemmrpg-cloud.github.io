/* YCheck X usage counter and admin usage card. Counts only: no names, no ids, no devices are stored. */
(function(){'use strict';
const SB='https://demo.ycheck.local',KEY='demo-publishable-key';
const KB_PER_OPEN=40; // rounded estimate for a repeat promoter open; not a provider meter
const store=k=>{try{return window.YXLoginStore&&window.YXLoginStore.get('ycx.'+k)}catch(e){return null}};
function session(){const role=window.YXLoginStore?.role();if(role==='manager'){const m=store('mgr');if(m&&typeof m.jwt==='string'&&m.jwt.startsWith('eyJ'))return{bearer:m.jwt,tok:'',admin:true};}
 if(role==='promoter'||role==='supervisor'){const t=store(role==='promoter'?'ptok':'supTokB');if(typeof t==='string'&&t&&!t.startsWith('eyJ'))return{bearer:null,tok:t,admin:false};}return null}
async function call(fn,s){const c=new AbortController(), timer=setTimeout(()=>c.abort(),10000);try{const r=await fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json',Authorization:'Bearer '+(s.bearer||KEY)},body:JSON.stringify({tok:s.tok}),cache:'no-store',signal:c.signal});
 if(!r.ok)throw new Error('http '+r.status);const tx=await r.text();return tx?JSON.parse(tx):null}finally{clearTimeout(timer);}}
// one ping per page open, at most one per minute per tab session
let pinged=false;
function ping(){try{if(pinged)return;const k='yx.pingAt',now=Date.now(),last=Number(sessionStorage.getItem(k)||0);const s=session();if(!s)return;pinged=true;if(now-last<60000)return;sessionStorage.setItem(k,String(now));call('yx_open_ping',s).catch(()=>{})}catch(e){}}
const fmtMB=kb=>kb>=1024*100?(kb/1048576).toFixed(2)+' GB':kb>=1024?(kb/1024).toFixed(1)+' MB':Math.round(kb)+' KB';
const DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function render(host,d,stamp){const count=v=>Math.max(0,Number(v)||0), days=Array.isArray(d.days)?d.days:[],tot=x=>count(x.promoter)+count(x.supervisor)+count(x.admin),max=Math.max(1,...days.map(tot));
 const est=x=>tot(x)*KB_PER_OPEN;
 const today=days[days.length-1]||{},esc=s=>String(s).replace(/[&<>]/g,'');
 const bars=days.map((x,i)=>{const dt=new Date(String(x.day).slice(0,10)+'T12:00:00'),lab=i===days.length-1?'اليوم':DAYS[dt.getDay()];
  return `<div style="flex:1;text-align:center"><div style="height:64px;display:flex;align-items:flex-end;justify-content:center"><div style="width:68%;height:${Math.round(tot(x)/max*60)+4}px;border-radius:6px 6px 2px 2px;background:${i===days.length-1?'#2f7d6a':'#8fb3c9'}"></div></div><div style="font-size:11px;margin-top:3px">${tot(x)}</div><div style="font-size:10px;opacity:.7">${lab}</div></div>`}).join('');
 const box='padding:10px;text-align:center;border:1px solid var(--yx2-line,#a6b5c9);border-radius:12px';
 host.innerHTML=`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0"><div style="${box}"><div style="font-size:11px;opacity:.7">مرات الفتح اليوم</div><div style="font-size:26px;font-weight:800">${tot(today)}</div></div><div style="${box}"><div style="font-size:11px;opacity:.7">نقل الاستضافة التقديري اليوم</div><div style="font-size:26px;font-weight:800" dir="ltr">${fmtMB(est(today))}</div></div></div>
 <div style="font-size:12px;margin:6px 0 2px">آخر 7 أيام (عدد مرات فتح التطبيق)</div><div style="display:flex;gap:4px;direction:rtl;margin:4px 0 10px">${bars}</div>
 <div style="font-size:12px;margin:4px 0">الشهر الحالي: <b>${count(d.month)}</b> فتحة ≈ <b dir="ltr">${fmtMB((d.month||0)*(KB_PER_OPEN))}</b> (تقدير)</div>
 <div style="font-size:11px;opacity:.75;line-height:1.6">المصدر: عدّاد داخل التطبيق (يوم + دور فقط، بدون أسماء أو أجهزة). التقدير = عدد الفتحات × حجم الفتح المتكرر (<span dir="ltr">${KB_PER_OPEN} KB</span>). الاستضافة: Cloudflare Pages. هذا تقدير وليس قياسًا من Cloudflare، ولا يشمل الفتح بدون اتصال. آخر تحقق (بتوقيت الرياض): ${esc(stamp)}.</div>`}
function mount(){const existing=document.getElementById('yxUsageCard');
 const s=session();if(!s?.admin){existing?.remove();return;}
 const anchor=document.getElementById('mdTileNotes')||document.getElementById('mdTiles');if(!anchor||existing)return;
 const det=document.createElement('details');det.id='yxUsageCard';det.style.cssText='margin:10px 0;padding:8px 12px;border:1px solid var(--yx2-line,#a6b5c9);border-radius:14px;background:var(--yx2-panel,transparent)';
 det.innerHTML='<summary style="cursor:pointer;font-weight:800;min-height:36px;display:flex;align-items:center">📊 استهلاك التطبيق (للأدمن فقط)</summary><div id="yxUsageBody" style="font-size:13px"></div>';
 anchor.after(det);let loaded=0,busy=false;
 det.addEventListener('toggle',async()=>{if(!det.open||busy||Date.now()-loaded<30000)return;const current=session();if(!current?.admin)return;busy=true;const body=det.querySelector('#yxUsageBody');body.textContent='جاري التحميل…';
  try{const d=await call('yx_usage_card',current);if(!det.isConnected||session()?.bearer!==current.bearer)return;loaded=Date.now();const n=new Date();render(body,d,n.toLocaleString('ar-SA',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Riyadh'}))}catch(e){body.textContent='تعذّر التحميل. حاول لاحقًا.'}finally{busy=false;}})}
function boot(){setTimeout(ping,4000);mount();let q=0;new MutationObserver(()=>{if(q)return;q=setTimeout(()=>{q=0;mount();ping()},500)}).observe(document.documentElement,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
