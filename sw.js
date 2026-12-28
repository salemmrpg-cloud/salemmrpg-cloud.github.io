/* YCheck X message service worker. No page caching or request proxy. */
'use strict';
const short=(v,n)=>typeof v==='string'?v.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g,'').trim().slice(0,n):'';
function openTarget(p){
 const out=new URL('/',self.location.origin);
 try{
  const raw=short(p.url||p.link||p.path,600);const u=raw?new URL(raw,self.location.origin):out;
  if(u.origin===self.location.origin&&['/','/index.html','/sup','/sup.html'].includes(u.pathname))out.pathname=u.pathname.startsWith('/sup')?'/sup':'/';
  out.hash='msgs';
  const mid=String(p.message_id??p.messageId??(u.origin===out.origin?u.searchParams.get('yxMessage')||'':''));
  if(/^[1-9][0-9]{0,15}$/.test(mid))out.searchParams.set('yxMessage',mid);
 }catch(_){}
 return out.href;
}
const yxPermTapKind='yx-supervisor-permission-tap-v1';
function yxPermTarget(v){
 try{const u=new URL(v?.url||v?.link||v?.path||'',self.location.origin),mid=u.searchParams.get('yxMessage');
  if(u.origin!==self.location.origin||u.pathname!=='/sup'||u.hash!=='#msgs'||u.searchParams.getAll('yxPermNotice').join()!=='1'||u.searchParams.getAll('yxMessage').length!==1||!/^[1-9][0-9]{0,15}$/.test(mid||''))return null;
  const dest=new URL('/sup',self.location.origin);dest.searchParams.set('yxMessage',mid);dest.searchParams.set('yxPermNotice','1');dest.hash='msgs';return {mid,url:dest.href};
 }catch(_){return null;}
}
// Typed receipt ID is retained independently from navigation; never navigate to a supplied URL.
const yxReceiptEvent='yx_supervisor_permission_receipt_r3';
function yxPermissionTarget(data){
 const fromUrl=yxPermTarget(data);
 if(data?.receipt_type!==yxReceiptEvent)return fromUrl;
 const mid=String(data.receipt_id??'');
 if(!/^[1-9][0-9]{0,15}$/.test(mid)||!Number.isSafeInteger(Number(mid)))return null;
 if((data.url||data.link||data.path)&&(!fromUrl||fromUrl.mid!==mid))return null;
 const dest=new URL('/sup',self.location.origin);
 dest.searchParams.set('yxMessage',mid);dest.searchParams.set('yxPermNotice','1');dest.hash='msgs';return {mid,url:dest.href};
}
function yxPermissionContact(p){
 try {const u=new URL(p?.url||'',self.location.origin),id=u.searchParams.get('yxPermContact');return u.origin===self.location.origin&&u.pathname==='/sup'&&!u.hash&&[...u.searchParams].length===1&&/^[1-9][0-9]{0,15}$/.test(id||'')&&Number.isSafeInteger(Number(id))?id:null;}catch(_){return null;}
}
const yxSupPage=href=>{try{const u=new URL(href);return u.origin===self.location.origin&&['/sup','/sup.html'].includes(u.pathname);}catch(_){return false}};
function yxPermMailbox(mode,id){return new Promise((resolve,reject)=>{
 const req=indexedDB.open('ycheck-supervisor-notification-click-v1',1);req.onupgradeneeded=()=>req.result.createObjectStore('tap');req.onerror=()=>reject(req.error);
 req.onsuccess=()=>{const db=req.result,tx=db.transaction('tap','readwrite'),store=tx.objectStore('tap');let pending=null;
  tx.oncomplete=()=>{db.close();resolve(pending)};tx.onerror=tx.onabort=()=>{db.close();reject(tx.error)};
  if(mode==='record'){store.put({id,at:Date.now()},'permission');return;}
  const rd=store.get('permission');rd.onsuccess=()=>{const prev=rd.result,now=Date.now();if(prev&&/^[1-9][0-9]{0,15}$/.test(prev.id||'')&&typeof prev.at==='number'&&prev.at<=now&&now-prev.at<=4*60*1000){pending=prev.id;if(mode==='seen'&&id===prev.id)store.delete('permission');}else store.delete('permission');};
 };
});}
async function yxTapDirect(w,target){
 try{
  const ch=new MessageChannel();return await new Promise(resolve=>{const done=ok=>{clearTimeout(tm);ch.port1.close();resolve(ok)};const tm=setTimeout(()=>done(false),450);
   ch.port1.onmessage=e=>done(e.data?.kind===yxPermTapKind&&e.data?.ok===true&&e.data?.mid===target.mid);try{w.postMessage({kind:yxPermTapKind,mid:target.mid},[ch.port2]);}catch(_){done(false)};
  });
 }catch(_){return false;}
}
async function yxFocus(w){try{await w?.focus();return true;}catch(_){return false;}}
async function yxTryExisting(w,target){
 if(!w)return false;
 if(await yxTapDirect(w,target)){await yxFocus(w);return true;}
 if(typeof w.navigate==='function'){try{const changed=await w.navigate(target.url);if(changed?.url===target.url){await yxFocus(changed);return true;}}catch(_){}}
 return false;
}
async function yxPermClick(target){
 await yxPermMailbox('record',target.mid).catch(()=>{});
 const wins=await self.clients.matchAll({type:'window',includeUncontrolled:true}).catch(()=>[]);
 const exact=wins.find(w=>w.url===target.url);if(exact&&await yxFocus(exact))return;
 const warm=wins.find(x=>yxSupPage(x.url));
 if(await yxTryExisting(warm,target))return;
 if(self.clients.openWindow){try{const result=await self.clients.openWindow(target.url);
  if(result?.url===target.url){await yxFocus(result);return;}
  if(result&&yxSupPage(result.url)&&await yxTryExisting(result,target))return;
 }catch(_){}}
 if(warm)await yxFocus(warm);
}
self.addEventListener('message',event=>{
 const data=event.data;if(data?.kind!==yxPermTapKind||!event.source||!yxSupPage(event.source.url))return;
 if(data.ask==='pending'&&event.ports[0])event.waitUntil(yxPermMailbox('pending').catch(()=>null).then(mid=>event.ports[0].postMessage({kind:yxPermTapKind,mid})));
 if(data.ask==='seen'&&/^[1-9][0-9]{0,15}$/.test(data.mid||''))event.waitUntil(yxPermMailbox('seen',data.mid).catch(()=>{}));
});

