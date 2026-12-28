(()=>{
 const doc=document, root=doc.documentElement, nav=doc.querySelector('header nav.tabs');
 if(!nav)return;
 // Keep the original controls/listeners; take the dock out of the sticky header paint tree.
 nav.classList.add('yxgDock');doc.body.append(nav);
 const vv=window.visualViewport, standalone=window.matchMedia('(display-mode: standalone)'), fullscreen=window.matchMedia('(display-mode: fullscreen)');
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 let viewportFrame=0,lastGap=-1,keyboardTimer=0,base=0,baseWidth=0;
 if(ios)root.classList.add('yxg-ios-stable');
 function testKeyboard(){
  if(!ios||!vv)return;
  const el=doc.activeElement;
  const editing=el?.matches('textarea,[contenteditable="true"],input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]):not([type="file"]):not([type="range"])')&&!el.readOnly&&!el.disabled&&el.inputMode!=='none';
  const width=root.clientWidth;
  if(width!==baseWidth){baseWidth=width;base=Math.max(root.clientHeight,vv.height);}
  if(!editing&&Math.abs(vv.scale-1)<.08)base=Math.max(base,root.clientHeight,vv.height);
  const keyboard=!!editing&&Math.abs(vv.scale-1)<.08&&Math.max(base,root.clientHeight)-vv.height>Math.max(145,.20*base);
  root.classList.toggle('yxg-dock-keyboard',keyboard);
 }
 function applyViewport(){
  viewportFrame=0;
  root.classList.toggle('yxg-ios-browser',ios&&!navigator.standalone&&!standalone.matches&&!fullscreen.matches);
  if(ios){clearTimeout(keyboardTimer);keyboardTimer=setTimeout(testKeyboard,130);return;}
  const gap=vv&&Math.abs(vv.scale-1)<.08?Math.max(0,Math.round(root.clientHeight-vv.offsetTop-vv.height)):0;
  if(gap!==lastGap){lastGap=gap;root.style.setProperty('--yxg-visual-bottom',gap+'px');}
 }
 function viewportChanged(){if(!viewportFrame)viewportFrame=requestAnimationFrame(applyViewport);}
 for(const [target,event] of [[vv,'resize'],[window,'resize'],[window,'pageshow'],[standalone,'change'],[fullscreen,'change']])target?.addEventListener(event,viewportChanged,{passive:true});
 if(ios){for(const e of ['focusin','focusout'])doc.addEventListener(e,viewportChanged,{passive:true});}
 else vv?.addEventListener('scroll',viewportChanged,{passive:true});
 applyViewport();
 const labels={tabEntry:['إدخال','Entry'],tabMine:['إدخالاتي','My entries'],tabSup:['الرئيسية','Home'],tabFollow:['المتابعة','Follow-up'],tabProm2:['المروجون','Team'],tabAdminAccounts:['الحسابات','Accounts'],tabStores:['الأسواق','Markets'],tabAdd:['الإضافات','Additions'],tabMsgs:['الرسائل','Messages']};
 const textOf=b=>{const text=e=>Array.from(e.childNodes).find(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());const box=b.querySelector('.yxmi-inline');return text(b)||(box&&text(box));};
 const signin=['v-setup','loginCard','v-suplogin'].map(id=>doc.getElementById(id));
 const shown=e=>!!e&&!e.classList.contains('hidden')&&!e.hidden;
 function syncSignin(){root.classList.toggle('yxg-signin',(shown(signin[0])&&shown(signin[1]))||shown(signin[2]));}
 const signObs=new MutationObserver(syncSignin);for(const el of signin)if(el)signObs.observe(el,{attributes:true,attributeFilter:['class','hidden']});syncSignin();
 let scheduled=false;
 function sync(){
  scheduled=false;
  const en=root.lang==='en', va=root.classList.contains('va-prom');
  for(const [id,pair] of Object.entries(labels)){
   const b=doc.getElementById(id);if(!b)continue;
   if(id==='tabEntry'&&!va&&b.classList.contains('hidden'))continue;
   const shown=id==='tabSup'&&va?labels.tabMine:pair;
   const n=textOf(b);if(n&&n.nodeValue.trim()!==shown[+en])n.nodeValue=shown[+en]+' ';
  }
 }
 function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(sync);}}
 new MutationObserver(queue).observe(root,{attributes:true,attributeFilter:['lang','class']});
 new MutationObserver(queue).observe(nav,{childList:true,characterData:true,subtree:true});sync();
})();
