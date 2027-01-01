/*
 * [레고 조각 4] js/defense-map.js — 위쪽 디펜스 길·유닛 자리·뽑기·3합성·이동·공격
 * 입력: 코인(퍼즐/자동/coin:gain), 드래그 이동 좌표, nuke:impact, wave:enemiesUpdated, defense:grant(공짜 유닛), unit:buff(잠깐 빨라짐)
 *       선택: opts.heroes(캐릭터 뽑기·능력 묶음), opts.mods(보너스 합계표) — 없으면 예전 단계 유닛으로 돈다
 * 출력: defense:summoned, defense:merged, defense:moved, defense:unitTapped, defense:stateChanged, defense:enemyDamaged, defense:coinsChanged
 * 켜고 끄기: bus.setEnabled('defense', false) 시 빈 지도 유지, 유닛 목록 빈 배열 [] 반환
 * 그림 꽂는 자리: setPainter(층이름, 함수) — 층은 map·slots·enemies·units·bullets·overlay·notice.
 *   함수가 false를 돌려주거나 없거나 오류가 나면 그 층만 원래 기본 그림으로 그린다(규칙에는 영향 없음).
 */
(function (root) {
  'use strict';

  // 논리 좌표계: [0..4] x [0..4]
  // ㄷ자 길: 왼쪽 위 입구 -> 오른쪽 위 -> 오른쪽 아래 -> 왼쪽 아래 출구
  var PATH_WAYPOINTS = [
    { x: 0.22, y: 0.35 },
    { x: 3.68, y: 0.35 },
    { x: 3.68, y: 3.65 },
    { x: 0.22, y: 3.65 }
  ];

  function getSlotCenter(col, row) {
    return {
      x: 0.62 + col * 0.72,
      y: 0.92 + row * 0.72
    };
  }

  function createDefenseMap(options) {
    var opts = options || {};
    var bus = opts.bus;
    var tuning = opts.tuning || root.TUNING_DATA || {};
    var rng = typeof opts.rng === 'function' ? opts.rng : Math.random;

    var heroes = opts.heroes || null;
    var colorPower = opts.colorPower || null;
    var mods = opts.mods || { get: function () { return 0; } };
    var slotPick = opts.slotPick || (root.CoordSlotPick ? root.CoordSlotPick.createSlotPick({ bus: bus, cols: tuning.defenseGridCols || 4, rows: tuning.defenseGridRows || 4 }) : null);

    var cols = tuning.defenseGridCols || 4;
    var rows = tuning.defenseGridRows || 4;
    var summonCost = tuning.summonCost || 30;
    var sellRefund = tuning.sellRefund || 15;
    var maxTier = tuning.maxTier || 3;
    var unitStats = tuning.unitStats || {
      1: { name: '파랑포', tier: 1, dps: 15, range: 2.3, fireRate: 1.5, color: '#38bdf8' },
      2: { name: '초록쌍포', tier: 2, dps: 40, range: 2.7, fireRate: 2.0, color: '#4ade80' },
      3: { name: '금빛거포', tier: 3, dps: 105, range: 3.3, fireRate: 2.5, color: '#facc15' }
    };

    var units = [];
    var nextUnitId = 1;
    var coins = tuning.startCoins || 60;
    var enemies = [];
    var bullets = [];
    var nukeZone = null;
    var nukeRemaining = 0;

    var canvasEl = null;
    var ctx = null;
    var draggingUnit = null;
    var dragPos = null;
    var dragStart = null;
    var pendingSlotTap = null;
    var activePointerId = null;
    var statusNotice = '';
    var noticeTimer = 0;
    var painters = {};
    var view = {};

    function setPainter(layer, fn) {
      if (typeof fn === 'function') painters[layer] = fn;
      else delete painters[layer];
    }

    function hasPainters() {
      for (var k in painters) { if (painters[k]) return true; }
      return false;
    }

    function updateView(w, h, enabled) {
      view.w = w;
      view.h = h;
      view.sx = w / 4;
      view.sy = h / 4;
      view.cols = cols;
      view.rows = rows;
      view.enabled = enabled;
      view.units = units;
      view.enemies = enemies;
      view.bullets = bullets;
      view.nukeZone = nukeZone;
      view.nukeRemaining = nukeRemaining;
      view.draggingUnit = draggingUnit;
      view.dragPos = dragPos;
      view.notice = statusNotice;
      view.unitStats = unitStats;
      view.colorPower = colorPower;
      view.rangeOf = function (u) { return statOf(u).range; };
      view.mergeTier = canMergeAny();
    }

    // ---------- 캐릭터 조각과 만나는 곳 (조각이 없거나 꺼지면 null) ----------
    function heroesOn() {
      return heroes && (!bus || bus.isEnabled('hero')) ? heroes : null;
    }

    // 이 유닛의 한 발 피해·초당 발사 수·사거리
    function statOf(u) {
      var h = heroesOn();
      var s = h && u.kind ? h.stat(u, units) : null;
      if (s) return s;
      var base = unitStats[u.tier] || unitStats[1];
      var rate = base.fireRate || 1.5;
      return { name: base.name, color: base.color, dmg: base.dps / rate * Math.max(0.1, 1 + mods.get('dmg')), fireRate: rate * Math.max(0.1, 1 + mods.get('rate')), range: Math.max(0.5, base.range + mods.get('range')), aim: 'first' };
    }

    function getSummonCost() {
      return Math.max(15, summonCost - mods.get('summonCut'));
    }

    function describe(u) {
      return { id: u.id, col: u.col, row: u.row, tier: u.tier, kind: u.kind || null };
    }

    function addCoins(n) {
      coins += Number(n) || 0;
      emitCoinsChanged();
    }

    // 그림 조각이 이 층을 그렸으면 true. 오류가 나면 그 층의 그림만 떼고 기본 그림으로 돌아간다.
    function paint(layer) {
      var fn = painters[layer];
      if (!fn) return false;
      var done = false;
      ctx.save();
      try {
        done = fn(ctx, view) !== false;
      } catch (err) {
        delete painters[layer];
        if (typeof console !== 'undefined') console.warn('[그림 조각 오류] ' + layer + ' → 기본 그림 사용', err);
      }
      ctx.restore();
      return done;
    }

    function getUnitsSnapshot() {
      if (bus && !bus.isEnabled('defense')) return [];
      return units.map(describe);
    }

    function emitStateChanged(reason) {
      if (!bus) return;
      bus.emit('defense:stateChanged', {
        units: getUnitsSnapshot(),
        reason: reason || 'update'
      });
    }

    function emitCoinsChanged() {
      if (!bus) return;
      bus.emit('defense:coinsChanged', { coins: coins });
    }

    function findUnitAt(col, row) {
      for (var i = 0; i < units.length; i++) {
        if (units[i].col === col && units[i].row === row) return units[i];
      }
      return null;
    }

    function getEmptySlots() {
      var list = [];
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          if (!findUnitAt(c, r)) {
            list.push({ col: c, row: r });
          }
        }
      }
      return list;
    }

    // 지금 뽑으면 자리를 내줄 유닛(없으면 null)
    function getSwapTarget() {
      if (getEmptySlots().length || canMergeAny()) return null;
      var low = null;
      units.forEach(function (u) { if (u.tier < maxTier && (!low || u.tier < low.tier)) low = u; });
      return low;
    }

    // want: { tier } 로 희귀도를 정해 받을 수 있다(지원군 스킬)
    function summonUnit(free, want) {
      var cost = getSummonCost();
      if (bus && !bus.isEnabled('defense')) {
        return { ok: false, reason: 'disabled' };
      }
      if (!free && coins < cost) {
        statusNotice = '코인이 부족해요 (' + cost + '🪙 필요)';
        noticeTimer = 1.5;
        return { ok: false, reason: 'no_coins' };
      }
      var empty = getEmptySlots();
      if (empty.length === 0) {
        // 꽉 찼는데 합칠 것도 없으면: 돈 내고 뽑을 때만 가장 낮은 희귀도 하나와 교체한다(16칸이 막히지 않게)
        var out = free ? null : getSwapTarget();
        if (!out) {
          statusNotice = canMergeAny() ? '빈 자리가 없어요! 3합성을 하세요' : '최고 등급으로 꽉 찼어요!';
          noticeTimer = 1.5;
          return { ok: false, reason: 'board_full' };
        }
        units.splice(units.indexOf(out), 1);
        empty = [{ col: out.col, row: out.row }];
      }

      if (!free) {
        coins -= cost;
        emitCoinsChanged();
      }

      var pickedSlot = slotPick ? slotPick.get() : null;
      var pick = null;
      if (pickedSlot && !findUnitAt(pickedSlot.col, pickedSlot.row)) {
        pick = slotPick.consume();
      } else {
        if (pickedSlot && slotPick) slotPick.clear();
        pick = empty[Math.floor(rng() * empty.length)];
      }
      var hero = heroesOn() ? heroes.roll(want) : null;
      var unit = {
        id: nextUnitId++,
        col: pick.col,
        row: pick.row,
        tier: hero ? hero.tier : (want && want.tier) || 1,
        kind: hero ? hero.id : null,
        cooldown: 0,
        fireFlash: 0
      };
      units.push(unit);

      if (bus) {
        bus.emit('defense:summoned', { unit: describe(unit), cost: free ? 0 : cost });
      }
      emitStateChanged('summon');
      return { ok: true, unit: unit };
    }

    function canMergeAny() {
      for (var tier = 1; tier < maxTier; tier++) {
        var count = 0;
        for (var i = 0; i < units.length; i++) {
          if (units[i].tier === tier) count++;
        }
        if (count >= 3) return tier;
      }
      return 0;
    }

    function mergeThree(targetTier, preferredUnitIds, targetSlot) {
      if (bus && !bus.isEnabled('defense')) return { ok: false, reason: 'disabled' };

      var tierToMerge = targetTier || canMergeAny();
      if (!tierToMerge || tierToMerge >= maxTier) {
        statusNotice = '같은 등급 유닛 3개가 필요해요';
        noticeTimer = 1.4;
        return { ok: false, reason: 'not_enough' };
      }

      var candidates = units.filter(function (u) { return u.tier === tierToMerge; });
      if (candidates.length < 3) {
        statusNotice = '같은 등급 유닛 3개가 필요해요';
        noticeTimer = 1.4;
        return { ok: false, reason: 'not_enough' };
      }

      var chosen = [];
      if (Array.isArray(preferredUnitIds)) {
        for (var p = 0; p < preferredUnitIds.length; p++) {
          for (var c = 0; c < candidates.length; c++) {
            if (candidates[c].id === preferredUnitIds[p] && chosen.indexOf(candidates[c]) === -1) {
              chosen.push(candidates[c]);
            }
          }
        }
      }
      for (var i = 0; i < candidates.length && chosen.length < 3; i++) {
        if (chosen.indexOf(candidates[i]) === -1) {
          chosen.push(candidates[i]);
        }
      }

      var destCol = targetSlot ? targetSlot.col : chosen[0].col;
      var destRow = targetSlot ? targetSlot.row : chosen[0].row;
      var removeIds = chosen.map(function (u) { return u.id; });

      units = units.filter(function (u) {
        return removeIds.indexOf(u.id) === -1;
      });

      // 캐릭터가 달라도 희귀도만 같으면 합쳐지고, 다음 희귀도의 랜덤 캐릭터가 나온다
      var hero = heroesOn() ? heroes.roll({ tier: tierToMerge + 1 }) : null;
      var mergedUnit = {
        id: nextUnitId++,
        col: destCol,
        row: destRow,
        tier: tierToMerge + 1,
        kind: hero ? hero.id : null,
        cooldown: 0,
        fireFlash: 0.3
      };
      units.push(mergedUnit);

      if (bus) {
        bus.emit('defense:merged', {
          fromTier: tierToMerge,
          toTier: mergedUnit.tier,
          removedIds: removeIds,
          newUnit: describe(mergedUnit)
        });
      }
      emitStateChanged('merge');
      return { ok: true, unit: mergedUnit };
    }

    function moveOrDropUnit(unitId, toCol, toRow) {
      if (bus && !bus.isEnabled('defense')) return { ok: false, reason: 'disabled' };
      if (toCol < 0 || toCol >= cols || toRow < 0 || toRow >= rows) return { ok: false, reason: 'out_of_bounds' };

      var moving = null;
      for (var i = 0; i < units.length; i++) {
        if (units[i].id === unitId) { moving = units[i]; break; }
      }
      if (!moving) return { ok: false, reason: 'not_found' };
      if (moving.col === toCol && moving.row === toRow) return { ok: true, action: 'same' };

      var occupant = findUnitAt(toCol, toRow);
      if (!occupant) {
        moving.col = toCol;
        moving.row = toRow;
        if (bus) bus.emit('defense:moved', { unitId: moving.id });
        emitStateChanged('move');
        return { ok: true, action: 'move' };
      }

      // 같은 등급 유닛 위에 겹쳐 놓았을 때: 3개 이상이면 끌어다 3합성 실행!
      if (occupant.tier === moving.tier && moving.tier < maxTier) {
        var sameTier = units.filter(function (u) { return u.tier === moving.tier; });
        if (sameTier.length >= 3) {
          return mergeThree(moving.tier, [occupant.id, moving.id], { col: toCol, row: toRow });
        }
      }

      // 3개가 안 되거나 다른 등급이면 자리 맞바꾸기 (핵 대피 중 겹쳐도 막히지 않음)
      var oldCol = moving.col;
      var oldRow = moving.row;
      moving.col = toCol;
      moving.row = toRow;
      occupant.col = oldCol;
      occupant.row = oldRow;
      if (bus) bus.emit('defense:moved', { unitId: moving.id });
      emitStateChanged('swap');
      return { ok: true, action: 'swap' };
    }

    function sellUnit(unitId) {
      if (bus && !bus.isEnabled('defense')) return { ok: false };
      var idx = -1;
      for (var i = 0; i < units.length; i++) {
        if (units[i].id === unitId) { idx = i; break; }
      }
      if (idx === -1) return { ok: false };
      var removed = units.splice(idx, 1)[0];
      var refund = sellRefund * removed.tier;
      coins += refund;
      emitCoinsChanged();
      emitStateChanged('sell');
      return { ok: true, refund: refund };
    }

    function tick(dt) {
      if (noticeTimer > 0) {
        noticeTimer = Math.max(0, noticeTimer - dt);
        if (noticeTimer === 0) statusNotice = '';
      }

      if (bus && !bus.isEnabled('defense')) {
        bullets = [];
        return;
      }

      // 총알 애니메이션 업데이트
      for (var b = bullets.length - 1; b >= 0; b--) {
        bullets[b].life -= dt;
        if (bullets[b].life <= 0) bullets.splice(b, 1);
      }

      var h = heroesOn();
      if (h && h.tick) h.tick(dt, units, enemies);

      for (var i = 0; i < units.length; i++) {
        var u = units[i];
        if (u.fireFlash > 0) u.fireFlash = Math.max(0, u.fireFlash - dt);
        if (u.buffSec > 0) u.buffSec -= dt;
        // 남은 시간을 이어 받되 쉬는 동안 쌓아 두지는 않는다(프레임 간격이 달라도 공격 횟수가 같게)
        u.cooldown = Math.max(-dt, u.cooldown - dt);
        if (u.cooldown > 0 || enemies.length === 0) continue;

        var stat = statOf(u);
        var pos = getSlotCenter(u.col, u.row);

        // 사거리 내 가장 앞선(progress 높은) 적 찾기 — aim이 'strong'이면 체력이 가장 많은 적
        var bestEnemy = null;
        var bestScore = -1;
        for (var e = 0; e < enemies.length; e++) {
          var en = enemies[e];
          if (en.hp <= 0) continue;
          var dx = en.x - pos.x;
          var dy = en.y - pos.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          var score = stat.aim === 'strong' ? en.hp : en.progress;
          if (dist <= stat.range && score > bestScore) {
            bestScore = score;
            bestEnemy = en;
          }
        }

        if (bestEnemy) {
          var colorRate = colorPower ? colorPower.getRateBuff(u) : 0;
          u.cooldown += 1 / (stat.fireRate * (1 + (u.buffSec > 0 ? u.buffRate : 0) + colorRate));
          u.fireFlash = 0.12;
          bullets.push({
            x1: pos.x,
            y1: pos.y,
            x2: bestEnemy.x,
            y2: bestEnemy.y,
            color: stat.color,
            life: 0.14
          });
          if (h && u.kind) {
            h.fire({ unit: u, target: bestEnemy, enemies: enemies, stat: stat, hit: hitBy(u) });
          } else {
            hitBy(u)(bestEnemy, stat.dmg);
          }
        }
      }
    }

    // 피해 한 번: 적 사본의 체력도 바로 줄여서 이미 쓰러진 적을 또 쏘지 않게 한다
    function hitBy(u) {
      return function (en, dmg, via) {
        var d = Math.max(via === 'aim' ? 0 : 1, Math.round(dmg * (en.boss ? Math.max(0.1, 1 + mods.get('bossDmg')) : 1)));
        en.hp -= d * (en.guard || 1);
        if (bus) bus.emit('defense:enemyDamaged', { enemyId: en.id, damage: d, unitId: u.id, via: via });
      };
    }

    function reset() {
      units = [];
      enemies = [];
      if (slotPick) slotPick.clear();
      bullets = [];
      nukeZone = null;
      nukeRemaining = 0;
      nextUnitId = 1;
      coins = tuning.startCoins || 60;
      statusNotice = '';
      emitCoinsChanged();
      emitStateChanged('reset');
    }

    function getCoins() {
      return coins;
    }

    function setCoins(val) {
      coins = Math.max(0, Number(val) || 0);
      emitCoinsChanged();
    }

    function restoreUnits(savedList) {
      units = [];
      nextUnitId = 1;
      if (Array.isArray(savedList)) {
        for (var i = 0; i < savedList.length; i++) {
          var s = savedList[i];
          if (!s || typeof s.col !== 'number' || typeof s.row !== 'number') continue;
          units.push({
            id: nextUnitId++,
            col: s.col,
            row: s.row,
            tier: Math.max(1, Math.min(maxTier, Number(s.tier) || 1)),
            kind: s.kind || null,
            cooldown: 0,
            fireFlash: 0
          });
        }
      }
      emitStateChanged('restore');
    }

    // --- Canvas 렌더링 & 포인터 드래그 ---
    function canvasToLogical(clientX, clientY) {
      if (!canvasEl) return { x: 0, y: 0 };
      var rect = canvasEl.getBoundingClientRect();
      return {
        x: ((clientX - rect.left) / rect.width) * 4,
        y: ((clientY - rect.top) / rect.height) * 4
      };
    }

    function logicalToSlot(lx, ly) {
      var best = null;
      var bestDist = 0.52;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var center = getSlotCenter(c, r);
          var d = Math.hypot(lx - center.x, ly - center.y);
          if (d < bestDist) {
            bestDist = d;
            best = { col: c, row: r };
          }
        }
      }
      return best;
    }

    function render() {
      if (!canvasEl || !ctx) return;
      var w = canvasEl.width;
      var h = canvasEl.height;
      var sx = w / 4;
      var sy = h / 4;

      var enabled = !bus || bus.isEnabled('defense');
      if (hasPainters()) updateView(w, h, enabled);

      ctx.clearRect(0, 0, w, h);
      if (!paint('map')) drawBaseMap(w, h, sx, sy);

      if (!enabled) {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.7)';
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('디펜스 조각 꺼짐 (연습 모드)', w / 2, h / 2);
        return;
      }

      if (!paint('slots')) drawBaseSlots(sx, sy);
      if (slotPick) slotPick.drawHighlight(ctx, sx, sy, getSlotCenter);
      if (!paint('enemies')) drawBaseEnemies(sx, sy);
      if (!paint('units')) drawBaseUnits(sx, sy);
      if (!paint('bullets')) drawBaseBullets(sx, sy);
      paint('overlay');
      if (!paint('notice')) drawBaseNotice(w, h);
    }

    function drawBaseMap(w, h, sx, sy) {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);

      // 적 이동 길 그리기
      ctx.save();
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = Math.min(sx, sy) * 0.42;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(PATH_WAYPOINTS[0].x * sx, PATH_WAYPOINTS[0].y * sy);
      for (var p = 1; p < PATH_WAYPOINTS.length; p++) {
        ctx.lineTo(PATH_WAYPOINTS[p].x * sx, PATH_WAYPOINTS[p].y * sy);
      }
      ctx.stroke();

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.stroke();
      ctx.restore();

      // 입구 / 출구 표식
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold ' + Math.round(sy * 0.17) + 'px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('입구▶', PATH_WAYPOINTS[0].x * sx - 4, PATH_WAYPOINTS[0].y * sy - sy * 0.14);
      ctx.fillStyle = '#f87171';
      ctx.fillText('◀출구', PATH_WAYPOINTS[3].x * sx - 4, PATH_WAYPOINTS[3].y * sy + sy * 0.25);
    }

    function drawBaseSlots(sx, sy) {
      // 4x4 유닛 자리
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var center = getSlotCenter(c, r);
          var cx = center.x * sx;
          var cy = center.y * sy;
          var cellSize = Math.min(sx, sy) * 0.56;

          var inNuke = nukeZone &&
            c >= nukeZone.col && c < nukeZone.col + nukeZone.size &&
            r >= nukeZone.row && r < nukeZone.row + nukeZone.size;

          ctx.fillStyle = inNuke ? 'rgba(239, 68, 68, 0.30)' : 'rgba(30, 41, 59, 0.85)';
          ctx.strokeStyle = inNuke ? '#ef4444' : '#475569';
          ctx.lineWidth = inNuke ? 2.5 : 1.2;
          ctx.beginPath();
          ctx.roundRect(cx - cellSize / 2, cy - cellSize / 2, cellSize, cellSize, 6);
          ctx.fill();
          ctx.stroke();
        }
      }
    }

    function drawBaseEnemies(sx, sy) {
      // 적 그리기
      for (var e = 0; e < enemies.length; e++) {
        var en = enemies[e];
        if (en.hp <= 0) continue;
        var ex = en.x * sx;
        var ey = en.y * sy;
        var er = Math.min(sx, sy) * (en.boss ? 0.28 : 0.16);

        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(ex, ey, er, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fecdd3';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // 체력바
        var bw = er * 2.4;
        var bh = 4;
        var ratio = Math.max(0, Math.min(1, en.hp / en.maxHp));
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(ex - bw / 2, ey - er - 7, bw, bh);
        ctx.fillStyle = '#4ade80';
        ctx.fillRect(ex - bw / 2, ey - er - 7, bw * ratio, bh);
      }
    }

    function drawBaseUnits(sx, sy) {
      // 유닛 그리기
      for (var u = 0; u < units.length; u++) {
        var unit = units[u];
        var isDragged = draggingUnit && draggingUnit.id === unit.id;
        var uPos = isDragged && dragPos ? dragPos : getSlotCenter(unit.col, unit.row);
        var ux = uPos.x * sx;
        var uy = uPos.y * sy;
        var stat = statOf(unit);
        var ur = Math.min(sx, sy) * (0.20 + (unit.tier - 1) * 0.03);
        var cBuff = colorPower ? colorPower.getUnitBuff(unit) : null;
        var cInfo = colorPower ? colorPower.getUnitColor(unit) : null;

        if (cBuff) {
          ctx.save();
          ctx.strokeStyle = cBuff.info.glow;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(ux, uy, ur + 4, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        ctx.fillStyle = unit.fireFlash > 0 ? '#ffffff' : stat.color;
        ctx.beginPath();
        if (unit.tier === 1) {
          ctx.arc(ux, uy, ur, 0, Math.PI * 2);
        } else if (unit.tier === 2) {
          ctx.rect(ux - ur, uy - ur, ur * 2, ur * 2);
        } else {
          ctx.moveTo(ux, uy - ur * 1.15);
          ctx.lineTo(ux + ur * 1.15, uy);
          ctx.lineTo(ux, uy + ur * 1.15);
          ctx.lineTo(ux - ur * 1.15, uy);
          ctx.closePath();
        }
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold ' + Math.round(ur * 1.1) + 'px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(unit.kind ? stat.name.charAt(0) : String(unit.tier), ux, uy + 1);

        if (cInfo) {
          var bx = ux + ur * 0.72, by = uy + ur * 0.72, br = Math.max(4.5, ur * 0.34);
          ctx.fillStyle = cInfo.color;
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          if (cInfo.type === 0) ctx.arc(bx, by, br, 0, Math.PI * 2);
          else if (cInfo.type === 1) ctx.rect(bx - br, by - br, br * 2, br * 2);
          else if (cInfo.type === 2) { ctx.moveTo(bx, by - br); ctx.lineTo(bx + br, by + br); ctx.lineTo(bx - br, by + br); ctx.closePath(); }
          else { ctx.moveTo(bx, by - br * 1.1); ctx.lineTo(bx + br * 1.1, by); ctx.lineTo(bx, by + br * 1.1); ctx.lineTo(bx - br * 1.1, by); ctx.closePath(); }
          ctx.fill();
          ctx.stroke();
        }
      }
    }

    function drawBaseBullets(sx, sy) {
      // 총알 그리기
      for (var b = 0; b < bullets.length; b++) {
        var bul = bullets[b];
        ctx.strokeStyle = bul.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(bul.x1 * sx, bul.y1 * sy);
        ctx.lineTo(bul.x2 * sx, bul.y2 * sy);
        ctx.stroke();
      }
    }

    function drawBaseNotice(w, h) {
      // 상태 알림 문구
      if (statusNotice) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillRect(w * 0.12, h * 0.42, w * 0.76, 26);
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(statusNotice, w / 2, h * 0.42 + 13);
      }
    }

    function mount(canvas) {
      canvasEl = canvas;
      ctx = canvasEl.getContext('2d');
      canvasEl.style.touchAction = 'none';

      canvasEl.addEventListener('pointerdown', function (e) {
        if (activePointerId !== null) return;
        if (bus && !bus.isEnabled('defense')) return;
        var pos = canvasToLogical(e.clientX, e.clientY);
        var slot = logicalToSlot(pos.x, pos.y);
        if (!slot) return;
        var unit = findUnitAt(slot.col, slot.row);
        if (!unit) {
          if (slotPick) {
            activePointerId = e.pointerId;
            pendingSlotTap = { col: slot.col, row: slot.row, start: pos };
          }
          return;
        }
        activePointerId = e.pointerId;
        draggingUnit = unit;
        dragPos = pos;
        dragStart = pos;
        if (canvasEl.setPointerCapture) {
          try { canvasEl.setPointerCapture(e.pointerId); } catch (_) {}
        }
      });

      canvasEl.addEventListener('pointermove', function (e) {
        if (activePointerId !== e.pointerId || !draggingUnit) return;
        dragPos = canvasToLogical(e.clientX, e.clientY);
      });

      function finishDrag(e) {
        if (activePointerId !== e.pointerId) return;
        if (pendingSlotTap && !draggingUnit) {
          var tapPos = canvasToLogical(e.clientX, e.clientY);
          var tapSlot = logicalToSlot(tapPos.x, tapPos.y);
          var tap = pendingSlotTap;
          pendingSlotTap = null;
          activePointerId = null;
          if (e.type !== 'pointercancel' && tapSlot && tapSlot.col === tap.col && tapSlot.row === tap.row &&
              Math.hypot(tapPos.x - tap.start.x, tapPos.y - tap.start.y) < 0.35 && !findUnitAt(tap.col, tap.row)) {
            slotPick.toggle(tap.col, tap.row);
          }
          return;
        }
        if (!draggingUnit) return;
        var pos = canvasToLogical(e.clientX, e.clientY);
        var slot = logicalToSlot(pos.x, pos.y);
        var uid = draggingUnit.id;
        draggingUnit = null;
        dragPos = null;
        activePointerId = null;
        if (canvasEl.releasePointerCapture) {
          try { canvasEl.releasePointerCapture(e.pointerId); } catch (_) {}
        }
        if (slot && e.type !== 'pointercancel') {
          var res = moveOrDropUnit(uid, slot.col, slot.row);
          // 같은 자리에서 뗐으면 '누르기' → 능력 설명 보기
          if (res.action === 'same' && Math.hypot(pos.x - dragStart.x, pos.y - dragStart.y) < 0.3) {
            tapUnit(findUnitAt(slot.col, slot.row));
          }
        }
      }

      canvasEl.addEventListener('pointerup', finishDrag);
      canvasEl.addEventListener('pointercancel', finishDrag);
    }

    function tapUnit(u) {
      if (!u || !bus) return;
      var s = statOf(u), def = heroesOn() && u.kind ? heroes.byId(u.kind) : null;
      bus.emit('defense:unitTapped', {
        unit: describe(u), name: s.name, text: def ? def.text : '가장 앞선 적을 쏴요',
        dps: Math.round(s.dmg * s.fireRate), color: s.color
      });
    }

    // 이벤트 구독
    if (bus) {
      bus.on('coin:gain', function (env) { addCoins(env.payload.coins); }, 'defense');

      bus.on('defense:grant', function (env) {
        var got = summonUnit(true, { tier: env.payload.tier || 1 });
        if (!got.ok) addCoins(env.payload.fallbackCoins || 0);
      }, 'defense');

      bus.on('unit:buff', function (env) {
        units.forEach(function (u) {
          if (u.id === env.payload.unitId) { u.buffSec = env.payload.sec; u.buffRate = env.payload.rate; }
        });
      }, 'defense');

      bus.on('puzzle:cleared', function (env) {
        addCoins(env.payload.coinsEarned);
      }, 'defense');

      bus.on('puzzle:autoCoin', function (env) {
        addCoins(env.payload.coinsEarned);
      }, 'defense');

      bus.on('defense:summonRequested', function (env) {
        summonUnit(Boolean(env.payload && env.payload.free));
      }, 'defense');

      bus.on('defense:mergeRequested', function () {
        mergeThree();
      }, 'defense');

      bus.on('wave:enemiesUpdated', function (env) {
        enemies = env.payload.enemies || [];
      }, 'defense');

      bus.on('nuke:warning', function (env) {
        nukeZone = env.payload.zone || null;
        nukeRemaining = env.payload.remainingSec || 0;
      }, 'defense');

      bus.on('nuke:impact', function (env) {
        var affected = env.payload.affectedUnitIds || [];
        if (affected.length > 0) {
          units = units.filter(function (u) {
            return affected.indexOf(u.id) === -1;
          });
          statusNotice = '핵 폭발! 유닛 ' + affected.length + '개 파괴됨!';
          noticeTimer = 2.0;
          emitStateChanged('nuke_destroyed');
        }
        nukeZone = null;
        nukeRemaining = 0;
      }, 'defense');

      bus.on('module:toggled', function (env) {
        if (env.payload.module === 'defense') {
          emitStateChanged('toggled');
        }
      });
    }

    return {
      PATH_WAYPOINTS: PATH_WAYPOINTS,
      getSlotCenter: getSlotCenter,
      summonUnit: summonUnit,
      mergeThree: mergeThree,
      canMergeAny: canMergeAny,
      moveOrDropUnit: moveOrDropUnit,
      sellUnit: sellUnit,
      getUnitsSnapshot: getUnitsSnapshot,
      getCoins: getCoins,
      getSummonCost: getSummonCost,
      getSwapTarget: getSwapTarget,
      tapUnit: tapUnit,
      setCoins: setCoins,
      restoreUnits: restoreUnits,
      tick: tick,
      reset: reset,
      mount: mount,
      setPainter: setPainter,
      render: render
    };
  }

  var api = {
    createDefenseMap: createDefenseMap,
    PATH_WAYPOINTS: PATH_WAYPOINTS,
    getSlotCenter: getSlotCenter
  };

  root.CoordDefenseMap = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
