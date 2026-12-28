/* YCheck X — unified reports tab (v1.51 candidate).
   Phone-first: one collapsed filter line + «تعديل» opening a bottom sheet of pill groups,
   cascading المدينة > المشرف > المروّج > الأسواق > الفئات > الأصناف > النوع, then الفترة والصيغة.
   Eleven reports, each with real .xlsx (ExcelJS from /lib/exceljs.min.js) and PDF (print sheet). */
(function () {
  'use strict';
  const el = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tok = () => { try { return window.YXLoginStore.get('ycx.supTokB'); } catch (e) { return null; } };
  const call = async (n, a) => { try { return await window.BR.call(n, a || []); } catch (e) { return { __error: String((e && e.message) || e) }; } };
  const SB = 'https://demo.ycheck.local';
  const KEY = 'demo-publishable-key';
  const isJwt = (v) => typeof v === 'string' && v.startsWith('eyJ');
  const mgrJwt = () => { try { const m = window.YXLoginStore.get('ycx.mgr'); return (m && m.jwt) || null; } catch (e) { return null; } };
  async function srpc(n, body) {
    const t = tok() || '';
    const jwt = isJwt(t) ? (mgrJwt() || t) : null;
    const r = await fetch(SB + '/rest/v1/rpc/' + n, {
      method: 'POST',
      headers: { apikey: KEY, 'Content-Type': 'application/json', Authorization: 'Bearer ' + (jwt || KEY) },
      body: JSON.stringify(Object.assign({ tok: jwt ? '' : t }, body || {}))
    });
    const tx = await r.text();
    let j = null; try { j = tx ? JSON.parse(tx) : null; } catch (e) { j = tx; }
    if (!r.ok) { const e = new Error((j && (j.message || j.error_description)) || 'err'); e.status = r.status; throw e; }
    return j;
  }
  const hasFilters = () => ['city','sup','prom','channel','customer','market','cat','item','type'].some(k => STATE[k]);

  /* rows for an export: the server pages them in when the screen has not loaded them yet */
  async function ensureEntries() {
    if (CACHE.entries.length) return CACHE.entries;
    const all = [];
    for (let off = 0; off < 40000; off += 2000) {
      const page = await srpc('yx_rep_page', { p_kind: 'entries', p_limit: 2000, p_offset: off });
      const rows = Array.isArray(page) ? page : [];
      all.push.apply(all, rows);
      if (rows.length < 2000) break;
    }
    if (all.length) CACHE.entries = all;
    return CACHE.entries;
  }
  const arr = (r) => Array.isArray(r) ? r : (Array.isArray(r && r.rows) ? r.rows : []);
  const pick = (o, ks) => { for (const k of ks) { const v = o && o[k]; if (v !== undefined && v !== null && v !== '') return v; } return ''; };
  const daysLeft = (d) => { const t = Date.parse(d); return isFinite(t) ? Math.floor((t - Date.now()) / 864e5) : null; };

  const CACHE = { entries: [], promoters: [], sups: [], activity: [], goals: [], requests: [], promAct: [] };
  const STATE = { city: '', sup: '', prom: '', channel: '', customer: '', market: '', cat: '', item: '', type: '', period: 'm' };

  /* ---------- cascade options: each level is narrowed by the levels before it ---------- */
  const meta = (market) => (CACHE.meta && CACHE.meta.get(market)) || { ch: '', cu: '' };
  const entriesAfter = (keys) => CACHE.entries.filter(r =>
    (!keys.includes('channel') || !STATE.channel || meta(r.market).ch === STATE.channel) &&
    (!keys.includes('customer') || !STATE.customer || meta(r.market).cu === STATE.customer) &&
    (!keys.includes('city') || !STATE.city || r.market && cityOf(r) === STATE.city) &&
    (!keys.includes('sup') || !STATE.sup || r.supervisor === STATE.sup) &&
    (!keys.includes('prom') || !STATE.prom || r.promoter === STATE.prom) &&
    (!keys.includes('market') || !STATE.market || r.market === STATE.market) &&
    (!keys.includes('cat') || !STATE.cat || r.cat === STATE.cat));
  const cityOf = (r) => (CACHE.marketCity && CACHE.marketCity.get(r.market)) || r.city || '';
  const uniq = (a) => [...new Set(a.filter(Boolean))].sort((x, y) => String(x).localeCompare(String(y), 'ar'));

  function options(level) {
    const order = ['city', 'sup', 'prom', 'channel', 'customer', 'market', 'cat', 'item'];
    const before = order.slice(0, order.indexOf(level));
    const rows = entriesAfter(before);
    if (level === 'city') return uniq(rows.map(cityOf));
    if (level === 'sup') return uniq(rows.map(r => r.supervisor));
    if (level === 'prom') return uniq(rows.map(r => r.promoter));
    if (level === 'channel') return uniq(rows.map(r => meta(r.market).ch));
    if (level === 'customer') return uniq(rows.map(r => meta(r.market).cu));
    if (level === 'market') return uniq(rows.map(r => r.market));
    if (level === 'cat') return uniq(rows.map(r => r.cat));
    if (level === 'item') return uniq(rows.map(r => r.desc || r.sku)).slice(0, 12);
    return [];
  }

  const LABEL = { city: 'المدينة', sup: 'المشرف', prom: 'المروّج', channel: 'القناة', customer: 'العميل', market: 'الأسواق', cat: 'الفئات', item: 'الأصناف', type: 'النوع' };

  function summaryLine() {
    const on = ['city', 'sup', 'prom', 'channel', 'customer', 'market', 'cat', 'item', 'type'].filter(k => STATE[k]).map(k => STATE[k]);
    const period = { w: 'آخر أسبوع', m: 'آخر شهر', y: 'آخر سنة', c: 'مخصص' }[STATE.period] || 'آخر شهر';
    return `<div class="yr-line" id="yrLine">
      <div><b>${esc(period)}</b><span>${on.length ? ' · ' + esc(on.slice(0, 2).join(' · ')) + (on.length > 2 ? ' +' + (on.length - 2) : '') : ' · كل المشرفين · كل الأسواق'}</span></div>
      <button type="button" class="btn sec" id="yrEdit">تعديل</button></div>`;
  }

  function sheet() {
    const groups = ['city', 'sup', 'prom', 'channel', 'customer', 'market', 'cat', 'item', 'type'].map(k => {
      const opts = k === 'type' ? [['', 'الكل'], ['own', 'سوقي'], ['cover', 'تغطية'], ['support', 'دعم']]
        : [['', 'الكل']].concat(options(k).slice(0, 12).map(v => [v, v]));
      return `<div class="yr-g"><h4>${LABEL[k]}</h4><div class="yr-pills">${opts.map(([v, t]) =>
        `<button type="button" class="yr-pill${STATE[k] === v ? ' on' : ''}" data-k="${k}" data-v="${esc(v)}">${esc(t)}</button>`).join('')}</div></div>`;
    }).join('');
    return `<div class="yr-sheet-wrap" id="yrSheetWrap" hidden><div class="yr-sheet" role="dialog" aria-label="الفلاتر">
      <div class="yr-sheet-h"><b>الفلاتر</b><button type="button" class="btn ghost" id="yrClose">تم</button></div>
      <div class="yr-sheet-b">
        <div class="yr-g"><h4>الفترة</h4><div class="yr-pills">${[['w','أسبوع'],['m','شهر'],['y','سنة'],['c','مخصص']].map(([v,t]) =>
          `<button type="button" class="yr-pill${STATE.period===v?' on':''}" data-k="period" data-v="${v}">${t}</button>`).join('')}</div></div>
        ${groups}
        <button type="button" class="btn" id="yrReset" style="margin:10px 0 4px">إعادة ضبط</button>
      </div></div></div>`;
  }

  /* ---------- reports ---------- */
  const REPORTS = [
    { k: 'entries',  t: 'ملخص الإدخالات', d: 'الإدخالات والأسواق والمروجون', src: 'entries',
      cols: [['التاريخ',['createdAt']],['السوق',['market']],['الصنف',['desc']],['SKU',['sku']],['الفئة',['cat']],
             ['الانتهاء',['expiry']],['كرتون',['cs']],['باكيت',['pc']],['حبة',['ou']],['المروج',['promoter']],['المشرف',['supervisor']]] },
    { k: 'alerts',   t: 'تنبيه الأصناف', d: 'حرج أو منتهي حتى 90 يومًا', src: 'entries',
      cols: [['السوق',['market']],['الصنف',['desc']],['الانتهاء',['expiry']],['المتبقي',['__days']],['كرتون',['cs']],['المشرف',['supervisor']]] },
    { k: 'markets',  t: 'الأسواق والتعيين', d: 'المشرف والموظفون والتغطية', src: 'markets',
      cols: [['السوق',['name']],['المدينة',['city']],['القناة',['__ch']],['العميل',['__cu']],['المشرف',['team']],['الموظف الأساسي',['__primary']],['التغطية',['__coverage']],['النوع',['__type']]] },
    { k: 'sups',     t: 'المشرفون والصلاحيات', d: 'الحسابات وحالة الصلاحيات', src: 'sups',
      cols: [['المشرف',['name']],['المدينة',['city']],['الصلاحيات',['__perms']],['حالة كلمة المرور',['__pw']],['حالة الرمز',['__code']]] },
    { k: 'activity', t: 'نشاط المشرفين', d: 'المؤشر والدخول والمتابعة', src: 'activity',
      cols: [['المشرف',['name']],['المؤشر',['score']],['الإدخالات',['entries']],['الفريق',['team']],['دخلوا',['teamIn']],['آخر دخول',['first']]] },
    { k: 'goals',    t: 'الأهداف', d: 'المحقّق مقابل الهدف اليومي', src: 'goals',
      cols: [['المشرف',['supervisor']],['المدينة',['city']],['المروج',['promoter']],['السوق',['market']],['الهدف',['goal']],['الزيارة',['visit']]] },
    { k: 'visits',   t: 'زيارات المروجين', d: 'زيارات كل مروج في الفترة', src: 'promAct',
      cols: [['التاريخ',['date']],['المروج',['promoter']],['الزيارات',['__visits']],['الأسواق',['__markets']]] },
    { k: 'cartons',  t: 'ترتيب الأسواق بالكراتين', d: 'إجمالي الكراتين لكل سوق', src: 'entries',
      cols: [['السوق',['market']],['كرتون',['__cs']],['باكيت',['__pc']],['حبة',['__ou']],['الإدخالات',['__n']],['المشرف',['supervisor']]] },
    { k: 'requests', t: 'الطلبات الخاصة', d: 'طلبات الجرد وحالتها', src: 'requests',
      cols: [['العنوان',['title']],['المدينة',['city']],['من',['from']],['إلى',['to']],['الحالة',['status']],['الأسواق',['__nmarkets']]] },
    { k: 'category', t: 'تقرير حسب الفئة', d: 'توزيع الإدخالات على الفئات', src: 'entries',
      cols: [['الفئة',['__cat']],['الإدخالات',['__n']],['الأسواق',['__m']],['منتهي',['__exp']]] },
    { k: 'weekly',   t: 'التقرير الأسبوعي', d: 'ملف PDF جاهز للطباعة', src: 'entries', pdfOnly: true,
      cols: [['السوق',['market']],['الإدخالات',['__n']],['منتهي',['__exp']],['المشرف',['supervisor']]] }
  ];

  const marketType = (m) => {
    if ((m.owners || []).some(o => o && (o.note === 'support' || o.reason === 'دعم'))) return 'دعم';
    if ((m.coverage || []).length) return 'تغطية';
    return 'سوقي';
  };

  function rowsFor(rep) {
    const f = STATE;
    const es = entriesAfter(['city', 'sup', 'prom', 'market', 'cat', 'item'])
      .filter(r => !f.item || (r.desc || r.sku) === f.item)
      .filter(r => !f.type || (f.type === 'own' ? !promCovers(r) : f.type === 'cover' ? promCovers(r) : false));
    if (rep.src === 'markets') return CACHE.markets.map(m => ({ ...m,
        __primary: ((m.owners || [])[0] || {}).name || '',
        __coverage: (m.coverage || []).map(c => c.name + (c.reason ? ' (' + c.reason + ')' : '')).join('، '),
        __type: marketType(m), __ch: meta(m.name).ch, __cu: meta(m.name).cu }))
      .filter(r => !f.sup || r.team === f.sup).filter(r => !f.city || r.city === f.city)
      .filter(r => !f.channel || (r.__ch || '') === f.channel)
      .filter(r => !f.customer || (r.__cu || '') === f.customer)
      .filter(r => !f.market || r.name === f.market)
      .filter(r => !f.type || (f.type === 'own' ? r.__type === 'سوقي' : f.type === 'cover' ? r.__type === 'تغطية' : r.__type === 'دعم'));
    if (rep.src === 'sups') return CACHE.sups.map(s => ({ ...s,
        __perms: s.perms ? Object.values(s.perms).filter(Boolean).length + ' من 9' : '',
        __pw: s.hasPw ? 'مفعّلة' : '—', __code: s.hasCode ? 'مفعّل' : '—' }))
      .filter(r => !f.sup || r.name === f.sup).filter(r => !f.city || r.city === f.city);
    if (rep.src === 'activity') return CACHE.activity.filter(r => !f.sup || r.name === f.sup);
    if (rep.src === 'goals') return CACHE.goals.filter(r => (!f.sup || r.supervisor === f.sup) && (!f.city || r.city === f.city) && (!f.prom || r.promoter === f.prom) && (!f.market || r.market === f.market));
    if (rep.src === 'requests') return CACHE.requests.map(r => ({ ...r, __nmarkets: Array.isArray(r.markets) ? r.markets.length : (r.markets || '') }));
    if (rep.src === 'promAct') return CACHE.promAct;
    if (rep.k === 'alerts') return es.map(r => ({ ...r, __days: daysLeft(r.expiry) })).filter(r => r.__days != null && r.__days <= 90).sort((a, b) => a.__days - b.__days);
    if (rep.k === 'category') { const g = new Map();
      es.forEach(r => { const k = r.cat || 'غير مصنّف'; const o = g.get(k) || { __cat: k, __n: 0, __m: new Set(), __exp: 0 }; o.__n++; o.__m.add(r.market); if ((daysLeft(r.expiry) ?? 999) < 0) o.__exp++; g.set(k, o); });
      return [...g.values()].map(o => ({ ...o, __m: o.__m.size })).sort((a, b) => b.__n - a.__n); }
    if (rep.k === 'cartons' || rep.k === 'weekly') { const g = new Map();
      es.forEach(r => { const k = r.market || '—'; const o = g.get(k) || { market: k, supervisor: r.supervisor, __cs: 0, __pc: 0, __ou: 0, __n: 0, __exp: 0 };
        o.__cs += +r.cs || 0; o.__pc += +r.pc || 0; o.__ou += +r.ou || 0; o.__n++; if ((daysLeft(r.expiry) ?? 999) < 0) o.__exp++; g.set(k, o); });
      return [...g.values()].sort((a, b) => b.__cs - a.__cs); }
    return es;
  }
  function promCovers(r) { const p = CACHE.promoters.find(x => x.name === r.promoter); return !!(p && Array.isArray(p.cov) && p.cov.includes(r.market)); }

  /* ---------- exports ---------- */
  const head = (rep) => rep.cols.map(c => c[0]);
  const cell = (rep, row, c) => { const v = c[1][0].startsWith('__') ? row[c[1][0]] : pick(row, c[1]); return v == null ? '' : v; };
  const body = (rep, rows) => rows.map(r => rep.cols.map(c => cell(rep, r, c)));

  async function loadExcel() {
    if (window.ExcelJS) return window.ExcelJS;
    await new Promise((res, rej) => { const s = document.createElement('script'); s.src = (window.__libBase || '') + '/lib/exceljs.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    return window.ExcelJS;
  }

  async function buildXlsx(rep, rows) {
    const XLSX = await loadExcel();
    const wb = new XLSX.Workbook(), ws = wb.addWorksheet(rep.t.slice(0, 28));
    ws.views = [{ rightToLeft: true }];
    ws.addRow(head(rep)).font = { bold: true };
    body(rep, rows).forEach(r => ws.addRow(r));
    ws.columns.forEach((c, i) => { c.width = i === 0 ? 22 : 16; });
    return wb.xlsx.writeBuffer();
  }

  async function xlsx(rep, rows) {
    const buf = await buildXlsx(rep, rows);
    const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'YCheck_' + rep.k + '_' + new Date().toISOString().slice(0, 10) + '.xlsx';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }

  const PDF_CAP = 400;
  function buildPdfHtml(rep, rows) {
    const total = rows.length;
    const capped = rep.k === 'entries' && total > PDF_CAP;
    if (capped) rows = rows.slice(0, PDF_CAP);
    const note = capped ? `<p class="s">الملف يعرض أول ${PDF_CAP} سطر حسب الفلاتر — ملف Excel فيه كل ${total} سطر.</p>` : '';
    return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${esc(rep.t)}</title>
      <style>body{font:13px/1.6 system-ui,Tahoma,sans-serif;padding:22px;color:#0b1f4d}h1{font-size:17px;margin:0 0 4px}
      .s{color:#667085;margin:0 0 14px}table{width:100%;border-collapse:collapse}th,td{border:1px solid #e4e7ec;padding:5px 7px;text-align:right}
      th{background:#f4f5f7}</style></head><body><h1>${esc(rep.t)}</h1><p class="s">${esc(rep.d)} · ${new Date().toLocaleDateString('ar-SA')}</p>
      ${note}<table><thead><tr>${head(rep).map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>
      ${body(rep, rows).map(r => `<tr>${r.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></body></html>`;
  }

  function pdf(rep, rows) {
    const w = window.open('', '_blank');
    if (!w) return;
    w.document.write(buildPdfHtml(rep, rows));
    w.document.close(); w.focus(); setTimeout(() => w.print(), 400);
  }

  /* ---------- render ---------- */
  function draw() {
    const app = el('repApp');
    if (!app) return;
    app.innerHTML = `<div class="yr-head2"><h2>التقارير</h2></div>
      ${summaryLine()}
      <div class="yr-grid">${REPORTS.map(rep => {
        const n = (!hasFilters() && CACHE.counts && CACHE.counts[rep.k] != null) ? CACHE.counts[rep.k] : rowsFor(rep).length;
        return `<article class="yr-card"><div class="yr-ch"><h3>${esc(rep.t)}</h3><b>${n}</b></div>
          <p>${esc(rep.d)}</p><div class="yr-a">
          ${rep.pdfOnly ? '' : `<button type="button" class="btn sec" data-x="xl" data-k="${rep.k}">Excel</button>`}
          <button type="button" class="btn sec" data-x="pdf" data-k="${rep.k}">PDF</button></div></article>`;
      }).join('')}</div>${sheet()}`;
  }

  document.addEventListener('click', async (e) => {
    if (e.target.closest('#yrEdit')) { el('yrSheetWrap').hidden = false; return; }
    if (e.target.closest('#yrClose') || e.target.id === 'yrSheetWrap') { el('yrSheetWrap').hidden = true; return; }
    if (e.target.closest('#yrReset')) { ['city','sup','prom','channel','customer','market','cat','item','type'].forEach(k => STATE[k] = ''); STATE.period = 'm'; draw(); el('yrSheetWrap').hidden = false; return; }
    const pill = e.target.closest('.yr-pill');
    if (pill) {
      STATE[pill.dataset.k] = pill.dataset.v;
      const order = ['city','sup','prom','channel','customer','market','cat','item','type'];
      const i = order.indexOf(pill.dataset.k);
      if (i >= 0) order.slice(i + 1).forEach(k => STATE[k] = '');   /* cascade: changing a level clears the levels under it */
      draw(); el('yrSheetWrap').hidden = false; return;
    }
    const b = e.target.closest('[data-x]');
    if (b) {
      const rep = REPORTS.find(r => r.k === b.dataset.k); if (!rep) return;
      b.disabled = true;
      try { await ensureEntries(); } catch (e) {}
      b.disabled = false;
      const rows = rowsFor(rep);
      if (!rows.length) { alert('لا توجد بيانات للتحميل'); return; }
      b.disabled = true;
      try { if (b.dataset.x === 'xl') await xlsx(rep, rows); else pdf(rep, rows); }
      finally { b.disabled = false; }
    }
  });

  async function load() {
    if (CACHE.entries.length) { draw(); }          /* instant redraw from the last load, then refresh below */
    const t = tok();
    /* the eleven card numbers come from the server in one small call; the rows follow in the background */
    try {
      const cnt = await srpc('yx_rep_counts', {});
      if (cnt && !cnt.code) { CACHE.counts = cnt; draw(); }
    } catch (e) {}
    const boot = await call('getBoot', ['']);
    const [e1, m1, s1, a1, g1, q1, p1] = await Promise.all([
      call('getSupEntries', [null, t]), call('coverageStores', [t]), call('listSups', [null, t]),
      call('supActivity', [null, t]), call('yxGoalReportToday', [t]), call('spList', [null, t]),
      call('promActivityR', [null, t, new Date(Date.now() - 29 * 864e5).toISOString().slice(0, 10), new Date().toISOString().slice(0, 10)])
    ]);
    CACHE.entries = arr(e1); CACHE.markets = arr(m1); CACHE.sups = arr(s1);
    CACHE.activity = arr(a1 && a1.sups ? a1.sups : a1);
    CACHE.goals = arr(g1); CACHE.requests = arr(q1);
    CACHE.promoters = arr(await call('listPromoters', [null, t]));
    CACHE.marketCity = new Map(CACHE.markets.map(m => [m.name, m.city]));
    CACHE.meta = new Map(((boot && boot.markets) || []).map(m => [m.m, { ch: String(m.ch || '').trim(), cu: String(m.cu || '').trim(), city: String(m.c || '').trim() }]));
    CACHE.promAct = (p1 && Array.isArray(p1.proms) ? p1.proms : arr(p1)).map(x => ({ ...x, __visits: x.visits || x.n || '', __markets: Array.isArray(x.markets) ? x.markets.length : (x.markets || '') }));
    draw();
  }

  window.__yxReportsHub = { load, draw, STATE, CACHE, REPORTS, rowsFor, buildXlsx, buildPdfHtml, body, head, openSheet: () => { el('yrSheetWrap') && (el('yrSheetWrap').hidden = false); } };


  /* ---------- install: take over the reports tab ---------- */
  function yxRepOpen() {
    const a = document.getElementById('repApp');
    if (a) a.innerHTML = '<div class="card hint" id="repSt">جاري تحميل الإدخالات والتقارير… (قد يأخذ نحو ٢٠ ثانية)</div>';
    try { window.scrollTo(0, 0); } catch (e) {}
    load().catch(() => {
      const x = document.getElementById('repApp');
      if (x) x.innerHTML = '<div class="card hint">تعذّر تحميل التقارير — حدّث الصفحة وحاول مرة ثانية.</div>';
    });
  }
  function yxRepInstall() {
    if (window.__openRep !== yxRepOpen) window.__openRep = yxRepOpen;
  }

  /* the app has no التقارير tab of its own: add one beside الحسابات, mirroring what showTab('rep') does */
  const YX_ICO = 'url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cpath%20d%3D%22M4%204v16h16M8%2015v-4m4%204V7m4%208v-6%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E")';
  function hubRows(show) {
    ['subNav', 'logNav'].forEach(id => { const n = document.getElementById(id); if (n) n.classList.toggle('hidden', !show); });
  }
  function yxRepTabOpen() {
    const main = document.querySelector('main');
    if (main) [].forEach.call(main.children, s => { if (s.tagName === 'SECTION' && s.id !== 'v-rep') s.classList.add('hidden'); });
    const vrep = document.getElementById('v-rep'); if (vrep) vrep.classList.remove('hidden');
    [].forEach.call(document.querySelectorAll('.tab'), t => t.classList.toggle('on', t.id === 'yxTabRep'));
    hubRows(false);
    const vb = document.getElementById('visitBar'); if (vb) vb.classList.add('hidden');
    try { window.scrollTo(0, 0); } catch (e) {}
    yxRepOpen();
  }
  /* the home shortcut «التقارير» duplicates the dock tab now: hide it (kept in the markup), and drop the
     «← رجوع» button from the reports header because reports is a top-level tab */
  function yxRepTrim() {
    [].forEach.call(document.querySelectorAll('[data-p1-go="sdReports"]'), b => { b.hidden = true; b.setAttribute('data-yr-moved', '1'); });
    const vrep = document.getElementById('v-rep');
    if (vrep) [].forEach.call(vrep.querySelectorAll('button'), b => {
      if (/رجوع/.test(b.textContent || '')) { b.hidden = true; b.setAttribute('data-yr-moved', '1'); }
    });
  }

  function yxRepTab() {
    if (document.getElementById('yxTabRep')) return;
    const acc = document.getElementById('tabAdminAccounts');
    const sup = document.getElementById('tabSup');
    const anchor = acc || sup;
    if (!anchor || !anchor.parentElement) return;
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'yxTabRep'; b.className = 'tab'; b.textContent = 'التقارير';
    b.style.setProperty('--yxg-ico', YX_ICO);
    b.addEventListener('click', yxRepTabOpen);
    anchor.parentElement.insertBefore(b, anchor.nextSibling);
    const dock = b.parentElement;
    if (dock && !dock.__yxHubBound) {
      dock.__yxHubBound = true;
      dock.addEventListener('click', (e) => {
        const t = e.target.closest('.tab');
        if (t && t.id !== 'yxTabRep') hubRows(true);
      }, true);
    }
  }
  yxRepInstall(); yxRepTab(); yxRepTrim();
  document.addEventListener('DOMContentLoaded', () => { yxRepInstall(); yxRepTab(); yxRepTrim(); });
  setInterval(() => { yxRepInstall(); yxRepTab(); yxRepTrim(); }, 700);
})();
