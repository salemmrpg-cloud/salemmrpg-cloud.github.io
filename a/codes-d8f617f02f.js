/* YCheck X — «رموز الدخول» section in الحسابات (v1.47).
   Adds its own section beside المشرفين / المروجين in the accounts sub-nav, styled as cards,
   with a masked phone, an editable number per row, a green WhatsApp button, and the confirm sheet.
   Reads listSups / listPromoters. Saving a number calls setStaffPhone(role, key, phone) - a function
   that only exists once the staff phone column is added; until then the UI says it did not save. */
(function () {
  'use strict';
  const el = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tok = () => { try { return window.YXLoginStore.get('ycx.supTokB'); } catch (e) { return null; } };
  const call = async (n, a) => { try { return await window.BR.call(n, a || []); } catch (e) { return { __error: String((e && e.message) || e) }; } };
  const arr = (r) => Array.isArray(r) ? r : (Array.isArray(r && r.rows) ? r.rows : []);
  const digits = (p) => String(p || '').replace(/\D/g, '');
  const mask = (p) => { const d = digits(p); return d.length >= 4 ? 'ينتهي بـ ' + d.slice(-2) : ''; };
  const intl = (p) => { const d = digits(p); if (d.startsWith('966')) return d; if (d.startsWith('0')) return '966' + d.slice(1); return d; };
  const valid = (p) => /^0?5\d{8}$/.test(digits(p));

  /* Manager-only RPCs added for this release (yx_staff_phones / yx_staff_phone_set / yx_staff_code_reset).
     Called directly so the shared bridge stays untouched; the server refuses anyone who is not the manager. */
  const SB = 'https://demo.ycheck.local';
  const KEY = 'demo-publishable-key';
  function mgrJwt() { try { const m = window.YXLoginStore.get('ycx.mgr'); return (m && m.jwt) || null; } catch (e) { return null; } }
  async function srpc(n, args) {
    const t = tok() || '';
    const isJwt = typeof t === 'string' && t.startsWith('eyJ');
    const bearer = isJwt ? (mgrJwt() || t) : KEY;
    const body = isJwt ? (args || {}) : Object.assign({}, args || {}, { tok: t });
    const r = await fetch(SB + '/rest/v1/rpc/' + n, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json', Authorization: 'Bearer ' + bearer }, body: JSON.stringify(body) });
    const tx = await r.text();
    let j = null; try { j = tx ? JSON.parse(tx) : null; } catch (e) { j = tx; }
    if (!r.ok) { const e = new Error((j && (j.message || j.error_description)) || 'err'); e.status = r.status; throw e; }
    return j;
  }
  async function savePhone(role, key, raw) {
    try { return await srpc('yx_staff_phone_set', { p_role: role, p_key: key, p_phone: raw }); }
    catch (e) { return { __error: String((e && e.message) || e) }; }
  }
  async function resetCode(role, key) { return await srpc('yx_staff_code_reset', { p_role: role, p_key: key }); }

  const CSS = `
  .cl-wrap{display:grid;gap:8px}
  .cl-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  .cl-seg{display:inline-flex;background:#f4f5f7;border:1px solid #e4e7ec;border-radius:999px;padding:3px}
  .cl-seg button{border:0;background:transparent;color:#0b1f4d;font:inherit;font-size:12px;font-weight:800;padding:6px 12px;border-radius:999px}
  .cl-seg button.on{background:#0b1f4d;color:#fff}
  .cl-bar input{flex:1;min-width:150px;border:1px solid #e4e7ec;border-radius:10px;padding:8px 10px;font:inherit;font-size:12px}
  .cl-list{display:grid;gap:7px}
  .cl-row{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;background:#fff;border:1px solid #e4e7ec;border-radius:12px;padding:10px 11px}
  .cl-row.cl-nonum{border-style:dashed;background:#fbfcfd}
  .cl-who b{display:block;font-size:13px;font-weight:800;color:#0b1f4d}
  .cl-who span{display:block;font-size:11px;color:#667085;margin-top:2px}
  .cl-editbtn{border:0;background:transparent;color:#0b1f4d;font:inherit;font-size:11px;font-weight:800;padding:3px 0;text-decoration:underline;text-decoration-color:#c8cfda}
  .cl-edit[hidden]{display:none}
  .cl-edit{display:flex;gap:6px;margin-top:6px}
  .cl-edit input{border:1px solid #e4e7ec;border-radius:9px;padding:7px 8px;font:inherit;font-size:12px;width:130px;direction:ltr;text-align:left}
  .cl-wa{border:0;background:#25D366;color:#fff;border-radius:10px;padding:9px 12px;font:inherit;font-size:12px;font-weight:800;display:inline-flex;align-items:center;gap:5px;white-space:nowrap}
  .cl-wa[disabled]{background:#e4e7ec;color:#98a2b3}
  .cl-save{border:1px solid #e4e7ec;background:#fff;color:#0b1f4d;border-radius:9px;padding:7px 10px;font:inherit;font-size:12px;font-weight:800}
  .cl-msg{font-size:11px;margin-top:4px}
  .cl-msg.err{color:#b42318}
  .cl-msg.ok{color:#05603a}
  .cl-sheet{position:fixed;inset:0;background:#0b1f4d66;display:flex;align-items:flex-end;z-index:80}
  .cl-sheet[hidden]{display:none}
  .cl-sheetbox{background:#fff;width:100%;border-radius:16px 16px 0 0;padding:14px}
  .cl-sheetbox h4{margin:0 0 8px;font-size:14px;color:#0b1f4d}
  .cl-warn{background:#fffaeb;border:1px solid #fedf89;border-radius:10px;padding:9px 11px;font-size:12px;line-height:1.6;color:#93370d;margin-bottom:10px}
  .cl-acts{display:flex;gap:7px}
  .cl-acts .btn{flex:1}
  @media(max-width:520px){.cl-row{grid-template-columns:1fr}.cl-wa{width:100%;justify-content:center}}
  `;

  const WA_ICON = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a8.5 8.5 0 0 1-12.7 7.4L3.5 20l1.1-3.7A8.5 8.5 0 1 1 20 11.5Z"/><path d="M8.5 9.5c0 3 2.5 5.5 5.5 5.5"/></svg>';

  let DATA = { sups: [], proms: [] };
  const STATE = { tab: 'sup', q: '', saved: {} };

  function row(p) {
    const ph = STATE.saved[p.roleKey + ':' + p.key] || p.phone || '';
    const has = digits(ph).length >= 4;
    return `<article class="cl-row${has ? '' : ' cl-nonum'}">
      <div class="cl-who"><b>${esc(p.name)}</b>
        <span>${p.role}${p.city ? ' · ' + esc(p.city) : ''}${has ? ' · ' + mask(ph) : ' · ما فيه رقم'}</span>
        <button type="button" class="cl-editbtn">${has ? 'تعديل الرقم' : 'إضافة رقم'}</button>
        <div class="cl-edit" hidden><input placeholder="05xxxxxxxx" inputmode="tel" dir="ltr" value="${has ? esc(ph) : ''}"><button type="button" class="cl-save" data-role="${p.roleKey}" data-key="${esc(p.key)}">حفظ</button></div>
        <div class="cl-msg" data-msg="${p.roleKey}:${esc(p.key)}"></div>
      </div>
      <button type="button" class="cl-wa" data-role="${p.roleKey}" data-key="${esc(p.key)}"${has ? '' : ' disabled'}>${WA_ICON}واتساب</button>
    </article>`;
  }

  function draw() {
    const host = el('clApp');
    if (!host) return;
    const list = (STATE.tab === 'sup' ? DATA.sups : DATA.proms)
      .filter(p => !STATE.q || (p.name + ' ' + p.city).toLowerCase().includes(STATE.q.toLowerCase()));
    host.innerHTML = `<div class="cl-wrap">
      <div class="cl-bar"><div class="cl-seg">
        <button type="button" data-t="sup" class="${STATE.tab === 'sup' ? 'on' : ''}">المشرفون (${DATA.sups.length})</button>
        <button type="button" data-t="prom" class="${STATE.tab === 'prom' ? 'on' : ''}">المروّجون (${DATA.proms.length})</button></div>
        <input id="clQ" placeholder="ابحث باسم أو مدينة…" value="${esc(STATE.q)}"></div>
      <div class="cl-msg ok" id="clTopMsg">${STATE.note ? esc(STATE.note) : ''}</div>
      <div class="cl-list">${list.map(row).join('') || '<p class="hint">ما فيه نتائج.</p>'}</div></div>
      <div class="cl-sheet" id="clSheet" hidden><div class="cl-sheetbox">
        <h4 id="clSheetTitle">إرسال رمز دخول؟</h4>
        <div class="cl-warn">الرمز الحالي يتوقف فورًا، ويطلع الموظف من جهازه، ويحتاج الرمز الجديد عشان يدخل.</div>
        <p class="hint">تنفتح رسالة واتساب جاهزة على رقمه، وأنت تضغط إرسال.</p>
        <div class="cl-msg err" id="clSheetMsg"></div>
        <div class="cl-acts"><button type="button" class="btn" id="clGo">إنشاء رمز وإرسال</button><button type="button" class="btn sec" id="clCancel">إلغاء</button></div>
      </div></div>`;
  }

  document.addEventListener('click', async (e) => {
    const seg = e.target.closest('.cl-seg [data-t]');
    if (seg) { STATE.tab = seg.dataset.t; draw(); return; }
    const eb = e.target.closest('.cl-editbtn');
    if (eb) { const ed = eb.parentElement.querySelector('.cl-edit'); ed.hidden = !ed.hidden; if (!ed.hidden) ed.querySelector('input').focus(); return; }
    const sv = e.target.closest('.cl-save');
    if (sv) {
      const input = sv.parentElement.querySelector('input');
      const v = String(input.value || '').trim();
      const msg = document.querySelector('[data-msg="' + sv.dataset.role + ':' + sv.dataset.key.replace(/"/g, '\\"') + '"]');
      if (!valid(v)) { input.style.borderColor = '#f04438'; if (msg) { msg.className = 'cl-msg err'; msg.textContent = 'اكتب رقم يبدأ بـ 05 وفيه ١٠ أرقام.'; } return; }
      sv.disabled = true;
      const r = await savePhone(sv.dataset.role, sv.dataset.key, v);
      sv.disabled = false;
      if (r && !r.__error) { STATE.saved[sv.dataset.role + ':' + sv.dataset.key] = v; draw(); return; }
      if (msg) {
        msg.className = 'cl-msg err';
        const why = String((r && r.__error) || '');
        msg.textContent = /denied|صلاحي/.test(why) ? 'ما انحفظ — الحفظ للمسؤول فقط.' : 'ما انحفظ — تحقق من الاتصال وحاول مرة ثانية.';
      }
      return;
    }
    const wa = e.target.closest('.cl-wa');
    if (wa && !wa.disabled) {
      const p = [...DATA.sups, ...DATA.proms].find(x => x.roleKey === wa.dataset.role && x.key === wa.dataset.key);
      const sheet = el('clSheet'); sheet._p = p;
      el('clSheetTitle').innerHTML = 'إرسال رمز دخول<span style="display:block;font-size:14px;font-weight:600;opacity:.7;margin-top:4px;direction:ltr">' + esc(p.name) + '</span>';
      sheet.hidden = false; return;
    }
    if (e.target.id === 'clCancel') { el('clSheet').hidden = true; return; }
    if (e.target.id === 'clGo') {
      const p = el('clSheet')._p; if (!p) return;
      const btn = e.target, sm = el('clSheetMsg');
      if (sm) { sm.textContent = ''; }
      btn.disabled = true;
      try {
        const r = await resetCode(p.roleKey, p.key);
        const code = r && r.code ? String(r.code) : '';
        if (!code) throw new Error('ما صار إنشاء رمز');
        const ph = intl(STATE.saved[p.roleKey + ':' + p.key] || p.phone);
        const txt = 'YCheck X — رمز الدخول الجديد: ' + code + '\nالرمز القديم توقف. ادخل من نفس الرابط.';
        window.open('https://wa.me/' + ph + '?text=' + encodeURIComponent(txt), '_blank');
        el('clSheet').hidden = true;
        STATE.note = 'تم إنشاء رمز جديد لـ ' + p.name + ' وفتح واتساب على رقمه';
        draw();
      } catch (err) {
        const why = String((err && err.message) || err);
        if (sm) sm.textContent = /denied|صلاحي/.test(why) ? 'ما صار — الإرسال للمسؤول فقط.' : 'ما صار إنشاء الرمز — تحقق من الاتصال وحاول مرة ثانية.';
      } finally { btn.disabled = false; }
    }
  });
  document.addEventListener('input', (e) => { if (e.target.id === 'clQ') { const v = e.target.value; STATE.q = v; draw(); const q = el('clQ'); if (q) { q.value = v; q.focus(); } } });

  async function load() {
    const t = tok();
    const [sups, proms, phones] = await Promise.all([
      call('listSups', [null, t]), call('listPromoters', [null, t]),
      srpc('yx_staff_phones', {}).catch(() => null)
    ]);
    const pm = new Map((Array.isArray(phones) ? phones : []).map(x => [x.role + ':' + x.key, x.phone || '']));
    DATA = {
      sups: arr(sups).map(s => ({ role: 'مشرف', roleKey: 'sup', key: s.name, name: s.name, city: s.city, phone: s.phone || pm.get('sup:' + s.name) || '' })),
      proms: arr(proms).map(p => ({ role: 'مروّج', roleKey: 'prom', key: p.emp, name: p.name, city: p.city, phone: pm.get('prom:' + p.emp) || '' }))
    };
    return DATA;
  }

  function showCodes() {
    ['v-supact', 'v-prom', 'v-sups', 'v-log'].forEach(id => { const s = el(id); if (s) s.classList.add('hidden'); });
    const ln = el('logNav'); if (ln) ln.classList.add('hidden');
    const c = el('v-codes'); if (c) c.classList.remove('hidden');
    document.querySelectorAll('#subNav button').forEach(b => b.classList.toggle('on', b.id === 'tabCodes'));
    draw(); load().then(draw);
  }

  /* the accounts sub-nav is rebuilt by the app, which drops our button: put it back and keep the section alive */
  function ensureTab() {
    const nav = el('subNav');
    if (nav && !el('tabCodes')) {
      const b = document.createElement('button');
      b.type = 'button'; b.id = 'tabCodes'; b.dataset.yxCodes = '1'; b.textContent = 'رموز الدخول';
      b.addEventListener('click', showCodes);
      nav.appendChild(b);
    }
    if (nav && !nav.__yxCodesBound) {
      nav.__yxCodesBound = true;
      nav.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (b && b.id !== 'tabCodes') { const c = el('v-codes'); if (c) c.classList.add('hidden'); const ln = el('logNav'); if (ln) ln.classList.remove('hidden'); }
      });
    }
    if (!el('v-codes')) {
      const host = el('v-sups') ? el('v-sups').parentElement : (el('v-prom') ? el('v-prom').parentElement : null);
      if (host) {
        const sec = document.createElement('section');
        sec.id = 'v-codes'; sec.className = 'hidden';
        sec.innerHTML = '<div class="card"><h2>رموز الدخول</h2><p class="hint">إرسال رمز دخول على واتساب صاحبه، وتعديل أرقام الموظفين.</p><div id="clApp"></div></div>';
        host.appendChild(sec);
      }
    }
  }

  function mount() {
    if (!document.getElementById('yxCodesCss')) { const st = document.createElement('style'); st.id = 'yxCodesCss'; st.textContent = CSS; document.head.appendChild(st); }
    const host = el('v-sups') ? el('v-sups').parentElement : (el('v-prom') ? el('v-prom').parentElement : null);
    if (!host) return;
    let sec = el('v-codes');
    if (!sec) {
      sec = document.createElement('section');
      sec.id = 'v-codes'; sec.className = 'hidden';
      sec.innerHTML = '<div class="card"><h2>رموز الدخول</h2><p class="hint">إرسال رمز دخول على واتساب صاحبه، وتعديل أرقام الموظفين.</p><div id="clApp"></div></div>';
      host.appendChild(sec);
    }
    ensureTab();
    draw();
    load().then(draw);
  }
  window.__yxCodesLogin = { mount, load, draw, showCodes, STATE, DATA, _set: (d) => { DATA = d; draw(); } };
  setTimeout(mount, 2000);
  setInterval(() => { if (el('subNav') && !el('tabCodes')) ensureTab(); if (!el('v-codes')) ensureTab(); }, 1200);
})();
