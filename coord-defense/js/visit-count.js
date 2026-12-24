/*
 * [레고 조각] js/visit-count.js — 방문 수 세기 (탐험대와 같은 GA4 ID, file://·localhost 제외)
 * 입력: shouldTrack(locationObj), init(locationObj)
 * 출력: jwapyonara.com 에서만 Google Analytics(G-444W8XPZ1Z) 전송, 로컬/파일에서는 아무것도 안 보냄
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('visitCount', false) 시 방문 수를 세지 않는다
 */
(function (root) {
  'use strict';

  var GA_ID = 'G-444W8XPZ1Z';
  var ALLOWED_HOSTS = ['jwapyonara.com', 'www.jwapyonara.com'];

  function shouldTrack(loc) {
    if (!loc) return false;
    var proto = String(loc.protocol || '');
    var host = String(loc.hostname || '').toLowerCase();
    if (proto === 'file:') return false;
    if (!host || host === 'localhost' || host === '127.0.0.1') return false;
    return ALLOWED_HOSTS.indexOf(host) !== -1;
  }

  function init(loc) {
    var l = loc || (typeof location !== 'undefined' ? location : null);
    if (!shouldTrack(l)) return false;
    if (typeof document === 'undefined' || typeof window === 'undefined') return false;
    if (window.__coordDefenseGaInit) return true;
    window.__coordDefenseGaInit = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);

    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    return true;
  }

  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    init();
  }

  var api = {
    GA_ID: GA_ID,
    ALLOWED_HOSTS: ALLOWED_HOSTS,
    shouldTrack: shouldTrack,
    init: init
  };
  root.CoordVisitCount = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
