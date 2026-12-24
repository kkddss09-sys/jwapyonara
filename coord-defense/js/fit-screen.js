/*
 * [레고 조각] js/fit-screen.js — 화면을 빈 띠 없이 꽉 채우기 (폰은 폭·높이 전부, 큰 창은 가운데)
 * 입력: computeScale(vw, vh, baseW, baseH) 또는 install({ rootEl, bus })
 * 출력: #game-root의 배율과 폭·높이, CSS 변수 --gh(배율 안쪽에서 쓰는 화면 높이 px), 낮은 화면이면 클래스 is-short·is-low
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('fitScreen', false) 시 확대 없이 기본 CSS(폭 100%·높이 100dvh)로 돈다
 */
(function (root) {
  'use strict';

  var BASE_W = 380;
  var BASE_H = 640;
  var MAX_SCALE = 1.8;
  var WIDE_H = 760; // 넓은 창에서 게임판의 기준 높이
  var MIN_H = 548;  // 이보다 낮으면 전체를 줄인다
  var MIN_W = 312;

  function computeScale(vw, vh, baseW, baseH) {
    var bw = baseW || BASE_W;
    var bh = baseH || BASE_H;
    if (!vw || !vh || vw <= bw || vh <= bh) return 1;
    var s = Math.min(vw / bw, vh / bh);
    return Math.max(1, Math.min(MAX_SCALE, Math.floor(s * 100) / 100));
  }

  // 화면 전체를 덮는 상자: 폰은 폭·높이를 모두 쓰고, 넓은 창에서는 세로를 꽉 채운 채 가운데 둔다
  function computeBox(vw, vh) {
    var scale = computeScale(vw, vh);
    if (vw / vh > 0.72) scale = Math.max(0.5, Math.min(MAX_SCALE, vh / WIDE_H)); // 태블릿·컴퓨터·가로로 눕힌 폰
    else if (vh / scale < MIN_H) scale = Math.max(0.5, vh / MIN_H);
    if (vw / scale < MIN_W) scale = vw / MIN_W;
    var height = vh / scale;
    var width = Math.min(vw / scale, Math.max(BASE_W, vw / vh > 0.72 ? height * 0.58 : vw / scale));
    return { scale: scale, width: width, height: height, left: Math.max(0, (vw - width * scale) / 2) };
  }

  function install(o) {
    var opts = o || {};
    var rootEl = opts.rootEl || (typeof document !== 'undefined' ? document.getElementById('game-root') : null);
    var bus = opts.bus || null;
    if (!rootEl || typeof window === 'undefined') return null;

    var currentScale = 1;

    function clear() {
      currentScale = 1;
      ['transform', 'transformOrigin', 'width', 'height', 'maxWidth', 'maxHeight', 'position', 'left', 'top', 'margin'].forEach(function (k) { rootEl.style[k] = ''; });
      rootEl.style.removeProperty('--gh');
      rootEl.classList.remove('is-short', 'is-low', 'is-wide');
    }

    function apply() {
      if (bus && !bus.isEnabled('fitScreen')) { clear(); return currentScale; }
      var vw = window.innerWidth || BASE_W;
      var vh = window.innerHeight || BASE_H;
      var box = computeBox(vw, vh);
      currentScale = box.scale;
      var st = rootEl.style;
      st.position = 'absolute';
      st.margin = '0';
      st.maxWidth = st.maxHeight = 'none';
      st.width = box.width + 'px';
      st.height = box.height + 'px';
      st.left = box.left + 'px';
      st.top = '0px';
      st.transform = currentScale === 1 ? '' : 'scale(' + currentScale + ')';
      st.transformOrigin = '0 0';
      st.setProperty('--gh', box.height + 'px');
      rootEl.classList.toggle('is-short', box.height < 740);
      rootEl.classList.toggle('is-low', box.height < 620);
      rootEl.classList.toggle('is-wide', box.left > 1);
      return currentScale;
    }

    window.addEventListener('resize', apply);
    window.addEventListener('orientationchange', function () { window.setTimeout(apply, 120); });
    if (bus) {
      bus.on('module:toggled', function (e) {
        if (e.payload.module === 'fitScreen') apply();
      });
    }

    apply();
    try { window.dispatchEvent(new Event('resize')); } catch (_) {} // 지도·퍼즐 캔버스가 새 크기를 다시 재게 한다
    return {
      apply: apply,
      getScale: function () { return currentScale; }
    };
  }

  var api = {
    BASE_W: BASE_W,
    BASE_H: BASE_H,
    computeScale: computeScale,
    computeBox: computeBox,
    install: install
  };
  root.CoordFitScreen = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
