/* Promoter UI — bento home + one-screen entry, applied on the promoter app only. */
(function(){
  'use strict';
  var R=document.documentElement;
  R.classList.add('pu');
  function LS(k){ try{ return JSON.parse(localStorage.getItem('exp.'+k)||'null'); }catch(e){ return null; } }
  function loggedIn(){ try{ return !!(localStorage.getItem('exp.emp')||localStorage.getItem('exp.visit')); }catch(e){ return false; } }
  var nameAsked=false;
  function askName(){
    if(nameAsked) return; nameAsked=true;
    try{
      fetch('https://demo.ycheck.local/rest/v1/rpc/y_me',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({tok:'demo-token'})}).then(function(r){return r.json();}).then(function(p){
          if(p&&p.name){ try{ localStorage.setItem('pu.name',p.name); }catch(e){} paint(); }
        }).catch(function(){});
    }catch(e){}
  }
  function promoName(){
    try{ var m=(document.body.innerText||'').match(/أهلاً\s+([^\n]+)/); if(m&&m[1]&&m[1].trim()){ localStorage.setItem('pu.name',m[1].trim()); return m[1].trim(); } }catch(e){}
    var v=LS('visit')||{}; if(v&&v.promoter) return v.promoter;
    try{ var c=localStorage.getItem('pu.name'); if(c) return c; }catch(e){}
    var p=LS('empOk')||{}; return p.name||'مروج';
  }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function dayDiff(iso){ var t=new Date(String(iso||'')+'T00:00:00'); if(isNaN(t)) return null;
    var n=new Date(); var today=new Date(n.getFullYear(),n.getMonth(),n.getDate());
    return Math.round((t-today)/864e5); }
  function rows(){
    var D=window.__YX_DEMO||{}; var list=Array.isArray(D.entries)?D.entries.slice():[];
    return list.map(function(e){ return {sku:e.sku, m:e.m, c:e.c, exp:e.exp, ct:+e.ctn||0, t:e.t||'', desc:(function(){
      var it=(D.items||[]).filter(function(a){ return String(a[1])===String(e.sku); })[0];
      return it?(it[6]||it[2]):e.sku; })()}; });
  }
  function buckets(list){
    var b={now:0,d30:0,d60:0,d90:0};
    list.forEach(function(e){ var d=dayDiff(e.exp); if(d==null) return;
      if(d<0) b.now++; else if(d<=30) b.d30++; else if(d<=60) b.d60++; else if(d<=90) b.d90++; });
    return b;
  }
  function greeting(){ var h=new Date().getHours(); return h<12?'صباح الخير':(h<17?'مساء الخير':'مساء الخير'); }
  function build(){
    if(document.getElementById('puHome')) return;
    var sec=document.createElement('section');
    sec.id='puHome';
    sec.innerHTML='<div class="pu-greet"><div><div class="pu-hi" id="puHi">صباح الخير</div>'
      +'<div class="pu-name" id="puName">—</div></div>'
      +'<button class="pu-chat" id="puChat" type="button" aria-label="الرسائل">💬</button></div>'
      +'<div class="pu-hero"><div class="pu-cap">زيارتك الحالية</div>'
      +'<div class="pu-store" id="puStore">اختر سوقك</div>'
      +'<button class="pu-scan" id="puScan" type="button">امسح الباركود</button></div>'
      +'<div class="pu-grid">'
      +'<div class="pu-tile now"><b id="puNow">0</b><span>اسحب الحين</span><small>منتهي أو خطر</small></div>'
      +'<div class="pu-tile d30"><b id="puD30">0</b><span>خلال 30 يوم</span><small>تحتاج متابعة</small></div>'
      +'<div class="pu-tile"><b id="puD60">0</b><span>31 إلى 60 يوم</span><small></small></div>'
      +'<div class="pu-tile"><b id="puD90">0</b><span>61 إلى 90 يوم</span><small></small></div>'
      +'</div>'
      +'<div class="pu-list"><h3>آخر إدخالاتك <bdi id="puTotal"></bdi></h3><div id="puRows"></div></div>';
    var anchor=document.getElementById('subNav')||document.body.lastElementChild;
    anchor.parentNode.insertBefore(sec,anchor);
  }
  function paint(){
    var p=LS('empOk')||{}; var v=LS('visit')||{};
    var nm=promoName();
    var nameEl=document.getElementById('puName'); if(nameEl) nameEl.textContent=nm;
    if(nm==='مروج') askName();
    var hi=document.getElementById('puHi'); if(hi) hi.textContent=greeting();
    var st=document.getElementById('puStore');
    if(st) st.textContent=(v&&v.market)?v.market:(p.city?('اختر سوقك · '+p.city):'اختر سوقك');
    var list=rows(); var b=buckets(list);
    var set=function(id,val){ var e=document.getElementById(id); if(e) e.textContent=val; };
    set('puNow',b.now); set('puD30',b.d30); set('puD60',b.d60); set('puD90',b.d90);
    set('puTotal', list.length? list.length+' إدخال':'');
    var box=document.getElementById('puRows'); if(!box) return;
    if(!list.length){ box.innerHTML='<div class="pu-empty">ما فيه إدخالات بعد.</div>'; return; }
    var last=list.slice().sort(function(a,b2){ return String(b2.t).localeCompare(String(a.t)); }).slice(0,3);
    box.innerHTML=last.map(function(e){
      var d=dayDiff(e.exp); var ok=(d!=null&&d>=90);
      return '<div class="pu-row"><span class="pu-pill">'+(ok?'سليم':'قريب')+'</span>'
        +'<div class="pu-it"><b>'+esc(e.desc)+'</b><span>'+esc(e.c||'')+' · '+esc(e.ct)+' · '+esc(e.exp||'')+'</span></div></div>';
    }).join('');
  }
  function showHome(on){
    R.classList.toggle('pu-home', !!on);
    var nav=document.getElementById('puTabHome'); if(nav){ nav.classList.toggle('on',!!on); }
    if(on){ ['tabEntry','tabMine'].forEach(function(id){ var b=document.getElementById(id); if(b) b.classList.remove('on'); }); paint(); }
  }
  function clickTab(id){ showHome(false); var b=document.getElementById(id); if(b) b.click(); }
  function nav(){
    var sub=document.querySelector('nav.yxgDock')||document.getElementById('subNav'); if(!sub) return;
    if(document.getElementById('puTabHome')){ Array.prototype.forEach.call(sub.children,function(el){ if(el.id!=='puTabHome'&&el.id!=='tabEntry'&&el.id!=='tabMine'){ el.classList.add('hidden'); el.style.display='none'; } }); return; }
    var home=document.createElement('button');
    home.id='puTabHome'; home.type='button'; home.className='tab';
    home.innerHTML='<span>🏠</span><span>الرئيسية</span>';
    home.addEventListener('click',function(){ showHome(true); });
    sub.insertBefore(home, sub.firstChild);
    // keep only: home, entry, mine in the bar (chat lives in the header)
    Array.prototype.forEach.call(sub.children,function(el){
      if(el.id==='puTabHome'||el.id==='tabEntry'||el.id==='tabMine') return;
      el.classList.add('hidden'); el.style.display='none';
    });
    var chat=document.getElementById('puChat');
    if(chat) chat.addEventListener('click',function(){
      showHome(false);
      var t=Array.prototype.filter.call(sub.children,function(el){ return /الرسائل/.test(el.textContent||''); })[0];
      if(t){ t.style.display=''; t.click(); }
    });
    var scan=document.getElementById('puScan');
    if(scan) scan.addEventListener('click',function(){ clickTab('tabEntry'); });
    Array.prototype.forEach.call(sub.querySelectorAll('#tabEntry,#tabMine'),function(el){
      el.addEventListener('click',function(){ showHome(false); });
    });
  }
  function labels(){
    var save=document.querySelector('#yxSaveActions .btn');
    if(save && save.textContent.trim()!=='حفظ ومسح التالي'){ save.textContent='حفظ ومسح التالي'; }
    var man=document.getElementById('fourManual');
    if(man && man.textContent.trim()!=='امسح الباركود أو اكتب الاسم أو الكود'){
      man.textContent='امسح الباركود أو اكتب الاسم أو الكود';
    }
  }
  function collapse(){
    var det=document.getElementById('detCard'); if(!det||document.getElementById('puMoreTop')) return;
    var ids=['dayAlert','yxDGProm','yxVisitContinue','cvPanel','yxGoalList'];
    var found=ids.map(function(i){ return document.getElementById(i); }).filter(Boolean);
    var steps=document.querySelector('.yxgEntrySteps');
    if(!found.length&&!steps) return;
    var box=document.createElement('details'); box.id='puMoreTop'; box.className='pu-more';
    box.innerHTML='<summary>تفاصيل إضافية</summary>';
    var inner=document.createElement('div'); inner.style.padding='0 14px 14px';
    found.forEach(function(e){ inner.appendChild(e); });
    if(steps) inner.appendChild(steps);
    var presets=document.querySelector('.yxDatePresets'); if(presets) inner.appendChild(presets);
    var lot=document.getElementById('fourLot'); if(lot) inner.appendChild(lot);
    var notes=det.querySelector('.fourNotes'); if(notes) inner.appendChild(notes);
    box.appendChild(inner);
    var save=document.getElementById('fourSave');
    if(save&&save.parentNode) save.parentNode.insertBefore(box, save.nextSibling); else det.appendChild(box);
  }
  function extras(){
    labels(); collapse();
    var det=document.getElementById('detCard'); if(!det||document.querySelector('.pu-more')) return;
    var lot=document.getElementById('fourLot'); var notes=det.querySelector('.fourNotes');
    if(!lot&&!notes) return;
    var d=document.createElement('details'); d.className='pu-more';
    d.innerHTML='<summary>تفاصيل إضافية</summary>';
    var inner=document.createElement('div'); inner.style.padding='0 14px 14px';
    if(lot) inner.appendChild(lot); if(notes) inner.appendChild(notes);
    d.appendChild(inner);
    var save=document.getElementById('fourSave');
    if(save&&save.parentNode) save.parentNode.insertBefore(d, save); else det.appendChild(d);
    var back=document.createElement('a'); back.className='pu-back'; back.href='#'; back.textContent='رجوع للرئيسية';
    back.addEventListener('click',function(ev){ ev.preventDefault(); showHome(true); });
    if(d.parentNode) d.parentNode.insertBefore(back, d.nextSibling);
  }
  function tick(){
    build(); nav(); extras();
    if(loggedIn()) { if(!R.classList.contains('pu-home') && !R.dataset.puTab){ showHome(true); } }
    else { R.classList.remove('pu-home'); }
    paint();
  }
  document.addEventListener('click',function(ev){
    var t=ev.target && ev.target.closest ? ev.target.closest('#tabEntry,#tabMine') : null;
    if(t) R.dataset.puTab='1';
  },true);
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',tick); else tick();
  setInterval(tick,1200);
})();
