window.YX_HELP_INBOX_ENABLED=true;
// Common in-app UI. Supply the already authenticated app session via the bridge;
// this code does not know, store, or log any session token.
window.YXHelpInbox = ({load,isSupervisor,root,doc=document,view=window,interval=60000})=>{
 let pending=false,controller=null,result=[],dead=false,version=0;
 const lang=()=>doc.documentElement.lang==='en'?'en':'ar';
 const draw=()=>{
  root.replaceChildren();root.hidden=!result.length||!isSupervisor();if(root.hidden)return;
  const isAr=lang()==='ar';const copy=isAr?['طلبات مساعدة الدخول','طلبات','طلب مساعدة في تسجيل الدخول','تواصل معه عبر القناة المعتادة. لا تشارك كلمة المرور أو رمز التحقق.']:['Sign-in help requests','requests','Sign-in help requested','Follow up through your usual channel. Do not share a password or verification code.'];
  const top=doc.createElement('div');top.className='top';const title=doc.createElement('strong');title.textContent=copy[0];const count=doc.createElement('span');count.className='tag';count.textContent=`${result.length} ${copy[1]}`;top.append(title,count);root.append(top);
  for(const item of result){const notice=doc.createElement('article');const h=doc.createElement('h2');h.textContent=copy[2];const p=doc.createElement('p');p.textContent=item.promoter;
   const time=doc.createElement('time');const d=new Date(item.created_at);time.dateTime=d.toISOString();time.textContent=new Intl.DateTimeFormat(isAr?'ar-SA-u-nu-latn':'en-SA',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Riyadh',calendar:'gregory'}).format(d);
   const small=doc.createElement('p');small.textContent=copy[3];notice.append(h,p,time,small);root.append(notice);}
 };
 const clean=()=>{version++;controller?.abort();controller=null;result=[];draw();};
 const refresh=async()=>{
  if(dead)return;
  if(!isSupervisor()){clean();return;}
  if(doc.hidden||pending)return;
  const mine=++version;controller=new AbortController();pending=true;
  try{const rows=await load({signal:controller.signal});if(mine!==version||!isSupervisor())return;
   result=Array.isArray(rows)?rows.filter(x=>typeof x?.id==='string'&&typeof x?.promoter==='string'&&x.promoter.length<=300&&typeof x?.created_at==='string'&&Number.isFinite(Date.parse(x.created_at))).slice(0,30):[];draw();
  }catch{if(mine===version){result=[];draw();}}
  finally{pending=false;controller=null;}
 };
 const forward=()=>{if(!doc.hidden)void refresh();};
 const observer=new view.MutationObserver(draw);observer.observe(doc.documentElement,{attributes:true,attributeFilter:['lang']});
 doc.addEventListener('visibilitychange',forward);view.addEventListener('focus',forward);const timer=view.setInterval(forward,interval);void refresh();
 return {refresh,clear:clean,dispose(){dead=true;clean();observer.disconnect();doc.removeEventListener('visibilitychange',forward);view.removeEventListener('focus',forward);view.clearInterval(timer);}};
};

(()=>{
 if(!window.YXHelpInbox||!window.YX_HELP_INBOX_ENABLED)return;
 const find=id=>document.getElementById(id), dashboard=find('v-sup');if(!dashboard)return;
 const store=window.YXLoginStore;
 const role=()=>store?.role();
 const isSupervisor=()=>Boolean(window.BR&&store?.get('ycx.supTokB')&&!store.get('ycx.mgr')&&(role()==='supervisor'||(role()==null&&!dashboard.classList.contains('hidden'))));
 const root=document.createElement('aside');root.id='yxHelpInbox';root.hidden=true;root.setAttribute('aria-live','polite');root.setAttribute('aria-label','طلبات مساعدة الدخول');dashboard.prepend(root);
 const inbox=window.YXHelpInbox({root,isSupervisor,load:({signal})=>window.BR.call('loginHelpInbox',[signal])});
 let previous=false;
 const state=()=>{const on=isSupervisor();if(on&&!previous)void inbox.refresh();if(previous&&!on)inbox.clear();previous=on;};
 new MutationObserver(state).observe(dashboard,{attributes:true,attributeFilter:['class']});state();
 find('sdLogout')?.addEventListener('click',()=>{inbox.clear();previous=false;},true);
 window.addEventListener('pagehide',()=>inbox.clear());
 window.addEventListener('pageshow',()=>inbox.refresh());
})();
