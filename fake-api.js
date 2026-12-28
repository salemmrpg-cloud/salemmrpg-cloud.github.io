/* YCheck X demo copy — in-browser fake backend.
   No network, no Supabase, no real data. Demo data comes from fake-data.js
   (an anonymised sample: invented store/promoter/supervisor names). */
(function(){
  'use strict';
  var ORIGIN='https://demo.ycheck.local';
  var D=window.__YX_DEMO||{items:[],entries:[],markets:[],proms:[],sups:[]};
  window.__YX_FAKE_ORIGIN=ORIGIN;

  function ok(b){ return new Response(JSON.stringify(b),{status:200,headers:{'Content-Type':'application/json'}}); }
  function todayISO(){ var d=new Date(); return d.toISOString().slice(0,10); }
  function dayDiff(a){ var t=new Date(a+'T00:00:00'); if(isNaN(t)) return null; return Math.round((t-new Date(todayISO()+'T00:00:00'))/864e5); }

  /* entries as the supervisor table expects */
  function entryRows(){
    return D.entries.map(function(e){
      var d=dayDiff(e.exp);
      return {
        time:e.t, market:e.m, city:e.c, sku:e.sku, desc:(itemOf(e.sku)||{}).desc||e.sku,
        ar:(itemOf(e.sku)||{}).ar||'', cat:(itemOf(e.sku)||{}).cat||'أصناف',
        exp:e.exp, expiry:e.exp, left:(d==null?'':d), cs:(+e.ctn||0), ou:(+e.pkt||0), pc:(+e.pcs||0), ctn:e.ctn, pkt:e.pkt, pcs:e.pcs,
        prom:e.prom, sup:e.sup, status:(d!=null&&d<90)?'قريب':'سليم'
      };
    });
  }

  /* markets as the app expects: objects, not bare names */
  var MKT=(function(){
    var AR={'Makkah':'مكة','Taif':'الطائف','Jeddah':'جدة','Riyadh':'الرياض','Madinah':'المدينة','Dammam':'الدمام','Abha':'أبها','Buraidah':'بريدة','Tabuk':'تبوك','Hail':'حائل','Najran':'نجران','Jazan':'جازان'};
    var cityOf={}; D.entries.forEach(function(e){ if(e.m && !cityOf[e.m]) cityOf[e.m]=AR[e.c]||e.c||'مكة'; });
    return D.markets.map(function(m,i){
      return {m:m, c:cityOf[m]||'مكة', ch:'سلسلة '+(1+(i%4)), s:D.sups.length?D.sups[i%D.sups.length]:'مشرف ١', cu:m};
    });
  })();
  var VA={};
  var MYMK=MKT.slice(0,3).map(function(x){return x.m;});
  var ITEMIX={}; D.items.forEach(function(a){ ITEMIX[String(a[1])]=a; });
  function itemOf(sku){ var a=ITEMIX[String(sku)]; return a?{cat:a[0],sku:a[1],desc:a[2],ar:a[6]}:null; }

  /* promoters with today's counts, derived from the sample */
  function promActivity(){
    var per={};
    D.entries.forEach(function(e){
      var k=e.prom+'|'+e.sup;
      if(!per[k]) per[k]={name:e.prom,sup:e.sup,market:e.m,city:e.c,today:0,total:0};
      per[k].total++; if(e.t.slice(0,10)===todayISO()) per[k].today++;
    });
    var list=Object.keys(per).map(function(k){ return per[k]; });
    if(!list.length) list=[{name:'مروج أ',sup:'مشرف ١',market:'سوق ١',city:'مكة',today:0,total:0}];
    /* make sure the demo shows a mix of zero / low / on-target */
    list.forEach(function(p,i){ if(i%3===0) p.today=0; else if(i%3===1) p.today=3; else p.today=12; });
    return {date:todayISO(), proms:list};
  }


  /* bridge rpc names -> handlers */
  var ALIAS={
    y_boot:'getBoot', y_me:'me', y_my_perms:'myPerms', y_prom_activity:'promActivity', y_prom_activity_r:'promActivity',
    y_sup_entries:'getSupEntries', y_my_entries:'getMyEntries', y_list_promoters:'listPromoters', y_list_sups:'listSups',
    y_new_items:'listNewItems', y_market_stock:'getMarketStock', y_photos:'getPhotos', y_weekly:'weekly',
    y_msg_inbox:'msgInbox', y_msg_targets:'msgTargets', y_msg_send:'msgSend', y_msg_unread:'msgUnread', y_msg_read:'msgRead',
    y_follow_up:'followUp', y_fu_list:'fuList', y_change_log:'changeLog', yx_admin_watch:'adminWatch', y_req_list:'listReqs',
    y_market_reqs:'listMarketReqs', y_sup_ping:'ping', yx_unified_login:'login', y_sup_pw_login:'login', y_sup_device_login:'login',
    y_claim:'login', y_check_emp:'login', yx_goal_mine:'goalMine', yx_va_start:'vaStart', yx_mine_markets:'mineMarkets', yx_additional_market_options:'moreMarkets', yx_va_own:'vaOwn', yx_market_before:'marketBefore',
    y_market_history:'marketHistory', yx_market_expiry_alert_60:'expiry60', y_sup_code_get:'codeInfo', y_prom_code_get:'codeInfo', y_sp_list:'emptyList', y_sp_team:'emptyList'
  };
  var LAST_ROLE=(location.pathname.indexOf('/sup')===0)?'supervisor':'promoter';
  window.__UNMAPPED=window.__UNMAPPED||[];
  var R={
    getBoot:function(){
      return {
        items:D.items.map(function(a){ return [a[0],a[1],a[2],a[3],a[4],a[5],a[6]]; }),
        batches:{}, markets:MKT, extra:[], regionName:'تجريبي (بيانات وهمية)'
      };
    },
    checkSup:function(){ return {name:'مشرف تجريبي', region:'all'}; },
    me:function(){ if(LAST_ROLE==='promoter') return {ok:true, ok:true, role:'promoter', name:'مروج أ', emp:'1001', code:'demo', city:(MKT[0]||{}).c, sup:(MKT[0]||{}).s, region:'sa', mk:MYMK, cov:[], sp:[], markets:MYMK};
      return {ok:true, role:'supervisor', name:'مشرف تجريبي', code:'demo', region:'sa', cities:D.markets.slice(), perms:{msg:true,req:true,activity:true,stores:true,pdf:true}}; },
    login:function(){ var sup=(LAST_ROLE==='supervisor');
      return sup ? {ok:true, token:'demo-token', role:'supervisor', name:'مشرف تجريبي', region:'sa', exp:Date.now()+12*36e5}
                 : {ok:true, token:'demo-token', role:'promoter', name:'مروج أ', emp:'1001', code:'demo', city:(MKT[0]||{}).c, sup:(MKT[0]||{}).s, mk:MYMK, cov:[], region:'sa', exp:Date.now()+12*36e5}; },
    mineMarkets:function(){ return MKT.filter(function(x){ return MYMK.indexOf(x.m)>=0; }); },
    moreMarkets:function(){ return MKT.filter(function(x){ return MYMK.indexOf(x.m)<0; }); },
    vaStart:function(b){ var m=(b&&b.meta)||{}; if(m.id) VA[m.id]={digest:m.digest||'', total:D.items.length}; return {ok:true, id:m.id||''}; },
    vaOwn:function(b){ var k=(b&&b.k)||''; var v=VA[k]||{}; return {id:k, digest:v.digest||'', total:v.total||D.items.length, checked:[]}; },
    goalMine:function(b){ return {market:(b&&b.mname)||'', day:todayISO(), count:2, goal:6}; },
    marketBefore:function(){ return D.items.slice(0,40).map(function(a){ return String(a[1]); }); },
    marketHistory:function(){ return D.entries.slice(0,30).map(function(e){ return {sku:e.sku, desc:(itemOf(e.sku)||{}).desc||e.sku, ar:(itemOf(e.sku)||{}).ar||'', exp:e.exp, expiry:e.exp, cs:+e.ctn||0, ou:+e.pkt||0, pc:+e.pcs||0}; }); },
    expiry60:function(b){ return {market:(b&&b.mname)||'', day:todayISO(), count:7}; },
    ping:function(){ return {ok:true}; },
    codeInfo:function(){ return {ok:true, demo:true}; },
    emptyList:function(){ return []; },
    checkAccess:function(){ return {ok:true, role:'s', name:'مشرف تجريبي', region:'all'}; },
    checkEmp:function(){ return {ok:true, role:'p', name:'مروج أ', emp:'1001', code:'demo', city:(MKT[0]||{}).c, sup:(MKT[0]||{}).s, mk:MYMK, cov:[], sp:[]}; },
    myPerms:function(){ return {msg:true, req:true, activity:true, stores:true}; },
    promActivity:promActivity,
    getSupEntries:entryRows,
    getMyEntries:function(){ return entryRows().slice(0,24); },
    listPromoters:function(){ return promActivity().proms; },
    listSups:function(){ return [{name:'مشرف تجريبي', city:'مكة', region:'all'}]; },
    listNewItems:function(){ return D.items.filter(function(a){ return String(a[1]).indexOf('NEW-')===0; }).map(function(a){ return {sku:a[1],desc:a[2],ar:a[6],cat:a[0]}; }); },
    getMarketStock:function(){ return D.items.map(function(a){ return {sku:a[1],desc:a[2],ar:a[6],cat:a[0],qty:12}; }); },
    getPhotos:function(){ return []; },
    weekly:function(){ return {}; },
    msgInbox:function(){ return [{id:'m1',from:'مشرف تجريبي',to:'مروج أ',text:'رسالة تجريبية داخل النسخة التجريبية.',time:todayISO()+' 09:00',read:false,kind:'msg'}]; },
    msgTargets:function(){ return {role:'s', proms:promActivity().proms.map(function(p){ return {who:p.name}; }), sups:[], markets:[]}; },
    msgUnread:function(){ return {n:1}; },
    msgSend:function(b){ var n=(b&&b.ids&&b.ids.length)||0; return {sent:n, demo:true}; },
    msgRead:function(){ return {ok:true}; },
    followUp:function(){ return []; },
    fuList:function(){ return []; },
    changeLog:function(){ return []; },
    adminWatch:function(){ return {rows:[]}; },
    listReqs:function(){ return []; },
    listMarketReqs:function(){ return []; }
  };

  var orig=window.fetch?window.fetch.bind(window):null;
  window.fetch=function(input,init){
    var url=(typeof input==='string')?input:(input&&input.url)||'';
    if(url.indexOf(ORIGIN)!==0){
      if(/^(data|blob):/.test(url)) return orig?orig(input,init):Promise.resolve(ok({}));
      /* nothing else may leave the page: answer locally so the app never thinks it is offline */
      return Promise.resolve(ok({}));
    }
    var m=url.match(/\/rest\/v1\/rpc\/([A-Za-z0-9_]+)/), action=m?m[1]:'';
    var body={}; try{ body=(init&&init.body)?JSON.parse(init.body):{}; }catch(e){}
    var key=action.replace(/^y_/,'').replace(/_([a-z])/g,function(_,c){return c.toUpperCase();});
    (window.__CALLS=window.__CALLS||[]).push(action+' '+JSON.stringify(body).slice(0,120));
    var fn=R[action]||R[key]||R[ALIAS[action]];
    if(!fn){ if(window.console) console.info('[demo] no fake for action:',action); return Promise.resolve(ok(null)); }
    try{ return Promise.resolve(ok(fn(body))); }catch(e){ return Promise.resolve(ok(null)); }
  };
  if(window.console) console.info('[demo] fake backend active — no network, no Supabase');
})();
