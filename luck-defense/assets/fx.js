// 운빨 디펜스 — 캔버스 연출 전용(움직임·손맛 이펙트). 엔진 상태는 읽기만 한다.
(function (global) {
  'use strict';

  var C = null; // setup 으로 받는 값들
  var ctx = null;
  var AF = 1;
  var TAU = Math.PI * 2;

  var LIM = { particles: 120, shots: 60, popups: 20, impacts: 40, deaths: 40, coins: 40 };
  var reducedMq = null;
  var reducedMotion = false;
  try {
    reducedMq = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)') : null;
    reducedMotion = !!(reducedMq && reducedMq.matches);
    if (reducedMq && typeof reducedMq.addEventListener === 'function') {
      reducedMq.addEventListener('change', function (e) { reducedMotion = !!e.matches; });
    }
  } catch (_) {}

  // ---------- 객체 풀 ----------
  function Pool(make) { this.free = []; this.make = make; }
  Pool.prototype.get = function () { return this.free.length ? this.free.pop() : this.make(); };
  Pool.prototype.put = function (o) { if (this.free.length < 200) this.free.push(o); };
  var pPool = new Pool(function () { return {}; });

  var particles = [];
  var shots = [];
  var impacts = [];
  var popups = [];
  var deaths = [];
  var coins = [];
  var pops = []; // 유닛 자리 팝·소환진·빛기둥
  var unitAnim = {}; // unitId -> { atk, dir, face }
  var enemyAnim = {}; // enemyId -> { hit, lastX, face }
  var unitSeen = null; // unitId -> 요약
  var seenState = null;
  var flashStart = -1e9;
  var bossStart = -1e9;
  var shakeStart = -1e9;
  var shakeDur = 0;
  var shakeAmp = 0;
  var bossGrad = null;

  // ---------- 길: 꺾임점을 반지름 R 로 둥글게 ----------
  var R = 18;
  var pathsData = [];

  function buildSinglePath(wps, ts) {
    var segs = [];
    var corners = [];
    var totalLen = 0;
    for (var i = 0; i < wps.length - 1; i++) {
      var x0 = wps[i][0] * ts + ts / 2, y0 = wps[i][1] * ts + ts / 2;
      var x1 = wps[i + 1][0] * ts + ts / 2, y1 = wps[i + 1][1] * ts + ts / 2;
      var dx = x1 - x0, dy = y1 - y0, len = Math.sqrt(dx * dx + dy * dy) || 1;
      segs.push({ x0: x0, y0: y0, ux: dx / len, uy: dy / len, len: len, start: totalLen });
      totalLen += len;
    }
    for (var k = 1; k < segs.length; k++) {
      var a = segs[k - 1], b = segs[k];
      var cr = Math.min(R, a.len / 2, b.len / 2);
      var cx = b.x0, cy = b.y0;
      // 들어오는 점 A, 나가는 점 B, 원의 중심 O
      var ax = cx - a.ux * cr, ay = cy - a.uy * cr;
      var bx = cx + b.ux * cr, by = cy + b.uy * cr;
      var cross = a.ux * b.uy - a.uy * b.ux; // 회전 방향
      var nx = -a.uy * (cross > 0 ? 1 : -1), ny = a.ux * (cross > 0 ? 1 : -1);
      var ox = ax + nx * cr, oy = ay + ny * cr;
      corners.push({
        d: b.start, r: cr, ox: ox, oy: oy,
        a0: Math.atan2(ay - oy, ax - ox), a1: Math.atan2(by - oy, bx - ox),
        sgn: cross > 0 ? 1 : -1
      });
    }
    return { segs: segs, corners: corners, totalLen: totalLen };
  }

  function buildPath() {
    var ts = C.RULES.grid.tileSize;
    var rawPaths = (Array.isArray(C.RULES.paths) && C.RULES.paths.length)
      ? C.RULES.paths
      : [C.RULES.pathWaypoints];
    pathsData = [];
    for (var i = 0; i < rawPaths.length; i++) {
      pathsData.push(buildSinglePath(rawPaths[i], ts));
    }
  }

  function getPathData(pathIndex) {
    if (!pathsData.length) return { segs: [], corners: [], totalLen: 0 };
    var idx = (typeof pathIndex === 'number' && pathIndex >= 0 && pathIndex < pathsData.length) ? Math.floor(pathIndex) : 0;
    return pathsData[idx];
  }

  // 진행 거리 → 그릴 위치(둥근 중심선 위) + 진행 방향
  function pathPoint(prog, out, pathIndex) {
    out = out || {};
    var pd = getPathData(pathIndex);
    var segs = pd.segs, corners = pd.corners, totalLen = pd.totalLen;
    if (prog < 0) prog = 0;
    if (prog > totalLen) prog = totalLen;
    for (var c = 0; c < corners.length; c++) {
      var k = corners[c];
      if (prog >= k.d - k.r && prog <= k.d + k.r) {
        var u = (prog - (k.d - k.r)) / (2 * k.r);
        var da = k.a1 - k.a0;
        while (da > Math.PI) da -= TAU;
        while (da < -Math.PI) da += TAU;
        var ang = k.a0 + da * u;
        out.x = k.ox + Math.cos(ang) * k.r;
        out.y = k.oy + Math.sin(ang) * k.r;
        // 접선 방향
        var s = da > 0 ? 1 : -1;
        out.dx = -Math.sin(ang) * s;
        out.dy = Math.cos(ang) * s;
        return out;
      }
    }
    for (var i = segs.length - 1; i >= 0; i--) {
      var sg = segs[i];
      if (prog >= sg.start || i === 0) {
        var t = Math.min(sg.len, prog - sg.start);
        out.x = sg.x0 + sg.ux * t;
        out.y = sg.y0 + sg.uy * t;
        out.dx = sg.ux;
        out.dy = sg.uy;
        return out;
      }
    }
    return out;
  }

  // 엔진 좌표 → 폴리라인에서 가장 가까운 점의 진행 거리(진행값이 없을 때 대비)
  function projectProgress(x, y, pathIndex) {
    var pd = getPathData(pathIndex);
    var segs = pd.segs;
    var best = 0, bestD = 1e18;
    for (var i = 0; i < segs.length; i++) {
      var sg = segs[i];
      var t = (x - sg.x0) * sg.ux + (y - sg.y0) * sg.uy;
      if (t < 0) t = 0; else if (t > sg.len) t = sg.len;
      var px = sg.x0 + sg.ux * t - x, py = sg.y0 + sg.uy * t - y;
      var d = px * px + py * py;
      if (d < bestD) { bestD = d; best = sg.start + t; }
    }
    return best;
  }

  // ---------- 준비 ----------
  function setup(cfg) {
    C = cfg;
    ctx = cfg.ctx;
    AF = cfg.ASPECT_FIX || 1;
    buildPath();
  }

  function reset() {
    particles.length = 0; shots.length = 0; impacts.length = 0; popups.length = 0;
    deaths.length = 0; coins.length = 0; pops.length = 0;
    unitAnim = {}; enemyAnim = {}; unitSeen = null; seenState = null;
    flashStart = bossStart = shakeStart = -1e9;
  }

  function addParticle(x, y, vx, vy, life, size, color, kind, now) {
    if (particles.length >= LIM.particles) return;
    var p = pPool.get();
    p.x = x; p.y = y; p.vx = vx; p.vy = vy; p.t0 = now; p.life = life;
    p.size = size; p.color = color; p.kind = kind || 'dot'; p.g = kind === 'rain' ? 0.00035 : 0.00018;
    particles.push(p);
  }

  function shake(now, amp, dur) {
    if (reducedMotion) return;
    if (now - shakeStart < shakeDur && amp < shakeAmp) return;
    shakeStart = now; shakeAmp = amp; shakeDur = dur;
  }

  function shakeOffset(now) {
    var a = now - shakeStart;
    if (a >= shakeDur) return null;
    var k = (1 - a / shakeDur) * shakeAmp;
    return { x: Math.sin(a * 0.09) * k, y: Math.cos(a * 0.113) * k * 0.7 };
  }

  // ---------- 유닛 변화 감지(뽑기·합성·교환·강화) ----------
  function slotPop(slot, kind, rarity, now) {
    var p = C.getSlotPos(slot);
    pops.push({ x: p.x, y: p.y, kind: kind, rarity: rarity, t0: now, life: kind === 'pillar' ? 800 : 500 });
    if (pops.length > 30) pops.shift();
  }

  function burstAt(x, y, n, colors, speed, life, now, kind) {
    for (var i = 0; i < n; i++) {
      var a = Math.random() * TAU;
      var v = speed * (0.4 + Math.random() * 0.6);
      addParticle(x, y, Math.cos(a) * v, Math.sin(a) * v * AF - 0.02, life * (0.7 + Math.random() * 0.5),
        1.4 + Math.random() * 1.6, colors[i % colors.length], kind || 'star', now);
    }
  }

  function observeUnits(state, now) {
    if (!state) return;
    var units = state.units || [];
    if (seenState !== state || !unitSeen) {
      seenState = state;
      unitSeen = {};
      for (var i0 = 0; i0 < units.length; i0++) {
        var u0 = units[i0];
        unitSeen[u0.id] = { t: u0.typeId, r: u0.rarity, e: u0.enhance || 0, s: u0.slotIndex };
      }
      return;
    }
    var next = {};
    var hadRemoval = false;
    var curIds = {};
    for (var j = 0; j < units.length; j++) curIds[units[j].id] = 1;
    for (var oid in unitSeen) if (!curIds[oid]) hadRemoval = true;
    for (var i = 0; i < units.length; i++) {
      var u = units[i];
      var prev = unitSeen[u.id];
      next[u.id] = { t: u.typeId, r: u.rarity, e: u.enhance || 0, s: u.slotIndex };
      if (!prev) {
        // 새 유닛: 뽑기 또는 합성 결과
        slotPop(u.slotIndex, hadRemoval ? 'summon' : 'pop', u.rarity, now);
        var sp = C.getSlotPos(u.slotIndex);
        if (u.rarity === 'legend' || u.rarity === 'mythic' || u.rarity === 'transcend') {
          slotPop(u.slotIndex, 'pillar', u.rarity, now);
          var spCols = u.rarity === 'transcend'
            ? ['#ffffff', '#fff6cc', '#ffe066', '#ffd24d']
            : (u.rarity === 'mythic' ? ['#ff6b8a', '#ffd34a', '#6ff0a0', '#6cc8ff', '#c78bff'] : ['#ffe38a', '#fff6c2', '#f5b52e']);
          burstAt(sp.x, sp.y - 6, (u.rarity === 'mythic' || u.rarity === 'transcend') ? 22 : 14,
            spCols,
            0.07, 700, now, 'star');
        } else {
          burstAt(sp.x, sp.y - 6, 6, u.rarity === 'rare' ? ['#c4b5fd', '#ffffff'] : ['#ffffff', '#fdf2c4'], 0.05, 420, now, 'dot');
        }
        if (u.rarity === 'mythic' || u.rarity === 'transcend') {
          flashStart = now;
          for (var m = 0; m < 26; m++) {
            addParticle(Math.random() * C.WORLD_W, -6 - Math.random() * 30, (Math.random() - 0.5) * 0.02,
              0.04 + Math.random() * 0.05, 1100, 1.6 + Math.random() * 1.4,
              'hsl(' + Math.floor(Math.random() * 360) + ',90%,65%)', 'rain', now);
          }
        }
        unitAnim[u.id] = { atk: -1e9, dir: 1, face: 1, born: now };
      } else if (prev.t !== u.typeId) {
        slotPop(u.slotIndex, 'summon', u.rarity, now); // 교환
        unitAnim[u.id] = unitAnim[u.id] || { atk: -1e9, dir: 1, face: 1 };
        unitAnim[u.id].born = now;
      } else if (prev.e !== (u.enhance || 0)) {
        var up = (u.enhance || 0) > prev.e;
        slotPop(u.slotIndex, up ? 'pop' : 'down', u.rarity, now);
        if (up) {
          var p2 = C.getSlotPos(u.slotIndex);
          burstAt(p2.x, p2.y - 8, 8, ['#ffe38a', '#ffffff'], 0.05, 450, now, 'star');
        }
        if (unitAnim[u.id]) unitAnim[u.id].born = now;
      }
    }
    for (var gone in unitAnim) if (!next[gone]) delete unitAnim[gone];
    unitSeen = next;
  }

  // ---------- 유닛 자세 ----------
  var POSE = { ox: 0, oy: 0, sx: 1, sy: 1, rot: 0, flip: 1 };
  function unitPose(unit, slot, now, selected) {
    var a = unitAnim[unit.id];
    if (!a) a = unitAnim[unit.id] = { atk: -1e9, dir: 1, face: 1, born: -1e9 };
    POSE.ox = 0; POSE.oy = 0; POSE.rot = 0; POSE.flip = a.face;
    POSE.sx = 1; POSE.sy = 1;
    if (reducedMotion) return POSE;
    var ph = slot * 1.37;
    var breathe = Math.sin(now / 520 + ph);
    POSE.sx = 1 - breathe * 0.012;
    POSE.sy = 1 + breathe * 0.03;
    // 공격: 앞으로 튐 → 반동 (130ms)
    var t = now - a.atk;
    if (t < 130) {
      var k = t / 130;
      var lunge = k < 0.35 ? k / 0.35 : 1 - (k - 0.35) / 0.65;
      var dx = a.dx || 0, dy = a.dy || 0;
      POSE.ox += dx * lunge * 4.2;
      POSE.oy += dy * lunge * 3.0;
      POSE.rot += (dx >= 0 ? 1 : -1) * lunge * 0.14;
      if (k < 0.35) { POSE.sx *= 1 + lunge * 0.11; POSE.sy *= 1 - lunge * 0.08; }
      else { POSE.sx *= 1 - lunge * 0.04; POSE.sy *= 1 + lunge * 0.06; }
    }
    // 등장 팝(뽑기·합성·교환·강화)
    var b = now - (a.born || -1e9);
    if (b < 360) {
      var q = b / 360;
      var s = q < 0.45 ? 0.3 + (q / 0.45) * 0.95 : 1.25 - ((q - 0.45) / 0.55) * 0.25;
      POSE.sx *= s; POSE.sy *= s;
      POSE.oy -= Math.sin(q * Math.PI) * 4;
    }
    if (selected) POSE.oy -= 2.5 + Math.sin(now / 240) * 1.2;
    return POSE;
  }

  // ---------- 적 자세 ----------
  var EPOSE = { bob: 0, tilt: 0, flip: 1, kx: 0, ky: 0, sx: 1, sy: 1 };
  function enemyPose(en, dirX, dirY, now) {
    var a = enemyAnim[en.id];
    if (!a) a = enemyAnim[en.id] = { hit: -1e9, face: 1, seed: (en.id * 0.618) % 1 };
    if (dirX > 0.15) a.face = 1; else if (dirX < -0.15) a.face = -1;
    EPOSE.flip = a.face;
    if (reducedMotion) {
      EPOSE.bob = 0; EPOSE.tilt = 0; EPOSE.kx = 0; EPOSE.ky = 0; EPOSE.sx = 1; EPOSE.sy = 1;
      return EPOSE;
    }
    var spd = en.speed || 2;
    var isFast = en.type === 'fast';
    var isTank = en.type === 'tank';
    var isBoss = en.type === 'boss' || en.type === 'midboss';
    var rate = isFast ? (0.009 + spd * 0.004) : isTank ? (0.0045 + spd * 0.0025) : isBoss ? 0.0055 : (0.0065 + spd * 0.0035);
    var ph = now * rate + a.seed * TAU;
    var step = Math.abs(Math.sin(ph));
    var bobAmp = isFast ? (1.8 + spd * 0.55) : isTank ? 1.4 : isBoss ? 1.5 : (1.5 + spd * 0.45);
    var tiltAmp = isFast ? (0.08 + spd * 0.022) : isTank ? 0.045 : isBoss ? 0.04 : (0.06 + spd * 0.018);
    EPOSE.bob = -step * bobAmp;
    EPOSE.tilt = Math.sin(ph) * tiltAmp;
    var squash = isTank || isBoss ? 0.07 : 0.05;
    EPOSE.sx = 1 + (1 - step) * squash;
    EPOSE.sy = 1 - (1 - step) * squash;
    var h = now - a.hit;
    if (h < 140) {
      var k = 1 - h / 140;
      EPOSE.kx = -dirX * k * 2.4;
      EPOSE.ky = -dirY * k * 2.4;
      EPOSE.sx *= 1 + k * 0.14; EPOSE.sy *= 1 - k * 0.14;
    } else { EPOSE.kx = 0; EPOSE.ky = 0; }
    return EPOSE;
  }

  function forgetEnemies(aliveMap) {
    for (var id in enemyAnim) if (!aliveMap[id]) delete enemyAnim[id];
  }

  // ---------- 이벤트 ----------
  function onAttack(unit, fromX, fromY, target, kind, color, now) {
    var a = unitAnim[unit.id] || (unitAnim[unit.id] = { atk: -1e9, dir: 1, face: 1, born: -1e9 });
    var tp = target.drawX !== undefined ? { x: target.drawX, y: target.drawY } : { x: target.x, y: target.y };
    var dx = tp.x - fromX, dy = tp.y - fromY;
    var d = Math.sqrt(dx * dx + dy * dy) || 1;
    a.atk = now; a.dx = dx / d; a.dy = dy / d;
    if (dx < -2) a.face = -1; else if (dx > 2) a.face = 1;
    if (shots.length >= LIM.shots) return;
    shots.push({
      x1: fromX + a.dx * 4, y1: fromY - 8, tid: target.id, tx: tp.x, ty: tp.y - 4,
      kind: kind, color: color, t0: now, dur: Math.max(120, Math.min(260, d * 1.7))
    });
  }

  function onDamage(enemyId, amount, x, y, now) {
    var a = enemyAnim[enemyId];
    if (a) a.hit = now;
    // 같은 적의 최근 숫자에 합치기
    for (var i = popups.length - 1; i >= 0; i--) {
      var p = popups[i];
      if (p.id === enemyId && now - p.t0 < 220) {
        p.v += amount; p.t0 = now - 40; p.x = x; p.y = y; p.big = true;
        return;
      }
    }
    if (popups.length >= LIM.popups) {
      // 가장 오래된 것에 합침
      var old = popups[0];
      old.v += amount;
      return;
    }
    popups.push({ id: enemyId, v: amount, x: x + (Math.random() - 0.5) * 6, y: y, t0: now, big: false });
  }

  var DEATH_CHIP_COLS = {
    normal: ['#ff6b57', '#d62f29', '#ffc49a'],
    fast: ['#a855f7', '#7b2cbf', '#e9d5ff'],
    tank: ['#818cf8', '#4f46e5', '#c7d2fe'],
    midboss: ['#a3e635', '#65a30d', '#fef08a'],
    boss: ['#ff4d4d', '#ffd34a', '#ff7a3a', '#ffffff']
  };
  function onKill(x, y, type, now, img) {
    var boss = type === 'boss' || type === 'midboss';
    if (deaths.length < LIM.deaths) deaths.push({ x: x, y: y, type: type, t0: now, img: img, life: boss ? 500 : 300 });
    if (!reducedMotion) {
      burstAt(x, y - 6, boss ? 20 : 5, boss ? ['#ffd34a', '#ff7a3a', '#ffffff', '#ff4d4d'] : ['#fff6c2', '#ffd76a', '#ffffff'],
        boss ? 0.12 : 0.07, boss ? 650 : 340, now, 'star');
      var chips = DEATH_CHIP_COLS[type] || DEATH_CHIP_COLS.normal;
      burstAt(x, y - 5, boss ? 10 : 4, chips, boss ? 0.11 : 0.075, boss ? 520 : 320, now, 'chip');
    }
    var n = boss ? 14 : 1;
    for (var i = 0; i < n && coins.length < LIM.coins; i++) {
      coins.push({
        x: x + (boss ? (Math.random() - 0.5) * 30 : 0), y: y - 4,
        vx: boss ? (Math.random() - 0.5) * 0.08 : 0.01, t0: now + (boss ? i * 35 : 0), life: boss ? 1100 : 720
      });
    }
    if (boss) {
      shake(now, 0.8, 260);
      impacts.push({ x: x, y: y - 8, kind: 'boom', t0: now, life: 520 });
    }
  }

  function onBossAppear(now) {
    bossStart = now;
  }

  // ---------- 그리기 ----------
  function drawImg(img, x, y, w, h) { ctx.drawImage(img, x - w / 2, y - h / 2, w, h); }

  function starShape(x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r * 0.8, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r * 0.8, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
  }

  function drawPopsBack(now) {
    // 소환진(유닛 뒤)
    for (var i = 0; i < pops.length; i++) {
      var p = pops[i];
      if (p.kind !== 'summon') continue;
      var q = (now - p.t0) / p.life;
      if (q >= 1) continue;
      var col = p.rarity === 'transcend' ? '#ffe680' : p.rarity === 'mythic' ? '#ff8ad8' : p.rarity === 'legend' ? '#ffd34a' : p.rarity === 'rare' ? '#a78bfa' : '#9fe7ff';
      ctx.save();
      ctx.translate(p.x, p.y + 6);
      ctx.scale(1, 0.42 * AF);
      ctx.rotate(now / 300);
      ctx.globalAlpha = (q < 0.2 ? q / 0.2 : 1 - (q - 0.2) / 0.8) * 0.9;
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      var rr = 12 + q * 8;
      ctx.beginPath(); ctx.arc(0, 0, rr, 0, TAU); ctx.stroke();
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (var k = 0; k < 6; k++) {
        var ang = k * TAU / 6;
        var ang2 = (k + 2) * TAU / 6;
        ctx.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
        ctx.lineTo(Math.cos(ang2) * rr, Math.sin(ang2) * rr);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawPopsFront(now) {
    for (var i = pops.length - 1; i >= 0; i--) {
      var p = pops[i];
      var q = (now - p.t0) / p.life;
      if (q >= 1) { pops.splice(i, 1); continue; }
      if (p.kind === 'pop' || p.kind === 'summon') {
        // 뾰옹: 퍼지는 고리 + 하얀 번쩍
        ctx.globalAlpha = Math.max(0, 1 - q);
        ctx.strokeStyle = p.kind === 'summon' ? '#e9f7ff' : '#fff6c2';
        ctx.lineWidth = 2.2 * (1 - q) + 0.4;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y - 4, 8 + q * 16, (8 + q * 16) * AF, 0, 0, TAU);
        ctx.stroke();
        if (q < 0.25) {
          ctx.globalAlpha = 1 - q / 0.25;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.ellipse(p.x, p.y - 4, 9 * (1 - q), 9 * (1 - q) * AF, 0, 0, TAU);
          ctx.fill();
        }
      } else if (p.kind === 'down') {
        ctx.globalAlpha = Math.max(0, 1 - q);
        ctx.fillStyle = '#9aa3b5';
        for (var d = 0; d < 3; d++) {
          ctx.beginPath();
          ctx.arc(p.x - 6 + d * 6, p.y - 10 + q * 10 + d * 1.5, 1.6, 0, TAU);
          ctx.fill();
        }
      } else if (p.kind === 'pillar') {
        var mythic = p.rarity === 'mythic';
        var fade = q < 0.15 ? q / 0.15 : 1 - (q - 0.15) / 0.85;
        var w = 13 * (1 - q * 0.5);
        var top = -4;
        var g = ctx.createLinearGradient(0, top, 0, p.y + 8);
        if (mythic) {
          g.addColorStop(0, 'hsla(' + ((now / 4) % 360) + ',90%,75%,0)');
          g.addColorStop(0.6, 'hsla(' + ((now / 4 + 120) % 360) + ',95%,75%,0.55)');
          g.addColorStop(1, 'rgba(255,255,255,0.9)');
        } else {
          g.addColorStop(0, 'rgba(255,220,120,0)');
          g.addColorStop(0.6, 'rgba(255,214,90,0.5)');
          g.addColorStop(1, 'rgba(255,250,220,0.9)');
        }
        ctx.globalAlpha = Math.max(0, fade);
        ctx.fillStyle = g;
        ctx.fillRect(p.x - w / 2, top, w, p.y + 8 - top);
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.fillRect(p.x - w / 6, top, w / 3, p.y + 8 - top);
      }
      ctx.globalAlpha = 1;
    }
  }

  function liveEnemyPos(id, enemies) {
    if (!enemies) return null;
    for (var i = 0; i < enemies.length; i++) if (enemies[i].id === id) return enemies[i];
    return null;
  }

  function drawShots(now, enemies) {
    for (var i = shots.length - 1; i >= 0; i--) {
      var s = shots[i];
      var e = liveEnemyPos(s.tid, enemies);
      if (e && e.drawX !== undefined) { s.tx = e.drawX; s.ty = e.drawY - 4; }
      var age = now - s.t0;
      if (age >= s.dur) {
        if (impacts.length < LIM.impacts) impacts.push({ x: s.tx, y: s.ty, kind: s.kind, color: s.color, t0: now, life: 220 });
        shots.splice(i, 1);
        continue;
      }
      var p = age / s.dur;
      var arc = s.kind === 'arrow' ? 9 : 4;
      var px = s.x1 + (s.tx - s.x1) * p;
      var py = s.y1 + (s.ty - s.y1) * p - Math.sin(p * Math.PI) * arc;
      var p2 = Math.min(1, p + 0.05);
      var nx = s.x1 + (s.tx - s.x1) * p2 - px;
      var ny = s.y1 + (s.ty - s.y1) * p2 - Math.sin(p2 * Math.PI) * arc - py;
      var ang = Math.atan2(ny, nx);
      // 꼬리 잔상
      for (var k = 4; k >= 1; k--) {
        var tp = Math.max(0, p - k * 0.07);
        var tx = s.x1 + (s.tx - s.x1) * tp;
        var ty = s.y1 + (s.ty - s.y1) * tp - Math.sin(tp * Math.PI) * arc;
        ctx.globalAlpha = 0.42 - k * 0.08;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(tx, ty, 3.2 - k * 0.55, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      var img = C.getSprite('fx-orb-' + s.kind);
      ctx.save();
      ctx.translate(px, py);
      ctx.scale(1, AF);
      ctx.rotate(ang);
      if (img) {
        var sz = s.kind === 'arrow' ? 14 : 12;
        ctx.drawImage(img, -sz / 2, -sz / 2, sz, sz);
      } else {
        ctx.fillStyle = s.color;
        ctx.beginPath(); ctx.arc(0, 0, 3.6, 0, TAU); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(-0.6, -0.6, 1.6, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawImpacts(now) {
    var spark = C.getSprite('fx-spark');
    for (var i = impacts.length - 1; i >= 0; i--) {
      var m = impacts[i];
      var q = (now - m.t0) / m.life;
      if (q >= 1) { impacts.splice(i, 1); continue; }
      if (m.kind === 'boom') {
        ctx.globalAlpha = 1 - q;
        var rr = 10 + q * 40;
        ctx.fillStyle = 'rgba(255,220,120,' + (0.5 * (1 - q)).toFixed(3) + ')';
        ctx.beginPath(); ctx.ellipse(m.x, m.y, rr * 0.7, rr * 0.7 * AF, 0, 0, TAU); ctx.fill();
        ctx.strokeStyle = '#fff3c4';
        ctx.lineWidth = 3 * (1 - q) + 0.5;
        ctx.beginPath(); ctx.ellipse(m.x, m.y, rr, rr * AF, 0, 0, TAU); ctx.stroke();
        if (spark) { var bs = 26 * (1 - q * 0.4); ctx.drawImage(spark, m.x - bs / 2, m.y - bs * AF / 2, bs, bs * AF); }
        ctx.globalAlpha = 1;
        continue;
      }
      // 번쩍 + 충격파 고리
      var ss = 9 + q * 7;
      ctx.globalAlpha = Math.max(0, 1 - q * 1.3);
      if (spark) ctx.drawImage(spark, m.x - ss / 2, m.y - ss * AF / 2, ss, ss * AF);
      ctx.globalAlpha = Math.max(0, 1 - q);
      ctx.strokeStyle = m.color || '#fff';
      ctx.lineWidth = 1.6 * (1 - q) + 0.3;
      ctx.beginPath();
      ctx.ellipse(m.x, m.y, 3 + q * 9, (3 + q * 9) * AF, 0, 0, TAU);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  function drawDeaths(now) {
    for (var i = deaths.length - 1; i >= 0; i--) {
      var d = deaths[i];
      var q = (now - d.t0) / d.life;
      if (q >= 1) { deaths.splice(i, 1); continue; }
      var size = d.type === 'boss' ? 54 : d.type === 'midboss' ? 43 : d.type === 'tank' ? 36 : 31;
      // 부풀며 하얗게 → 납작하게 사라짐
      var sx = 1 + q * 0.5, sy = 1 + q * 0.2 - q * q * 0.9;
      ctx.globalAlpha = Math.max(0, 1 - q);
      if (d.img) {
        var w = size * sx, h = size * AF * Math.max(0.05, sy);
        ctx.drawImage(d.img, d.x - w / 2, d.y + 6 - h, w, h);
        if (C.getWhite) {
          ctx.globalAlpha = Math.max(0, 1 - q) * Math.min(1, 0.4 + q * 1.5);
          ctx.drawImage(C.getWhite(d.type, d.img), d.x - w / 2, d.y + 6 - h, w, h);
        }
      }
      ctx.globalAlpha = Math.max(0, 0.45 - q);
      ctx.fillStyle = '#fff6d0';
      ctx.beginPath();
      ctx.ellipse(d.x, d.y - 2, size * 0.18 * (1 + q * 1.5), size * 0.18 * (1 + q * 1.5) * AF * 0.6, 0, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function drawCoins(now) {
    var img = C.getSprite('fx-coin');
    var hud = C.coinTarget ? C.coinTarget() : { x: C.WORLD_W * 0.6, y: -20 };
    for (var i = coins.length - 1; i >= 0; i--) {
      var c = coins[i];
      var age = now - c.t0;
      if (age < 0) continue;
      var q = age / c.life;
      if (q >= 1) { coins.splice(i, 1); continue; }
      var x, y, sc = 1;
      if (q < 0.45) {
        // 튀어 오름
        var k = q / 0.45;
        x = c.x + c.vx * age;
        y = c.y - Math.sin(k * Math.PI) * 14 + k * 3;
        if (c.vx === 0.01) x = c.x + k * 4;
      } else {
        // HUD 쪽으로 빨려 감
        var k2 = (q - 0.45) / 0.55;
        var e2 = k2 * k2 * (3 - 2 * k2);
        var sx0 = c.x + (c.vx === 0.01 ? 4 : c.vx * c.life * 0.45);
        var sy0 = c.y + 3;
        x = sx0 + (hud.x - sx0) * e2;
        y = sy0 + (hud.y - sy0) * e2 - Math.sin(k2 * Math.PI) * 20;
        sc = 1 - k2 * 0.4;
      }
      var spin = Math.abs(Math.cos(age / 70));
      ctx.globalAlpha = q > 0.9 ? (1 - q) / 0.1 : 1;
      var w = 9 * sc;
      if (img) ctx.drawImage(img, x - (w * spin) / 2, y - (w * AF) / 2, w * spin + 0.4, w * AF);
      else {
        ctx.fillStyle = '#f5c443';
        ctx.beginPath(); ctx.ellipse(x, y, (w / 2) * spin + 0.4, (w / 2) * AF, 0, 0, TAU); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  }

  function drawParticles(now, dt) {
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      var age = now - p.t0;
      if (age >= p.life) { particles.splice(i, 1); pPool.put(p); continue; }
      p.vy += p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      var q = age / p.life;
      ctx.globalAlpha = q < 0.1 ? q / 0.1 : 1 - (q - 0.1) / 0.9;
      ctx.fillStyle = p.color;
      if (p.kind === 'star' || p.kind === 'rain') starShape(p.x, p.y, p.size * (1.2 - q * 0.5));
      else if (p.kind === 'chip') {
        var cs = Math.max(1.2, p.size * 1.15 * (1 - q * 0.45));
        ctx.fillRect(p.x - cs / 2, p.y - cs / 2, cs, cs);
        ctx.strokeStyle = '#2a1a12';
        ctx.lineWidth = 0.7;
        ctx.strokeRect(p.x - cs / 2, p.y - cs / 2, cs, cs);
      } else { ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (1 - q * 0.5), 0, TAU); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
  }

  function drawPopups(now) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    for (var i = popups.length - 1; i >= 0; i--) {
      var p = popups[i];
      var q = (now - p.t0) / 620;
      if (q >= 1) { popups.splice(i, 1); continue; }
      var y = p.y - 10 - q * 12;
      var pop = q < 0.15 ? 0.7 + (q / 0.15) * 0.5 : 1.2 - Math.min(0.2, (q - 0.15) * 0.6);
      var fs = (p.big ? 8.5 : 7) * pop;
      ctx.save();
      ctx.translate(p.x, y);
      ctx.scale(1, AF);
      ctx.globalAlpha = q > 0.65 ? (1 - q) / 0.35 : 1;
      ctx.font = '900 ' + fs.toFixed(1) + 'px sans-serif';
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = 'rgba(40,16,4,0.9)';
      var txt = String(Math.round(p.v));
      ctx.strokeText(txt, 0, 0);
      ctx.fillStyle = p.big ? '#ffd34a' : '#ffffff';
      ctx.fillText(txt, 0, 0);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  var lastWorldDraw = 0;
  function drawWorldBack(now) { drawPopsBack(now); }

  function drawWorld(now, enemies) {
    var dt = lastWorldDraw ? Math.min(50, now - lastWorldDraw) : 16;
    lastWorldDraw = now;
    drawDeaths(now);
    drawShots(now, enemies);
    drawImpacts(now);
    drawPopsFront(now);
    drawParticles(now, dt);
    drawCoins(now);
    drawPopups(now);
  }

  function drawScreen(now, canvas) {
    var W = canvas.width, H = canvas.height;
    var b = now - bossStart;
    if (b < 600) {
      if (!bossGrad) {
        bossGrad = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.36, W / 2, H / 2, Math.max(W, H) * 0.72);
        bossGrad.addColorStop(0, 'rgba(220,30,20,0)');
        bossGrad.addColorStop(1, 'rgba(220,30,20,0.85)');
      }
      ctx.globalAlpha = Math.max(0, Math.sin((b / 600) * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5) * (1 - b / 600) * 0.9;
      ctx.fillStyle = bossGrad;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }
    var f = now - flashStart;
    if (!reducedMotion && f < 400) {
      ctx.globalAlpha = (f < 80 ? f / 80 : 1 - (f - 80) / 320) * 0.38;
      ctx.fillStyle = '#fff4fb';
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }
  }

  function busy(now) {
    return particles.length + shots.length + impacts.length + popups.length + deaths.length + coins.length + pops.length > 0 ||
      now - flashStart < 400 || now - bossStart < 600 || now - shakeStart < shakeDur;
  }

  function stats() {
    return { particles: particles.length, shots: shots.length, popups: popups.length, impacts: impacts.length, coins: coins.length, deaths: deaths.length };
  }

  global.LDFX = {
    setup: setup, reset: reset, pathPoint: pathPoint, projectProgress: projectProgress,
    observeUnits: observeUnits, unitPose: unitPose, enemyPose: enemyPose, forgetEnemies: forgetEnemies,
    onAttack: onAttack, onDamage: onDamage, onKill: onKill, onBossAppear: onBossAppear,
    drawWorldBack: drawWorldBack, drawWorld: drawWorld, drawScreen: drawScreen, shakeOffset: shakeOffset,
    busy: busy, stats: stats,
    nearEnd: function (p, pathIndex) { return p > getPathData(pathIndex).totalLen - 14; },
    getCorners: function (pathIndex) { return getPathData(pathIndex).corners; },
    remainingLen: function (p, pathIndex) { return Math.max(0, getPathData(pathIndex).totalLen - (Number(p) || 0)); }
  };
})(window);
