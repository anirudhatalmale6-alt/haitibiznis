/* 4 Dec 2026 (Jeffery): someone who came from MsouWout (?from=msouwout) must always be able to go back to the
   MsouWout home, on every page, while moving around. Remembered for this browsing session only. Display only:
   no login, no data, no tracking. */
(function () {
  'use strict';
  try {
    var q = location.search || '';
    if (/[?&]from=msouwout(&|$)/.test(q)) sessionStorage.setItem('msw_return', '1');
    if (sessionStorage.getItem('msw_return') !== '1') return;
  } catch (e) { return; }
  var L = { kr: 'MsouWout', fr: 'MsouWout', en: 'MsouWout', es: 'MsouWout', pt: 'MsouWout' };
  function add() {
    if (document.getElementById('mswReturn')) return;
    var a = document.createElement('a');
    a.id = 'mswReturn'; a.href = 'https://msouwout.com/';
    a.setAttribute('aria-label', 'MsouWout');
    a.textContent = '← ' + (L.kr);
    a.style.cssText = 'position:fixed;left:10px;bottom:calc(150px + env(safe-area-inset-bottom,0px));z-index:2147483000;' +
      'background:#00209F;color:#fff;font:700 13px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:10px 13px;' +
      'border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.25);text-decoration:none;border:2px solid #fff';
    document.body.appendChild(a);
  }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
