/*
 * [그림 조각 H] js/art-ui.js — 상단 정보·단추·그림 아이콘·첫 화면·결과 화면·퍼즐 양옆 장식
 * 입력: index.html의 화면 요소(글자는 ui-shell이 쓴 것을 그대로 읽음), game:over·puzzle:cleared 이벤트, tuning 코인표
 * 출력: #game-root.art-on 아래에만 듣는 꾸밈 규칙, 이모지 → 직접 그린 아이콘, 장식 캔버스
 * 켜고 끄기: index.html에서 이 줄을 지우면 기본 화면으로 돌아간다(그림 조각을 끄면 아이콘도 원래 글자로 되돌림)
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  function svg(body, vb) {
    return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (vb || '0 0 40 40') + '" stroke-linejoin="round" stroke-linecap="round">' + body + '</svg>') + '")';
  }
  var I = '#2a1a45';
  var ICON = {
    // 금화: 가운데 좌표 핀
    '🪙': svg('<circle cx="20" cy="21.5" r="16.5" fill="#b8660f" stroke="' + I + '" stroke-width="3"/><circle cx="20" cy="19" r="16.5" fill="#ffc52e" stroke="' + I + '" stroke-width="3"/><circle cx="20" cy="19" r="11.6" fill="#ffe27a" stroke="#d98a14" stroke-width="2"/><path d="M20 28C13 20 14.5 11.5 20 11.5S27 20 20 28Z" fill="#e2701c"/><circle cx="20" cy="17" r="2.6" fill="#fff3c0"/><path d="M8.5 14Q11 8 17 6" stroke="#fff" stroke-width="2.6" fill="none"/>'),
    '♥': svg('<path d="M20 35C4 24 3 14 8 8.500C12.500 4 18 6 20 11C22 6 27.500 4 32 8.500C37 14 36 24 20 35Z" fill="#ff4d6d" stroke="' + I + '" stroke-width="3"/><path d="M9.500 15Q10 10 14 9.500" stroke="#fff" stroke-width="3" fill="none"/>'),
    // 뽑기: 물음표 선물 상자
    '🎲': svg('<path d="M6 17H34V35H6Z" fill="#ff7f9c" stroke="' + I + '" stroke-width="3"/><path d="M3.5 10H36.5V18H3.5Z" fill="#ffb1c2" stroke="' + I + '" stroke-width="3"/><path d="M20 10C10 9 9 2 14 2.500S20 10 20 10S21 3 26 2.500S30 9 20 10Z" fill="#ffd23e" stroke="' + I + '" stroke-width="2.600"/><path d="M16 23Q16.500 20 20 20T24 23.500Q24 25.500 20.500 27V28.500" stroke="#fff" stroke-width="3" fill="none"/><circle cx="20.300" cy="32" r="1.700" fill="#fff"/>'),
    '✨': svg('<circle cx="11" cy="28" r="7" fill="#4aa8ff" stroke="' + I + '" stroke-width="2.600"/><circle cx="29" cy="28" r="7" fill="#4aa8ff" stroke="' + I + '" stroke-width="2.600"/><path d="M20 2L24 11L34 12L26.500 18.500L29 28L20 23L11 28L13.500 18.500L6 12L16 11Z" fill="#ffe14d" stroke="' + I + '" stroke-width="2.800"/>'),
    '🔊': svg('<path d="M5 15H12L21 7V33L12 25H5Z" fill="#fff" stroke="' + I + '" stroke-width="2.800"/><path d="M27 14Q31 20 27 26M31.500 9.500Q38 20 31.500 30.500" stroke="#fff" stroke-width="3" fill="none"/>'),
    '🔇': svg('<path d="M5 15H12L21 7V33L12 25H5Z" fill="#fff" stroke="' + I + '" stroke-width="2.800"/><path d="M27 15L36 25M36 15L27 25" stroke="#ff8aa0" stroke-width="3.600" fill="none"/>'),
    '⚙': svg('<path d="M17 4H23L24.500 9L29 11L33.500 8.500L37 13.500L33.500 17.500V22.500L37 26.500L33.500 31.500L29 29L24.500 31L23 36H17L15.500 31L11 29L6.500 31.500L3 26.500L6.500 22.500V17.500L3 13.500L6.500 8.500L11 11L15.500 9Z" fill="#fff" stroke="' + I + '" stroke-width="2.400"/><circle cx="20" cy="20" r="5.500" fill="#5a4bc0" stroke="' + I + '" stroke-width="2.400"/>'),
    '⏸': svg('<rect x="9" y="7" width="8" height="26" rx="2.500" fill="#fff" stroke="' + I + '" stroke-width="2.400"/><rect x="23" y="7" width="8" height="26" rx="2.500" fill="#fff" stroke="' + I + '" stroke-width="2.400"/>'),
    '▶': svg('<path d="M11 6L33 20L11 34Z" fill="#8dff9a" stroke="' + I + '" stroke-width="2.800"/>')
  };
  var DROP = /🛡\s?|🎉\s?|💥\s?|🧩\s?/g;
  var FIND = /🪙|♥|🎲|✨|🔊|🔇|⚙|⏸|▶/;

  var CSS = [
    'body:has(.art-on){background:#120c2e}',
    '.art-on{background:radial-gradient(120% 60% at 50% 0,#5a49b8 0,#33277f 45%,#1d1550 100%)!important;border-color:#120c2e!important}',
    '.art-on.nuke-flash{box-shadow:inset 0 0 0 3px #ff2444,inset 0 0 26px rgba(255,36,68,.75)!important}',
    '.art-on .art-ico{display:inline-block;width:1.45em;height:1.45em;vertical-align:-.36em;background:center/contain no-repeat;font-size:inherit;color:transparent;overflow:hidden;line-height:0;text-indent:-99px}',
    '.art-on .hud-bar{background:none;border:0;padding:0;height:36px}',
    '.art-on .hud-stats{gap:5px}',
    '.art-on .hud-stats>span{height:30px;line-height:27px;padding:0 9px 0 6px;border-radius:15px;background:#fff8e6;color:#2a1a45;border:2px solid #2a1a45;box-shadow:inset 0 -3px 0 #ecd6ad;font-size:14px;font-weight:900;white-space:nowrap;font-variant-numeric:tabular-nums}',
    '.art-on #hud-wave{background:#ff5c7c;color:#fff;box-shadow:inset 0 -3px 0 #c22a63;padding:0 10px}',
    '.art-on #hud-coins{min-width:62px}',
    '.art-on #hud-coins.art-bump{animation:artBump .28s ease-out}',
    '@keyframes artBump{40%{transform:scale(1.16)}}',
    '.art-on .icon-btn{width:32px;height:32px;border-radius:10px;border:2px solid #2a1a45;background:linear-gradient(#8f7cf5,#5a4bc0);box-shadow:inset 0 -3px 0 #43359c;font-size:13px;line-height:26px}',
    '.art-on .alert-banner{border-radius:12px;background:rgba(18,12,46,.62);color:#ffe9b0;font-size:12px;font-weight:800}',
    '.art-on .alert-banner.slow{background:#2f7fe0;color:#fff}',
    '.art-on .alert-banner.danger{background:#e01b3f;color:#fff}',
    '.art-on #defense-canvas{height:clamp(204px,calc(100dvh - 386px),262px);border:2px solid #2a1a45;border-radius:14px;background:#74d47c;box-shadow:0 0 0 1.500px #ffd36b}',
    '.art-on .action-btn{border:2px solid #2a1a45;border-radius:13px;font-size:15px;font-weight:900;color:#2a1a45;text-shadow:0 1px 0 rgba(255,255,255,.45);line-height:1;padding:0 4px}',
    '.art-on .action-btn small{font-size:9.5px;line-height:10px;margin:0;opacity:1;text-shadow:none}',
    '.art-on #btn-summon{padding-bottom:4px;font-size:13.5px}.art-on #btn-summon .art-ico{height:1.25em;width:1.25em;vertical-align:-.28em}',
    '.art-on #btn-summon{background:linear-gradient(#b8f0ff,#4fc3ff 55%,#2f9ff0);box-shadow:inset 0 -4px 0 #1f78c8}',
    '.art-on #btn-merge{background:linear-gradient(#fff3a8,#ffd23e 55%,#ffb41f);box-shadow:inset 0 -4px 0 #d9820c}',
    '.art-on #btn-merge:not(:disabled){animation:artReady 1s ease-in-out infinite}',
    '@keyframes artReady{50%{box-shadow:inset 0 -4px 0 #d9820c,0 0 0 3px rgba(255,240,140,.75)}}',
    '.art-on .action-btn:active:not(:disabled),.art-on .primary-btn:active{transform:translateY(2px);filter:brightness(.95)}',
    '.art-on .action-btn:disabled{filter:saturate(.45) brightness(.8)}',
    '.art-on #puzzle-area{background:rgba(18,12,46,.45);border:2px solid #2a1a45;border-radius:16px;height:240px;padding:8px 6px 4px}',
    '.art-on #puzzle-area>div:last-child{color:#fff!important;font-size:11.5px!important;font-weight:700;line-height:14px;height:14px;flex:0 0 14px;white-space:nowrap}',
    '.art-on #puzzle-area>div:last-child .art-ico{width:14px;height:14px;vertical-align:-3px}',
    '.art-on #puzzle-area>div>div+svg+div{white-space:nowrap}',
    '.art-side{display:none}',
    '.art-on .art-side{display:flex;position:absolute;top:0;bottom:16px;width:56px;flex-direction:column;align-items:center;justify-content:center;pointer-events:none}',
    '.art-side.l{left:2px}.art-side.r{right:2px;gap:4px}',
    '.art-side canvas{width:56px;height:62px}',
    '.art-side.l.hop canvas{animation:artHop .5s ease-out}',
    '@keyframes artHop{30%{transform:translateY(-13px) rotate(-7deg)}60%{transform:none}78%{transform:translateY(-4px)}}',
    '.art-combo{width:52px;border-radius:9px;background:#fff8e6;border:2px solid #2a1a45;color:#2a1a45;font-size:10px;font-weight:800;text-align:center;line-height:13px;padding:2px 0;box-shadow:inset 0 -2px 0 #ecd6ad}',
    '.art-combo b{display:block;font-size:13px;color:#b04a08}',
    '.art-combo.hit{background:#ffe14d;transform:scale(1.1)}',
    '.art-on .overlay{background:linear-gradient(#3a2c96,#1d1550);padding:12px 16px;justify-content:safe center;overflow-y:auto;-webkit-overflow-scrolling:touch}',
    '.art-on #end-overlay{background:rgba(24,15,64,.93);padding:10px 14px}',
    '.art-hero{display:none}',
    '.art-on .art-hero{display:block;width:calc(100% + 32px);margin:-12px -16px 0;height:clamp(190px,43dvh,276px);flex:0 0 auto}',
    '.art-on #end-overlay .art-hero{width:calc(100% + 28px);margin:-10px -14px 4px;height:clamp(100px,19dvh,140px)}',
    '.art-on #start-overlay .art-hero{flex:1 1 0;height:0;min-height:110px}',
    '.art-on .overlay h1{font-size:43px;line-height:1;font-weight:900;letter-spacing:-1px;margin:-30px 0 12px;position:relative;color:#ffd23e;-webkit-text-stroke:9px #2a1a45;paint-order:stroke fill;filter:drop-shadow(0 4px 0 #120c2e)}',
    '.art-on .overlay h2{font-size:25px;font-weight:900;color:#ffd23e;-webkit-text-stroke:6px #2a1a45;paint-order:stroke fill;margin:8px 0 10px}',
    '.art-on #end-overlay h2{font-size:22px;margin:2px 0 6px}',
    '.art-on #end-overlay.lose h2{color:#ff9db0}',
    '.art-on .howto-list{background:#fff8e6;color:#3a2a5c;border:2.500px solid #2a1a45;border-radius:16px;box-shadow:inset 0 -5px 0 #ecd6ad;font-size:13px;font-weight:600;line-height:1.42;padding:7px 13px 11px;margin-bottom:12px;word-break:keep-all}',
    '.art-on .howto-list p{margin:0;padding:6px 0}',
    '.art-on .howto-list p+p{border-top:2px dotted #e2cb9f}',
    '.art-on .howto-list b{color:#c2255c;font-weight:900}',
    '.art-on .primary-btn{border:2.500px solid #2a1a45;border-radius:16px;background:linear-gradient(#fff3a8,#ffd23e 50%,#ffae1a);box-shadow:inset 0 -6px 0 #d9820c;color:#2a1a45;font-size:19px;font-weight:900;padding:12px 24px 17px}',
    '.art-on #end-overlay .primary-btn{font-size:16px;padding:9px 18px 13px}',
    '.art-chips{display:none}',
    '.art-on .art-chips{display:flex;gap:6px;width:100%;margin:0 0 8px}',
    '.art-on .art-chips div{flex:1;background:#fff8e6;border:2.500px solid #2a1a45;border-radius:14px;box-shadow:inset 0 -4px 0 #ecd6ad;color:#6b5a86;font-size:11px;font-weight:800;padding:5px 2px 7px}',
    '.art-on .art-chips b{display:block;color:#2a1a45;font-size:18px;line-height:1.2;font-weight:900}',
    '.art-on #end-stats{display:none}',
    '.art-on .module-box{background:#fff8e6;color:#2a1a45;border:2.500px solid #2a1a45;font-weight:700}',
    '.art-on .module-row{border-color:#ecd6ad}',
    '.art-on .module-row input{width:20px;height:20px;accent-color:#5a4bc0}',
    '.art-fly{position:absolute;left:0;top:0;width:22px;height:22px;background:center/contain no-repeat;pointer-events:none;z-index:15}',
    '@media (max-width:350px){.art-on .art-side{display:none}.art-on .hud-stats{gap:3px}.art-on .hud-stats>span{font-size:12px;padding:0 6px 0 4px}.art-on #hud-wave{padding:0 7px}.art-on #hud-coins{min-width:52px}.art-on .icon-btn{width:29px}.art-on .overlay h1{font-size:37px}}',
    '@media (prefers-reduced-motion:reduce){.art-on *{animation:none!important}}'
  ].join('\n');

  root.CoordArt.add('ui', function (A) {
    var byId = function (id) { return document.getElementById(id); };
    var rootEl = A.opts.rootEl;
    var made = false, on = false, observer = null, targets = [];
    var side, combo = [], hero = {}, chips, result = null, heroRaf = 0;

    // ---------- 이모지 → 그림 아이콘 ----------
    function decorate(el) {
      var nodes = [], n, w = document.createTreeWalker(el, 4);
      while ((n = w.nextNode())) nodes.push(n);
      nodes.forEach(function (node) {
        if (node.parentNode.className === 'art-ico') return;
        var s = node.nodeValue;
        if (s.search(DROP) !== -1) {
          node.parentNode.artRaw = s;
          s = s.replace(DROP, '');
          node.nodeValue = s;
        }
        var m;
        while ((m = FIND.exec(node.nodeValue))) {
          var tail = node.splitText(m.index);
          var rest = tail.splitText(m[0].length);
          var span = document.createElement('span');
          span.className = 'art-ico';
          span.style.backgroundImage = ICON[m[0]];
          span.textContent = m[0];
          tail.parentNode.replaceChild(span, tail);
          node = rest;
        }
      });
    }
    function undecorate(el) {
      var list = el.querySelectorAll('.art-ico');
      for (var i = 0; i < list.length; i++) list[i].parentNode.replaceChild(document.createTextNode(list[i].textContent), list[i]);
      if (el.artRaw) { el.textContent = el.artRaw; el.artRaw = null; }
      el.normalize();
    }
    function watch() {
      targets.forEach(function (t) { observer.observe(t, { childList: true, characterData: true, subtree: true }); });
    }

    // ---------- 첫 화면·결과 화면 그림 ----------
    function sky(g, W, H, win) {
      g.fillStyle = win === false ? A.lin(g, 0, 0, 0, H, ['#3b2a63', '#8a4a7a', '#e88a72']) : A.lin(g, 0, 0, 0, H, ['#3f7df0', '#7cc8ff', '#ffeec2']);
      g.fillRect(0, 0, W, H);
      if (win !== false) {
        for (var i = 0; i < 12; i++) {
          g.beginPath();
          g.moveTo(W / 2, H * 0.62);
          g.arc(W / 2, H * 0.62, W, i * 0.5236, i * 0.5236 + 0.262);
          g.fillStyle = 'rgba(255,255,255,.13)';
          g.fill();
        }
      }
      [[44, 42, 1], [W - 62, 30, 1.15], [W - 20, 84, 0.7], [14, 96, 0.7]].forEach(function (c) {
        g.save();
        g.translate(c[0], c[1]);
        g.scale(c[2], c[2]);
        A.shape(g, 'M-26 8 C-36 4 -28 -8 -18 -5 C-14 -17 6 -17 9 -6 C20 -12 32 0 24 8 Z', win === false ? 'rgba(80,55,100,.8)' : 'rgba(255,255,255,.92)');
        g.restore();
      });
    }
    function hills(g, W, H, dark) {
      A.shape(g, 'M0 ' + H * 0.62 + ' Q' + W * 0.25 + ' ' + H * 0.44 + ' ' + W * 0.52 + ' ' + H * 0.62 + ' T' + W + ' ' + H * 0.55 + ' L' + W + ' ' + H + ' L0 ' + H + ' Z', dark ? '#4e4a72' : '#5cc9a0');
      A.shape(g, 'M0 ' + H * 0.75 + ' Q' + W * 0.3 + ' ' + H * 0.63 + ' ' + W * 0.62 + ' ' + H * 0.74 + ' T' + W + ' ' + H * 0.7 + ' L' + W + ' ' + H + ' L0 ' + H + ' Z', dark ? A.lin(g, 0, H * 0.65, 0, H, ['#7c6a86', '#4b3f66']) : A.lin(g, 0, H * 0.65, 0, H, ['#a5e878', '#43b885']));
    }
    function castle(g, x, y, s, dmg) {
      if (!A.drawCastle) return;
      g.save(); g.translate(x, y); g.scale(s, s); A.drawCastle(g, dmg); g.restore();
    }
    function bad(g, x, y, s, wave, f, flip) {
      if (!A.enemySprite) return;
      var spr = A.enemySprite(wave, f);
      g.save(); g.translate(x, y); g.scale(flip ? -s : s, s);
      g.drawImage(spr, -spr.w / 2, -spr.h * 0.883, spr.w, spr.h);
      g.restore();
    }
    // 장면 바탕은 한 번만 굽고, 캐릭터만 움직인다
    function layerFor(kind, W, H) {
      return A.sprite('hero' + kind + W + 'x' + H, W, H, function (g) {
        sky(g, W, H, kind !== 'lose' ? undefined : false);
        hills(g, W, H, kind === 'lose');
        castle(g, W / 2, H * 0.74, kind === 'start' ? 2.15 : 1.9, kind === 'lose' ? 2 : 0);
        if (A.drawTree && kind !== 'lose') {
          A.drawTree(g, 24, H * 0.76, 1.5); A.drawTree(g, W - 26, H * 0.74, 1.5, 'pink'); A.drawTree(g, W * 0.77, H * 0.7, 1);
        }
        if (kind !== 'start') { g.fillStyle = A.lin(g, 0, H * 0.86, 0, H, ['rgba(24,15,64,0)', 'rgba(24,15,64,.93)']); g.fillRect(0, H * 0.86, W, H); }
        else { g.fillStyle = A.lin(g, 0, H * 0.8, 0, H, ['rgba(58,44,150,0)', '#372a90']); g.fillRect(0, H * 0.8, W, H); }
      });
    }
    function paintUnit(g, tier, kind) { if (kind && A.drawHero) A.drawHero(g, kind, false); else A.drawUnit(g, tier, false); }
    function unitImg(tier, kind) { return A.sprite('big' + tier + kind, 126, 126, function (g) { g.scale(0.9, 0.9); g.translate(20, 22); paintUnit(g, tier, kind); }); }
    function big(g, x, y, s, tier, flip, rot, kind) {
      if (!A.drawUnit) return;
      var im = unitImg(tier, kind);
      A.ell(g, x, y + 1, 30 * s, 6 * s, 'rgba(20,30,60,.32)');
      g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(flip ? -s : s, s);
      g.drawImage(im, -63, -126 * 0.807, 126, 126);
      g.restore();
    }

    function drawHero(cv, kind) {
      var W = cv.clientWidth, H = cv.clientHeight;
      if (!W || !H) return;
      var d = Math.max(1, Math.min(2, root.devicePixelRatio || 1));
      if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
      var g = cv.getContext('2d'), now = A.reduced ? 0 : performance.now(), i;
      g.setTransform(d, 0, 0, d, 0, 0);
      g.drawImage(layerFor(kind, W, H), 0, 0, W, H);
      var hop = function (p, h) { return -Math.abs(Math.sin(now / 420 + p)) * h; };
      var sway = function (p) { return Math.sin(now / 480 + p) * 0.035; };
      if (kind === 'start') {
        var gy = H * 0.86;
        bad(g, 34, gy - 6 + hop(0, 5), 1.05, 2, Math.floor(now / 90) % 6);
        bad(g, W - 34, gy - 8 + hop(1, 5), 1.05, 4, Math.floor(now / 90) % 6, true);
        big(g, W * 0.24, gy + 2, 0.72, 1, false, sway(0), 'squirrel');
        big(g, W * 0.77, gy + 2, 0.78, 2, true, sway(2), 'rabbit');
        big(g, W * 0.5, gy + 6, 1.02, 3, false, sway(1), 'whale');
      } else if (kind === 'win') {
        gy = H * 0.86;
        big(g, W * 0.22, gy + hop(0, 12), 0.76, 1, false, sway(0), 'pig');
        big(g, W * 0.79, gy + hop(1.4, 12), 0.82, 2, true, sway(2), 'cat');
        big(g, W * 0.5, gy + 4 + hop(0.7, 9), 1.02, 3, false, sway(1), 'dragon');
        for (i = 0; i < 34; i++) {
          var y = ((now / (16 + i % 7 * 3) + i * 47) % (H + 20)) - 10;
          g.save();
          g.translate((i * 61 + Math.sin(now / 500 + i) * 9) % W, y);
          g.rotate(now / 300 + i);
          g.fillStyle = ['#ff5c7c', '#ffd23e', '#7dff8a', '#58c4ff', '#d58bff'][i % 5];
          g.fillRect(-3, -2, 6, 4);
          g.restore();
        }
      } else {
        gy = H * 0.86;
        var smoke = A.puff('#584a70');
        for (i = 0; i < 7; i++) {
          var t = ((now / 2600) + i / 7) % 1, sz = 24 + t * 50;
          g.globalAlpha = 0.65 * (1 - t);
          g.drawImage(smoke, W / 2 + (i % 3 - 1) * 26 + Math.sin(t * 4 + i) * 10 - sz / 2, H * 0.5 - t * H * 0.5 - sz / 2, sz, sz);
        }
        g.globalAlpha = 1;
        var wv = result ? A.clamp(result.wave, 1, 10) : 1;
        bad(g, W * 0.2, gy + hop(0, 11), 1.5, wv, 1);
        bad(g, W * 0.8, gy + hop(1.2, 11), 1.5, wv, 3, true);
        bad(g, W * 0.65, gy + 6 + hop(2, 9), 1.2, wv, 2, true);
        big(g, W * 0.42, gy + 4, 0.8, 1, false, 0.12, 'bear');
        // 눈물
        for (i = 0; i < 2; i++) {
          var q = ((now / 700) + i * 0.5) % 1;
          g.globalAlpha = 1 - q;
          A.ell(g, W * 0.42 + (i ? 16 : -12), gy - 30 + q * 22, 3, 4.4, '#8fe3ff', 1.4);
        }
        g.globalAlpha = 1;
      }
      // 별점(성공했을 때): 남은 체력 기준
      if (kind === 'win' && result) {
        var n = result.lives >= 8 ? 3 : result.lives >= 4 ? 2 : 1, el = performance.now() - result.t;
        for (i = 0; i < 3; i++) {
          var got = i < n, s = got ? A.easeBack((el - 250 - i * 220) / 320) : 1;
          var sx = W / 2 + (i - 1) * 58, sy = 34 + Math.abs(i - 1) * 9;
          A.star(g, sx, sy, 24, 0.5, 5, (i - 1) * 0.2);
          g.fillStyle = 'rgba(30,20,80,.55)'; g.fill();
          if (s > 0) {
            A.star(g, sx, sy, 24 * s, 0.5, 5, (i - 1) * 0.2);
            if (got) { g.fillStyle = '#ffd92e'; g.lineJoin = 'round'; g.lineWidth = 4; g.strokeStyle = A.INK; g.stroke(); g.fill(); }
          }
        }
      }
    }
    function heroLoop() {
      heroRaf = 0;
      if (!on) return;
      var startOn = byId('start-overlay').style.display !== 'none';
      var endOn = byId('end-overlay').style.display !== 'none';
      if (startOn) drawHero(hero.start, 'start');
      else if (endOn) drawHero(hero.end, result && result.victory ? 'win' : 'lose');
      if (startOn || endOn) heroRaf = root.requestAnimationFrame(heroLoop);
    }
    function wakeHero() { if (!heroRaf && on) heroRaf = root.requestAnimationFrame(heroLoop); }

    // ---------- 한 번만 만드는 요소 ----------
    function make() {
      if (made) return;
      made = true;
      var st = document.createElement('style');
      st.id = 'art-style';
      st.textContent = CSS;
      document.head.appendChild(st);
      ['start', 'end'].forEach(function (k) {
        hero[k] = document.createElement('canvas');
        hero[k].className = 'art-hero';
        var ov = byId(k + '-overlay');
        ov.insertBefore(hero[k], ov.firstChild);
      });
      chips = document.createElement('div');
      chips.className = 'art-chips';
      byId('end-stats').parentNode.insertBefore(chips, byId('end-stats'));
      // 퍼즐 양옆: 응원 캐릭터 / 몇 칸이면 코인 몇 개
      var area = A.opts.puzzleEl, table = A.tuning.puzzleCoinTable || {};
      side = document.createElement('div');
      side.className = 'art-side l';
      var c = document.createElement('canvas');
      c.width = 112; c.height = 124;
      if (A.drawUnit) {
        var g = c.getContext('2d');
        g.scale(1.02, 1.02);
        g.translate(4, 22);
        A.ell(g, 50, 92, 34, 6, 'rgba(0,0,0,.35)');
        paintUnit(g, 1, 'squirrel');
      }
      side.appendChild(c);
      var right = document.createElement('div');
      right.className = 'art-side r';
      [3, 4, 5].forEach(function (n) {
        if (!table[n]) return;
        var d = document.createElement('div');
        d.className = 'art-combo';
        d.innerHTML = n + '칸<b>+' + table[n] + '</b>';
        d.artLen = n;
        combo.push(d);
        right.appendChild(d);
      });
      // 안내 글자가 마지막 자식으로 남도록 앞쪽에 넣는다
      area.insertBefore(right, area.firstChild);
      area.insertBefore(side, area.firstChild);
    }

    // 퍼즐 → 코인 칸으로 날아가는 금화
    function flyCoins(n) {
      if (A.reduced || !rootEl.animate) return;
      var r0 = rootEl.getBoundingClientRect(), a = A.opts.puzzleEl.getBoundingClientRect(), b = byId('hud-coins').getBoundingClientRect();
      var x1 = b.left - r0.left + 6, y1 = b.top - r0.top + 4;
      for (var i = 0; i < n; i++) (function (i) {
        var el = document.createElement('div');
        el.className = 'art-fly';
        el.style.backgroundImage = ICON['🪙'];
        rootEl.appendChild(el);
        var x0 = a.left - r0.left + a.width / 2 + (Math.random() - 0.5) * 120, y0 = a.top - r0.top + 60 + Math.random() * 90;
        var an = el.animate([
          { transform: 'translate(' + x0 + 'px,' + y0 + 'px) scale(.3)', opacity: 0 },
          { transform: 'translate(' + x0 + 'px,' + (y0 - 26) + 'px) scale(1.15)', opacity: 1, offset: 0.25 },
          { transform: 'translate(' + x1 + 'px,' + y1 + 'px) scale(.8)', opacity: 1 }
        ], { duration: 560, delay: i * 45, easing: 'ease-in', fill: 'backwards' });
        an.onfinish = an.oncancel = function () { el.remove(); };
      })(i);
      root.setTimeout(function () {
        var h = byId('hud-coins');
        h.classList.remove('art-bump'); void h.offsetWidth; h.classList.add('art-bump');
      }, 560);
    }

    return {
      enable: function () {
        make();
        on = true;
        var preview = A.opts.puzzleEl.lastElementChild;
        targets = ['hud-lives', 'hud-coins', 'btn-summon', 'btn-merge', 'btn-mute', 'btn-pause', 'btn-modules', 'end-title'].map(byId);
        targets.push(byId('start-overlay').querySelector('h1'), byId('module-modal').querySelector('h2'), preview);
        targets = targets.filter(Boolean);
        targets.forEach(decorate);
        observer = new MutationObserver(function (list) {
          var done = [];
          list.forEach(function (m) {
            targets.forEach(function (t) { if (t.contains(m.target) && done.indexOf(t) === -1) done.push(t); });
          });
          done.forEach(decorate);
          observer.takeRecords();
        });
        watch();
        wakeHero();
      },
      disable: function () {
        on = false;
        if (observer) { observer.disconnect(); observer = null; }
        targets.forEach(undecorate);
      },
      puzzle: function (v) {
        combo.forEach(function (d) {
          var n = v.chain.length;
          d.classList.toggle('hit', n === d.artLen || (d.artLen === 5 && n > 5));
          // 코인은 퍼즐 조각의 계산을 그대로 쓴다(스킬 보너스 포함). 6칸부터는 마지막 칸이 실제 칸 수로 바뀐다
          var show = d.artLen === 5 ? Math.max(5, n) : d.artLen, label = show + '칸<b>+' + A.opts.puzzle.calculateCoins(show) + '</b>';
          if (d.artLabel !== label) { d.artLabel = label; d.innerHTML = label; }
        });
      },
      events: {
        'puzzle:cleared': function (p) {
          flyCoins(Math.min(7, p.length + 1));
          side.classList.remove('hop'); void side.offsetWidth; side.classList.add('hop');
        },
        'game:over': function (p) {
          result = { victory: p.victory, lives: p.lives, wave: p.wave, t: performance.now() };
          byId('end-overlay').classList.toggle('lose', !p.victory);
          chips.innerHTML = '<div>웨이브<b>' + p.wave + '/' + (A.tuning.totalWaves || 10) + '</b></div><div>남은 체력<b>' + p.lives + '</b></div><div>남은 코인<b>' + A.opts.defense.getCoins() + '</b></div>';
          wakeHero();
        }
      }
    };
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
