/*
 * [그림 조각 E] js/art-fx.js — 포탄·타격·처치·뽑기·합성·웨이브 알림 효과
 * 입력: defense:enemyDamaged / summoned / merged, enemy:leaked, wave:started, game:over 이벤트와 view(위치 읽기만)
 * 출력: bullets·overlay·notice 층 그림, A.unitAnim·A.enemyHit 시각, A.burst(x,y,색들,개수)
 * 참고: 피해는 게임이 즉시 계산하고, 포탄은 0.11초짜리 보여 주기용이다. 알갱이 수에 상한이 있다.
 * 켜고 끄기: index.html에서 이 줄을 지우면 직선 총알로 돌아간다
 */
(function (root) {
  'use strict';
  if (!root.CoordArt) return;

  root.CoordArt.add('fx', function (A) {
    var LIM = { bits: 110, shots: 40, pops: 14, ghosts: 16, rings: 24 };
    var FLIGHT = 110;
    var SHOT = {
      1: { core: '#ffffff', glow: '#58c4ff', r: 4 },
      2: { core: '#fbffd0', glow: '#5fe36a', r: 5 },
      3: { core: '#ffffff', glow: '#ffb52e', r: 7.5 }
    };
    var bits = [], shots = [], pops = [], ghosts = [], rings = [], hits = [], orbs = [];
    var prev = {}, leaked = {}, unitPos = {};
    var last = null; // 가장 최근 view
    var banner = null;

    function clearAll() {
      bits = []; shots = []; pops = []; ghosts = []; rings = []; hits = []; orbs = [];
      prev = {}; leaked = {}; banner = null;
    }

    function burst(x, y, colors, n, speed, kind) {
      if (A.reduced || A.lite) n = Math.ceil(n / 3);
      for (var i = 0; i < n && bits.length < LIM.bits; i++) {
        var a = Math.random() * A.TAU, s = (speed || 70) * (0.4 + Math.random() * 0.8);
        bits.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 30, r: 1.6 + Math.random() * 2.4, c: colors[i % colors.length], t: A.now, ms: 380 + Math.random() * 300, star: kind === 'star' });
      }
    }
    function ring(x, y, r, color, ms, w) {
      if (rings.length < LIM.rings) rings.push({ x: x, y: y, r: r, c: color, ms: ms, t: A.now, w: w || 3 });
    }
    function pop(s, x, y, size, color, id) {
      for (var i = 0; id && i < pops.length; i++) {
        if (pops[i].id === id && A.now - pops[i].t < 260) { pops[i].n += s; pops[i].t = Math.max(pops[i].t, A.now - 90); return; }
      }
      if (pops.length >= LIM.pops) pops.shift();
      pops.push({ n: s, x: x + (id ? (Math.random() - 0.5) * 10 : 0), y: y, size: size, c: color, id: id, t: A.now, ms: id ? 560 : 1100 });
    }
    A.burst = burst;
    A.ring = ring;
    A.pop = pop;

    function findBy(list, id) {
      for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
      return null;
    }

    // 사라진 적 찾기: 새어 나간 적이 아니면 처치된 것
    function trackEnemies(v) {
      var cur = {}, i, id;
      for (i = 0; i < v.enemies.length; i++) {
        var e = v.enemies[i];
        cur[e.id] = { x: A.X(e.x), y: A.Y(e.y), dir: e.progress > 0.69 ? -1 : 1 };
      }
      for (id in prev) {
        if (cur[id]) continue;
        if (!leaked[id] && ghosts.length < LIM.ghosts) {
          ghosts.push({ x: prev[id].x, y: prev[id].y, dir: prev[id].dir, t: A.now, wave: Math.max(1, A.wave), done: false });
        }
      }
      prev = cur;
      leaked = {};
      unitPos = {};
      for (i = 0; i < v.units.length; i++) unitPos[v.units[i].id] = A.slot(v.units[i].col, v.units[i].row);
    }

    function drawGhosts(ctx) {
      for (var i = ghosts.length - 1; i >= 0; i--) {
        var g = ghosts[i], t = A.now - g.t - FLIGHT * 0.6;
        if (t >= 0 && !g.done) {
          g.done = true;
          burst(g.x, g.y, ['#fff', '#ffe066', '#ff8fc7', '#b98cff'], 9, 95, 'star');
          ring(g.x, g.y, 30, '#ffffff', 300, 5);
          hits.push({ x: g.x, y: g.y - 6, t: A.now, tier: 3, c: '#ffb52e', rot: g.x });
        }
        if (t > 420) { ghosts.splice(i, 1); continue; }
        var q = A.clamp(t / 420, 0, 1);
        if (A.enemySprite) {
          var spr = A.enemySprite(g.wave, 0);
          ctx.save();
          ctx.globalAlpha = 1 - q;
          ctx.translate(g.x+g.dir*12*q, g.y + 2 - Math.sin(q * 2.8) * 26);
          ctx.rotate(q * 2.4 * g.dir);
          var shrink = 1+.28*Math.sin(q*Math.PI)-q*q;
          ctx.scale(g.dir*shrink,shrink);
          ctx.drawImage(t < 110 ? A.white('enemy' + g.wave + '_0', spr) : spr, -spr.w / 2, -spr.h / 2, spr.w, spr.h);
          ctx.restore();
        }
        var puff = A.puff('#ffffff');
        for (var p = 0; p < 4; p++) {
          var a = p * 1.57 + 0.5, sz = 10 + q * 12;
          ctx.globalAlpha = 0.75 * (1 - q);
          ctx.drawImage(puff, g.x + Math.cos(a) * q * 17 - sz / 2, g.y + 4 + Math.sin(a) * q * 9 - sz / 2, sz, sz);
        }
        ctx.globalAlpha = 1;
      }
    }

    function heroOf(kind) { return kind && root.CoordHeroData ? root.CoordHeroData.byId(kind) : null; }
    function shotSprite(tier, color) {
      var c = SHOT[tier] || SHOT[1], d = c.r * 6;
      return A.sprite('shot' + tier + (color || ''), d, d, function (g) {
        var gr = g.createRadialGradient(d / 2, d / 2, 0, d / 2, d / 2, d / 2);
        gr.addColorStop(0, c.core); gr.addColorStop(0.3, c.core); gr.addColorStop(0.42, color || c.glow); gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, d, d);
        A.ell(g,d/2,d/2,c.r,c.r,'#fffdeb',1.2,color || c.glow);
        A.ell(g,d*.46,d*.44,c.r*.48,c.r*.38,'#fff');
      });
    }

    // 맞는 순간의 번쩍임: 색 빛무리 + 테두리 있는 별 (한 번 굽고 계속 쓴다)
    function hitSprite(color) {
      return A.sprite('hit' + color, 64, 64, function (g) {
        var gr = g.createRadialGradient(32, 32, 3, 32, 32, 32);
        gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, color); gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.globalAlpha = 0.85; g.fillStyle = gr; g.fillRect(0, 0, 64, 64); g.globalAlpha = 1;
        A.shape(g,'M2 18 L24 25 L16 7 L31 22 L53 3 L42 26 L62 31 L43 38 L56 54 L35 43 L26 61 L23 42 L3 47 L18 32Z',color,2,'#6a2943');
        A.star(g, 32, 32, 24, 0.31, 7); g.lineJoin = 'round'; g.lineWidth = 4; g.strokeStyle = A.INK; g.stroke();
        g.lineWidth = 2.6; g.strokeStyle = color; g.stroke();
        g.fillStyle = A.rad(g, 32, 32, 24, ['#ffffff', '#fffbd6', '#ffe27a']); g.fill();
      });
    }
    // 합성·전설 뽑기 뒤에서 도는 빛살
    function raySprite(color) {
      return A.sprite('rays' + color, 140, 140, function (g) {
        for (var i = 0; i < 12; i++) {
          g.beginPath(); g.moveTo(70, 70); g.arc(70, 70, 70, i * A.TAU / 12, i * A.TAU / 12 + 0.27); g.closePath();
          g.fillStyle = i % 2 ? '#fffbe0' : color; g.fill();
        }
        g.globalCompositeOperation = 'destination-in';
        var gr = g.createRadialGradient(70, 70, 8, 70, 70, 70);
        gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.45, 'rgba(0,0,0,.75)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = gr; g.fillRect(0, 0, 140, 140);
      });
    }
    function rays(x, y, r, color, ms, wait) { if (!A.reduced && rings.length < LIM.rings) rings.push({ rays: true, x: x, y: y, r: r, c: color, ms: ms, t: A.now + (wait || 0) }); }

    function bulletsLayer(ctx) {
      var now = A.now, i, s, t, q;
      drawGhosts(ctx);
      ctx.lineCap = 'round';
      for (i = shots.length - 1; i >= 0; i--) {
        s = shots[i];
        t = now - s.t;
        var base = SHOT[s.tier] || SHOT[1], st = { r: base.r, glow: s.color || base.glow };
        if (t >= FLIGHT) {
          shots.splice(i, 1);
          A.enemyHit[s.id] = now;
          hits.push({ x: s.x1, y: s.y1, t: now, tier: s.tier, c: st.glow, rot: Math.random() * 6 });
          burst(s.x1, s.y1, [st.glow, '#fff'], s.tier + 1, 60 + s.tier * 15);
          if (s.crit) pop(s.dmg + '!', s.x1, s.y1 - 28, 16, '#ff9d3f');
          else if (s.dmg > 0) pop(s.dmg, s.x1, s.y1 - 24, 9 + s.tier * 1.6, s.tier === 3 ? '#ffe45c' : '#ffffff', s.id);
          continue;
        }
        // 포구 섬광
        if (t < 70) {
          ctx.save();
          ctx.translate(s.x0, s.y0);
          A.star(ctx, 0, 0, (5 + s.tier * 2.6) * (1 - t / 110), 0.45, 6, s.x0);
          ctx.fillStyle = '#fff6b8'; ctx.fill();
          ctx.lineWidth = 1.6; ctx.strokeStyle = st.glow; ctx.stroke();
          ctx.restore();
        }
        q = t / FLIGHT;
        var lift = -Math.sin(q * Math.PI) * 9;
        var x = s.x0 + (s.x1 - s.x0) * q, y = s.y0 + (s.y1 - s.y0) * q + lift;
        var q2 = Math.max(0, q - 0.3);
        var tx = s.x0 + (s.x1-s.x0)*q2, ty = s.y0 + (s.y1-s.y0)*q2 - Math.sin(q2*Math.PI)*9;
        var dx = x-tx, dy = y-ty, width = st.r/Math.max(1,Math.hypot(dx,dy));
        ctx.beginPath(); ctx.moveTo(tx,ty);
        ctx.lineTo(x-dy*width,y+dx*width); ctx.lineTo(x+dy*width,y-dx*width);
        ctx.closePath(); ctx.fillStyle = st.glow; ctx.fill();
        ctx.beginPath(); ctx.moveTo(tx,ty); ctx.lineTo(x,y);
        ctx.lineWidth = st.r*.42; ctx.strokeStyle = '#fffde9'; ctx.stroke();
        var spr = shotSprite(s.tier, s.color);
        if (s.tier === 2 && !s.color) {
          ctx.drawImage(spr, x - spr.w / 2, y - spr.h / 2 - 4, spr.w, spr.h);
          ctx.drawImage(spr, x - spr.w / 2, y - spr.h / 2 + 4, spr.w, spr.h);
        } else ctx.drawImage(spr, x - spr.w / 2, y - spr.h / 2, spr.w, spr.h);
      }
      for (i = hits.length - 1; i >= 0; i--) {
        s = hits[i];
        t = (now - s.t) / 170;
        if (t >= 1) { hits.splice(i, 1); continue; }
        ctx.globalAlpha = 1 - t * t;
        var hs = (30 + s.tier * 12) * (0.55 + t * 0.6), flash = hitSprite(s.c);
        ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot + t*.32);
        if (!A.reduced && !A.lite && s.tier>1) {
          A.ell(ctx,0,0,hs*.52,hs*.52,null,2.4*(1-t),s.c);
        }
        ctx.drawImage(flash, -hs / 2, -hs / 2, hs, hs);
        ctx.restore();
        ctx.globalAlpha = 1;
      }
    }

    // 피해 숫자는 한 글자씩 구워 둔 그림을 이어 붙인다(글자 테두리 그리기가 가장 무거웠다)
    function label(ctx, str, x, y, size, color) {
      if (!/^[0-9]+!?$/.test(str)) { A.text(ctx, str, x, y, size, color, A.INK, 3.4); return; }
      var h = size * 1.6, step = size * 0.62, left = x - (str.length - 1) * step / 2;
      for (var i = 0; i < str.length; i++) {
        var ch = str.charAt(i);
        ctx.drawImage(A.sprite('num' + ch + color, 32, 32, function (g) { A.text(g, ch, 16, 16.5, 20, color, A.INK, 6); }), left + i * step - h / 2, y - h / 2, h, h);
      }
    }

    function vignette(name, color) {
      return A.sprite('vig' + name + Math.round(A.H), A.W, A.H, function (g) {
        g.save();
        g.scale(1, A.H / A.W);
        var gr = g.createRadialGradient(A.W / 2, A.W / 2, A.W * 0.42, A.W / 2, A.W / 2, A.W * 0.72);
        gr.addColorStop(0, 'rgba(0,0,0,0)');
        gr.addColorStop(1, color);
        g.fillStyle = gr;
        g.fillRect(0, 0, A.W, A.W);
        g.restore();
      });
    }
    A.vignette = vignette;

    function overlayLayer(ctx, v) {
      var now = A.now, i, b, t, q;
      last = v;
      trackEnemies(v);
      // 느려짐: 가장자리 하늘빛
      if (A.slow && !v.nukeZone) { ctx.globalAlpha = 0.75; ctx.drawImage(vignette('slow', 'rgba(70,150,255,.75)'), 0, 0, A.W, A.H); ctx.globalAlpha = 1; }
      // 합성: 세 유닛이 빛으로 모인다
      for (i = orbs.length - 1; i >= 0; i--) {
        b = orbs[i];
        t = (now - b.t) / 190;
        if (t >= 1) { orbs.splice(i, 1); continue; }
        q = t * t;
        var ox = b.x0 + (b.x1 - b.x0) * q, oy = b.y0 + (b.y1 - b.y0) * q - Math.sin(t * Math.PI) * 16;
        if (!A.reduced && !A.lite) {
          ctx.beginPath(); ctx.moveTo(b.x0,b.y0);
          ctx.quadraticCurveTo(b.x0,b.y0-26*t,ox,oy);
          ctx.globalAlpha = 1-t;
          ctx.lineWidth = 5; ctx.strokeStyle = b.tier===2 ? '#ffad22' : '#b375ff'; ctx.stroke();
          ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke();
          ctx.globalAlpha = 1;
        }
        var spr = shotSprite(b.tier);
        ctx.drawImage(spr, ox - spr.w * 0.7, oy - spr.h * 0.7, spr.w * 1.4, spr.h * 1.4);
      }
      for (i = rings.length - 1; i >= 0; i--) {
        b = rings[i];
        t = (now - b.t) / b.ms;
        if (t >= 1) { rings.splice(i, 1); continue; }
        if (t < 0) continue;
        q = A.easeOut(t);
        ctx.globalAlpha = 1 - t;
        if (b.rays) {
          ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(t * 1.3);
          ctx.globalAlpha = 0.9 * (1 - t * t);
          var rr = b.r * (0.5 + 0.5 * q);
          ctx.drawImage(raySprite(b.c), -rr, -rr, rr * 2, rr * 2);
          ctx.restore();
        } else if (b.pillar) {
          var pw = 24 * (1 - t * 0.6);
          ctx.drawImage(A.sprite('pillar', 30, 100, function (g) {
            g.fillStyle = A.lin(g, 0, 0, 30, 0, ['rgba(255,240,150,0)', '#fffbe0', 'rgba(255,240,150,0)']);
            g.fillRect(0, 0, 30, 100);
            g.globalCompositeOperation = 'destination-in';
            g.fillStyle = A.lin(g, 0, 0, 0, 100, ['rgba(0,0,0,0)', '#000', '#000']);
            g.fillRect(0, 0, 30, 100);
          }), b.x - pw, b.y - 92, pw * 2, 104);
        } else A.ell(ctx, b.x, b.y, b.r * q, b.r * q * 0.55, null, b.w * (1 - t) + 0.6, b.c);
        ctx.globalAlpha = 1;
      }
      for (i = bits.length - 1; i >= 0; i--) {
        b = bits[i];
        t = (now - b.t) / b.ms;
        if (t >= 1) { bits[i] = bits[bits.length - 1]; bits.pop(); continue; }
        b.vy += 210 * A.dt;
        b.x += b.vx * A.dt; b.y += b.vy * A.dt;
        ctx.globalAlpha = 1 - t * t;
        ctx.fillStyle = b.c;
        if (b.star) { A.star(ctx, b.x, b.y, b.r * 1.7, 0.45, 5, t * 4); ctx.fill(); }
        else { ctx.beginPath(); ctx.arc(b.x, b.y, b.r * (1 - t * 0.5), 0, A.TAU); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
      for (i = pops.length - 1; i >= 0; i--) {
        b = pops[i];
        t = (now - b.t) / b.ms;
        if (t >= 1) { pops.splice(i, 1); continue; }
        ctx.globalAlpha = t > 0.6 ? (1 - t) / 0.4 : 1;
        var sc = b.size * (t < 0.15 ? 0.7 + t * 4 : 1.3 - Math.min(0.3, (t - 0.15) * 1.5));
        var tx = b.id ? b.x : A.clamp(b.x, 34, A.W - 34);
        label(ctx, String(b.n), tx, Math.max(10, b.y - A.easeOut(t) * 16), sc, b.c);
      }
      ctx.globalAlpha = 1;
      if (!v.nukeZone) drawBanner(ctx); // 핵 경보 때는 대피할 유닛을 가리지 않는다
    }

    function drawBanner(ctx) {
      if (!banner) return;
      var t = A.now - banner.t;
      if (t > 1300) { banner = null; return; }
      var inn = A.easeOut(t / 220), out = t > 1050 ? (t - 1050) / 250 : 0;
      var spr = A.sprite('wavebar' + banner.n, 190, 44, function (g) {
        A.shape(g, 'M2 10 L22 10 L22 38 L2 38 L10 24 Z', '#c22a63', 2.4);
        A.shape(g, 'M188 10 L168 10 L168 38 L188 38 L180 24 Z', '#c22a63', 2.4);
        A.box(g, 16, 4, 158, 32, 8, A.lin(g, 0, 4, 0, 36, ['#ff8fa8', '#ee3f73']), 2.6);
        A.box(g, 21, 7, 148, 8, 4, 'rgba(255,255,255,.32)');
        A.text(g, banner.last ? '마지막 웨이브!' : '웨이브 ' + banner.n, 95, 20.5, 17, '#fff', A.INK, 4);
      });
      ctx.globalAlpha = inn * (1 - out);
      ctx.drawImage(spr, A.W / 2 - 95 + (1 - inn) * 90 - out * 70, A.H / 2 - 24, 190, 44);
      ctx.globalAlpha = 1;
    }

    function noticeLayer(ctx, v) {
      if (!v.notice) return;
      var s = v.notice.replace(/🪙/g, '코인');
      ctx.font = '900 13px -apple-system, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
      var w = Math.min(A.W - 16, ctx.measureText(s).width + 28);
      A.box(ctx, (A.W - w) / 2, A.H * 0.5 - 16, w, 32, 16, 'rgba(42,26,69,.94)', 2.2, '#ffd24a');
      A.text(ctx, s, A.W / 2, A.H * 0.5 + 0.5, 13, '#fff3c0');
    }

    return {
      own: { bullets: bulletsLayer, notice: noticeLayer },
      before: { overlay: overlayLayer },
      disable: clearAll,
      events: {
        'defense:enemyDamaged': function (p) {
          if (!last) return;
          var u = findBy(last.units, p.unitId), e = findBy(last.enemies, p.enemyId);
          var ex, ey, shown = Math.round(p.damage * (e && e.guard ? e.guard : 1)); // 방패 중이면 실제로 깎인 만큼만 보여 준다
          // 옆으로 튄 피해(폭발·번개·화상·포격)는 포탄 없이 숫자만
          if (p.via && p.via !== 'crit' && p.via !== 'snipe' && p.via !== 'aim') {
            A.enemyHit[p.enemyId] = A.now;
            if (e) pop(shown, A.X(e.x), A.Y(e.y) - 26, 10, p.via === 'burn' ? '#ffb46b' : '#ffe9a8', p.enemyId);
            return;
          }
          if (shots.length >= LIM.shots) return;
          if (e) { ex = A.X(e.x); ey = A.Y(e.y); } else if (prev[p.enemyId]) { ex = prev[p.enemyId].x; ey = prev[p.enemyId].y; } else return;
          if (!u) return;
          var s = A.slot(u.col, u.row), dir = ex < s.x ? -1 : 1;
          A.unitAnim[p.unitId] = { t: A.now, dir: dir };
          var def = heroOf(u.kind);
          shots.push({ x0: s.x + dir * (13 + u.tier * 3), y0: s.y - 2 - (u.tier === 2 && !def ? 14 : 0), x1: ex, y1: ey - 4, id: p.enemyId, tier: u.tier, color: def ? def.color : null, crit: p.via === 'crit', dmg: shown, t: A.now });
        },
        'defense:summoned': function (p) {
          var s = A.slot(p.unit.col, p.unit.row);
          ring(s.x, s.y + 9, 30, '#ffffff', 420, 4);
          burst(s.x, s.y, ['#9fe2ff', '#fff', '#ffe066'], 10, 85, 'star');
          var def = heroOf(p.unit.kind);
          if (!def) return;
          pop((['', '', '희귀! ', '전설! '][def.tier] || '') + def.name, s.x, s.y - 30, 10 + def.tier * 2.4, ['', '#ffffff', '#e6c4ff', '#ffe45c'][def.tier]);
          if (def.tier > 1) {
            rings.push({ x: s.x, y: s.y + 9, pillar: true, t: A.now, ms: 500 + def.tier * 200 });
            ring(s.x, s.y + 9, 50, def.tier === 3 ? '#ffb52e' : '#c78bff', 600, 6);
          }
          if (def.tier === 3) { A.shake(4, 320); rays(s.x, s.y - 8, 92, '#ffc83a', 1000); }
        },
        'defense:merged': function (p) {
          var d = A.slot(p.newUnit.col, p.newUnit.row);
          p.removedIds.forEach(function (id) {
            var s = unitPos[id];
            if (s) orbs.push({ x0: s.x, y0: s.y, x1: d.x, y1: d.y, t: A.now, tier: p.fromTier });
          });
          rings.push({ x: d.x, y: d.y + 9, pillar: true, t: A.now + 160, ms: 620 });
          rings.push({ x: d.x, y: d.y + 9, r: 46, c: '#fff3a0', ms: 520, t: A.now + 170, w: 5 });
          rings.push({ x: d.x, y: d.y + 9, r: 30, c: p.toTier === 3 ? '#ffb52e' : '#7dff8a', ms: 420, t: A.now + 230, w: 4 });
          burst(d.x, d.y - 4, p.toTier === 3 ? ['#ffe14d', '#fff', '#ff8a4d'] : ['#a4ff8a', '#fff', '#ffe066'], p.toTier === 3 ? 22 : 14, 125, 'star');
          var def = heroOf(p.newUnit.kind);
          pop(def ? (p.toTier === 3 ? '전설! ' : '희귀! ') + def.name : p.toTier === 3 ? '3단계 합성!' : '2단계 합성!', d.x, d.y - 34, p.toTier === 3 ? 15 : 13, '#ffe45c');
          rays(d.x, d.y - 8, p.toTier === 3 ? 92 : 66, p.toTier === 3 ? '#ffc83a' : '#d59bff', 800, 160);
          if (p.toTier === 3) A.shake(3, 220);
        },
        'enemy:leaked': function (p) {
          leaked[p.enemyId] = true;
          var x = A.X(0.22), y = A.Y(3.65);
          pop('♥ -' + (p.damage || 1), x + 16, y - 46, 15, '#ff6b85');
          burst(x + 8, y - 12, ['#ff6b85', '#ffd2a0', '#fff'], 9, 90);
          A.shake(4, 260);
        },
        'wave:started': function (p) { banner = { n: p.wave, last: !p.endless && p.wave === p.totalWaves, t: A.now }; },
        'game:over': clearAll,
        'defense:stateChanged': function (p) { if (p.reason === 'reset') clearAll(); }
      }
    };
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);
