/*
 * [레고 조각] js/ext-open.js — 앱 안 브라우저에서 열렸을 때 크롬·사파리로 열기 안내
 * 입력: isInApp(userAgent), init()
 * 출력: ?ext=1 자동 외부 열기 또는 메뉴 단추 아래 안내 띠 표시(게임 단추를 누르면 사라짐)
 * 켜고 끄기: 파일을 빼면 앱 안 브라우저 안내 없이 기본으로 돈다
 */
(function (root) {
  'use strict';

  function isInApp(ua) {
    return /KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\/|DaumApps|; wv\)/i.test(String(ua || ''));
  }

  function init() {
    if (typeof navigator === 'undefined' || typeof window === 'undefined' || typeof document === 'undefined') return false;
    if (typeof location !== 'undefined' && location.protocol === 'file:') return false;
    var ua = navigator.userAgent || '';
    if (!isInApp(ua)) return false;

    var android = /Android/i.test(ua);
    var kakao = /KAKAOTALK/i.test(ua);
    var pageUrl = location.origin + location.pathname;

    function openOutside() {
      if (kakao) location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(pageUrl);
      else if (android) location.href = 'intent://' + location.host + location.pathname + '#Intent;scheme=https;package=com.android.chrome;end';
    }

    var want = false;
    try { want = new URLSearchParams(location.search).get('ext') === '1'; } catch (_) {}
    if (want && (kakao || android)) {
      try {
        if (!sessionStorage.getItem('cd-ext-tried')) {
          sessionStorage.setItem('cd-ext-tried', '1');
          // 화면(뒤에 오는 스크립트)이 다 만들어진 뒤에 넘긴다. 도중에 넘기면 돌아왔을 때 첫 화면이 덜 만들어진다
          var later = function () { setTimeout(openOutside, 300); };
          if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
        }
      } catch (_) {}
    }

    function addBanner() {
      if (document.getElementById('cdExtBanner') || !document.body) return;
      var bar = document.createElement('div');
      bar.id = 'cdExtBanner';
      bar.style.cssText = 'position:fixed;left:8px;right:8px;top:62px;z-index:9999;display:flex;gap:8px;align-items:center;padding:8px 10px;border-radius:12px;background:rgba(15,23,42,0.95);color:#f8fafc;border:1.5px solid #38bdf8;font:700 12px/1.35 system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,0.45)';
      var msg = document.createElement('span');
      msg.style.flex = '1';
      msg.textContent = '이 화면에서는 저장이 안 될 수 있어요. 크롬·사파리로 열면 잘 돼요';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = 'border:0;border-radius:8px;padding:6px 10px;background:#ffd23e;color:#1e293b;font:800 12px system-ui,sans-serif;cursor:pointer;white-space:nowrap';
      btn.textContent = (kakao || android) ? '브라우저로 열기' : '주소 복사';
      btn.addEventListener('click', function () {
        if (kakao || android) { openOutside(); return; }
        try {
          navigator.clipboard.writeText(pageUrl).then(function () { btn.textContent = '복사됨'; });
        } catch (_) { window.prompt('주소를 복사해 주세요', pageUrl); }
      });
      var close = document.createElement('button');
      close.type = 'button';
      close.setAttribute('aria-label', '닫기');
      close.style.cssText = 'border:0;background:none;color:#f8fafc;font:700 16px system-ui,sans-serif;padding:2px 6px;cursor:pointer';
      close.textContent = '×';
      close.addEventListener('click', function () { bar.remove(); });
      bar.appendChild(msg); bar.appendChild(btn); bar.appendChild(close);
      document.body.appendChild(bar);

      // 게임 단추를 하나라도 누르면 띠를 치운다(다른 창의 단추를 가리지 않게). 띠 자신의 단추는 제외
      function onGameClick(e) {
        var el = e.target && e.target.closest ? e.target.closest('button') : null;
        if (!el || bar.contains(el)) return;
        bar.remove();
        document.removeEventListener('click', onGameClick, true);
      }
      document.addEventListener('click', onGameClick, true);
    }

    if (document.body) addBanner();
    else document.addEventListener('DOMContentLoaded', addBanner);
    return true;
  }

  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    init();
  }

  var api = {
    isInApp: isInApp,
    init: init
  };
  root.CoordExtOpen = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
