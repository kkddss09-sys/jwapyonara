/* 운빨 디펜스 — 손맛 연출 모듈 (fx-launch.js, 지시28)
 * LD.on(...) 구독만 한다. 게임 상태·로직은 읽지도 바꾸지도 않는다.
 * 모든 동작은 try/catch 안 — 어떤 예외도 게임으로 새지 않는다.
 */
(function (global) {
  'use strict';
  var doc = global.document;
  if (!doc) return;

  var MAX_P = 120;               // 동시 파티클 상한
  var WORLD_W = 324, WORLD_H = 396; // rules.json grid (슬롯 좌표 → 캔버스 비율)
  var TILE = 36;
  var SLOTS = [[2,1],[5,1],[1,3],[3,3],[5,3],[6,3],[2,4],[4,4],[3,6],[5,6],[3,7],[5,9]];
  var COLORS = {
    common: ['#ffffff', '#dfe6f0', '#bcc8d8'],
    rare: ['#c78bff', '#9a5cff', '#e2c6ff'],
    legend: ['#ffd65a', '#ffb020', '#fff1b8', '#ff9a1f'],
    mythic: ['#ff5e7e', '#ffb340', '#ffe85a', '#5be38a', '#4fc3ff', '#a77bff'],
    transcend: ['#ffffff', '#fff7cc', '#ffe066', '#ffd24d']
  };
  var NEXT = { common: 'rare', rare: 'legend', legend: 'mythic', mythic: 'transcend', transcend: 'transcend' };
  var REVEAL_MS = { common: 450, rare: 650, legend: 1100, mythic: 1600, transcend: 1800 };

  var mq = null;
  try { mq = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)') : null; } catch (_) {}

  var api = {
    enabled: true,
    reduced: !!(mq && mq.matches),
    lite: false,
    stats: { frames: 0, avgMs: 0, maxMs: 0, particles: 0, peak: 0, liteSwitches: 0 },
    test: function (type, payload) { dispatch(type, payload || {}); },
    resetStats: function () { api.stats.frames = 0; api.stats.avgMs = 0; api.stats.maxMs = 0; api.stats.peak = 0; frameSum = 0; },
    destroy: destroy,
    // 시험용: 화면 캡처 순간 멈춤(true)/재개(false)
    freeze: function (on) {
      try {
        frozen = !!on;
        if (layer && layer.getAnimations) layer.getAnimations({ subtree: true }).forEach(function (a) { on ? a.pause() : a.play(); });
        if (on) stopLoop(); else { lastT = 0; startLoop(); }
      } catch (_) {}
    }
  };
  var frozen = false;
  global.LDFx = api;
  if (mq) {
    try {
      var mqFn = function (e) { api.reduced = !!e.matches; };
      if (mq.addEventListener) mq.addEventListener('change', mqFn); else if (mq.addListener) mq.addListener(mqFn);
    } catch (_) {}
  }

  // ---------- 레이어 ----------
  var phone, layer, canvas, els = {}, pool = [], live = [];
  var timers = [], unsubs = [];

  function mk(cls, parent, tag) {
    var e = doc.createElement(tag || 'div');
    e.className = cls;
    (parent || layer).appendChild(e);
    return e;
  }

  function ensure() {
    if (layer && layer.isConnected) return true;
    phone = doc.getElementById('phoneRoot') || doc.querySelector('.phone');
    canvas = doc.getElementById('gameCanvas');
    if (!phone) return false;
    layer = doc.getElementById('ldFxLayer');
    if (!layer) {
      layer = doc.createElement('div');
      layer.id = 'ldFxLayer';
      layer.setAttribute('aria-hidden', 'true');
      phone.appendChild(layer);
    }
    els.gray = mk('ldfx-gray');
    els.vig = mk('ldfx-vig');
    els.edge = mk('ldfx-edge');
    els.dim = mk('ldfx-dim');
    els.flash = mk('ldfx-flash');
    els.rays = mk('ldfx-rays');
    els.shock = mk('ldfx-shock');
    els.shock2 = mk('ldfx-shock');
    els.card = mk('ldfx-card');
    els.cardIn = mk('ldfx-card-in', els.card);
    els.cardBack = mk('ldfx-face ldfx-back', els.cardIn);
    els.cardBack.innerHTML = '<span>?</span>';
    els.cardFront = mk('ldfx-face ldfx-front', els.cardIn);
    els.cardImg = mk('ldfx-img', els.cardFront, 'img');
    els.cardImg.alt = '';
    els.cardImg.decoding = 'async';
    els.cardImg.onerror = function () { this.style.visibility = 'hidden'; };
    els.cardTag = mk('ldfx-tag', els.cardFront);
    els.badge = mk('ldfx-badge');
    els.pity = mk('ldfx-badge ldfx-pity');
    els.banner = mk('ldfx-banner');
    els.banner.innerHTML =
      '<svg viewBox="0 0 48 32" width="40" height="27" aria-hidden="true">' +
      '<path d="M4 26 L2 8 L14 17 L24 3 L34 17 L46 8 L44 26 Z" fill="#ffd34d" stroke="#7a3d00" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<rect x="4" y="25" width="40" height="5" rx="2" fill="#f2a516" stroke="#7a3d00" stroke-width="2"/>' +
      '<circle cx="24" cy="15" r="3" fill="#ff4b5c"/><circle cx="13" cy="20" r="2.2" fill="#5bd1ff"/><circle cx="35" cy="20" r="2.2" fill="#5bd1ff"/></svg>' +
      '<b>BOSS</b><svg viewBox="0 0 48 32" width="40" height="27" aria-hidden="true">' +
      '<path d="M4 26 L2 8 L14 17 L24 3 L34 17 L46 8 L44 26 Z" fill="#ffd34d" stroke="#7a3d00" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<rect x="4" y="25" width="40" height="5" rx="2" fill="#f2a516" stroke="#7a3d00" stroke-width="2"/>' +
      '<circle cx="24" cy="15" r="3" fill="#ff4b5c"/><circle cx="13" cy="20" r="2.2" fill="#5bd1ff"/><circle cx="35" cy="20" r="2.2" fill="#5bd1ff"/></svg>';
    els.wave = mk('ldfx-wave');
    els.crack = mk('ldfx-crack');
    els.crack.innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M50 0 L46 22 L56 34 L44 52 L54 68 L47 100 M46 22 L30 30 M56 34 L74 40 M44 52 L24 60 M54 68 L72 80" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>';
    els.coinTxt = mk('ldfx-plus');
    els.upTxt = mk('ldfx-uptxt');
    return true;
  }

  // 캔버스(보이는 CSS 픽셀) 좌표 → 레이어 좌표
  function geo() {
    var lr = layer.getBoundingClientRect();
    var cr = canvas ? canvas.getBoundingClientRect() : lr;
    return { lr: lr, cr: cr, ox: cr.left - lr.left, oy: cr.top - lr.top, w: lr.width, h: lr.height };
  }
  function slotPoint(slot) {
    var g = geo();
    var rules = global.LUCK_ACTIVE_RULES || global.LUCK_DEFENSE_RULES;
    var worldW = (rules && rules.grid && rules.grid.width) ? rules.grid.width : WORLD_W;
    var worldH = (rules && rules.grid && rules.grid.height) ? rules.grid.height : WORLD_H;
    var tile = (rules && rules.grid && rules.grid.tileSize) ? rules.grid.tileSize : TILE;
    if (typeof global.LUCK_GET_SLOT_POS === 'function' && g.cr.width) {
      var pos = global.LUCK_GET_SLOT_POS(slot);
      if (pos && typeof pos.x === 'number' && typeof pos.y === 'number') {
        return {
          x: g.ox + pos.x * g.cr.width / worldW,
          y: g.oy + pos.y * g.cr.height / worldH
        };
      }
    }
    var slots = (Array.isArray(global.LUCK_ACTIVE_SLOTS) && global.LUCK_ACTIVE_SLOTS.length)
      ? global.LUCK_ACTIVE_SLOTS
      : ((rules && Array.isArray(rules.slots) && rules.slots.length) ? rules.slots : SLOTS);
    var s = slots[slot];
    if (!s || !g.cr.width) return { x: g.ox + g.cr.width / 2, y: g.oy + g.cr.height / 2 };
    return {
      x: g.ox + (s[0] * tile + tile / 2) * g.cr.width / worldW,
      y: g.oy + (s[1] * tile + tile / 2) * g.cr.height / worldH
    };
  }
  function boardCenter() {
    var g = geo();
    return { x: g.ox + g.cr.width / 2, y: g.oy + g.cr.height / 2 };
  }
  function elPoint(el) {
    var g = geo();
    if (!el) return { x: g.w / 2, y: 40 };
    var r = el.getBoundingClientRect();
    return { x: r.left - g.lr.left + r.width / 2, y: r.top - g.lr.top + r.height / 2 };
  }

  // ---------- 타이머·재시작 도우미 ----------
  function later(fn, ms) {
    var id = setTimeout(function () {
      var i = timers.indexOf(id); if (i >= 0) timers.splice(i, 1);
      if (frozen) { later(fn, 100); return; } // 시험용 멈춤 중엔 미룸
      safe(fn);
    }, ms);
    timers.push(id);
    return id;
  }
  function safe(fn) { try { fn(); } catch (e) { if (global.console) console.warn('[LDFx]', e); } }
  function play(el, cls, ms) {
    // 같은 연출이 다시 오면 즉시 접고 처음부터(큐 없음)
    if (el._t) { clearTimeout(el._t); var i = timers.indexOf(el._t); if (i >= 0) timers.splice(i, 1); }
    el.className = el.className.replace(/\s*\bon\b.*$/, '');
    el.style.removeProperty('--d');
    void el.offsetWidth; // 리플로우로 애니메이션 재시작
    el.className += ' on ' + (cls || '');
    if (ms) el.style.setProperty('--d', ms + 'ms');
    el._t = later(function () { el.className = el.className.replace(/\s*\bon\b.*$/, ''); el._t = 0; }, (ms || 600) + 60);
  }
  function shake(power, ms) {
    if (api.reduced || api.lite || !phone) return;
    var target = phone.querySelector('.board-wrap') || canvas;
    if (!target || !target.animate) return;
    var p = power, frames = [], n = 8;
    for (var i = 0; i < n; i++) {
      var k = 1 - i / n;
      frames.push({ transform: 'translate(' + ((Math.random() * 2 - 1) * p * k).toFixed(1) + 'px,' + ((Math.random() * 2 - 1) * p * k).toFixed(1) + 'px)' });
    }
    frames.push({ transform: 'translate(0,0)' });
    try { target.animate(frames, { duration: ms || 300, easing: 'ease-out' }); } catch (_) {}
  }

  // ---------- 파티클 (풀링 + rAF 하나) ----------
  function getP() {
    var e = pool.pop();
    if (!e) { e = doc.createElement('i'); e.className = 'ldp'; }
    if (!e.parentNode) layer.appendChild(e);
    return e;
  }
  function budget(n) {
    if (api.lite) n = Math.ceil(n / 2);
    if (api.reduced) n = Math.min(n, 6);
    var room = MAX_P - live.length;
    return Math.max(0, Math.min(n, room));
  }
  // o: x,y,vx,vy,g,life,size,color,shape(dot|star|coin|smoke|ash|shard),drag,rot,vr,grow,tx,ty(빨림 목표)
  function spawn(o) {
    var e = getP();
    var sh = o.shape || 'dot';
    e.className = 'ldp ldp-' + sh;
    var s = o.size || 6;
    e.style.width = s + 'px';
    e.style.height = s + 'px';
    e.style.marginLeft = (-s / 2) + 'px';
    e.style.marginTop = (-s / 2) + 'px';
    if (sh === 'coin') e.style.background = '';
    else if (sh === 'smoke') e.style.background = 'radial-gradient(circle, ' + (o.color || 'rgba(200,40,40,.55)') + ' 0%, rgba(0,0,0,0) 70%)';
    else e.style.background = o.color || '#fff';
    e.style.color = o.color || '#fff';
    e.style.opacity = '1';
    var p = {
      el: e, x: o.x, y: o.y, vx: o.vx || 0, vy: o.vy || 0, g: o.g || 0, drag: o.drag == null ? 0.985 : o.drag,
      life: 0, max: o.life || 700, rot: o.rot || 0, vr: o.vr || 0, grow: o.grow || 0, tx: o.tx, ty: o.ty, fade: o.fade == null ? 0.6 : o.fade
    };
    live.push(p);
    if (live.length > api.stats.peak) api.stats.peak = live.length;
    startLoop();
    return p;
  }
  function burst(x, y, n, opt) {
    opt = opt || {};
    n = budget(n);
    var cols = opt.colors || ['#fff'];
    for (var i = 0; i < n; i++) {
      var a = (opt.angle != null ? opt.angle : 0) + (opt.spread != null ? (Math.random() - 0.5) * opt.spread : Math.random() * Math.PI * 2);
      var sp = (opt.speed || 3) * (0.45 + Math.random() * 0.75);
      spawn({
        x: x + Math.cos(a) * (opt.r0 || 0) + (opt.jitter ? (Math.random() - 0.5) * opt.jitter : 0),
        y: y + Math.sin(a) * (opt.r0 || 0) + (opt.jitter ? (Math.random() - 0.5) * opt.jitter : 0),
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        g: opt.g != null ? opt.g : 0.06, drag: opt.drag,
        life: (opt.life || 700) * (0.7 + Math.random() * 0.5),
        size: (opt.size || 6) * (0.6 + Math.random() * 0.7),
        color: cols[i % cols.length], shape: opt.shape || (i % 3 === 0 ? 'star' : 'dot'),
        vr: (Math.random() - 0.5) * 0.3, grow: opt.grow, fade: opt.fade
      });
    }
  }
  function release(p) {
    p.el.style.opacity = '0';
    p.el.style.transform = 'translate3d(-99px,-99px,0)';
    pool.push(p.el);
  }

  var raf = 0, lastT = 0, frameSum = 0, slowWin = 0, slowStart = 0, idleUntil = 0;
  function startLoop() {
    if (raf || doc.hidden || frozen) return;
    lastT = 0;
    raf = global.requestAnimationFrame(tick);
  }
  function stopLoop() {
    if (raf) global.cancelAnimationFrame(raf);
    raf = 0;
  }
  function tick(t) {
    raf = 0;
    try {
      var dt = lastT ? t - lastT : 16.7;
      lastT = t;
      if (dt > 0 && dt < 250) {
        var st = api.stats;
        st.frames++;
        frameSum += dt;
        st.avgMs = frameSum / st.frames;
        if (dt > st.maxMs) st.maxMs = dt;
        // 간소 모드 감시: 최근 1초 평균 > 24ms
        slowWin = slowWin * 0.9 + dt * 0.1;
        if (slowWin > 24) {
          if (!slowStart) slowStart = t;
          else if (t - slowStart > 1000 && !api.lite) { api.lite = true; st.liteSwitches++; }
        } else slowStart = 0;
      }
      var k = Math.min(3, dt / 16.7);
      for (var i = live.length - 1; i >= 0; i--) {
        var p = live[i];
        p.life += dt;
        if (p.life >= p.max) { release(p); live.splice(i, 1); continue; }
        var r = p.life / p.max;
        if (p.tx != null) { // 가운데로 빨려 들어감
          var e = r * r;
          p.x = p.sx + (p.tx - p.sx) * e;
          p.y = p.sy + (p.ty - p.sy) * e;
        } else {
          p.vx *= Math.pow(p.drag, k); p.vy *= Math.pow(p.drag, k);
          p.vy += p.g * k;
          p.x += p.vx * k; p.y += p.vy * k;
        }
        p.rot += p.vr * k;
        var sc = 1 + p.grow * r;
        var op = r > p.fade ? 1 - (r - p.fade) / (1 - p.fade) : 1;
        p.el.style.transform = 'translate3d(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px,0) rotate(' + p.rot.toFixed(2) + 'rad) scale(' + sc.toFixed(2) + ')';
        p.el.style.opacity = op.toFixed(2);
      }
      api.stats.particles = live.length;
    } catch (err) { if (global.console) console.warn('[LDFx tick]', err); }
    if (live.length || t < idleUntil) raf = global.requestAnimationFrame(tick);
  }
  function keepLoop(ms) { idleUntil = (global.performance ? performance.now() : 0) + ms; startLoop(); }

  function onVis() {
    if (doc.hidden) {
      stopLoop();
      for (var i = 0; i < live.length; i++) release(live[i]);
      live.length = 0;
    }
  }
  doc.addEventListener('visibilitychange', onVis);

  // ---------- 연출 ----------
  var drawSeq = 0, prevPity = null;
  function fxDraw(d) {
    var rar = REVEAL_MS[d.rarity] ? d.rarity : 'common';
    var ms = REVEAL_MS[rar];
    if (api.reduced) ms = Math.min(ms, 400);
    var seq = ++drawSeq;
    // 이전 리빌 즉시 접기
    els.badge.className = 'ldfx-badge';
    els.pity.className = 'ldfx-badge ldfx-pity';
    els.cardImg.style.visibility = '';
    if (d.typeId) els.cardImg.src = 'assets/unit-' + d.typeId + '.svg'; else els.cardImg.removeAttribute('src');
    var names = { common: '일반', rare: '희귀', legend: '전설', mythic: '신화', transcend: '초월' };
    els.cardTag.textContent = names[rar];
    els.card.setAttribute('data-r', rar);
    var c = boardCenter();
    els.card.style.left = c.x + 'px';
    els.card.style.top = c.y + 'px';
    play(els.card, 'r-' + rar + (api.reduced ? ' rm' : ''), ms);

    if (rar === 'rare') {
      later(function () { if (seq === drawSeq) burst(c.x, c.y, 14, { colors: COLORS.rare, r0: 50, speed: 3, life: 600, size: 6, g: 0.02 }); }, ms * 0.45);
    } else if (rar === 'legend') {
      if (!api.reduced) { setCenter(els.rays, c); play(els.rays, 'legend', ms); play(els.flash, 'gold', 380); }
      later(function () {
        if (seq !== drawSeq) return;
        burst(c.x, c.y, 34, { colors: COLORS.legend, r0: 58, speed: 5, life: 900, size: 7, g: 0.07 });
        shake(4, 280);
      }, ms * 0.42);
    } else if (rar === 'mythic') {
      if (!api.reduced) { setCenter(els.rays, c); play(els.rays, 'mythic', ms); play(els.flash, 'white', 460); }
      later(function () {
        if (seq !== drawSeq) return;
        setCenter(els.shock, c); setCenter(els.shock2, c);
        play(els.shock, 'rainbow', 800);
        later(function () { if (seq === drawSeq) play(els.shock2, 'rainbow', 800); }, 140);
        burst(c.x, c.y, 50, { colors: COLORS.mythic, r0: 62, speed: 6.5, life: 1100, size: 8, g: 0.05 });
        shake(9, 520);
        els.badge.textContent = '신화!';
        play(els.badge, 'mythic', ms * 0.7);
      }, ms * 0.38);
    } else {
      later(function () { if (seq === drawSeq) burst(c.x, c.y, 6, { colors: COLORS.common, r0: 46, speed: 2, life: 420, size: 4, g: 0 }); }, ms * 0.5);
    }
    // 천장 추정: payload.pity는 뽑은 뒤 남은 천장 카운트(숫자). 직전 값이 기준(최소 27회-1) 이상이었는데 0으로 돌아오며 전설이면 천장으로 본다.
    var pc = typeof d.pity === 'number' ? d.pity : null;
    var pityHit = d.pity === true || d.pityTriggered === true ||
      (pc === 0 && prevPity != null && prevPity >= 26 && rar === 'legend');
    if (pc != null) prevPity = pc;
    if (pityHit) {
      els.pity.textContent = '천장 발동!';
      play(els.pity, '', Math.max(900, ms));
    }
  }
  function setCenter(el, c) { el.style.left = c.x + 'px'; el.style.top = c.y + 'px'; }

  function ring(x, y, color, size, ms) {
    var e = getP();
    e.className = 'ldp ldp-ring';
    e.style.width = e.style.height = size + 'px';
    e.style.marginLeft = e.style.marginTop = (-size / 2) + 'px';
    e.style.background = 'transparent';
    e.style.borderColor = color;
    e.style.opacity = '1';
    var p = { el: e, x: x, y: y, vx: 0, vy: 0, g: 0, drag: 1, life: 0, max: ms || 420, rot: 0, vr: 0, grow: 1.6, fade: 0.2 };
    if (budget(1)) { live.push(p); startLoop(); } else pool.push(e);
  }

  function fxPlaced(d) {
    var pt = slotPoint(d.slot);
    var col = (COLORS[d.rarity] || COLORS.common)[0];
    ring(pt.x, pt.y, col, 22, 460);
    burst(pt.x, pt.y, d.rarity === 'common' ? 5 : 9, { colors: COLORS[d.rarity] || COLORS.common, speed: 2.2, life: 450, size: 5, g: 0, shape: 'star' });
  }

  function fxMerge(d) {
    var to = d.toRarity || NEXT[d.fromRarity] || 'rare';
    var c = boardCenter();
    var fromCols = COLORS[d.fromRarity] || COLORS.common;
    var R = 70;
    // 3갈래에서 가운데로 빨려 들어가는 빛 덩어리
    var n = budget(18);
    for (var i = 0; i < n; i++) {
      var arm = i % 3, a = arm * (Math.PI * 2 / 3) - Math.PI / 2 + (Math.random() - 0.5) * 0.5;
      var rr = R * (0.8 + Math.random() * 0.5);
      var p = spawn({ x: c.x + Math.cos(a) * rr, y: c.y + Math.sin(a) * rr, life: i < 3 ? 420 : 300 + Math.random() * 120, size: i < 3 ? 22 : 7, color: fromCols[i % fromCols.length], shape: i < 3 ? 'dot' : 'star', fade: 0.85 });
      p.sx = p.x; p.sy = p.y; p.tx = c.x; p.ty = c.y;
    }
    later(function () {
      var big = to === 'legend' || to === 'mythic' || to === 'transcend';
      var top = to === 'mythic' || to === 'transcend';
      ring(c.x, c.y, (COLORS[to] || COLORS.rare)[0], big ? 60 : 36, big ? 650 : 480);
      burst(c.x, c.y, big ? (top ? 56 : 42) : 22, { colors: COLORS[to] || COLORS.rare, speed: big ? 6 : 4, life: big ? 1000 : 700, size: big ? 8 : 6, g: 0.06 });
      if (big && !api.reduced) play(els.flash, top ? 'white' : 'gold', 300);
      if (big) shake(top ? 8 : 5, 360);
      if (top) { setCenter(els.shock, c); play(els.shock, 'rainbow', 800); }
    }, 420);
  }

  function fxUpgrade(d) {
    var r = d.result;
    var c = boardCenter();
    var t = els.upTxt;
    setCenter(t, { x: c.x, y: c.y - 58 });
    if (r === 'success') {
      t.textContent = '강화 성공 +' + (d.level || '');
      play(t, 'ok', 900);
      var n = budget(26);
      for (var i = 0; i < n; i++) {
        spawn({ x: c.x + (Math.random() - 0.5) * 90, y: c.y + 30 + Math.random() * 30, vx: (Math.random() - 0.5) * 0.6, vy: -1.5 - Math.random() * 2.2, g: -0.02, drag: 0.99, life: 800 + Math.random() * 400, size: 5 + Math.random() * 5, color: COLORS.legend[i % 4], shape: 'star', vr: 0.1 });
      }
    } else if (r === 'keep') {
      t.textContent = '유지 +' + (d.level || 0);
      play(t, 'keep', 700);
      shake(2.5, 220);
    } else {
      t.textContent = '하락 +' + (d.level || 0);
      play(t, 'drop', 900);
      setCenter(els.crack, c);
      if (!api.reduced) play(els.crack, '', 700);
      shake(5, 300);
      var m = budget(10);
      for (var j = 0; j < m; j++) {
        spawn({ x: c.x + (Math.random() - 0.5) * 40, y: c.y + (Math.random() - 0.5) * 30, vx: (Math.random() - 0.5) * 0.8, vy: -0.6 - Math.random() * 0.6, g: -0.005, drag: 0.98, life: 900 + Math.random() * 300, size: 28 + Math.random() * 18, shape: 'smoke', color: 'rgba(210,40,40,.55)', grow: 1.4, fade: 0.3 });
      }
    }
  }

  function fxAllin(d) {
    var g = geo();
    if (d.win) {
      var n = budget(api.lite ? 30 : 46);
      for (var i = 0; i < n; i++) {
        spawn({ x: Math.random() * g.w, y: -20 - Math.random() * 120, vx: (Math.random() - 0.5) * 1.2, vy: 2 + Math.random() * 3, g: 0.22, drag: 0.995, life: 900 + Math.random() * 300, size: 14 + Math.random() * 8, shape: 'coin', vr: (Math.random() - 0.5) * 0.4, fade: 0.8 });
      }
      if (!api.reduced) play(els.flash, 'gold', 300);
      var t = els.upTxt;
      setCenter(t, boardCenter());
      t.textContent = '올인 성공!';
      play(t, 'ok big', 1100);
    } else {
      play(els.dim, '', 800);
      var c = boardCenter();
      burst(c.x, c.y, 18, { shape: 'coin', speed: 5, life: 700, size: 13, g: 0.25, colors: ['#000'] });
      shake(4, 260);
    }
  }

  function fxBoss(d) {
    var g = geo();
    play(els.vig, 'boss', 1500);
    els.banner.style.top = (g.oy + 30) + 'px';
    play(els.banner, api.reduced ? 'rm' : '', 1700);
    shake(5, 420);
    later(function () { shake(3, 300); }, 700);
  }
  var lastBossAt = 0;
  function fxWave(d) {
    if (d.isBoss) {
      lastBossAt = Date.now();
      fxBoss(d);
      return;
    }
    var g = geo();
    els.wave.textContent = 'WAVE ' + (d.wave || '');
    els.wave.style.left = (g.ox + g.cr.width / 2) + 'px';
    els.wave.style.top = (g.oy + 22) + 'px';
    play(els.wave, '', 900);
  }

  function fxHp(d) {
    play(els.edge, '', 450);
    var hp = doc.getElementById('hudHp');
    var item = hp && hp.closest ? hp.closest('.hud-item') : hp;
    if (item && item.animate && !api.reduced) {
      try {
        item.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-3px) scale(1.06)' }, { transform: 'translateX(3px)' }, { transform: 'translateX(-2px)' }, { transform: 'translateX(0)' }], { duration: 320 });
      } catch (_) {}
    }
  }

  var coinAcc = 0, coinTimer = 0;
  function fxCoin(d) {
    var n = +d.delta;
    if (!(n > 0)) return;
    coinAcc += n;
    if (coinTimer) return; // 250ms 동안 합친다
    coinTimer = later(function () {
      coinTimer = 0;
      var v = coinAcc; coinAcc = 0;
      var pt = elPoint(doc.getElementById('hudCoins'));
      var e = els.coinTxt;
      e.textContent = '+' + v;
      e.style.left = pt.x + 'px';
      e.style.top = (pt.y + 13) + 'px';
      play(e, '', 800);
    }, 250);
  }

  var deathWin = 0, deathWinStart = 0;
  function fxDeath(d) {
    var now = Date.now();
    if (now - deathWinStart > 500) { deathWinStart = now; deathWin = 0; }
    deathWin++;
    if (deathWin > 8 || live.length > MAX_P * 0.7) return; // 많으면 생략
    if (d.x == null || !canvas) return;
    var g = geo();
    var sx = canvas.width ? g.cr.width / canvas.width : 1;
    var sy = canvas.height ? g.cr.height / canvas.height : 1;
    var x = g.ox + d.x * sx, y = g.oy + d.y * sy;
    var boss = d.type === 'boss';
    burst(x, y, boss ? 24 : (deathWin > 4 ? 2 : 4), { colors: boss ? COLORS.legend : ['#fff6c8', '#ffd65a'], speed: boss ? 4.5 : 2, life: boss ? 800 : 380, size: boss ? 7 : 4, g: 0.02, shape: 'star' });
  }

  function fxGameOver(d) {
    var g = geo();
    if (d.victory) {
      var shots = api.reduced ? 1 : 4;
      for (var s = 0; s < shots; s++) {
        (function (s) {
          later(function () {
            var x = g.w * (0.2 + Math.random() * 0.6), y = g.h * (0.18 + Math.random() * 0.35);
            ring(x, y, '#ffd65a', 40, 600);
            burst(x, y, 30, { colors: COLORS.legend.concat(['#ffffff']), speed: 5.5, life: 1000, size: 7, g: 0.07 });
          }, s * 260);
        })(s);
      }
      if (!api.reduced) play(els.flash, 'gold', 400);
    } else {
      play(els.gray, '', 1600);
      var n = budget(api.lite ? 14 : 28);
      for (var i = 0; i < n; i++) {
        spawn({ x: Math.random() * g.w, y: g.h * (0.3 + Math.random() * 0.4), vx: (Math.random() - 0.5) * 0.5, vy: 0.5 + Math.random() * 0.8, g: 0.012, drag: 0.995, life: 1200 + Math.random() * 400, size: 4 + Math.random() * 5, shape: 'ash', color: i % 2 ? '#d5d8de' : '#9ea3ad', vr: 0.05, fade: 0.5 });
      }
    }
  }

  function fxStart() {
    // 새 판: 남은 연출 정리
    for (var i = 0; i < live.length; i++) release(live[i]);
    live.length = 0;
    api.lite = false; slowStart = 0; slowWin = 0; prevPity = null;
  }

  var HANDLERS = {
    draw: fxDraw, unitPlaced: fxPlaced, merge: fxMerge, upgrade: fxUpgrade, allin: fxAllin,
    waveStart: fxWave, bossSpawn: function (d) { if (Date.now() - lastBossAt > 1200) fxBoss(d || {}); },
    hpLoss: fxHp, coin: fxCoin, enemyDeath: fxDeath, gameOver: fxGameOver, gameStart: fxStart
  };

  function dispatch(type, payload) {
    try {
      if (!api.enabled || doc.hidden) return;
      var fn = HANDLERS[type];
      if (!fn || !ensure()) return;
      fn(payload || {});
    } catch (e) { if (global.console) console.warn('[LDFx]', type, e); }
  }

  function bind() {
    try {
      if (!global.LD || typeof global.LD.on !== 'function') return false;
      Object.keys(HANDLERS).forEach(function (type) {
        unsubs.push(global.LD.on(type, function (p) { dispatch(type, p); }));
      });
      return true;
    } catch (_) { return false; }
  }

  function destroy() {
    try {
      unsubs.forEach(function (u) { try { u(); } catch (_) {} }); unsubs = [];
      timers.forEach(clearTimeout); timers = [];
      stopLoop();
      doc.removeEventListener('visibilitychange', onVis);
      if (layer && layer.parentNode) layer.parentNode.removeChild(layer);
      layer = null; live = []; pool = [];
    } catch (_) {}
  }

  try {
    if (!bind()) {
      var tries = 0;
      var iv = setInterval(function () { if (bind() || ++tries > 40) clearInterval(iv); }, 100);
    }
    if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', function () { safe(ensure); });
    else safe(ensure);
  } catch (_) {}
}(typeof window !== 'undefined' ? window : this));
