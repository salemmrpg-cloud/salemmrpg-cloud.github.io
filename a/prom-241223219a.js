/* YCheck X — two promoter pieces the /sup build dropped (v1.47).
   1) the market-request kind «أساسي / تغطية» (the select is #mkReqKind, added to sup.html)
   2) the إدخالاتي tab, which /sup carried hidden in its own markup (un-hidden in sup.html)
   The kind is carried to y_msg_request_market, which already accepts it. Nothing else changes. */
(function () {
  'use strict';
  const SB = 'https://demo.ycheck.local';
  const KEY = 'demo-publishable-key';
  const ptok = () => { try { return window.YXLoginStore.get('ycx.ptok') || ''; } catch (e) { return ''; } };
  const kindNow = () => { const k = document.getElementById('mkReqKind'); return k && k.value === 'cover' ? 'cover' : 'own'; };

  function reqMarket(m, kind) {
    return fetch(SB + '/rest/v1/rpc/y_msg_request_market', {
      method: 'POST',
      headers: { apikey: KEY, 'Content-Type': 'application/json', Authorization: 'Bearer ' + KEY },
      body: JSON.stringify({ tok: ptok(), mname: m, kind: kind })
    }).then(async (r) => {
      const tx = await r.text(); let j = null;
      try { j = tx ? JSON.parse(tx) : null; } catch (e) { j = tx; }
      if (!r.ok) { const e = new Error((j && (j.message || j.error_description)) || 'err'); e.status = r.status; throw e; }
      return j;
    });
  }

  function wrap() {
    if (!window.BR || typeof window.BR.call !== 'function' || window.BR.call.__yxKind) return;
    const orig = window.BR.call.bind(window.BR);
    const wrapped = function (fn, args) {
      if (fn === 'requestMarket' && Array.isArray(args)) {
        const t = args[3], m = args[4];
        if (t === 'change') return Promise.reject(new Error('تغيير السوق غير متاح هنا — اطلب إضافة السوق الجديد أو كلّم مشرفك'));
        return reqMarket(m, kindNow());
      }
      return orig(fn, args);
    };
    wrapped.__yxKind = true;
    window.BR.call = wrapped;
  }

  /* the kind only means something for an add request */
  function sync() {
    const t = document.getElementById('mkReqType'), k = document.getElementById('mkReqKind');
    if (!t || !k || t.__yxKindBound) return;
    t.__yxKindBound = true;
    const upd = () => { k.style.display = t.value === 'change' ? 'none' : ''; };
    t.addEventListener('input', upd); t.addEventListener('change', upd); upd();
  }

  wrap(); sync();
  setTimeout(() => { wrap(); sync(); }, 800);
  setTimeout(() => { wrap(); sync(); }, 2500);
  window.__yxPromoterRestore = { wrap, sync, kindNow };
})();
