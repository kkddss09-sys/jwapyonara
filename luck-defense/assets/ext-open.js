/* 카톡·앱 안 브라우저에서 열렸을 때 기본 브라우저(크롬·사파리)로 옮기는 바로 가기.
   주소 뒤에 ?ext=1 을 붙이면 자동으로 옮긴다(좌표 탐험대와 같은 방식). 붙이지 않아도 앱 안 브라우저면 아래쪽에 '브라우저로 열기' 단추가 뜬다. */
(function () {
  'use strict';
  var ua = navigator.userAgent || '';
  var inApp = /KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\/|DaumApps|; wv\)/i.test(ua);
  if (!inApp) return;
  var android = /Android/i.test(ua);
  var kakao = /KAKAOTALK/i.test(ua);
  var pageUrl = location.origin + location.pathname;
  function chromeUrl() { return 'intent://' + location.host + location.pathname + '#Intent;scheme=https;package=com.android.chrome;end'; }
  function externalUrl() { return 'kakaotalk://web/openExternal?url=' + encodeURIComponent(pageUrl); }
  function openOutside() {
    if (kakao) location.href = externalUrl();
    else if (android) location.href = chromeUrl();
  }
  var want = false;
  try { want = new URLSearchParams(location.search).get('ext') === '1'; } catch (_) {}
  if (want && (kakao || android)) {
    try {
      if (!sessionStorage.getItem('ld-ext-attempted')) {
        sessionStorage.setItem('ld-ext-attempted', '1');
        openOutside();
        return;
      }
    } catch (_) {}
  }
  // 자동 이동이 안 되거나 ext 없이 들어온 경우: 아래쪽 안내 단추 (아이폰 카톡은 자동 이동이 없어 주소 복사 안내)
  function addBanner() {
    if (document.getElementById('ldExtBanner')) return;
    var bar = document.createElement('div');
    bar.id = 'ldExtBanner';
    bar.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;z-index:9999;display:flex;gap:8px;align-items:center;padding:8px 10px;border-radius:12px;background:rgba(20,16,10,.92);color:#fff6dc;font:600 13px/1.3 system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.4)';
    var msg = document.createElement('span');
    msg.style.flex = '1';
    msg.textContent = '앱 안에서는 소리·저장이 불안정할 수 있어요';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.style.cssText = 'border:0;border-radius:8px;padding:7px 10px;background:#f2c14e;color:#3a2606;font:700 13px system-ui,sans-serif';
    btn.textContent = (kakao || android) ? '브라우저로 열기' : '주소 복사';
    btn.addEventListener('click', function () {
      if (kakao || android) { openOutside(); return; }
      try {
        navigator.clipboard.writeText(pageUrl).then(function () { btn.textContent = '복사했어요'; });
      } catch (_) { window.prompt('주소를 복사해 주세요', pageUrl); }
    });
    var close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('aria-label', '닫기');
    close.style.cssText = 'border:0;background:none;color:#fff6dc;font:700 16px system-ui,sans-serif;padding:4px 6px';
    close.textContent = '×';
    close.addEventListener('click', function () { bar.remove(); });
    bar.appendChild(msg); bar.appendChild(btn); bar.appendChild(close);
    document.body.appendChild(bar);
  }
  if (document.body) addBanner(); else document.addEventListener('DOMContentLoaded', addBanner);
})();
