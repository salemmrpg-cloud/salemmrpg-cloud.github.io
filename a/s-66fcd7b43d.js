
(function(){
 var P=location.pathname,E0=null,hid=0,tm=null;
 var head=function(){return fetch(P,{method:'HEAD',cache:'no-store'}).then(function(r){return r.headers.get('etag')||r.headers.get('last-modified')||null}).catch(function(){return null})};
 var go=function(){try{if(navigator.serviceWorker)navigator.serviceWorker.getRegistration().then(function(r){r&&r.update()}).catch(function(){})}catch(e){}location.reload()};
 var bar=function(){if(document.getElementById('updBar')||!document.body)return;var d=document.createElement('div');d.id='updBar';d.style.cssText='position:fixed;left:10px;right:10px;bottom:14px;z-index:99998;background:#192E5D;color:#fff;border-radius:14px;padding:10px 12px 10px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;font:800 14px Cairo,Tahoma,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35);direction:rtl;border:1px solid #3DDC97';d.innerHTML='<span>🔄 فيه تحديث جديد</span><button type="button" style="border:0;border-radius:999px;background:#3DDC97;color:#0f1d3a;font:800 14px Cairo,Tahoma,sans-serif;padding:7px 16px;cursor:pointer">تحديث</button>';d.querySelector('button').onclick=go;document.body.appendChild(d)};
 var busy=function(){var a=document.activeElement;return !!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))};
 var check=function(longAway){return head().then(function(e){if(E0&&e&&e!==E0){if(longAway&&!busy())go();else bar()}})};
 head().then(function(e){E0=e});
 document.addEventListener('visibilitychange',function(){if(document.hidden){hid=Date.now();return}check(hid&&Date.now()-hid>1800000)});
 setInterval(function(){if(!document.hidden)check(false)},900000);
 var rb=document.getElementById('refreshBtn');if(rb)rb.onclick=function(){rb.classList.add('spin');go()};
})();
