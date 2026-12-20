/* 결과 화면 연출 (Claude Opus, 지시30)
 * - LD.on('gameOver') 구독, 장식은 #resultFxLayer 안에만 넣는다.
 * - 점수 카운트업은 #resultScore 위에 겹쳐 그린다(::after, data-rfx-count).
 *   ui.js 도 같은 칸을 카운트업하므로 그 동안 원래 글자는 투명 처리 → 두 숫자가 다투지 않는다.
 *   DOM 텍스트는 엔진/ui.js 가 넣은 최종값, aria-label 은 처음부터 최종값.
 * - 파티클 최대 80개, 1.8초 뒤 파티클·빛줄기·재 정리. 예외는 밖으로 던지지 않는다.
 */
(function () {
  'use strict';
  var MAX_PARTICLES = 80;
  var CLEAN_MS = 1800;
  var timers = [];
  var rafId = 0;

  function $(id) { return document.getElementById(id); }
  function later(fn, ms) { timers.push(setTimeout(function () { try { fn(); } catch (e) {} }, ms)); }
  function reduced() {
    try { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }
  function fmt(n) { return String(Math.round(n)); }

  function reset() {
    timers.forEach(clearTimeout); timers = [];
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    var layer = $('resultFxLayer');
    if (layer) { layer.innerHTML = ''; layer.className = 'result-fx-layer'; }
    var ov = $('resultOverlay');
    if (ov) ov.classList.remove('rfx-win-on', 'rfx-lose-on');
    var sc = $('resultScore');
    if (sc) { sc.classList.remove('rfx-counting', 'rfx-bump', 'rfx-quiet'); sc.removeAttribute('data-rfx-count'); }
  }

  function el(tag, cls, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    return e;
  }

  /* 카운트업: 0.9초, 승리는 마지막에 살짝 튕김 */
  function countUp(target, win, instant) {
    var sc = $('resultScore');
    if (!sc) return;
    sc.setAttribute('aria-label', '최종 점수 ' + fmt(target) + '점');
    if (instant || target <= 0) return;
    sc.classList.add('rfx-counting');
    if (!win) sc.classList.add('rfx-quiet');
    sc.setAttribute('data-rfx-count', '0');
    var dur = win ? 900 : 1100;
    var t0 = null;
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var e = win ? 1 - Math.pow(1 - p, 3) : 1 - Math.pow(1 - p, 2);
      sc.setAttribute('data-rfx-count', fmt(target * e));
      if (p < 1) { rafId = requestAnimationFrame(step); return; }
      rafId = 0;
      sc.setAttribute('data-rfx-count', fmt(target));
      if (win) { sc.classList.add('rfx-bump'); }
      // ui.js 카운트업(약 1.15초에 끝남)이 끝나 DOM 글자가 최종값이 되면 겹쳐 그리기를 걷는다
      var tries = 0;
      (function release() {
        var txt = (sc.textContent || '').replace(/[^0-9]/g, '');
        if ((txt === fmt(target) && tries >= 3) || tries > 20) {
          sc.classList.remove('rfx-counting', 'rfx-quiet');
          sc.removeAttribute('data-rfx-count');
          return;
        }
        tries++;
        later(release, 100);
      })();
    }
    rafId = requestAnimationFrame(step);
  }

  var MEDAL_SVG =
    '<svg viewBox="0 0 80 96" aria-hidden="true">' +
    '<path d="M22 4h14l6 30H28z" fill="#c0392b" stroke="#5a1408" stroke-width="2"/>' +
    '<path d="M58 4H44l-6 30h14z" fill="#2e6fb8" stroke="#0e2a4a" stroke-width="2"/>' +
    '<circle cx="40" cy="60" r="28" fill="#c4841f" stroke="#4a2a06" stroke-width="3"/>' +
    '<circle cx="40" cy="60" r="22" fill="#f2c14e" stroke="#fff1b8" stroke-width="2"/>' +
    '<path d="M27 66l3-14 6 7 4-10 4 10 6-7 3 14z" fill="#fff4cc" stroke="#7a4a0c" stroke-width="2" stroke-linejoin="round"/>' +
    '<circle cx="30" cy="51" r="2.2" fill="#fff4cc"/><circle cx="40" cy="47" r="2.2" fill="#fff4cc"/><circle cx="50" cy="51" r="2.2" fill="#fff4cc"/>' +
    '<path d="M24 46a18 18 0 0 1 12-9" stroke="#fffbe6" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>' +
    '</svg>';

  var CONFETTI = ['#f2c14e', '#ffe39a', '#ff6b8a', '#6be0a0', '#6bb6ff', '#c08bff', '#fff4cc'];

  function burst(layer, cx, cy, n, budget) {
    for (var i = 0; i < n && budget.left > 0; i++, budget.left--) {
      var p = el('i', 'rfx-p' + (i % 3 === 0 ? ' rfx-p-spark' : ''), layer);
      var ang = (Math.PI * 2 * i) / n + Math.random() * 0.4;
      var dist = 70 + Math.random() * 80;
      p.style.left = cx + '%';
      p.style.top = cy + '%';
      p.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(1) + 'px');
      p.style.setProperty('--dy', (Math.sin(ang) * dist + 40).toFixed(1) + 'px');
      p.style.setProperty('--rot', Math.round(Math.random() * 720 - 360) + 'deg');
      p.style.background = CONFETTI[i % CONFETTI.length];
      p.style.animationDelay = (Math.random() * 0.08).toFixed(2) + 's';
    }
  }

  function victory(layer, rm) {
    layer.classList.add('rfx-win');
    if (!rm) el('div', 'rfx-rays', layer);
    var medal = el('div', 'rfx-medal' + (rm ? ' rfx-still' : ''), layer);
    medal.innerHTML = MEDAL_SVG;
    if (rm) return;
    var budget = { left: MAX_PARTICLES };
    later(function () { burst(layer, 50, 22, 28, budget); }, 120);
    later(function () { burst(layer, 22, 34, 22, budget); }, 420);
    later(function () { burst(layer, 78, 34, 22, budget); }, 640);
    later(function () { layer.querySelectorAll('.rfx-p, .rfx-rays').forEach(function (n) { n.remove(); }); }, CLEAN_MS);
  }

  function defeat(layer, rm) {
    layer.classList.add('rfx-lose');
    el('div', 'rfx-dim', layer);
    if (rm) return;
    var n = 22;
    for (var i = 0; i < n; i++) {
      var a = el('i', 'rfx-ash', layer);
      a.style.left = (6 + Math.random() * 88).toFixed(1) + '%';
      a.style.top = (55 + Math.random() * 40).toFixed(1) + '%';
      a.style.setProperty('--dx', (Math.random() * 30 - 15).toFixed(1) + 'px');
      a.style.animationDelay = (Math.random() * 0.6).toFixed(2) + 's';
      a.style.animationDuration = (1 + Math.random() * 0.2).toFixed(2) + 's';
    }
    later(function () { layer.querySelectorAll('.rfx-ash').forEach(function (n) { n.remove(); }); }, CLEAN_MS);
  }

  function onGameOver(payload) {
    try {
      reset();
      var layer = $('resultFxLayer');
      var ov = $('resultOverlay');
      if (!layer || !ov) return;
      payload = payload || {};
      var win = !!payload.victory;
      var target = Number(payload.weightedScore != null ? payload.weightedScore : payload.score);
      if (!isFinite(target)) {
        var sc = $('resultScore');
        target = Number(((sc && sc.textContent) || '0').replace(/[^0-9]/g, '')) || 0;
      }
      var rm = reduced();
      ov.classList.add(win ? 'rfx-win-on' : 'rfx-lose-on');
      if (win) victory(layer, rm); else defeat(layer, rm);
      countUp(target, win, rm);
    } catch (e) {
      try { console.warn('[result-fx]', e); } catch (_) {}
    }
  }

  function init() {
    if (!window.LD || typeof window.LD.on !== 'function') return;
    window.LD.on('gameOver', onGameOver);
    var ov = $('resultOverlay');
    if (ov && window.MutationObserver) {
      // gameOver 는 'show' 가 붙기 직전에 오므로, 보이던 창이 닫힐 때(show→없음)만 정리한다
      var wasShown = ov.classList.contains('show');
      new MutationObserver(function () {
        var s = ov.classList.contains('show');
        if (wasShown && !s) reset();
        wasShown = s;
      }).observe(ov, { attributes: true, attributeFilter: ['class'] });
    }
  }
  try { init(); } catch (e) {}
  window.LDResultFx = { play: onGameOver, reset: reset };
}());
