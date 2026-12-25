/*
 * [그림 조각 C] js/art-unit.js — 우리 편 캐릭터 3단계 (꼬마 펭귄포 → 쌍포 공룡 → 왕관 사자 거포)
 * 입력: view.units·draggingUnit·dragPos, A.unitAnim(발사 시각), defense:summoned/merged 이벤트
 *       unit.kind가 있고 art-hero가 있으면 그 캐릭터 모습으로 그린다(없으면 단계별 옛 모습)
 * 출력: units 층 그림, 다른 조각이 쓰는 A.drawUnit(g, 단계, 눈감음) — 100×100 상자, 발밑 y=91
 * 켜고 끄기: index.html에서 이 줄을 지우면 숫자 도형 유닛으로 돌아간다
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  root.CoordArt.add('unit', function (A) {
    var SIZE = { 1: 44, 2: 47, 3: 50 };
    var RIM = { 1: ['#7fd0ff', '#2f7fe0'], 2: ['#d9b0ff', '#8a3fe0'], 3: ['#ffe98a', '#f09a1c'] }; // 일반 파랑·희귀 보라·전설 금
    var EDGE = { 1: '#ffffff', 2: '#f1dcff', 3: '#fff0a0' }; // 바깥 테두리도 희귀도를 따라간다
    var born = {};
    var popKind = {};

    function eyes(g, x1, x2, y, r, shut) {
      if (shut) {
        A.shape(g, 'M' + (x1 - r) + ' ' + y + ' q' + r + ' ' + r + ' ' + r * 2 + ' 0 M' + (x2 - r) + ' ' + y + ' q' + r + ' ' + r + ' ' + r * 2 + ' 0', null, 3);
        return;
      }
      [x1, x2].forEach(function (x) {
        A.ell(g, x, y, r, r * 1.18, '#241640');
        A.ell(g, x - r * 0.28, y - r * 0.42, r * 0.42, r * 0.46, '#fff');
        A.ell(g, x + r * 0.32, y + r * 0.5, r * 0.2, r * 0.2, '#b9d8ff');
      });
    }

    function tube(g, x, y, rot, len, th, cols, band) {
      g.save();
      g.translate(x, y);
      g.rotate(rot);
      A.box(g, -len * 0.4, -th / 2, len, th, th * 0.35, A.lin(g, 0, -th / 2, 0, th / 2, cols), 3.4);
      if (band) A.box(g, -len * 0.08, -th / 2, len * 0.14, th, 1, band, 2);
      A.box(g, len * 0.5, -th * 0.64, len * 0.2, th * 1.28, 3, A.lin(g, 0, -th / 2, 0, th / 2, [band || cols[0], cols[1]]), 3.4);
      A.ell(g, len * 0.7, 0, th * 0.12, th * 0.4, '#1b1233');
      A.box(g, -len * 0.28, -th * 0.34, len * 0.6, th * 0.16, th * 0.08, 'rgba(255,255,255,.6)');
      g.restore();
    }

    function drawPenguin(g, shut) {
      A.ell(g, 37, 89, 10, 5, '#ffa53d', 3.2);
      A.ell(g, 60, 89, 10, 5, '#ffa53d', 3.2);
      A.shape(g, 'M18 56 C6 62 5 76 13 80 C18 78 21 72 22 66 Z', '#2f7fe0', 3.4);
      A.shape(g, 'M48 22 C72 22 82 44 80 64 C79 82 66 89 48 89 C30 89 17 82 16 64 C14 44 24 22 48 22 Z', A.rad(g, 46, 50, 46, ['#9fe2ff', '#4aa8ff', '#2464d6']), 4);
      A.shape(g, 'M48 45 C54 35 71 39 70 55 C71 74 62 85 48 85 C34 85 25 74 26 55 C25 39 42 35 48 45 Z', A.lin(g, 0, 40, 0, 86, ['#ffffff', '#dcecff']));
      A.ell(g, 32, 66, 5, 3, 'rgba(255,120,150,.6)'); A.ell(g, 64, 66, 5, 3, 'rgba(255,120,150,.6)');
      eyes(g, 39, 58, 56, 5.6, shut);
      A.shape(g, 'M42 64 Q48.5 59 55 64 Q48.5 72 42 64 Z', '#ffb13b', 2.4);
      // 탐험 모자 + 좌표 핀 배지
      A.shape(g, 'M20 36 C21 12 75 10 77 36 Q48 26 20 36 Z', A.lin(g, 0, 14, 0, 36, ['#ffffff', '#c9d8f5']), 3.6);
      A.shape(g, 'M18 36 Q48 24 79 36 Q80 42 76 42 Q48 31 21 42 Q17 41 18 36 Z', '#2b4fae', 3.2);
      A.shape(g, 'M48 30 C41 23 43 15 48.5 15 C54 15 56 23 48 30 Z', '#ff6277', 2.2);
      A.ell(g, 48.6, 20.4, 2, 2, '#fff');
      tube(g, 76, 72, -0.22, 32, 17, ['#dfe9ff', '#7d8fc4'], '#ffc93e');
      A.shape(g, 'M66 64 C74 62 80 68 78 74 C72 78 64 74 64 69 Z', '#3b8df0', 3);
    }

    function drawDino(g, shut) {
      tube(g, 20, 30, -2.0, 32, 16, ['#ffe7a8', '#e08a2e'], '#ff6277');
      tube(g, 80, 30, -1.14, 32, 16, ['#ffe7a8', '#e08a2e'], '#ff6277');
      A.shape(g, 'M20 84 C2 88 -6 70 2 58 C6 68 14 68 24 64 Z', '#2cab63', 3.6);
      A.ell(g, 33, 89, 12, 5.5, '#2a9c5d', 3.4); A.ell(g, 67, 89, 12, 5.5, '#2a9c5d', 3.4);
      // 머리 뿔 지느러미
      A.shape(g, 'M30 30 L33 10 L43 22 L50 4 L57 22 L67 10 L70 30 Z', A.lin(g, 0, 4, 0, 30, ['#ffd45c', '#ff7a4d']), 3.6);
      A.shape(g, 'M50 21 C78 21 90 42 88 64 C87 83 71 90 50 90 C29 90 13 83 12 64 C10 42 22 21 50 21 Z', A.rad(g, 48, 48, 50, ['#d2ff94', '#5fdc6c', '#189a5c']), 4);
      A.shape(g, 'M50 62 C66 62 72 70 70 80 C66 87 34 87 30 80 C28 70 34 62 50 62 Z', '#fff3c2');
      A.shape(g, 'M34 72 L66 72 M33 79 L67 79', null, 2, '#e4c981');
      A.ell(g, 26, 58, 5.5, 3.4, 'rgba(255,120,130,.6)'); A.ell(g, 74, 58, 5.5, 3.4, 'rgba(255,120,130,.6)');
      eyes(g, 35, 65, 45, 7, shut);
      A.shape(g, 'M27 34 L42 38 M73 34 L58 38', null, 4);
      A.shape(g, 'M38 56 Q50 66 62 56 Q58 68 50 68 Q42 68 38 56 Z', '#8e2347', 2.8);
      A.shape(g, 'M42 58.5 L45.5 63.5 L48 60.6 Z M58 58.5 L54.5 63.5 L52 60.6 Z', '#fff');
      A.ell(g, 46, 52, 1.4, 1.4, '#14704a'); A.ell(g, 54, 52, 1.4, 1.4, '#14704a');
      // 배낭 끈
      A.shape(g, 'M17 50 Q24 64 20 78 M83 50 Q76 64 80 78', null, 4.6, '#8a4b2e');
    }

    function drawLion(g, shut) {
      A.shape(g, 'M22 46 C10 62 4 80 0 92 L30 90 L70 90 L98 92 C94 78 90 62 78 46 Z', A.lin(g, 0, 46, 0, 92, ['#ff6d7c', '#b01c5b']), 3.8);
      A.ell(g, 36, 90, 11, 5.5, '#f5a92e', 3.4); A.ell(g, 62, 90, 11, 5.5, '#f5a92e', 3.4);
      A.shape(g, 'M30 62 C24 80 32 90 49 90 C66 90 74 80 68 62 Z', A.rad(g, 48, 74, 24, ['#fff0a6', '#ffc83c', '#e58a1a']), 3.8);
      A.star(g, 49, 47, 42, 0.8, 13, 0.1);
      g.fillStyle = A.rad(g, 49, 47, 42, ['#ffb84a', '#f0702a', '#b23a1e']);
      g.fill(); g.lineWidth = 4; g.strokeStyle = A.INK; g.lineJoin = 'round'; g.stroke();
      A.ell(g, 28, 30, 7, 7, '#ffcf4a', 3.2); A.ell(g, 70, 30, 7, 7, '#ffcf4a', 3.2);
      A.ell(g, 49, 49, 26, 24, A.rad(g, 49, 47, 28, ['#fff6bd', '#ffd84f', '#f2a024']), 3.2);
      A.ell(g, 49, 59, 12, 8.5, '#fffbe6');
      A.ell(g, 32, 56, 4.6, 3, 'rgba(255,100,90,.55)'); A.ell(g, 66, 56, 4.6, 3, 'rgba(255,100,90,.55)');
      eyes(g, 39, 59, 47, 5.8, shut);
      A.shape(g, 'M30 38 L44 41 M68 38 L54 41', null, 3.8);
      A.shape(g, 'M45 54 L53 54 L49 58.5 Z', '#8e2347', 2);
      A.shape(g, 'M49 58.5 L49 61 M42 61 Q46 65 49 61 Q52 65 56 61', null, 2.4);
      // 왕관
      A.shape(g, 'M28 24 L24 2 L37 12 L49 -6 L61 12 L74 2 L70 24 Q49 17 28 24 Z', A.lin(g, 0, -4, 0, 24, ['#fff7b0', '#ffce2f', '#e88f10']), 3.6);
      A.ell(g, 49, 12, 4.4, 5, '#ff4d7d', 2); A.ell(g, 34, 15.5, 2.7, 3, '#53d7ff', 1.6); A.ell(g, 64, 15.5, 2.7, 3, '#53d7ff', 1.6);
      A.ell(g, 47.8, 10, 1.3, 1.6, '#fff');
      // 거대 대포
      tube(g, 80, 74, -0.24, 48, 30, ['#c79bff', '#5b2fb8'], '#ffd23e');
      A.shape(g, 'M64 74 C72 70 82 75 80 82 C74 88 64 85 62 80 Z', '#ffcf4a', 3.2);
    }

    var DRAW = { 1: drawPenguin, 2: drawDino, 3: drawLion };
    A.drawUnit = function (g, tier, shut) { (DRAW[tier] || drawPenguin)(g, shut); };

    // 140×140 여유 상자에 구운 그림
    function keyOf(tier, shut, kind) { return 'unit' + (kind && A.hasHero && A.hasHero(kind) ? kind : tier) + (shut ? 'z' : ''); }
    A.unitSprite = function (tier, shut, kind) {
      var px = (SIZE[tier] || 40) * 1.4;
      return A.sprite(keyOf(tier, shut, kind), px, px, function (g) {
        A.sticker(g, px, px, EDGE[tier] || '#fff', tier === 3 ? 1.85 : tier === 2 ? 1.55 : 1.1, function (c) {
          c.scale(px / 140, px / 140);
          c.translate(20, 22);
          if (kind && A.hasHero && A.hasHero(kind)) A.drawHero(c, kind, shut);
          else A.drawUnit(c, tier, shut);
        });
      });
    };

    function drawColorBadge(ctx, x, y, cInfo, buffed) {
      if (!cInfo) return;
      // 퍼즐 보석과 똑같은 모양·색에 흰 테두리(약 23px)
      var spr = A.sprite('cbadge' + cInfo.type, 28, 28, function (g) {
        A.ell(g, 14, 15.6, 11.6, 11.4, 'rgba(20,10,50,.45)');
        A.ell(g, 14, 14, 11.6, 11.6, '#ffffff', 1.8);
        A.ell(g, 14, 14, 9.6, 9.6, cInfo.border || cInfo.color);
        if (A.drawGem) { g.translate(5.2, 5.2 + (cInfo.type === 2 ? -0.6 : 0)); g.scale(0.176, 0.176); A.drawGem(g, cInfo.type); return; }
        g.translate(14, 14);
        g.fillStyle = cInfo.color;
        g.beginPath();
        if (cInfo.type === 0) g.arc(0, 0, 6, 0, A.TAU);
        else if (cInfo.type === 1) g.roundRect(-5.4, -5.4, 10.8, 10.8, 2);
        else if (cInfo.type === 2) { g.moveTo(0, -6.4); g.lineTo(6.4, 5); g.lineTo(-6.4, 5); g.closePath(); }
        else { g.moveTo(0, -7); g.lineTo(6.4, 0); g.lineTo(0, 7); g.lineTo(-6.4, 0); g.closePath(); }
        g.fill();
      });
      var d = 27 * Math.max(0.92, A.fit()) * (buffed && !A.reduced ? 1.14 + 0.08 * Math.sin(A.now / 140) : 1);
      ctx.drawImage(spr, x - d / 2, y - d / 2, d, d);
    }

    function drawBuffGlow(ctx, x, y, cBuff) {
      if (!cBuff) return;
      var pulse = A.reduced ? 0.7 : (0.55 + 0.45 * Math.sin(A.now / 130));
      ctx.save();
      ctx.globalAlpha = 0.28 + 0.25 * pulse;
      A.ell(ctx, x, y + 6, 26 + pulse * 3, 13 + pulse * 1.5, cBuff.info.glow);
      ctx.globalAlpha = 0.75 + 0.25 * pulse;
      A.ell(ctx, x, y + 6, 24 + pulse * 2.5, 11.5 + pulse * 1.2, null, 2.4, cBuff.info.color);
      // 위쪽 반짝임
      ctx.globalAlpha = 0.4 + 0.4 * pulse;
      A.ell(ctx, x, y - 14, 17 + pulse * 3, 17 + pulse * 3, null, 2.0, cBuff.info.glow);
      ctx.restore();
    }

    // 다음 줄 캐릭터가 등급을 가리지 않도록 왼쪽 색 배지와 함께 마지막에 그린다.
    function drawRank(ctx, unit, x, y, f) {
      if (!unit.kind || unit.tier < 2) return;
      var tier = unit.tier, rim = RIM[tier] || RIM[1];
      var crest = A.sprite('rank'+tier,28,18,function(g) {
        g.translate(14,9);
        A.shape(g,'M-12 -4 L0 -2 L12 -4 L9 2 L0 6 L-9 2Z',rim[1],1.5);
        if (tier === 3) {
          A.shape(g,'M-7 -5 L-3 -2 L0 -7 L3 -2 L7 -5 L5 3 H-5 Z',A.lin(g,0,-6,0,4,['#fffbd3','#ffda32','#ff9315']),1.3);
          A.ell(g,0,0,1.6,1.8,'#fc485c');
        } else {
          A.shape(g,'M-6 0 L0 -6 L6 0 L0 5Z','#edbaff',1.4);
          A.shape(g,'M-3 0 L0 -4 L3 0 L0 3Z','#9236f2');
        }
      });
      ctx.drawImage(crest,x+4*f,y+4*f,22*f,14*f);
    }

    function drawPlate(ctx, x, y, tier, hero) {
      var rim = RIM[tier] || RIM[1], now = A.now, f = A.fit();
      var spr = A.sprite('plate' + tier + (hero ? 'h' : ''), 58, 34, function (g) {
        g.translate(29, 14);
        if (tier === 3) A.ell(g, 0, 0, 27, 12.6, 'rgba(255,225,90,.45)');
        A.ell(g, 0, 6.4, 22, 10.4, 'rgba(20,15,60,.3)');
        A.ell(g, 0, 3.6, 21.5, 10, rim[1], 1.8);
        A.ell(g, 0, 0, 21.5, 9.8, A.lin(g, 0, -9, 0, 9, ['#ffffff', rim[0], rim[1]]), 1.8);
        A.ell(g, 0, -0.6, 15.5, 6.4, 'rgba(255,255,255,.4)');
        A.ell(g,1,2,15,4.8,'rgba(34,15,65,.38)');
        for (var i = 0; i < (hero ? 0 : tier); i++) {
          A.star(g, (i - (tier - 1) / 2) * 11, 12, 6, 0.5, 5);
          g.fillStyle = '#ffe14d'; g.strokeStyle = A.INK; g.lineWidth = 2.2; g.lineJoin = 'round';
          g.stroke(); g.fill();
        }
      });
      ctx.drawImage(spr, x - 29 * f, y - 14 * f, 58 * f, 34 * f);
      if (tier === 3 && !A.reduced) {
        var p = 0.5 + 0.5 * Math.sin(now / 260);
        ctx.globalAlpha = 0.35 + 0.5 * p;
        A.ell(ctx, x, y, (24 + p * 2) * f, (11 + p) * f, null, 1.8, '#fff3a0');
        ctx.globalAlpha = 1;
      }
    }

    function drawOne(ctx, unit, x, y, lifted) {
      var now = A.now, fit = A.fit();
      var an = A.unitAnim[unit.id];
      var shot = an ? now - an.t : 9999;
      var dir = an ? an.dir : 1;
      var age = now - (born[unit.id] || 0);
      var phase = unit.id * 1.7;
      var breathe = A.reduced ? 0 : Math.sin(now / 330 + phase);
      var sx = 1 - breathe * 0.023, sy = 1 + breathe * 0.038, rot = 0, ox = 0, oy = 0;
      if (shot < 180 && !A.reduced) {
        var q = Math.cos(shot / 180 * 4.6) * (1 - shot / 180);
        oy = -2.4 * Math.sin(shot / 180 * Math.PI);
        rot = -0.16 * q * dir; ox = -4 * q * dir; sx *= 1 + 0.08 * q; sy *= 1 - 0.08 * q;
      }
      if (age < 0) return;
      if (age < 420) {
        var b = A.easeBack(age / 420);
        sx *= b; sy *= b * (1 + 0.25 * (1 - age / 420));
        oy = popKind[unit.id] === 'merge' ? 0 : -16 * (1 - A.easeOut(age / 260));
      }
      if (lifted) { oy = -9; rot = Math.sin(now / 120) * 0.07; sx *= 1.1; sy *= 1.1; }
      var shut = (now + unit.id * 733) % 3400 < 130;
      var spr = A.unitSprite(unit.tier, shut, unit.kind);
      ctx.save();
      ctx.translate(x + ox, y + oy);
      ctx.rotate(rot);
      var hs = unit.kind ? 0.82 : 1;
      ctx.scale(sx * dir * fit * hs, sy * fit * hs);
      if (unit.kind && unit.tier >= 2) {
        var royal = unit.tier === 3;
        var wings = A.sprite('wings'+unit.tier,70,64,function(g) {
          var light = royal ? '#fff459' : '#f898ff';
          A.ell(g,35,32,34,32,A.rad(g,35,32,32,[light,royal?'rgba(255,180,0,.62)':'rgba(156,48,255,.64)','rgba(255,255,255,0)']));
          for (var i=0;i<2;i++) {
            g.save();
            if (i) { g.translate(70,0); g.scale(-1,1); }
            A.shape(g,royal?'M24 48 Q6 46 5 36 L11 37 Q2 31 2 21 L10 26 L4 9 L26 25Z':'M24 49 L5 36 L12 35 L3 18 L21 25Z',
              A.lin(g,0,16,0,45,['#fff',light,royal?'#ff7600':'#772cff']),1.6,royal?'#863506':'#4c178e');
            A.shape(g,'M7 23 L19 33 L14 32 L21 41',null,2,'#fff');
            g.restore();
          }
        });
        var flap = breathe*2;
        ctx.drawImage(wings,-28,-50+flap,56,51-flap);
      }
      // 상자 안 발밑 위치: (20+50, 22+91)/140
      ctx.drawImage(spr, -spr.w * 0.5, -spr.h * 0.807, spr.w, spr.h);
      if (unit.kind && shot >= 0 && shot < 125 && !A.reduced) {
        var flash = A.sprite('heroFlash',24,24,function(g) {
          A.shape(g,'M1 12 L9 9 L12 0 L15 9 L24 12 L15 15 L12 24 L9 15Z','#fffddd',1.5,'#ffae22');
        });
        var d = 18*(1-shot/125);
        ctx.drawImage(flash,24+shot*.04-d/2,(unit.kind==='cat'||unit.kind==='turtle'?-21:-11)-d/2,d,d);
      }
      if (age < 160) {
        ctx.globalAlpha = 1 - age / 160;
        ctx.drawImage(A.white(keyOf(unit.tier, shut, unit.kind), spr), -spr.w * 0.5, -spr.h * 0.807, spr.w, spr.h);
      }
      ctx.restore();
    }

    function targetSlot(v) {
      var best = null, bd = 0.52;
      for (var r = 0; r < v.rows; r++) {
        for (var c = 0; c < v.cols; c++) {
          var d = Math.hypot(v.dragPos.x - (0.62 + c * 0.72), v.dragPos.y - (0.92 + r * 0.72));
          if (d < bd) { bd = d; best = { col: c, row: r }; }
        }
      }
      return best;
    }

    function unitsLayer(ctx, v) {
      var drag = v.draggingUnit && v.dragPos ? v.draggingUnit : null;
      if (drag && v.units.indexOf(drag) === -1) drag = null; // 끌던 중 핵에 파괴된 유닛은 그리지 않는다
      var list = v.units.slice().sort(function (a, b) { return a.row - b.row || a.col - b.col; });
      var i, u, s;
      if (drag) {
        var t = targetSlot(v);
        var range = v.rangeOf ? v.rangeOf(drag) : (v.unitStats[drag.tier] || {}).range || 2;
        s = t ? A.slot(t.col, t.row) : { x: A.X(v.dragPos.x), y: A.Y(v.dragPos.y) };
        // 사거리(좌표 비율 그대로라 타원)
        ctx.setLineDash([6, 5]);
        ctx.lineDashOffset = -A.now / 50;
        A.ell(ctx, s.x, s.y, A.X(range), A.Y(range), 'rgba(255,255,255,.13)', 1.8, 'rgba(255,255,255,.85)');
        ctx.setLineDash([]);
        if (t) A.ell(ctx, s.x, s.y + 9, 25, 12.5, 'rgba(255,240,120,.45)', 2.4, '#fff27a');
      }
      for (i = 0; i < list.length; i++) {
        s = A.slot(list[i].col, list[i].row);
        if (list[i] !== drag) {
          var cBuff = v.colorPower ? v.colorPower.getUnitBuff(list[i]) : null;
          if (cBuff) drawBuffGlow(ctx, s.x, s.y + 3, cBuff);
          drawPlate(ctx, s.x, s.y + 9, list[i].tier, Boolean(list[i].kind));
        }
      }
      for (i = 0; i < list.length; i++) {
        u = list[i];
        if (u === drag) continue;
        s = A.slot(u.col, u.row);
        drawOne(ctx, u, s.x, s.y + 11, false);
      }
      // 퍼즐 색 표시는 캐릭터에 가리지 않게 모두 그린 뒤에 얹는다
      var f = A.fit();
      for (i = 0; i < list.length; i++) {
        if (list[i] === drag) continue;
        s = A.slot(list[i].col, list[i].row);
        drawRank(ctx,list[i],s.x,s.y,f);
        if (v.colorPower) drawColorBadge(ctx, s.x - 18 * f, s.y + 13 * f, v.colorPower.getUnitColor(list[i]), Boolean(v.colorPower.getUnitBuff(list[i])));
      }
      if (drag) {
        var dx = A.X(v.dragPos.x), dy = A.Y(v.dragPos.y);
        A.ell(ctx, dx, dy + 13, 16, 6, 'rgba(20,20,60,.35)');
        drawOne(ctx, drag, dx, dy + 13, true);
        drawRank(ctx,drag,dx,dy,f);
        if (v.colorPower) drawColorBadge(ctx, dx - 20 * f, dy + 10, v.colorPower.getUnitColor(drag), true);
      }
    }

    return {
      own: { units: unitsLayer },
      events: {
        'defense:summoned': function (p) { born[p.unit.id] = performance.now(); },
        'defense:merged': function (p) { born[p.newUnit.id] = performance.now() + 170; popKind[p.newUnit.id] = 'merge'; },
        'defense:stateChanged': function (p) { if (p.reason === 'reset') { born = {}; popKind = {}; A.unitAnim = {}; } }
      }
    };
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
