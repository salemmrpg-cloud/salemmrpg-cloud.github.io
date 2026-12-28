// Load only when the user opens the help flow and submits it. No employee
// number is passed to the widget or sent to Cloudflare by this adapter.
window.YXHelpTransport=({siteKey,endpoint,container,widgetLoader,request=fetch})=>{
 if(!siteKey||!endpoint||!container)throw Error('Help intake disabled');
 const url=new URL(endpoint);if(url.origin!=="https://demo.ycheck.local"||url.pathname!=="/functions/v1/yx-login-help")throw Error("Help intake endpoint not configured");
 let loading,widget,resolve,reject,timeout;
 const complete=(kind,value)=>{if(timeout)clearTimeout(timeout);timeout=null;const callback=kind==='ok'?resolve:reject;resolve=reject=null;callback?.(value);};
 const loader=widgetLoader||(()=>new Promise((ok,bad)=>{
  if(window.turnstile)return ok(window.turnstile);
  const script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;
  const timer=setTimeout(()=>{script.remove();bad(Error('Help verification unavailable'));},10000);
  script.onerror=()=>{clearTimeout(timer);bad(Error('Help verification unavailable'));};
  script.onload=()=>{clearTimeout(timer);if(window.turnstile)ok(window.turnstile);else bad(Error('Help verification unavailable'));};document.head.append(script);
 }));
 const challenge=async()=>{
  loading??=loader().catch(e=>{loading=null;throw e;});const api=await loading;
  if(resolve)throw Error('Help verification already in progress');
  if(widget==null){widget=api.render(container,{sitekey:siteKey,action:'login_help',execution:'execute',appearance:'interaction-only',
   callback:t=>complete('ok',t),'error-callback':()=>{complete('error',Error('Help verification failed'));return true;},'expired-callback':()=>complete('error',Error('Help verification expired'))});}
  else api.reset(widget);
  return new Promise((ok,bad)=>{resolve=ok;reject=bad;timeout=setTimeout(()=>complete('error',Error('Help verification timed out')),90000);try{api.execute(widget);}catch(e){complete('error',e);}});
 };
 return {async submit(employee){const proof=await challenge();const r=await request(url,{method:'POST',mode:'cors',credentials:'omit',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({employee,proof}),signal:AbortSignal.timeout(12000)});if(r.status!==202)throw Error('Could not send help request');return true;}};
};

window.YX_HELP_TRANSPORT_CONFIG={siteKey:"0x4AAAAAAG2WN-CKkfWQrfhn",endpoint:"https://demo.ycheck.local/functions/v1/yx-login-help"};
(()=>{
 const config=window.YX_HELP_TRANSPORT_CONFIG;
 if(!config)return;
 const $=s=>document.getElementById(s), help=$('yxHelp');
 if(help){
  const transport=config?window.YXHelpTransport({...config,container:$('yxHelpChallenge')}):null;
  const parts={ar:['نسيت الرمز؟','اكتب رقمك الوظيفي لطلب مساعدة مشرفك في تسجيل الدخول. لا تكتب كلمة المرور أو رمز التحقق.','الرقم الوظيفي','اطلب مساعدة مشرفك','إذا كان الرقم مربوطًا بمشرف، بيظهر له طلب المساعدة في يلا شيك.','اكتب رقمك الوظيفي بالأرقام فقط.','تعذّر إرسال الطلب الآن. حاول مرة ثانية.'],en:['Forgot your code?','Enter your employee number to request sign-in help from your supervisor. Do not enter your password or verification code.','Employee number','Ask my supervisor','If this number is linked to a supervisor, the help request will appear in their YCheck inbox.','Enter your employee number using digits only.','Could not send the request. Try again.']};
  let result=-1; const message=$('yxHelpResult'), id=$('yxHelpId'), btn=$('yxHelpGo');
  const paint=()=>{const c=parts[document.documentElement.lang==='en'?'en':'ar'];for(const [i,key] of ['yxHelpTitle','yxHelpIntro','yxHelpLabel','yxHelpGo'].entries())$(key).textContent=c[i];message.hidden=result<0;message.textContent=result<0?'':c[result];};
  new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});paint();
  help.addEventListener('toggle',()=>{if(!help.open){id.value='';result=-1;paint();const otp=$('yxULOtp'); if(otp)otp.open=false;}});
  id.addEventListener('input',()=>{result=-1;paint();});
  $('yxHelpForm').addEventListener('submit',async ev=>{ev.preventDefault();if(btn.disabled)return;const employee=id.value.trim().replace(/[٠-٩۰-۹]/g,d=>String(d.charCodeAt(0)&15));if(!/^\d{1,12}$/.test(employee)){result=5;paint();id.focus();return;}btn.disabled=true;try{if(!transport)throw Error();await transport.submit(employee);result=4;id.value='';}catch{result=6;}finally{btn.disabled=false;paint();}});
 }
})();
