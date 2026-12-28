(function(){
 var el=function(i){return document.getElementById(i)};
 var menu=el('menuBtn'),ov=el('drawerOv'),dr=el('drawer'),items=el('drawerItems'),out=el('empOut');
 if(!menu||!ov||!dr||!items||!out)return;
 function signed(){return !out.classList.contains('hidden');}
 function close(restore){dr.classList.remove('open');ov.classList.add('hidden');menu.setAttribute('aria-expanded','false');if(restore&&signed())menu.focus();setTimeout(function(){if(!dr.classList.contains('open'))dr.classList.add('hidden');},180);}
  var icons={refresh:'<path d="M20 7v5h-5M4 17v-5h5m-5 0a8 8 0 0 1 14-5l2 2M4 15l2 2a8 8 0 0 0 14-5"/>',moon:'<path d="M20.8 14.3A9 9 0 0 1 9.7 3.2a9 9 0 1 0 11.1 11.1Z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1m0-14-1 1M6 18l-1 1"/>',bell:'<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/>',lang:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',exit:'<path d="M10 4H5v16h5m-1-8h12m-4-4 4 4-4 4"/>'};
 function act(icon,label,fn){
   var it=document.createElement('button'); it.type='button'; it.setAttribute('translate','no');
   it.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+icons[icon]+'</svg>';
   it.appendChild(document.createTextNode(label));
   it.addEventListener('click',function(){close(true);fn();});
   items.appendChild(it);
 }

 function build(){
   items.replaceChildren();
   var dark=document.documentElement.classList.contains('dark'),en=document.documentElement.lang==='en';
      act(dark?'sun':'moon',en?(dark?'Light mode':'Dark mode'):(dark?'الوضع النهاري':'الوضع الليلي'),function(){el('themeBtn').click()});
   var bell=el('hdrBell'), bellOn=bell&&bell.classList.contains('on');
   if(bell&&!bell.classList.contains('hidden')) act('bell',en?(bellOn?'Disable notifications':'Enable notifications'):(bellOn?'إيقاف الإشعارات':'تفعيل الإشعارات'),function(){bell.click()});
   act('lang',en?'Change language':'تغيير اللغة',function(){el('langBtn').click()});

   act('exit',en?'Log out':'الخروج',function(){out.click();});
 }
 function open(){if(!signed())return;build();dr.classList.remove('hidden');ov.classList.remove('hidden');menu.setAttribute('aria-expanded','true');requestAnimationFrame(function(){dr.classList.add('open');items.querySelector('button')?.focus({preventScroll:true});});}
 function sync(){var on=signed(),en=document.documentElement.lang==='en';document.documentElement.classList.toggle('yxp-menu-on',on);menu.classList.toggle('hidden',!on);menu.setAttribute('aria-label',en?'Menu':'القائمة');menu.title=menu.getAttribute('aria-label');if(!on)close(false);}
 menu.addEventListener('click',function(){if(dr.classList.contains('open'))close(true);else open();});
 ov.addEventListener('click',function(){close(true);});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&dr.classList.contains('open')){e.preventDefault();close(true);}});
 new MutationObserver(sync).observe(out,{attributes:true,attributeFilter:['class']});
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 sync();
})();
