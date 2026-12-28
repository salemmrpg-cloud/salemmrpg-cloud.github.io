window.BR=(function(){
const SB='https://demo.ycheck.local',KEY='demo-publishable-key';
const g=k=>{try{return window.YXLoginStore.get('ycx.'+k)}catch(e){return null}},s=(k,v)=>{try{window.YXLoginStore.set('ycx.'+k,v)}catch(e){}};
let ptok=g('ptok')||'',stok=null,mgr=g('mgr')||null; // mgr={jwt,rt}
const later=()=>{throw new Error('هذه الميزة تتوفر في المرحلة القادمة')};
const weakRpc=new Set(['y_boot','y_my_entries','y_market_history','yx_market_before','yx_market_sku_baseline','yx_mine_markets','yx_additional_market_options','yx_mine_rows','yx_market_expiry_alert_60_matches','yx_va_start','yx_va_own','yx_goal_mine','yx_dup_history','yx_dup_qty','yx_va_save','yxq_save','yx_weak_save','y_photos','y_me','yx_va_finish','yx_finish_visit']);
async function http(path,body,bearer){const reqTimed=path.startsWith('/rest/v1/rpc/')&&weakRpc.has(path.split('/').pop());const controller=reqTimed?new AbortController():null,timer=reqTimed?setTimeout(()=>controller.abort(),7500):null;try{const r=await fetch(SB+path,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json',Authorization:'Bearer '+(bearer||KEY)},body:JSON.stringify(body),signal:controller?.signal});const tx=await r.text();let j=null;try{j=tx?JSON.parse(tx):null}catch(e){j=tx}
 if(!r.ok){const e=new Error((j&&(j.message||j.msg||j.error_description))||'err');e.status=r.status;e.rpcCode=j?.code;if(e.message==='YXQ_INCREASE'){try{e.yxq=JSON.parse(j.details)}catch(_){}}throw e}return j}finally{if(timer!==null)clearTimeout(timer);}}
async function rpc(n,a,tok){let bearer=null,t=tok;
 if(typeof t==='string'&&t.startsWith('eyJ')){bearer=g('mgr')?.jwt||t;t=''}
 const body=tok===null?a:{...a,tok:t||''};
 try{return await http('/rest/v1/rpc/'+n,body,bearer)}
 catch(e){if(bearer&&e.status===401&&g('mgr')?.rt){const jwt=await refresh(bearer);return await http('/rest/v1/rpc/'+n,{...a,tok:''},jwt)}throw e}}
let managerRefresh=null;
async function refresh(failedJwt){
 const old=g('mgr');if(!old?.rt)throw new Error('No session to refresh');
 if(old.jwt!==failedJwt)return old.jwt;
 if(!managerRefresh){managerRefresh=(async()=>{
   const r=await http('/auth/v1/token?grant_type=refresh_token',{refresh_token:old.rt});
   const latest=g('mgr');if(!latest?.rt)throw new Error('Session ended');
   if(latest.rt!==old.rt)return latest.jwt;
   if(typeof r?.access_token!=='string'||!r.access_token.startsWith('eyJ')||typeof r?.refresh_token!=='string'||!r.refresh_token)throw new Error('Missing refreshed session');
   mgr={jwt:r.access_token,rt:r.refresh_token};s('mgr',mgr);if(stok&&stok.startsWith('eyJ'))stok=mgr.jwt;return mgr.jwt;
 })().finally(()=>{managerRefresh=null});}
 return managerRefresh;
}
const P=()=>ptok||'';
const supT=a=>a||stok||'';
const F={
 async unifiedOtpLogin(id,otp){
   const val=String(otp).replace(/[٠-٩]/g,x=>x.charCodeAt(0)-0x660).replace(/[۰-۹]/g,x=>x.charCodeAt(0)-0x6f0);
   const em=/@/.test(id),r=em?await rpc('y_sup_mail_verify',{em:id,otp:val},null):await rpc('y_sup_otp_verify',{code:id,otp:val},null);
   if(!r?.ok)return {ok:false};
   if(typeof r.token!=='string'||!r.token||typeof r.name!=='string'||r.region!=='sa')throw new Error('Missing supervisor session');
   window.YXLoginStore.install('supervisor',r.exp,false,{'ycx.supTokB':r.token,'exp.supTok':{token:r.token,name:r.name,region:r.region,exp:r.exp}});
   ptok='';stok=r.token;mgr=null;return {ok:true};
 },
 async unifiedLogin(identifier,secret,remember){
   const id=identifier.trim();
   if(id.includes('@')){
     let tokens;
     try{tokens=await http('/auth/v1/token?grant_type=password',{email:id,password:secret});}
     catch(e){if([400,401,422].includes(e.status))return {ok:false,reason:'invalid'};throw e;}
     if(typeof tokens?.access_token!=='string'||!tokens.access_token.startsWith('eyJ')||typeof tokens?.refresh_token!=='string'||!tokens.refresh_token)throw new Error('Missing sign-in session');
     let perms;
     try{perms=await http('/rest/v1/rpc/y_my_perms',{tok:''},tokens.access_token);}
     catch(e){if([400,401,403].includes(e.status))return {ok:false,reason:'invalid'};throw e;}
     if(perms?.admin!==true)return {ok:false,reason:'invalid'};
     const token=tokens.access_token, exp=Date.now()+12*36e5;
     const verified={jwt:token,rt:tokens.refresh_token};
     window.YXLoginStore.install('manager',exp,remember,{'ycx.mgr':verified,'ycx.supTokB':token,'exp.supTok':{token,name:'المسؤول',region:'all',exp}});
     ptok='';stok=token;mgr=verified;return {ok:true,role:'manager'};
   }
   const r=await rpc('yx_unified_login',{p_identifier:id,p_secret:secret},null);
   if(!r||r.ok!==true)return r;
   if(typeof r.token!=='string'||!r.token||!['promoter','supervisor'].includes(r.role))throw new Error('Missing session');
   if(r.role==='supervisor'){
     if(typeof r.name!=='string'||r.region!=='sa')throw new Error('Invalid supervisor profile');
     window.YXLoginStore.install(r.role,r.exp,remember,{'ycx.supTokB':r.token,'exp.supTok':{token:r.token,name:r.name,region:r.region,exp:r.exp}});
     ptok='';stok=r.token;mgr=null;return {ok:true,role:r.role};
   }
   const d=await rpc('y_me',{},r.token);
   if(!d||!d.ok||typeof d.name!=='string'||!r.emp)throw new Error('Missing promoter profile');
   window.YXLoginStore.install(r.role,r.exp,remember,{'ycx.ptok':r.token,'exp.empOk':{emp:r.emp,code:'*',name:d.name,city:d.city||'',sup:d.sup||'',mk:Array.isArray(d.mk)?d.mk:undefined,cov:Array.isArray(d.cov)?d.cov:[],sp:Array.isArray(d.sp)?d.sp:[]}});
   ptok=r.token;stok=null;mgr=null;return {ok:true,role:r.role,emp:r.emp};
 },
 refreshManagerSession:refresh,
 async setMarketCoverReason(tok,emp,mname,cv,reason){return await rpc('yx_set_market_cover_reason',{emp,mname,cv,reason},supT(tok))},
 async coverageStores(tok){return await rpc('yx_coverage_stores',{},supT(tok))},
 async coverageSetPrimary(tok,mid,pid,rev,reason){return await rpc('yx_set_store_primary',{mid,pid,rev,reason},supT(tok))},
 async decideCoverageMarket(tok,mid,kind,reason){return await rpc('yx_decide_market_kind',{mid,kind,reason},supT(tok))},
 async coverageStock(mname){return await rpc('yx_coverage_stock',{mname},P())},
 async requestCoverageStock(mname,eid,rev,act,c,o,pc,proof){return await rpc('yx_cov_request',{mname,eid,rev,act,c,o,pc,proof:proof||null},P())},
 async updateCoverageStock(mname,eid,rev,act,c,o,pc,proof){if(act==='qty'||act==='out')return await rpc('yxq_cover',{mname,eid,rev,act,c,o,pc,proof:proof||null},P());return await rpc('yx_update_coverage_stock',{mname,eid,rev,act,c,o,pc},P())},
 async getBoot(){return await rpc('y_boot',{},P()||(g('supTokB')||stok||''))},
 async checkAccess(){return true},
 async checkEmp(emp,code){
  const nd=x=>String(x==null?'':x).replace(/[\u0660-\u0669]/g,c=>c.charCodeAt(0)-0x660).replace(/[\u06F0-\u06F9]/g,c=>c.charCodeAt(0)-0x6F0).replace(/\s+/g,'');emp=nd(emp);code=nd(code);
  try{const r=await http('/rest/v1/rpc/p_login',{emp,code});ptok=r.token;s('ptok',ptok)}
  catch(e){if(/suspended/.test(e.message))return{ok:false,reason:'blocked'};if(/locked/.test(e.message))return{ok:false,reason:'locked'};if(e.status&&e.status<500)return{ok:false};throw e}
  return await rpc('y_me',{},ptok)},
 async myMarkets(){return await rpc('y_me',{},P())},
 async claimMarket(PIN,emp,code,m){return await rpc('y_claim',{mname:m},P())},
 async yxVaStart(mname,meta){return await rpc('yx_va_start',{mname,meta},P())},
 async yxVaOwn(k){return await rpc('yx_va_own',{k},P())},
 async saveEntry(e,_pin,proof){const {_yxVisitAudit:meta,...entry}=e;if(meta){try{return await rpc('yx_va_save',{e:entry,proof:proof||null,meta},P())}catch(err){if(err.rpcCode!=='PGRST202')throw err}}return await rpc('yxq_save',{e:entry,proof:proof||null},P())},
 async saveQueuedEntry(e,owner,proof){const st=window.YXLoginStore,profile=st.getLS('exp.empOk',null),token=st.get('ycx.ptok');
  if(!owner||String(profile?.emp??'')!==owner||String(e.emp??'')!==owner||typeof token!=='string'||!token){const error=Error('EMP');error.status=401;throw error;}
  const {_yxVisitAudit:meta,_visit,_bad,_yxqReview,empCode,...entry}=e;
  if(!meta){const error=Error('YX_WEAK_VISIT_UNKNOWN');error.status=400;throw error;}
  return await rpc('yx_weak_save',{e:entry,proof:proof||null,meta},token);
 },
 async withdrawEntry(id){return await rpc('y_withdraw',{eid:id},P())},
 async withdrawnEntries(tok){return await rpc('y_withdrawals',{},supT(tok))},
 async yxDupHistory(mname,sku_key){return await rpc('yx_dup_history',{mname,sku_key},P())},
 async yxDupQty(mid,eid,revision,c,o,pc,proof){return await rpc('yx_dup_qty',{mid,eid,revision,c,o,pc,proof:proof||null},P())},
 async yxMineMarkets(){return await rpc('yx_mine_markets',{},P())},
 async yxMineRows(mid,market_view,cur){return await rpc('yx_mine_rows',cur?{mid,market_view,cursor_at:cur.at,cursor_id:cur.id}:{mid,market_view},P())},
 async yxMineQty(mid,eid,c,o,pc,proof){return await rpc('yx_mine_qty',{mid,eid,c,o,pc,proof:proof||null},P())},
 async yxMineRemove(mid,eid,reason,note){return await rpc('yx_mine_remove',{mid,eid,reason,note:note||''},P())},
 async getMyEntries(){return await rpc('y_my_entries',{},P())},
 async deleteEntry(id,dev,pin,emp,code,reason,note){return await rpc('y_remove_entry',{eid:id,reason:reason||'other',note:note||''},P())},
 async supDeleteEntry(PIN,tok,id,reason,note){return await rpc('y_remove_entry',{eid:id,reason:reason||'other',note:note||''},supT(tok))},
 async deleteExpired(PIN,tok,id,reason,note){return await rpc('y_remove_entry',{eid:id,reason:reason||'other',note:note||''},supT(tok))},
 async msgTargets(tok){return await rpc('y_msg_targets',{},tok?supT(tok):P())},
 async msgInbox(tok){return await rpc('y_msg_inbox',{lim:100},tok?supT(tok):P())},
 async msgOpen(tok,mid){return await rpc('yx_msg_open',{mid},tok?supT(tok):P())},
 async msgReject(tok,mid,why){return await rpc('yx_msg_reject_reason',{mid,why},supT(tok))},
 async msgRejectBatch(tok,ids,why){return await rpc('yx_msg_reject_batch',{ids,why},supT(tok))},
 async msgUnread(tok){return await rpc('y_msg_unread',{},tok?supT(tok):P())},
 async msgRead(tok,ids){return await rpc('y_msg_read',{ids},tok?supT(tok):P())},
 async msgDelete(tok,ids){if(!Array.isArray(ids)||!ids.length)return {deleted:0,kept_pending:0};return await rpc('y_msg_delete',{ids},tok?supT(tok):P())},
 async msgDeleteAll(tok){return await rpc('y_msg_delete_all',{},tok?supT(tok):P())},
 async msgSend(tok,scope,ids,body){return await rpc('y_msg_send',{scope,ids:ids||null,body},tok?supT(tok):P())},
 async msgReply(tok,mid,body){return await rpc('y_msg_reply',{mid,body},tok?supT(tok):P())},
 async additionalMarketOptions(){return await rpc('yx_additional_market_options',{},P())},
 async requestMarket(PIN,emp,code,t,m,old,kind){if(t==='change')throw new Error('تغيير السوق غير متاح هنا — اطلب إضافة السوق الجديد أو كلّم مشرفك');return await rpc('y_msg_request_market',{mname:m,kind:kind==='cover'?'cover':'own'},P())},
 async msgReqMarket(tok,mname,kind){return await rpc('y_msg_request_market',{mname,kind:kind==='cover'?'cover':'own'},tok?supT(tok):P())},
 async reportBarcode(o,PIN,tok){return await rpc('y_msg_report_barcode',{bcode:o.code,bkind:o.kind,bsku:o.sku||'',bname:o.newName||'',bcnt:o.cnt||'',bsize:o.size||''},tok?supT(tok):P())},
 async msgDecide(tok,mid,ok){return await rpc('y_msg_decide',{mid,ok},tok?supT(tok):P())},
 async pushSave(sub){return await rpc('y_push_save',{sub},P()||(g('supTokB')||stok||''))},
 async pushOff(ep){return await rpc('y_push_off',{ep},P()||(g('supTokB')||stok||''))},
 async getPhotos(){return await rpc('y_photos',{},P()||(g('supTokB')||stok||''))},
 async setPhoto(PIN,tok,sku,url){return await rpc('y_set_photo',{psku:sku,url},supT(tok))},
 async itemEdit(PIN,tok,sku,f){return await rpc('y_item_edit',{psku:sku,pname:f.name,pname_ar:f.ar,pcat:f.cat,ppc:f.pc,pcs:f.cs,pou:f.ou},supT(tok))},
 async setItemImg(PIN,tok,sku,data){return await rpc('y_set_photo',{psku:sku,url:data},supT(tok))},
 async weekly(PIN,tok){return await rpc('y_weekly',{},supT(tok))},
 async updateEntryQty(id,PIN,emp,code,cs,ou,pc,proof){return await rpc('yxq_edit',{eid:id,c:cs,o:ou,pc,proof:proof||null},P())},
 async yxGoalMine(mname){return await rpc('yx_goal_mine',{mname},P())},
 async yxGoalInbox(){return await rpc('yx_goal_inbox',{},P())},
 async yxMarketBefore(mname, before_at){return await rpc('yx_market_before',{mname,before_at},P())},
 async getMarketHistory(m){return await rpc('y_market_history',{mname:m},P())},
 async yxMarketExpiryAlert60(mname){return await rpc('yx_market_expiry_alert_60',{mname},P())},
 async yxMarketExpiryAlert60Matches(mname){return await rpc('yx_market_expiry_alert_60_matches',{mname},P())},
 async getMarketStock(PIN,emp,code,m){return await rpc('y_market_stock',{mname:m},P())},
 async finishVisit(o){const a={mname:o.market,finish_key:o.finishKey};if(o.finishKey&&o._yxVisitAudit){try{return await rpc('yx_va_finish',{...a,meta:o._yxVisitAudit},P())}catch(err){if(err.rpcCode!=='PGRST202')throw err}}return o.finishKey?await rpc('yx_finish_visit',a,P()):await rpc('y_finish_visit',{mname:o.market},P())},
 async supSeen(){return true},
 async supOtpStart(PIN,em){return await rpc('y_sup_mail_start',{em},null)},
 async supOtpVerify(PIN,code,otp){const em=/@/.test(code);const r=em?await rpc('y_sup_mail_verify',{em:code,otp},null):await rpc('y_sup_otp_verify',{code,otp},null);if(r&&r.ok){stok=r.token;s('supTokB',stok);if(em&&r.dev)s('supDev',{em:String(code).toLowerCase(),dev:r.dev,exp:r.dexp})}return r},
 async supDeviceLogin(){const d=g('supDev');if(!d||!d.dev||(d.exp&&d.exp<Date.now())){s('supDev',null);return{ok:false}}try{const r=await rpc('y_sup_device_login',{em:d.em,dev:d.dev},null);if(r&&r.ok){stok=r.token;s('supTokB',stok);return r}if(r&&r.ok===false)s('supDev',null);return{ok:false}}catch(e){return{ok:false,offline:true}}},
 async supForgetDevice(){s('supDev',null);return true},
 async supPassLogin(PIN,code,pw){if(!/@/.test(code)){const c=String(code).replace(/[\u0660-\u0669]/g,x=>x.charCodeAt(0)-0x660).replace(/[\u06F0-\u06F9]/g,x=>x.charCodeAt(0)-0x6F0).replace(/\s+/g,'');try{const r=await rpc('y_sup_pw_login',{em:c,pw},null);if(r&&r.ok){stok=r.token;s('supTokB',stok);return r}}catch(_){}return{ok:false}}
  try{const r=await http('/auth/v1/token?grant_type=password',{email:code,password:pw});mgr={jwt:r.access_token,rt:r.refresh_token};s('mgr',mgr);stok=r.access_token;s('supTokB',stok);return{ok:true,token:r.access_token,name:'المسؤول',region:'all',exp:Date.now()+36e5*12}}catch(e){ try{const r=await rpc('y_sup_pw_login',{em:code,pw},null);if(r&&r.ok){stok=r.token;s('supTokB',stok);return r}}catch(_){} return{ok:false}}},
 async supChangePw(PIN,tok,oldpw,newpw){return await rpc('y_sup_change_pw',{oldpw,newpw},tok)},
 async adminSetPass(PIN,tok,pw){const r=await fetch(SB+'/auth/v1/user',{method:'PUT',headers:{apikey:KEY,'Content-Type':'application/json',Authorization:'Bearer '+(mgr&&mgr.jwt||tok)},body:JSON.stringify({password:pw})});if(!r.ok)throw new Error('تعذّر حفظ كلمة المرور');return true},
 async myPerms(PIN,tok){return await rpc('y_my_perms',{},supT(tok))},
 async getSupEntries(PIN,tok){return await rpc('y_sup_entries',{},supT(tok))},
 async supUpdateEntry(PIN,tok,id,f,why){return await rpc('y_edit_entry',{eid:id,f,reason:why||''},supT(tok))},
 async listPromoters(PIN,tok){return await rpc('y_list_promoters',{},supT(tok))},
 async addPromoter(p,PIN,tok){return await rpc('y_add_promoter',{p},supT(tok))},
 async promCodeGet(PIN,tok,emp){return await rpc('y_prom_code_get',{emp},supT(tok))},
 async resetPromCode(PIN,tok,emp){return await rpc('y_reset_code',{emp},supT(tok))},
 async setPromStatus(PIN,tok,emp,on){return await rpc('y_set_status',{emp,on_:!!on},supT(tok))},
 async deletePromoter(PIN,tok,emp){return await rpc('y_delete_promoter',{emp},supT(tok))},
 async deletePromoters(PIN,tok,emps){return await rpc('y_delete_promoters',{emps},supT(tok))},
 async renamePromoter(PIN,tok,emp,nm){return await rpc('y_rename',{emp,nm},supT(tok))},
 async setPromSup(PIN,tok,emp,sp){return await rpc('y_set_sup',{emp,s:sp},supT(tok))},
 async removePromMarket(PIN,tok,emp,m){return await rpc('y_remove_market',{emp,mname:m},supT(tok))},
 async fuList(PIN,tok){return await rpc('y_fu_list',{},supT(tok))},
 async fuSet(PIN,tok,k,on,why,sales){return await rpc('y_fu_set',{kk:k,on_:!!on,...(arguments.length>=5?{why:why||null,sales_ok:sales===true}:{})},supT(tok))},
 async supCodeGet(PIN,tok,name){return await rpc('y_sup_code_get',{sname:name},supT(tok))},
 async supCodeReset(PIN,tok,name){return await rpc('y_sup_code_reset',{sname:name},supT(tok))},
 async addSup(PIN,tok,name,city,phone){return await rpc('y_add_sup',{sname:name,scity:city||'',sphone:phone||''},supT(tok))},
 async editSup2(PIN,tok,name,city,phone,email){return await rpc('y_edit_sup2',{sname:name,scity:city||'',sphone:phone||'',semail:email||''},supT(tok))},
 async setSupPw(PIN,tok,name,pw){return await rpc('y_set_sup_pw',{sname:name,pw},supT(tok))},
 async clearSupPw(PIN,tok,name){return await rpc('y_clear_sup_pw',{sname:name},supT(tok))},
 async deleteSup(PIN,tok,name,dry){return await rpc('y_delete_sup',{sname:name,dry:!!dry},supT(tok))},
 async editSup(PIN,tok,name,city,phone){return await rpc('y_edit_sup',{sname:name,scity:city||'',sphone:phone||''},supT(tok))},
 async listSups(PIN,tok){return await rpc('y_list_sups',{},supT(tok))},
 async setSupPerms(PIN,tok,names,p){return await rpc('y_set_sup_perms',{names,p},supT(tok))},
 async adminSupOtp(PIN,tok,name){return await rpc('y_admin_sup_otp',{sname:name},supT(tok))},
 async listMarketReqs(PIN,tok){return await rpc('y_market_reqs',{},supT(tok))},
 async listNewItems(PIN,tok){return await rpc('y_new_items',{},supT(tok))},
 async listReqs(PIN,tok){return await rpc('y_req_list',{},supT(tok))},
 async decideReq(PIN,tok,mid,ok,e){e=e||{};return await rpc('y_req_decide',{mid,ok,ename:e.name||'',ecat:e.cat||'',ear:e.ar||'',ekind:e.kind||''},supT(tok))},
 async itemsImport(PIN,tok,rows,doit){return await rpc('y_items_import',{rws:rows,doit:!!doit},supT(tok))},
 async promActivity(PIN,tok){return await rpc('y_prom_activity',{},supT(tok))},
 async promActivityR(PIN,tok,a,b){return await rpc('y_prom_activity_r',{d1:String(a),d2:String(b)},supT(tok))},
 async supActivity(PIN,tok){return await rpc('y_sup_activity',{},supT(tok))},
 async changeLog(PIN,tok,kind){return await rpc('y_change_log',{kind:kind||'',lim:1000},supT(tok))},
 async supFollow(PIN,tok,days){return await rpc('y_sup_follow',{days:String(days||7)},supT(tok))},
 async supPing(PIN,tok,a){return await rpc('y_sup_ping',{act:a},supT(tok))},
 async followUp(PIN,tok,days){return await rpc('y_follow_up',{days:String(days||7)},supT(tok))},

 async setPromReason(PIN,tok,emp,r,n,days){return await rpc('y_set_prom_reason',{emp,r,n:n||'',days:String(days||7)},supT(tok))},
 async setNoEntryReason(PIN,tok,mk,r,n,days){return await rpc('y_set_noentry_reason',{mname:mk,r,n:n||'',days:String(days||7)},supT(tok))},
 async addMarket(m,PIN,tok){return await rpc('y_add_market',{m},supT(tok))},
 async spTeam(PIN,tok){return await rpc('y_sp_team',{},supT(tok))},
 async spList(PIN,tok){return await rpc('y_sp_list',{},supT(tok))},
 async spCreate(PIN,tok,r){return await rpc('y_sp_create',{r},supT(tok))},
 async spDecide(PIN,tok,id,ok){return await rpc('y_sp_decide',{rid:id,ok:!!ok},supT(tok))},
 async spClose(PIN,tok,id){return await rpc('y_sp_close',{rid:id},supT(tok))},
 async spData(PIN,tok,id){return await rpc('y_sp_data',{rid:id},supT(tok))},

 async setMarketCover(PIN,tok,emp,m,cv){return await rpc('y_set_market_cover',{emp,mname:m,cv:!!cv},supT(tok))},
 async checkSup(code){return null}
};
return {call:(fn,args)=>{const f=F[fn];if(!f)return Promise.reject(new Error('هذه الميزة تتوفر في المرحلة القادمة'));return f(...args)},
 logout(){ptok='';s('ptok','');stok=null;s('supTokB',null)}};
})();
