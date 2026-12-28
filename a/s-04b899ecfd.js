
(function(){
 var el=function(i){return document.getElementById(i)};
 var menu=el('menuBtn'),msgB=el('msgBtn'),ov=el('drawerOv'),dr=el('drawer'),items=el('drawerItems'),prom2=el('tabProm2');
 if(!menu||!msgB||!ov||!dr||!items||!prom2) return;
 function vis(b){return b&&!b.classList.contains('hidden')&&b.style.display!=='none'}
 var vaWrap=el('vaWrap'),vaSel=el('vaSel');
 function adminMenu(){return vis(el('sdLogout'))&&window.yxIsManagerSession?.()===true}
 function drawerMode(){return vis(el('tabSup'))&&!vis(el('tabEntry'))}
 function close(){dr.classList.remove('open');ov.classList.add('hidden');setTimeout(function(){if(!dr.classList.contains('open'))dr.classList.add('hidden')},180)}
 var icons={goal:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',refresh:'<path d="M20 7v5h-5M4 17v-5h5m-5 0a8 8 0 0 1 14-5l2 2M4 15l2 2a8 8 0 0 0 14-5"/>',moon:'<path d="M20.8 14.3A9 9 0 0 1 9.7 3.2a9 9 0 1 0 11.1 11.1Z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1m0-14-1 1M6 18l-1 1"/>',bell:'<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/>',lang:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',exit:'<path d="M10 4H5v16h5m-1-8h12m-4-4 4 4-4 4"/>'};
 function act(icon,label,fn){
   var it=document.createElement('button'); it.type='button'; it.setAttribute('translate','no');
   it.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+icons[icon]+'</svg>';
   it.appendChild(document.createTextNode(label));
   it.addEventListener('click',function(){close();fn();});
   items.appendChild(it);
 }
 function build(){
   items.innerHTML='';
   var dark=document.documentElement.classList.contains('dark'), en=document.documentElement.lang==='en';
   act(dark?'sun':'moon',en?(dark?'Light mode':'Dark mode'):(dark?'الوضع النهاري':'الوضع الليلي'),function(){el('themeBtn').click()});
   var bell=el('hdrBell'), bellOn=bell&&bell.classList.contains('on');
   act('bell',en?(bellOn?'Disable notifications':'Enable notifications'):(bellOn?'إيقاف الإشعارات':'تفعيل الإشعارات'),function(){bell.click()});
   act('lang',en?'Change language':'تغيير اللغة',function(){el('langBtn').click()});
   if(adminMenu()){
     if(window.yxPeriodCanOpen?.())act('goal',en?'Goals':'الأهداف',function(){window.yxPeriodOpen?.()});
     if(vaWrap?.classList.contains('on')){
     var row=document.createElement('label');row.className='drawerVaRow';
     row.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M2 12Q6 6 12 6t10 6q-4 6-10 6T2 12Z"/><circle cx="12" cy="12" r="2.5"/></svg>';
     row.appendChild(document.createTextNode(en?'View as':'عرض كـ'));
     var picker=vaSel.cloneNode(true);picker.id='drawerVaSel';picker.value=vaSel.value;
     picker.addEventListener('change',function(){vaSel.value=picker.value;vaSel.dispatchEvent(new Event('change',{bubbles:true}));close()});
     row.appendChild(picker);items.appendChild(row);
     }
   }
   act('exit',en?'Log out':'الخروج',function(){el('sdLogout').click()});
 }
 function open(){build();dr.classList.remove('hidden');ov.classList.remove('hidden');requestAnimationFrame(function(){dr.classList.add('open')})}
 function sync(){
   var signed=drawerMode(), admin=!!adminMenu(), on=signed&&!admin;
   var label=el('tabFollow').firstChild;
   if(document.documentElement.lang==='ar'){var expected=signed?'المتابعة ':'متابعة ';if(label.nodeValue!==expected)label.nodeValue=expected;}
   document.documentElement.classList.toggle('supd',on);
   var canMenu=on||!!adminMenu();
   document.documentElement.classList.toggle('yxdmenu',canMenu);
   menu.classList.toggle('hidden',!canMenu);
   var ownAdmin=signed&&admin&&el('vaBar').classList.contains('hidden');
   if(!ownAdmin&&!el('v-adminWatch').classList.contains('hidden')){el('v-adminWatch').classList.add('hidden');el('adminWatchRows').textContent='';el('adminWatchTiles').textContent='';}
   prom2.classList.toggle('hidden',!signed||admin);
   el('tabAdminAccounts').classList.toggle('hidden',!ownAdmin);
   var storeCan=signed&&window.yxStoresOpen();el('tabStores').classList.toggle('hidden',!storeCan);
   if(!storeCan&&signed&&vis(el('v-stores')))el('tabSup').click();
   if(!ownAdmin&&!el('logNav').classList.contains('hidden')){el('logNav').classList.add('hidden');el('logNav').replaceChildren();}
   if(!ownAdmin&&signed&&(el('tabAdminAccounts').classList.contains('on')||['v-sups','v-supact','v-log'].some(id=>vis(el(id))))){el('tabSup').click();}
   el('sdFollow').classList.toggle('hidden',!ownAdmin);
   window.yxPeriodNavigationChanged?.();
   var ms=vis(el('tabSpec'))||vis(el('tabMsgs'));
   document.documentElement.classList.toggle('yxadmin',admin);
   document.documentElement.classList.toggle('yxmsg',signed);
   msgB.classList.toggle('hidden',!(signed&&ms));
   if(!canMenu) close();
 }
 function badge(){
   var b=el('msgBtnN'); if(b){
     const {n=0,waiting=0}=window.yxMsgBadgeData?.()||{},total=n+waiting;
     const en=document.documentElement.lang==='en';
     b.textContent=total>=10?(total>99?'99+':String(total)):''; b.classList.toggle('yx-msg-dot',total>0&&total<10); b.classList.toggle('hidden',!total);
     const parts=[n?(en?`${n} unread ${n===1?'message':'messages'}`:`${n} رسائل غير مقروءة`):'',waiting?(en?`${waiting} awaiting decision`:`${waiting} طلبات بانتظار قرار`):''].filter(Boolean);
     msgB.setAttribute('aria-label',parts.join(en?', ':'، ')||(en?'Messages':'الرسائل'));
   }
   try{ var vm=el('v-msgs'); msgB.classList.toggle('on',!!(vm&&!vm.classList.contains('hidden')&&drawerMode())); }catch(e){}
 }
 if(vaWrap){
   var vaObs=new MutationObserver(sync);
   vaObs.observe(vaWrap,{attributes:true,attributeFilter:['class']});
   vaObs.observe(el('vaBar'),{attributes:true,attributeFilter:['class']});
   el('vaSel').addEventListener('change',close);
 }
 menu.addEventListener('click',open);
 ov.addEventListener('click',close);
 el('drawerX').addEventListener('click',close);
 document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
 msgB.addEventListener('click',function(){var t=vis(el('tabSpec'))?el('tabSpec'):el('tabMsgs');if(t){close();t.click();window.scrollTo(0,0);badge();}});
 prom2.addEventListener('click',function(){
   window.scrollTo(0,0);
 });
 var tabs=el('tabSup')&&el('tabSup').parentNode;
 if(tabs) new MutationObserver(sync).observe(tabs,{attributes:true,subtree:true,attributeFilter:['class','style']});
 window.yxHeaderMsgBadge=badge;
 new MutationObserver(badge).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 setInterval(badge,3000);
 sync();badge();
})();
