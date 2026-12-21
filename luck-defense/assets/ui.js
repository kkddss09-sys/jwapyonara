/* 운빨 디펜스 UI 연출 (화면 장식만. 게임 규칙·캔버스와 무관, 본 스크립트의 글자 갱신을 지켜보고 꾸민다) */
(function () {
  'use strict';
  var BEST_KEY = 'zw_luck_defense_best_spring';
  var BEST_KEY_W100 = 'zw_luck_defense_best_spring_100';
  function activeBestKey() {
    var R = window.LUCK_ACTIVE_RULES;
    return (R && R.totalWaves === 100) ? BEST_KEY_W100 : BEST_KEY;
  }
  var ICON = { btnDraw: 'draw', btnUpgrade: 'upgrade', btnAllin: 'allin', btnMerge: 'merge', btnSell: 'sell', btnExchange: 'exchange', btnSpeed: 'speed', btnPause: 'pause', btnRates: 'rates' };
  var COST_CHECK = { btnDraw: 1, btnUpgrade: 1, btnExchange: 1 };
  var $ = function (id) { return document.getElementById(id); };

  function num(t) { var m = String(t || '').match(/-?\d+/); return m ? Number(m[0]) : 0; }
  function coins() { return num(($('hudCoins') || {}).textContent); }
  function replay(el, cls, ms) {
    if (!el) return;
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    clearTimeout(el['_t' + cls]);
    el['_t' + cls] = setTimeout(function () { el.classList.remove(cls); }, ms || 600);
  }
  function icon(name, cls) {
    var img = document.createElement('img');
    img.className = cls; img.alt = ''; img.src = 'assets/icon-' + name + '.svg';
    img.onerror = function () { this.style.display = 'none'; };
    return img;
  }

  /* ---- 단추: [아이콘 + 짧은 글 + 비용 배지] ---- */
  var cache = {};
  function decorate(btn) {
    var first = btn.firstChild;
    if (first && first.nodeType === 1 && first.classList.contains('b-ico')) { refreshCost(btn); return; }
    var raw = btn.textContent.trim();
    var c = cache[btn.id];
    if (!c || c.raw !== raw) {
      var label = raw, cost = null, free = false, m;
      if ((m = raw.match(/^(.+?)\s*\((\d+)\)$/))) { label = m[1]; cost = m[2]; }
      else if ((m = raw.match(/^무료\s*(\d+)$/))) { label = '무료 뽑기'; cost = m[1]; free = true; }
      var nodes = [icon(ICON[btn.id], 'b-ico')];
      var l = document.createElement('span'); l.className = 'b-label'; l.textContent = label; nodes.push(l);
      if (cost !== null) {
        var b = document.createElement('span'); b.className = 'b-cost' + (free ? ' free' : ''); b.textContent = cost; nodes.push(b);
      }
      c = cache[btn.id] = { raw: raw, nodes: nodes, cost: free ? null : Number(cost) };
    }
    btn.textContent = '';
    for (var i = 0; i < c.nodes.length; i++) btn.appendChild(c.nodes[i]);
    btn.setAttribute('aria-label', raw);
    refreshCost(btn);
  }
  function refreshCost(btn) {
    var c = cache[btn.id];
    if (!c || !COST_CHECK[btn.id] || c.cost === null || isNaN(c.cost)) return;
    var badge = btn.querySelector('.b-cost');
    if (badge) badge.classList.toggle('short', c.cost > coins());
  }

  function watchButtons() {
    Object.keys(ICON).forEach(function (id) {
      var btn = $(id);
      if (!btn) return;
      decorate(btn);
      var wasDisabled = btn.disabled;
      new MutationObserver(function (recs) {
        for (var i = 0; i < recs.length; i++) {
          if (recs[i].type === 'attributes' && recs[i].attributeName === 'disabled') {
            if (wasDisabled && !btn.disabled) replay(btn, 'ready', 650);
            wasDisabled = btn.disabled;
          }
        }
        decorate(btn);
      }).observe(btn, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['disabled'] });
    });
  }

  /* ---- 계기판 숫자 변화 ---- */
  function watchHud() {
    ['hudHp', 'hudCoins', 'hudWave', 'hudLuck'].forEach(function (id) {
      var el = $(id);
      if (!el) return;
      var prev = el.textContent;
      new MutationObserver(function () {
        var now = el.textContent;
        if (now === prev) return;
        var d = num(now) - num(prev);
        prev = now;
        replay(el, 'bump', 340);
        var item = el.closest('.hud-item');
        if (id === 'hudHp' && d < 0) replay(item, 'hit', 520);
        if (id === 'hudCoins') {
          if (d > 0) replay(item, 'gain', 480);
          Object.keys(COST_CHECK).forEach(function (b) { if ($(b)) refreshCost($(b)); });
        }
      }).observe(el, { childList: true, characterData: true, subtree: true });
    });
  }

  /* ---- 확률 창: 등급별 막대 ---- */
  function decorateRates() {
    var box = $('ratesContent');
    if (!box || box.querySelector('.rate-bar')) return;
    var R = window.LUCK_ACTIVE_RULES || window.LUCK_DEFENSE_RULES || window.LUCK_RULES || {};
    var order = R.mergeOrder || [];
    var kids = box.children, idx = 0, inDraw = false;
    var colors = { common: '#a3abb9', rare: '#7d86f0', legend: '#e0a93a', mythic: 'linear-gradient(135deg,#ff6b8a,#ffc857,#6be0a0,#6bb6ff)', transcend: 'linear-gradient(135deg,#ffffff,#ffe680,#f6c445)' };
    for (var i = 0; i < kids.length; i++) {
      var k = kids[i];
      if (k.classList.contains('rates-section-title')) { inDraw = i === 0; continue; }
      if (!inDraw || !k.classList.contains('rates-row')) continue;
      var key = order[idx++];
      var pct = parseFloat((k.querySelector('strong') || {}).textContent) || 0;
      k.classList.add('rate-bar-row');
      if (key) k.setAttribute('data-rarity', key);
      var dot = document.createElement('i'); dot.className = 'rate-dot'; dot.style.background = colors[key] || '#999';
      k.firstChild && k.firstChild.insertBefore(dot, k.firstChild.firstChild);
      var bar = document.createElement('div'); bar.className = 'rate-bar';
      var fill = document.createElement('i'); fill.style.width = Math.max(0, Math.min(100, pct)) + '%';
      fill.style.animationDelay = (idx * 0.08) + 's';
      bar.appendChild(fill); k.appendChild(bar);
    }
  }

  /* ---- 능력 카드: 아이콘 원 ---- */
  function decorateAbilities() {
    var list = $('abilityChoices');
    if (!list) return;
    var btns = list.querySelectorAll('.ability-choice-btn');
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].querySelector('.ab-ico')) continue;
      var wrap = document.createElement('span'); wrap.className = 'ab-ico'; wrap.textContent = '✦';
      var img = icon('ability', '');
      img.onload = function () { if (this.parentNode) this.parentNode.firstChild.nodeValue = ''; };
      wrap.appendChild(img);
      btns[i].insertBefore(wrap, btns[i].firstChild);
    }
  }

  /* ---- 결과 화면: 승패 연출 + 숫자 올라가기 ---- */
  var bestAtStart = num(localStorage.getItem(activeBestKey()));
  function countUp(el, delay) {
    if (!el) return;
    var full = el.textContent;
    var m = full.match(/\d+/);
    if (!m) return;
    var target = Number(m[0]), pre = full.slice(0, m.index), post = full.slice(m.index + m[0].length);
    el.textContent = pre + '0' + post;
    var start = null, dur = 700;
    setTimeout(function () {
      function step(t) {
        if (start === null) start = t;
        var p = Math.min(1, (t - start) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + Math.round(target * e) + post;
        if (p < 1) requestAnimationFrame(step); else el.textContent = full;
      }
      requestAnimationFrame(step);
    }, delay);
  }
  function onResultShow() {
    var ov = $('resultOverlay');
    var win = /^승리/.test(($('resultTitle') || {}).textContent || '');
    var scoreEl = $('resultScore') || $('resScore');
    var score = num((scoreEl || {}).textContent);
    ov.classList.toggle('win', win);
    ov.classList.toggle('lose', !win);
    ov.classList.toggle('record', score > 0 && score > bestAtStart);
    countUp($('resWave'), 250);
    countUp(scoreEl, 450);
    countUp($('resBest'), 650);
    countUp($('resKills'), 850);
  }

  function watchOverlays() {
    var res = $('resultOverlay'), start = $('startOverlay'), newGame = $('modal-new-game'), rates = $('ratesContent'), abil = $('abilityChoices');
    if (res) {
      var shown = res.classList.contains('show');
      new MutationObserver(function () {
        var s = res.classList.contains('show');
        if (s && !shown) onResultShow();
        shown = s;
      }).observe(res, { attributes: true, attributeFilter: ['class'] });
      if (shown) onResultShow();
    }
    if (start) {
      new MutationObserver(function () {
        if (!start.classList.contains('show')) bestAtStart = num(localStorage.getItem(activeBestKey()));
      }).observe(start, { attributes: true, attributeFilter: ['class'] });
    }
    if (newGame) {
      new MutationObserver(function () {
        if (!newGame.classList.contains('show')) bestAtStart = num(localStorage.getItem(activeBestKey()));
      }).observe(newGame, { attributes: true, attributeFilter: ['class'] });
    }
    if (rates) new MutationObserver(decorateRates).observe(rates, { childList: true });
    if (abil) new MutationObserver(decorateAbilities).observe(abil, { childList: true });
    decorateAbilities();
    // 모서리 X 단추: 기존 닫기 단추를 대신 눌러 동작 유지
    document.querySelectorAll('[data-close-for]').forEach(function (x) {
      x.addEventListener('click', function () { var t = $(x.getAttribute('data-close-for')); if (t) t.click(); });
    });
  }

  function init() { watchButtons(); watchHud(); watchOverlays(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
}());