self.addEventListener('message',event=>{
 if(event.data?.kind!=='yx-permission-contact-v1'||!event.source||!yxSupPage(event.source.url)||!event.ports[0])return;
 event.ports[0].postMessage({kind:'yx-permission-contact-v1',dismissOnly:true});
});

self.addEventListener('push',event=>{
 let envelope={};try{const v=event.data?.json();if(v&&typeof v==='object')envelope=v;}catch(_){}
 const note=envelope.notification&&typeof envelope.notification==='object'?envelope.notification:{};
 const data=envelope.data&&typeof envelope.data==='object'?envelope.data:{};
 const p={...note,...data,...envelope},title=short(p.title,100)||'YCheck X',body=short(p.body,280)||'لديك تنبيه جديد في يلا شيك X.';
 const permissionTarget=yxPermissionTarget(p),contactId=yxPermissionContact(p);
 const supplied=short(p.tag,100),id=String(p.message_id??p.messageId??'');const tag=(permissionTarget||contactId)?'yx-permission-'+(permissionTarget?.mid||contactId):/^[a-zA-Z0-9_:-]{1,100}$/.test(supplied)?supplied:/^[1-9][0-9]{0,15}$/.test(id)?'yx-message-'+id:'';
 event.waitUntil(self.registration.showNotification(title,{body,lang:'ar',dir:'auto',icon:'/apple-touch-icon-k.png',data:permissionTarget?{url:permissionTarget.url,receipt_type:yxReceiptEvent,receipt_id:permissionTarget.mid}:contactId?{permission_contact:true}:{url:openTarget(p)},...(tag?{tag,renotify:false}:{})}));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();const typed=yxPermissionTarget(event.notification.data);if(typed){event.waitUntil(yxPermClick(typed));return;}if(event.notification.data?.permission_contact===true)return;const target=openTarget(event.notification.data||{});
 event.waitUntil((async()=>{const list=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const w of list){if(w.url===target&&'focus' in w){await w.focus();return;}}if(self.clients.openWindow)await self.clients.openWindow(target);})());
});
