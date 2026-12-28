(() => {
  'use strict';
  // Observe touch; don't intercept, delay, replay, or synthesize activation.
  const selector = 'button, a[href], summary, [role="button"], [role="tab"], input[type="button"], input[type="submit"]';
  const mark = 'data-yx-touch-feedback';
  let current = null, timer = 0;
  function clear() {
    if (current) current.element.removeAttribute(mark);
    current = null;
    if (timer) clearTimeout(timer);
    timer = 0;
  }
  document.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'touch' || !e.isPrimary) return;
    clear();
    const element = e.target instanceof Element && e.target.closest(selector);
    if (!element || element.closest(':disabled,[aria-disabled="true"],[inert]') || element.getAttribute('aria-busy') === 'true') return;
    current = {element, id:e.pointerId, x:e.clientX, y:e.clientY, started:performance.now()};
    element.setAttribute(mark,'pressed');
  }, {capture:true,passive:true});
  document.addEventListener('pointermove', e => {
    if (current?.id === e.pointerId && Math.hypot(e.clientX-current.x,e.clientY-current.y) > 10) clear();
  }, {capture:true,passive:true});
  document.addEventListener('pointercancel', e => {
    if (current?.id === e.pointerId) clear();
  }, {capture:true,passive:true});
  document.addEventListener('pointerup', e => {
    if (current?.id !== e.pointerId) return;
    timer = setTimeout(clear, Math.max(85,220-(performance.now()-current.started)));
  }, {capture:true,passive:true});
  window.addEventListener('pagehide',clear);
  document.addEventListener('visibilitychange',() => { if(document.hidden) clear(); });
})();
