/*
 * [그림 조각 K] js/art-skillfx.js — 캐릭터·직업 능력 효과(번개·폭발·혜성·불·포격·멈춤)와 적 상태 표시
 * 입력: hero:effect { kind, x, y, r, pts } · unit:buff · coin:gain 이벤트, view.enemies의 state(느려짐·멈춤·화상 읽기만)
 * 출력: overlay 층 덧그림(규칙에는 영향 없음). 개수 상한 40
 * 켜고 끄기: index.html에서 이 줄을 지우면 효과 그림만 사라진다
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  root.CoordArt.add('skillfx', function (A) {
    var list = [], buffs = {}, frost = -1e9;
    var MS = { boom: 300, chain: 230, meteor: 620, fire: 380, shell: 260, slash: 360, snipe: 320 };

    function drawOne(ctx, e) {
      var t = (A.now - e.t) / (MS[e.kind] || 300);
      if (t >= 1) return false;
      var x = A.X(e.x || 0), y = A.Y(e.y || 0);
      if (e.kind === 'boom') {
        if (!A.reduced && !A.lite) {
          var blast = A.sprite('impactCloud',96,96,function(g) {
            for (var n=0;n<7;n++) {
              var a=n*A.TAU/7, px=48+Math.cos(a)*25, py=48+Math.sin(a)*25;
              A.ell(g,px,py,17,16,A.rad(g,px,py,17,['#fff6b3','#ffac2a','#ef4433']),2,'#95274c');
            }
            A.star(g,48,48,45,.43,9);
            g.fillStyle='#fff5ad'; g.fill();
            A.ell(g,48,48,15,15,'#fff');
          });
          var radius = Math.min(48,A.X(e.r))*(.3+.8*A.easeOut(t));
          ctx.globalAlpha = 1-t;
          ctx.drawImage(blast,x-radius,y-radius,radius*2,radius*2);
        }
        ctx.globalAlpha = 1 - t;
        A.ell(ctx, x, y, A.X(e.r) * A.easeOut(t), A.Y(e.r) * A.easeOut(t), 'rgba(255,196,60,.35)', 3, '#ffb52e');
      } else if (e.kind === 'chain') {
        ctx.globalAlpha = 1 - t; ctx.lineJoin = 'round';
        [[6, '#ffd21f'], [2.4, '#ffffff']].forEach(function (s) {
          ctx.beginPath();
          e.pts.forEach(function (p, i) {
            var px = A.X(p.x), py = A.Y(p.y) - 6;
            if (!i) { ctx.moveTo(px, py); return; }
            var q = e.pts[i - 1], qx = A.X(q.x), qy = A.Y(q.y) - 6;
            for (var k = 1; k < 4; k++) ctx.lineTo(qx + (px - qx) * k / 4 + (k % 2 ? 5 : -5), qy + (py - qy) * k / 4 + (k % 2 ? -6 : 6));
            ctx.lineTo(px, py);
          });
          ctx.lineWidth = s[0]; ctx.strokeStyle = s[1]; ctx.stroke();
        });
      } else if (e.kind === 'meteor') {
        if (t < 0.35) {
          var q = t / 0.35, mx = x - 90 * (1 - q), my = y - 130 * (1 - q);
          ctx.globalAlpha = 0.8; ctx.lineCap = 'round'; ctx.lineWidth = 12; ctx.strokeStyle = '#7fc4ff'; ctx.beginPath(); ctx.moveTo(mx - 34, my - 50); ctx.lineTo(mx, my); ctx.stroke();
          ctx.globalAlpha = 1; A.star(ctx, mx, my, 14, 0.55, 5, q * 4); ctx.fillStyle = '#fff3a0'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#ff9d2e'; ctx.stroke();
        } else {
          q = (t - 0.35) / 0.65;
          if (!e.hit) { e.hit = true; A.shake(3, 200); if (A.burst) A.burst(x, y, ['#fff', '#7fc4ff', '#ffe14d'], 16, 150, 'star'); }
          ctx.globalAlpha = 1 - q;
          A.ell(ctx, x, y, A.X(e.r) * A.easeOut(q * 1.4), A.Y(e.r) * A.easeOut(q * 1.4), 'rgba(110,180,255,.4)', 5, '#ffffff');
        }
      } else if (e.kind === 'fire') {
        for (var i = 0; i < 5; i++) {
          var sz = 16 * (1 - t) + 5, a = i * 1.26;
          ctx.globalAlpha = 0.85 * (1 - t);
          ctx.drawImage(A.puff(i % 2 ? '#ff7a2e' : '#ffd23e'), x + Math.cos(a) * 14 * t - sz / 2, y - 6 + Math.sin(a) * 8 * t - t * 16 - sz / 2, sz, sz);
        }
      } else if (e.kind === 'shell') {
        if (t < 0.45) { ctx.globalAlpha = 1; var fy = y - 110 * (1 - t / 0.45); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,220,120,.7)'; ctx.beginPath(); ctx.moveTo(x + 4, fy - 26); ctx.lineTo(x, fy); ctx.stroke(); A.ell(ctx, x, fy, 5, 7, '#3b3558', 2); }
        else { q = (t - 0.45) / 0.55; ctx.globalAlpha = 1 - q; A.star(ctx, x, y - 4, 10 + 14 * q, 0.5, 8, e.t); ctx.fillStyle = '#fff3a0'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#ff6a2b'; ctx.stroke(); }
      } else if (e.kind === 'snipe') {
        ctx.globalAlpha = 1 - t;
        ctx.lineWidth = 4 * (1 - t); ctx.strokeStyle = '#f59e0b';
        ctx.beginPath(); ctx.moveTo(A.W * 0.5, A.H * 0.5); ctx.lineTo(x, y - 4); ctx.stroke();
        A.ell(ctx, x, y - 4, 16 * (1 - t * 0.4), 16 * (1 - t * 0.4), 'rgba(245,158,11,.25)', 2.4, '#fef08a');
        A.shape(ctx, 'M' + (x - 12) + ' ' + (y - 4) + ' L' + (x + 12) + ' ' + (y - 4) + ' M' + x + ' ' + (y - 16) + ' L' + x + ' ' + (y + 8), null, 2, '#fef08a');
      } else if (e.kind === 'slash') {
        var len = e.length || 3;
        var rad = 24 + Math.min(4, len - 3) * 6;
        if (!e.hit) {
          e.hit = true;
          if (A.burst) A.burst(x, y, ['#fff', '#ff476e', '#ffd23e'], len >= 5 ? 14 : 9, 130, 'star');
          if (len >= 5) A.shake(3, 180);
        }
        ctx.save();
        ctx.translate(x, y - 4);
        ctx.globalAlpha = 1 - t * t;
        ctx.lineCap = 'round';
        var drawArc = function (ang) {
          ctx.save();
          ctx.rotate(ang);
          var sweep = A.easeOut(Math.min(1, t * 2.2));
          ctx.beginPath();
          var tip = -1.1 + 2.2*sweep;
          ctx.arc(0, 0, rad, -1.1, tip);
          ctx.lineWidth = 11 * (1 - t * 0.4); ctx.strokeStyle = A.INK; ctx.stroke();
          ctx.lineWidth = 7 * (1 - t * 0.4); ctx.strokeStyle = '#ff476e'; ctx.stroke();
          ctx.lineWidth = 3 * (1 - t * 0.4); ctx.strokeStyle = '#ffffff'; ctx.stroke();
          if (!A.reduced && sweep>0) {
            ctx.beginPath(); ctx.arc(0,0,rad+8,tip-1.7*sweep,tip);
            ctx.lineWidth=1.8; ctx.strokeStyle='#ffbccb'; ctx.stroke();
            ctx.translate(rad*Math.cos(tip),rad*Math.sin(tip));
            A.star(ctx,0,0,13*(1-t),.26,4,tip);
            ctx.fillStyle='#fffac7'; ctx.fill();
          }
          ctx.restore();
        };
        drawArc(-0.55);
        if (len >= 4) drawArc(0.95);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      return true;
    }

    function overlay(ctx, v) {
      var i;
      for (i = 0; i < v.enemies.length; i++) {
        var en = v.enemies[i], s = en.state;
        if (!s || en.hp <= 0) continue;
        var x = A.X(en.x), y = A.Y(en.y);
        if (s.stun) { ctx.globalAlpha = 0.6; A.box(ctx, x - 14, y - 18, 28, 30, 6, 'rgba(170,230,255,.75)', 2, '#ffffff'); ctx.globalAlpha = 1; }
        else if (s.slow) { ctx.globalAlpha = 0.85; A.ell(ctx, x, y + 11, 14, 5, 'rgba(150,225,255,.55)', 1.6, '#ffffff'); ctx.globalAlpha = 1; }
        if (s.burn) { var f = Math.sin(A.now / 70 + en.id) * 2; A.shape(ctx, 'M' + (x - 6) + ' ' + (y - 12) + ' Q' + (x - 7) + ' ' + (y - 21) + ' ' + (x + f) + ' ' + (y - 27) + ' Q' + (x + 8) + ' ' + (y - 19) + ' ' + (x + 6) + ' ' + (y - 12) + ' Z', '#ff8a2b', 1.4, '#ffe14d'); }
      }
      for (i = 0; i < v.units.length; i++) {
        var u = v.units[i];
        if (!(buffs[u.id] > A.now)) continue;
        var p = A.slot(u.col, u.row);
        ctx.globalAlpha = 0.9;
        for (var k = 0; k < 3; k++) { var up = ((A.now / 420 + k / 3) % 1); ctx.globalAlpha = 1 - up; A.shape(ctx, 'M' + (p.x - 16 + k * 16 - 5) + ' ' + (p.y + 12 - up * 34) + ' l5 -6 l5 6', null, 3, '#7dff8a'); }
        ctx.globalAlpha = 1;
      }
      for (i = list.length - 1; i >= 0; i--) if (!drawOne(ctx, list[i])) list.splice(i, 1);
      var ft = (A.now - frost) / 700;
      if (ft < 1) { ctx.globalAlpha = 0.5 * (1 - ft); ctx.fillStyle = '#bff0ff'; ctx.fillRect(0, 0, A.W, A.H); ctx.globalAlpha = 1 - ft; A.text(ctx, '시간 멈춤!', A.W / 2, A.H / 2 - 10, 18, '#ffffff', '#1f5fae', 5); ctx.globalAlpha = 1; }
    }

    return {
      before: { overlay: overlay },
      disable: function () { list = []; },
      events: {
        'hero:effect': function (p) {
          if (p.kind === 'freeze') { frost = A.now; return; }
          if (list.length >= 40) list.shift();
          list.push(Object.assign({ t: A.now }, p));
        },
        'unit:buff': function (p) { buffs[p.unitId] = performance.now() + p.sec * 1000; },
        'coin:gain': function (p) {
          if (!A.pop) return;
          var u = p.unitId && A.opts.defense.getUnitsSnapshot().filter(function (q) { return q.id === p.unitId; })[0];
          var at = u ? A.slot(u.col, u.row) : { x: A.W / 2, y: A.H / 2 };
          A.pop('+' + p.coins + '코인', at.x, at.y - 24, 13, '#ffe45c');
        },
        'defense:stateChanged': function (p) { if (p.reason === 'reset') { list = []; buffs = {}; frost = -1e9; } }
      }
    };
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
