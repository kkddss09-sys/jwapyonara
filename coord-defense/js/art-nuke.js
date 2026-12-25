/*
 * [그림 조각 F] js/art-nuke.js — 핵 경보 구역 표시·떨어지는 미사일·폭발과 버섯구름
 * 입력: nuke:warning(zone·remainingSec·totalSec), nuke:impact(zone은 null일 수 있음), view.units
 * 출력: 적 층 앞(바닥 표시)과 overlay 층(미사일·폭발) 그림
 * 켜고 끄기: index.html에서 이 줄을 지우면 받침돌만 붉게 표시된다. 움직임 줄이기 설정이면 번쩍임·흔들림을 줄인다
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  root.CoordArt.add('nuke', function (A) {
    var warn = null;  // { zone, rem, total }
    var boom = null;  // { x, y, t, hits:[{x,y,tier}], safe }
    var scorch = null;
    var seen = {};

    function clear() { warn = null; boom = null; scorch = null; }

    function rectOf(z) {
      var a = A.slot(z.col, z.row), b = A.slot(z.col + z.size - 1, z.row + z.size - 1);
      return { x: a.x - 30, y: a.y - 18, w: b.x - a.x + 60, h: b.y - a.y + 43 };
    }

    function floor(ctx, v) {
      var i;
      seen = {};
      for (i = 0; i < v.units.length; i++) {
        var p = A.slot(v.units[i].col, v.units[i].row);
        seen[v.units[i].id] = { x: p.x, y: p.y, tier: v.units[i].tier, kind: v.units[i].kind };
      }
      if (scorch) {
        var st = (A.now - scorch.t) / 4200;
        if (st >= 1) scorch = null;
        else {
          ctx.globalAlpha = 0.8 * (1 - st);
          ctx.drawImage(A.sprite('scorch', 120, 80, function (g) {
            g.scale(1, 80 / 120);
            var gr = g.createRadialGradient(60, 60, 4, 60, 60, 58);
            gr.addColorStop(0, '#2a1a35'); gr.addColorStop(0.55, 'rgba(60,35,50,.85)'); gr.addColorStop(1, 'rgba(60,35,50,0)');
            g.fillStyle = gr;
            g.fillRect(0, 0, 120, 120);
          }), scorch.x - 66, scorch.y - 42, 132, 88);
          ctx.globalAlpha = 1;
        }
      }
      if (!warn) return;
      var z = rectOf(warn.zone), now = A.now;
      var fast = warn.rem < 2 ? 90 : 190;
      var pulse = A.reduced ? 0.6 : 0.5 + 0.5 * Math.sin(now / fast);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(z.x, z.y, z.w, z.h, 14);
      ctx.fillStyle = 'rgba(255,45,70,' + (0.28 + pulse * 0.24) + ')';
      ctx.fill();
      ctx.clip();
      ctx.strokeStyle = 'rgba(255,215,90,.5)';
      ctx.lineWidth = 8;
      var off = A.reduced ? 0 : (now / 40) % 30;
      for (i = -z.h; i < z.w + 30; i += 30) {
        ctx.beginPath();
        ctx.moveTo(z.x + i + off, z.y + z.h);
        ctx.lineTo(z.x + i + off + z.h, z.y);
        ctx.stroke();
      }
      ctx.restore();
      ctx.beginPath();
      ctx.roundRect(z.x, z.y, z.w, z.h, 14);
      ctx.lineWidth = 3.4;
      ctx.strokeStyle = '#ff2444';
      ctx.stroke();
    }

    function missile(g) {
      A.shape(g, 'M-9 -14 L-17 -26 L-14 -34 L-6 -26 Z M9 -14 L17 -26 L14 -34 L6 -26 Z', '#ff5a5f', 2.6);
      A.shape(g, 'M-10 -28 L-10 6 C-10 18 -4 26 0 30 C4 26 10 18 10 6 L10 -28 Z', A.lin(g, -10, 0, 10, 0, ['#fff', '#cbd3ef', '#7f88b8']), 3);
      A.shape(g, 'M-9.6 10 C-8 20 -4 26 0 30 C4 26 8 20 9.6 10 Z', '#ff3f5c', 2.6);
      A.ell(g, 0, -8, 6.4, 6.4, '#ffd23e', 2.2);
      A.shape(g, 'M0 -8 L-3.2 -13 A6 6 0 0 1 3.2 -13 Z M0 -8 L5.8 -7.6 A6 6 0 0 1 2.8 -2.6 Z M0 -8 L-5.8 -7.6 A6 6 0 0 0 -2.8 -2.6 Z', A.INK);
    }

    function drawWarn(ctx, v) {
      var now = A.now, z = rectOf(warn.zone), cx = z.x + z.w / 2, cy = z.y + z.h / 2;
      var pulse = A.reduced ? 0.6 : 0.5 + 0.5 * Math.sin(now / (warn.rem < 2 ? 90 : 190));
      if (A.vignette) {
        ctx.globalAlpha = 0.45 + pulse * 0.45;
        ctx.drawImage(A.vignette('red', 'rgba(255,30,60,.85)'), 0, 0, A.W, A.H);
        ctx.globalAlpha = 1;
      }
      // 조준경
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(A.reduced ? 0 : now / 900);
      var r = 24 + (warn.rem / warn.total) * 22;
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2.6;
      for (var i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.arc(0, 0, r, i * 1.571 + 0.25, i * 1.571 + 1.32); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(Math.cos(i * 1.571) * (r - 6), Math.sin(i * 1.571) * (r - 6)); ctx.lineTo(Math.cos(i * 1.571) * (r + 7), Math.sin(i * 1.571) * (r + 7)); ctx.stroke();
      }
      ctx.restore();
      // 위험한 유닛 머리 위 느낌표
      for (i = 0; i < v.units.length; i++) {
        var u = v.units[i];
        if (v.draggingUnit && u.id === v.draggingUnit.id) continue;
        if (u.col < warn.zone.col || u.col >= warn.zone.col + warn.zone.size || u.row < warn.zone.row || u.row >= warn.zone.row + warn.zone.size) continue;
        var s = A.slot(u.col, u.row), hop = A.reduced ? 0 : Math.abs(Math.sin(now / 110 + u.id)) * 4;
        var side = u.col === warn.zone.col ? -1 : 1, mx = s.x + side * 21; // 가운데 초읽기를 가리지 않게 바깥쪽에
        A.shape(ctx, 'M' + (s.x + side * 15) + ' ' + (s.y - 12 - hop) + ' l' + -4 * side + ' 6 l' + 9 * side + ' -3 Z', '#fff', 1.8);
        A.ell(ctx, mx, s.y - 20 - hop, 8.5, 8.5, '#fff', 2);
        A.text(ctx, '!', mx, s.y - 19.5 - hop, 14, '#ff2444');
      }
      // 마지막 0.75초: 미사일 낙하
      if (warn.rem < 0.75) {
        var q = 1 - warn.rem / 0.75, my = -50 + (cy + 40) * q * q;
        A.ell(ctx, cx, cy + 6, 8 + q * 22, 4 + q * 9, 'rgba(20,10,40,.5)');
        if (!A.reduced) {
          var jet = A.sprite('nukeJet',38,90,function(g) {
            A.shape(g,'M6 90 L0 40 L13 60 L19 0 L25 51 L37 30 L32 90Z',A.lin(g,0,0,0,90,['#ff442500','#ff5225','#ffc12d']));
            A.shape(g,'M10 90 L15 55 L18 66 L23 32 L28 90Z','#fff6b1');
          });
          var tail = 60+q*25+6*Math.sin(now/36);
          ctx.drawImage(jet,cx-16,my-29-tail,32,tail);
        }
        var fire = A.puff('#ffb03a');
        for (i = 0; i < 4; i++) { var fs = 24 - i * 4; ctx.globalAlpha = 0.9 - i * 0.2; ctx.drawImage(fire, cx - fs / 2, my - 44 - i * 13 - fs / 2, fs, fs); }
        ctx.globalAlpha = 1;
        ctx.drawImage(A.sprite('missile', 44, 76, function (g) { g.translate(22, 40); missile(g); }), cx - 22, my - 40, 44, 76);
      }
      // 초읽기 딱지 (구역 위쪽, 지도 밖으로 안 나가게)
      var by = Math.max(15, z.y - 9), big = 1 + (warn.rem % 1) * 0.12;
      ctx.save();
      ctx.translate(cx, by);
      ctx.scale(big, big);
      A.box(ctx, -25, -12, 50, 24, 12, '#ff2444', 2.6);
      A.text(ctx, '☢ ' + Math.ceil(warn.rem), 0, 1, 16, '#fff', A.INK, 4);
      ctx.restore();
    }

    function drawBoom(ctx) {
      var t = A.now - boom.t, x = boom.x, y = boom.y, i;
      if (t > 1900) { boom = null; return; }
      var fade = t > 1050 ? 1 - (t - 1050) / 850 : 1; // 사라질 때는 덩어리가 작아진다
      if (!A.reduced && t<420) {
        var size=48+180*A.easeOut(t/420);
        ctx.globalAlpha=1-t/420;
        ctx.drawImage(A.puff('#ffae19'),x-size,y-size,size*2,size*2);
        A.star(ctx,x,y,size*.8,.27,12,.18);
        ctx.fillStyle='#fff9c5'; ctx.fill();
        ctx.globalAlpha=1;
      }
      // 충격파 두 겹
      [0, 130].forEach(function (d) {
        var q = A.clamp((t - d) / 620, 0, 1);
        if (q > 0 && q < 1) {
          ctx.globalAlpha = 1 - q;
          A.ell(ctx, x, y + 8, 20 + 150 * A.easeOut(q), 10 + 80 * A.easeOut(q), null, 9 * (1 - q) + 1, d ? '#ffd27a' : '#fff');
        }
      });
      ctx.globalAlpha = 1;
      // 만화풍 구름: 굵은 외곽선 → 색 → 밝은 면 순서로 겹쳐 한 덩어리로 보이게 한다
      var blobs = [], hotNow = t < 620;
      function blob(px, py, r, c, hi) { if (r * fade > 1) blobs.push([px, py, r * fade, c, hi]); }
      var spread = A.easeOut(t / 700), grow = A.easeOut(t / 380), rise = A.easeOut(t / 900), top = y - 6 - Math.min(60, Math.max(18, y - 46)) * rise; // 지도 위로 잘리지 않게
      for (i = 0; i < 12; i++) {
        var a = (i / 12) * A.TAU;
        blob(x + Math.cos(a) * (50 + (i * 5) % 14) * spread, y + 13 + Math.sin(a) * 15 * spread, (11 + ((i * 7) % 5) * 1.8) * grow, '#c9b3dd', '#f3e8fb');
      }
      for (i = 0; i < 5; i++) blob(x + Math.sin(i * 2.1 + t / 240) * 3, y + 12 + (top - y - 6) * (i / 5), (17 - i * 1.4) * grow, i % 2 ? '#ff7a3d' : '#f2543d', hotNow ? '#ffd86b' : '#ffa45c');
      for (i = 0; i < 9; i++) {
        var c = (i / 9) * A.TAU + t / 1800;
        blob(x + Math.cos(c) * 31 * grow, top + Math.sin(c) * 11 * grow, 18 * grow, hotNow ? '#ff9a34' : '#e8604a', hotNow ? '#fff0a8' : '#ffb27a');
      }
      for (i = 0; i < 3; i++) blob(x + (i - 1) * 19 * grow, top - 10 - (i === 1 ? 7 : 0), 19 * grow, hotNow ? '#ffb83a' : '#f27a4c', hotNow ? '#fffbe0' : '#ffcf96');
      ctx.fillStyle = A.INK;
      blobs.forEach(function (b) { ctx.beginPath(); ctx.arc(b[0], b[1], b[2] + 2.6, 0, A.TAU); ctx.fill(); });
      blobs.forEach(function (b) { ctx.fillStyle = b[3]; ctx.beginPath(); ctx.arc(b[0], b[1], b[2], 0, A.TAU); ctx.fill(); });
      blobs.forEach(function (b) { ctx.fillStyle = b[4]; ctx.beginPath(); ctx.arc(b[0] - b[2] * 0.22, b[1] - b[2] * 0.28, b[2] * 0.58, 0, A.TAU); ctx.fill(); });
      // 휩쓸린 유닛이 그을려 날아감
      boom.hits.forEach(function (h, n) {
        var q = t / 850;
        if (q >= 1 || !A.unitSprite) return;
        var spr = A.unitSprite(h.tier, true, h.kind);
        ctx.save();
        ctx.globalAlpha = 1 - q * q;
        ctx.translate(h.x + (h.x - x + (n % 2 ? 9 : -9)) * q * 1.6, h.y - Math.sin(q * 2.7) * 56);
        ctx.rotate((n % 2 ? 1 : -1) * q * 8);
        ctx.drawImage(spr, -spr.w / 2, -spr.h / 2, spr.w, spr.h);
        ctx.restore();
      });
      // 번쩍
      if (t < 260) {
        ctx.globalAlpha = (A.reduced ? 0.3 : 0.92) * (1 - t / 260);
        ctx.fillStyle = '#fffbe6';
        ctx.fillRect(-12, -12, A.W + 24, A.H + 24);
      }
      // 모두 피했을 때만 축하 글자 (파괴됐을 때는 게임이 안내 글자를 이미 띄운다)
      if (boom.safe && t > 240) {
        var s = A.easeBack((t - 240) / 260), g = t > 1500 ? 1 - (t - 1500) / 400 : 1;
        ctx.save();
        ctx.globalAlpha = g;
        ctx.translate(A.W / 2, y < A.H / 2 ? A.H - 66 : 66);
        ctx.scale(s, s);
        A.text(ctx, '모두 대피 성공!', 0, 0, 21, '#8dff9a', A.INK, 6);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    }

    return {
      before: {
        enemies: floor,
        overlay: function (ctx, v) {
          if (warn && !v.nukeZone) warn = null;
          if (warn) drawWarn(ctx, v);
          if (boom) drawBoom(ctx);
        }
      },
      disable: clear,
      events: {
        'nuke:warning': function (p) { warn = p.zone ? { zone: p.zone, rem: Math.max(0, p.remainingSec), total: p.totalSec || 6 } : null; },
        'nuke:impact': function (p) {
          warn = null;
          if (!p.zone) return; // 핵 조각을 끈 경우: 폭발 없음
          var z = rectOf(p.zone), ids = p.affectedUnitIds || [];
          boom = { x: z.x + z.w / 2, y: z.y + z.h / 2, t: A.now, safe: ids.length === 0, hits: ids.map(function (id) { return seen[id]; }).filter(Boolean) };
          scorch = { x: boom.x, y: boom.y, t: A.now };
          A.shake(9, 620);
          if (A.burst) A.burst(boom.x, boom.y, ['#ffd23e', '#ff7a3d', '#5b4a72'], 26, 190);
        },
        'game:over': clear,
        'defense:stateChanged': function (p) { if (p.reason === 'reset') clear(); }
      }
    };
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
