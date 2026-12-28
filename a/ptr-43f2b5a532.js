/* YCheck X — pointer line replacing the scattered export buttons (v1.47).
   Load after reports-hub.js. For each screen it inserts one line where the export buttons sit and
   hides those buttons; nothing is deleted from the markup, so reverting is removing this file. */
(function () {
  'use strict';
  const TARGETS = [
    { screen: 'v-stores',  btnIds: ['yxmExcel', 'yxmPDF'],                                  label: 'الأسواق' },
    { screen: 'v-sups',    btnIds: ['suXl', 'suPd'],                                        label: 'المشرفون' },
    { screen: 'v-supact',  btnIds: ['saAllPdf'],                                            label: 'نشاط المشرفين' },
    { screen: 'v-goals',   btnIds: ['gXl', 'gPdf', 'gPdf2', 'gShare'],                      label: 'الأهداف' },
    { screen: 'v-spec',    btnIds: ['spXl'],                                                 label: 'الطلبات الخاصة' },
    { screen: 'v-act',     btnIds: ['actPdfBtn', 'actCatBtn'],                              label: 'تقرير النشاط' },
    { screen: 'v-sup',     btnIds: ['sdPdf', 'sdExport'],                                   label: 'الرئيسية' }
  ];

  function line(label) {
    const d = document.createElement('div');
    d.className = 'yr-pointer';
    d.innerHTML = '<span>تقارير ' + label + ' والتصدير صارت في تبويب «التقارير»</span>' +
      '<button type="button" class="btn sec" data-yr-go="1">افتح التقارير</button>';
    return d;
  }

  function goReports() {
    const tab = document.getElementById('yxTabRep');
    if (tab) { tab.click(); return; }
    if (typeof window.__openRep === 'function') { window.__openRep(); }
  }

  function apply() {
    TARGETS.forEach(t => {
      const sec = document.getElementById(t.screen);
      if (!sec) return;
      if (sec.querySelector('.yr-pointer')) return;
      const btn = t.btnIds.map(id => document.getElementById(id)).find(Boolean);
      if (!btn) return;                       /* the screen has no export buttons: nothing to move */
      const host = btn.closest('.toolbar') || btn.parentElement;
      if (!host) return;
      host.parentNode.insertBefore(line(t.label), host.nextSibling);
      t.btnIds.forEach(id => { const b = document.getElementById(id); if (b) { b.hidden = true; b.setAttribute('data-yr-moved', '1'); } });
    });
  }

  document.addEventListener('click', e => { if (e.target.closest('[data-yr-go]')) goReports(); });
  document.addEventListener('DOMContentLoaded', apply);
  document.addEventListener('click', () => setTimeout(apply, 350));
  setTimeout(apply, 1500); setTimeout(apply, 4000); setTimeout(apply, 9000);
  window.__yxPointerLines = { apply, TARGETS };
})();
