window.YXLoginStore=(()=>{
 const managed=new Set(['exp.empOk','exp.supTok','ycx.ptok','ycx.supTokB','ycx.mgr']);
 const marker='ycx.unified.role';
 const read=(store,k)=>{try{return JSON.parse(store.getItem(k)||'null')}catch(_){return null}};
 const clear=()=>{for(const store of [sessionStorage,localStorage])for(const k of [...managed,marker,'ycx.mgr','ycx.supDev'])try{store.removeItem(k)}catch(_){} };
 const picked=()=>{for(const d of [sessionStorage,localStorage]){const m=read(d,marker);if(m)return[d,m];}return null};
 return {
  get(k){const p=managed.has(k)&&picked();return p&&p[1].exp<=Date.now()?null:read(p?p[0]:localStorage,k)},
  getLS(k,fallback){const p=managed.has(k)&&picked();if(p&&p[1].exp<=Date.now())return fallback;const v=(p?p[0]:localStorage).getItem(k);return v===null?fallback:JSON.parse(v)},
  set(k,v){const p=managed.has(k)&&picked();return (p?p[0]:localStorage).setItem(k,JSON.stringify(v))},
  role(){const m=picked()?.[1];return m&&m.exp>Date.now()?m.role:null},
  install(role,exp,remember,values){
   if(!['promoter','supervisor','manager'].includes(role)||!Number.isFinite(exp)||exp<=Date.now()) throw new Error('Invalid session');
   const d=remember?localStorage:sessionStorage;clear();
   try{for(const [k,v] of Object.entries(values)){if(!managed.has(k))throw new Error('Invalid session key');d.setItem(k,JSON.stringify(v));}d.setItem(marker,JSON.stringify({role,exp}));}
   catch(e){ clear(); throw e; }
  },clear
 };
})();
