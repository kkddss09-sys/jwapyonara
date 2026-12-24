(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./rules.json'));
  } else {
    root.LuckDefense = factory(root.LUCK_DEFENSE_RULES || null);
  }
}(typeof self !== 'undefined' ? self : this, function (defaultRules) {
  'use strict';

  function envelope(ok, payload, error, meta) {
    return {
      ok: Boolean(ok),
      payload: payload === undefined ? null : payload,
      error: error || null,
      meta: meta || {}
    };
  }

  function unwrapState(stateOrEnvelope) {
    if (
      stateOrEnvelope &&
      typeof stateOrEnvelope === 'object' &&
      Object.prototype.hasOwnProperty.call(stateOrEnvelope, 'ok') &&
      Object.prototype.hasOwnProperty.call(stateOrEnvelope, 'payload')
    ) {
      return stateOrEnvelope.payload;
    }
    return stateOrEnvelope;
  }

  // ===== 32비트 정수 해시 (타워-대전-1206 방식 참고) =====
  function hash32(seed, tag) {
    var str = String(seed) + ':' + String(tag);
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 16777619) >>> 0;
    }
    h ^= h >>> 16;
    h = Math.imul(h, 0x85ebca6b) >>> 0;
    h ^= h >>> 13;
    return h >>> 0;
  }

  // ===== 시드 고정 난수 (mulberry32) =====
  function mulberry32Step(state) {
    var t = (state + 0x6D2B79F5) | 0;
    var nextState = t >>> 0;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    var value = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    return { state: nextState, value: value };
  }

  function nextEcoRand(state) {
    var r = mulberry32Step(state.ecoRngState >>> 0);
    state.ecoRngState = r.state;
    return r.value;
  }

  function nextCombatRand(state) {
    var r = mulberry32Step(state.combatRngState >>> 0);
    state.combatRngState = r.state;
    return r.value;
  }

  function normalizeSeed(seed, rules) {
    var fallback = (rules && rules.defaultSeed) || 20261217;
    if (typeof seed === 'number' && Number.isInteger(seed) && seed >= 1 && seed <= 99999999) {
      return seed;
    }
    return fallback;
  }

  function clamp(val, min, max) {
    if (val < min) return min;
    if (val > max) return max;
    return val;
  }

  // ===== 단일 및 다중 길 계산 =====
  var pathCache = new WeakMap();
  var layoutCache = new WeakMap();

  function buildPathData(waypoints, tileSize) {
    var segments = [];
    var totalLen = 0;
    for (var i = 0; i < waypoints.length - 1; i++) {
      var x0 = waypoints[i][0] * tileSize + tileSize / 2;
      var y0 = waypoints[i][1] * tileSize + tileSize / 2;
      var x1 = waypoints[i + 1][0] * tileSize + tileSize / 2;
      var y1 = waypoints[i + 1][1] * tileSize + tileSize / 2;
      var dx = x1 - x0;
      var dy = y1 - y0;
      var len = Math.sqrt(dx * dx + dy * dy);
      segments.push({
        x0: x0,
        y0: y0,
        x1: x1,
        y1: y1,
        dx: dx,
        dy: dy,
        len: len,
        startDist: totalLen,
        endDist: totalLen + len
      });
      totalLen += len;
    }
    return { waypoints: waypoints, segments: segments, totalLen: totalLen };
  }

  function getPathInfo(rules) {
    if (pathCache.has(rules)) {
      return pathCache.get(rules);
    }
    var tileSize = rules.grid.tileSize;
    var rawPaths = (Array.isArray(rules.paths) && rules.paths.length > 0)
      ? rules.paths
      : [rules.pathWaypoints];
    var paths = [];
    for (var p = 0; p < rawPaths.length; p++) {
      paths.push(buildPathData(rawPaths[p], tileSize));
    }
    var slotPoints = [];
    for (var s = 0; s < rules.slots.length; s++) {
      slotPoints.push({
        x: rules.slots[s][0] * tileSize + tileSize / 2,
        y: rules.slots[s][1] * tileSize + tileSize / 2
      });
    }
    var info = {
      paths: paths,
      segments: paths[0].segments,
      totalLen: paths[0].totalLen,
      slotPoints: slotPoints
    };
    pathCache.set(rules, info);
    return info;
  }

  function getPointAtProgress(pathInfo, progress, pathIndex) {
    var pObj = (pathInfo.paths && pathInfo.paths[pathIndex || 0]) || pathInfo;
    var segs = pObj.segments;
    if (progress <= 0) {
      return { x: segs[0].x0, y: segs[0].y0 };
    }
    if (progress >= pObj.totalLen) {
      var last = segs[segs.length - 1];
      return { x: last.x1, y: last.y1 };
    }
    for (var i = 0; i < segs.length; i++) {
      var seg = segs[i];
      if (progress <= seg.endDist) {
        var t = seg.len > 0 ? (progress - seg.startDist) / seg.len : 0;
        return {
          x: seg.x0 + seg.dx * t,
          y: seg.y0 + seg.dy * t
        };
      }
    }
    var tail = segs[segs.length - 1];
    return { x: tail.x1, y: tail.y1 };
  }

  function distPointToSeg(px, py, seg) {
    var lenSq = seg.dx * seg.dx + seg.dy * seg.dy;
    if (lenSq <= 0) {
      var ex = px - seg.x0;
      var ey = py - seg.y0;
      return Math.sqrt(ex * ex + ey * ey);
    }
    var t = ((px - seg.x0) * seg.dx + (py - seg.y0) * seg.dy) / lenSq;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    var cx = seg.x0 + seg.dx * t;
    var cy = seg.y0 + seg.dy * t;
    var dx = px - cx;
    var dy = py - cy;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function getLayoutSlots(seed, rules) {
    var pathInfo = getPathInfo(rules);
    if (rules.randomSlots !== true) {
      return {
        slots: rules.slots,
        slotPoints: pathInfo.slotPoints,
        layoutVersion: rules.layoutVersion || 1
      };
    }
    var normSeed = normalizeSeed(seed, rules);
    var layoutVer = Number.isInteger(rules.layoutVersion) ? rules.layoutVersion : 1;
    var cacheKey = String(normSeed) + ':' + String(layoutVer);
    var ruleCache = layoutCache.get(rules);
    if (ruleCache && ruleCache[cacheKey]) {
      return ruleCache[cacheKey];
    }

    var grid = rules.grid;
    var tileSize = grid.tileSize;
    var cfg = rules.layoutConfig || {};
    var slotCount = rules.maxSlots;
    var minDist = typeof cfg.minDistFromPath === 'number' ? cfg.minDistFromPath : 32;
    var maxDist = typeof cfg.maxDistFromPath === 'number' ? cfg.maxDistFromPath : 108;
    var minGap = typeof cfg.minSlotGap === 'number' ? cfg.minSlotGap : 38;
    var minGapSq = minGap * minGap;
    var minCovered = Number.isInteger(cfg.minCoveredPerPath) ? cfg.minCoveredPerPath : 5;
    var baseRange = typeof cfg.baseRange === 'number' ? cfg.baseRange : 105;

    var pathTiles = Object.create(null);
    for (var p = 0; p < pathInfo.paths.length; p++) {
      var wps = pathInfo.paths[p].waypoints;
      for (var w = 0; w < wps.length - 1; w++) {
        var c0 = Math.round(wps[w][0]);
        var r0 = Math.round(wps[w][1]);
        var c1 = Math.round(wps[w + 1][0]);
        var r1 = Math.round(wps[w + 1][1]);
        var steps = Math.max(Math.abs(c1 - c0), Math.abs(r1 - r0), 1);
        for (var st = 0; st <= steps; st++) {
          var cc = Math.round(c0 + ((c1 - c0) * st) / steps);
          var rr = Math.round(r0 + ((r1 - r0) * st) / steps);
          pathTiles[cc + ',' + rr] = true;
        }
      }
    }

    var candidates = [];
    for (var r = 0; r < grid.rows; r++) {
      for (var c = 0; c < grid.cols; c++) {
        if (pathTiles[c + ',' + r]) continue;
        var px = c * tileSize + tileSize / 2;
        var py = r * tileSize + tileSize / 2;
        var pathDists = [];
        var nearest = Infinity;
        for (var pi = 0; pi < pathInfo.paths.length; pi++) {
          var segs = pathInfo.paths[pi].segments;
          var pd = Infinity;
          for (var si = 0; si < segs.length; si++) {
            var d = distPointToSeg(px, py, segs[si]);
            if (d < pd) pd = d;
          }
          pathDists.push(pd);
          if (pd < nearest) nearest = pd;
        }
        if (nearest >= minDist && nearest <= maxDist) {
          candidates.push({ col: c, row: r, x: px, y: py, pathDists: pathDists });
        }
      }
    }

    var rngState = hash32(String(normSeed) + ':' + String(layoutVer), 'layout');
    var chosen = null;
    for (var attempt = 0; attempt < 200; attempt++) {
      var pool = candidates.slice();
      for (var i = pool.length - 1; i > 0; i--) {
        var rStep = mulberry32Step(rngState);
        rngState = rStep.state;
        var j = Math.floor(rStep.value * (i + 1));
        var tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
      }
      var picked = [];
      for (var k = 0; k < pool.length && picked.length < slotCount; k++) {
        var cand = pool[k];
        var okGap = true;
        for (var m = 0; m < picked.length; m++) {
          var dx = cand.x - picked[m].x;
          var dy = cand.y - picked[m].y;
          if (dx * dx + dy * dy < minGapSq) {
            okGap = false;
            break;
          }
        }
        if (okGap) picked.push(cand);
      }
      if (picked.length === slotCount) {
        var okCov = true;
        for (var cp = 0; cp < pathInfo.paths.length; cp++) {
          var cov = 0;
          for (var ps = 0; ps < picked.length; ps++) {
            if (picked[ps].pathDists[cp] <= baseRange) cov += 1;
          }
          if (cov < minCovered) {
            okCov = false;
            break;
          }
        }
        if (okCov) {
          chosen = picked;
          break;
        }
      }
    }

    var finalSlots = [];
    var finalPoints = [];
    if (chosen && chosen.length === slotCount) {
      for (var fs = 0; fs < chosen.length; fs++) {
        finalSlots.push([chosen[fs].col, chosen[fs].row]);
        finalPoints.push({ x: chosen[fs].x, y: chosen[fs].y });
      }
    } else {
      for (var fb = 0; fb < rules.slots.length; fb++) {
        finalSlots.push([rules.slots[fb][0], rules.slots[fb][1]]);
        finalPoints.push({
          x: rules.slots[fb][0] * tileSize + tileSize / 2,
          y: rules.slots[fb][1] * tileSize + tileSize / 2
        });
      }
    }

    var result = { slots: finalSlots, slotPoints: finalPoints, layoutVersion: layoutVer };
    if (!ruleCache) {
      ruleCache = Object.create(null);
      layoutCache.set(rules, ruleCache);
    }
    var keys = Object.keys(ruleCache);
    if (keys.length >= 256) {
      ruleCache = Object.create(null);
      layoutCache.set(rules, ruleCache);
    }
    ruleCache[cacheKey] = result;
    return result;
  }

  function getSlotPoints(state, rules) {
    if (rules.randomSlots === true) {
      return getLayoutSlots(state.seed, rules).slotPoints;
    }
    return getPathInfo(rules).slotPoints;
  }

  function buildUnitMap(rules) {
    var map = Object.create(null);
    for (var i = 0; i < rules.unitTypes.length; i++) {
      map[rules.unitTypes[i].id] = rules.unitTypes[i];
    }
    return map;
  }

  function buildAbilityMap(rules) {
    var map = Object.create(null);
    if (!rules.abilities) return map;
    for (var i = 0; i < rules.abilities.length; i++) {
      map[rules.abilities[i].id] = rules.abilities[i];
    }
    return map;
  }

  // 전설 천장 능력으로 줄일 수 있는 바닥(능력 설명 '최소 5회'와 setup.js 의 최소값과 같다). 예전에는 1까지 내려가 매 뽑기가 전설이 되는 오류가 있었다.
  var PITY_FLOOR = 5;
  function effectivePityLimitOf(rules, mods) {
    return Math.max(Math.min(PITY_FLOOR, rules.pityLimit), rules.pityLimit - mods.pityReduce);
  }

  function getAbilityModifiers(state, rules) {
    var mods = {
      damageMult: 1,
      intervalMult: 1,
      rangeMult: 1,
      coinGainMult: 1,
      pityReduce: 0,
      upgradeSuccessAdd: 0,
      bossDamageMult: 1
    };
    if (!state.abilities || !rules.abilities) return mods;
    var abilityMap = buildAbilityMap(rules);
    var dmgAdd = 0;
    var intAdd = 0;
    var rngAdd = 0;
    var coinAdd = 0;
    var bossAdd = 0;
    for (var i = 0; i < state.abilities.length; i++) {
      var def = abilityMap[state.abilities[i]];
      if (!def) continue;
      if (def.effect === 'damageMult') dmgAdd += def.value;
      else if (def.effect === 'intervalMult') intAdd += def.value;
      else if (def.effect === 'rangeMult') rngAdd += def.value;
      else if (def.effect === 'coinGainMult') coinAdd += def.value;
      else if (def.effect === 'pityReduce') mods.pityReduce += def.value;
      else if (def.effect === 'upgradeSuccessAdd') mods.upgradeSuccessAdd += def.value;
      else if (def.effect === 'bossDamageMult') bossAdd += def.value;
    }
    var caps = rules.abilityCaps;
    if (caps && typeof caps === 'object') {
      if (typeof caps.damageMult === 'number') dmgAdd = Math.min(caps.damageMult, dmgAdd);
      if (typeof caps.intervalMult === 'number') intAdd = Math.max(caps.intervalMult, intAdd);
      if (typeof caps.rangeMult === 'number') rngAdd = Math.min(caps.rangeMult, rngAdd);
      if (typeof caps.coinGainMult === 'number') coinAdd = Math.min(caps.coinGainMult, coinAdd);
      if (typeof caps.upgradeSuccessAdd === 'number') mods.upgradeSuccessAdd = Math.min(caps.upgradeSuccessAdd, mods.upgradeSuccessAdd);
      if (typeof caps.bossDamageMult === 'number') bossAdd = Math.min(caps.bossDamageMult, bossAdd);
    }
    mods.damageMult = Math.max(0.1, 1 + dmgAdd);
    mods.intervalMult = Math.max(0.5, 1 + intAdd);
    mods.rangeMult = Math.max(0.5, 1 + rngAdd);
    mods.coinGainMult = Math.max(1, 1 + coinAdd);
    mods.bossDamageMult = Math.max(1, 1 + bossAdd);
    return mods;
  }

  function getShopModifiers(state, customRules) {
    var rules = resolveRules(customRules);
    if (!rules || !rules.coinShop || typeof rules.coinShop !== 'object') {
      return { damageMult: 1, intervalMult: 1 };
    }
    var cs = rules.coinShop;
    var levels = (state && state.shopLevels && typeof state.shopLevels === 'object') ? state.shopLevels : null;
    var dmgLvl = (levels && Number.isInteger(levels.dmg) && levels.dmg > 0) ? levels.dmg : 0;
    var spdLvl = (levels && Number.isInteger(levels.speed) && levels.speed > 0) ? levels.speed : 0;
    var dmgCap = (typeof cs.dmgCap === 'number' && Number.isFinite(cs.dmgCap)) ? cs.dmgCap : cs.maxDmgBonusMult;
    var spdCap = (typeof cs.speedCap === 'number' && Number.isFinite(cs.speedCap)) ? cs.speedCap : cs.minIntervalMult;
    var damageMult = Math.min(dmgCap, 1 + cs.dmgPerLevel * dmgLvl);
    var intervalMult = Math.max(spdCap, Math.pow(1 - cs.speedPerLevel, spdLvl));
    return { damageMult: damageMult, intervalMult: intervalMult };
  }

  function getShopMaxLevel(coinShop, key) {
    if (!coinShop || typeof coinShop !== 'object') return 0;
    if (key === 'dmg') {
      var dmgCap = (typeof coinShop.dmgCap === 'number' && Number.isFinite(coinShop.dmgCap)) ? coinShop.dmgCap : coinShop.maxDmgBonusMult;
      if (!(dmgCap > 1) || !(coinShop.dmgPerLevel > 0)) return 0;
      return Math.max(0, Math.ceil((dmgCap - 1 - 1e-9) / coinShop.dmgPerLevel));
    }
    if (key === 'speed') {
      var spdCap = (typeof coinShop.speedCap === 'number' && Number.isFinite(coinShop.speedCap)) ? coinShop.speedCap : coinShop.minIntervalMult;
      if (!(spdCap > 0 && spdCap < 1) || !(coinShop.speedPerLevel > 0 && coinShop.speedPerLevel < 1)) return 0;
      return Math.max(0, Math.ceil((Math.log(spdCap + 1e-9) / Math.log(1 - coinShop.speedPerLevel)) - 1e-9));
    }
    return 0;
  }

  function shopCostOf(state, customRules, key) {
    var rules = resolveRules(customRules);
    if (!rules || !rules.coinShop || typeof rules.coinShop !== 'object') return 0;
    if (key !== 'dmg' && key !== 'speed') return 0;
    var level = (state && state.shopLevels && Number.isInteger(state.shopLevels[key]) && state.shopLevels[key] >= 0) ? state.shopLevels[key] : 0;
    var raw = rules.coinShop.baseCost * Math.pow(rules.coinShop.costMult, level);
    if (!Number.isFinite(raw)) return Number.MAX_SAFE_INTEGER;
    var cost = Math.round(raw);
    if (!Number.isFinite(cost) || !Number.isSafeInteger(cost)) return Number.MAX_SAFE_INTEGER;
    return cost;
  }

  function getUnitStats(unit, rules, unitMap, mods, shopMods) {
    var def = unitMap[unit.typeId];
    var rDef = rules.rarities[unit.rarity];
    var enhanceMult = 1 + (unit.enhance || 0) * rules.upgrade.damagePerLevel;
    var dmgMult = (mods ? mods.damageMult : 1) * (shopMods ? shopMods.damageMult : 1);
    var rngMult = mods ? mods.rangeMult : 1;
    var intMult = (mods ? mods.intervalMult : 1) * (shopMods ? shopMods.intervalMult : 1);
    var rawDamage = def.damage * rDef.damageMult * enhanceMult * dmgMult;
    var damage = Number.isFinite(rawDamage) ? Math.max(1, Math.round(rawDamage)) : Number.MAX_SAFE_INTEGER;
    if (!Number.isSafeInteger(damage)) {
      damage = Math.min(Number.MAX_SAFE_INTEGER, Math.max(1, damage));
    }
    var range = Math.round(def.range * rDef.rangeMult * rngMult);
    var attackInterval = Math.max(4, Math.round(def.attackInterval * rDef.intervalMult * intMult));
    return { damage: damage, range: range, attackInterval: attackInterval };
  }

  function getTuning(rules, key, fallback) {
    if (rules && rules.tuning && typeof rules.tuning === 'object' && Object.prototype.hasOwnProperty.call(rules.tuning, key)) {
      var val = rules.tuning[key];
      if (typeof val === 'number' && Number.isFinite(val)) return val;
    }
    return fallback;
  }

  function buildGroupsForWave(waveNum) {
    if (waveNum % 10 === 0) {
      return [
        { type: 'tank', count: 8 },
        { type: 'boss', count: 1 }
      ];
    }
    if (waveNum % 10 === 5) {
      return [
        { type: 'normal', count: 15 },
        { type: 'fast', count: 10 },
        { type: 'tank', count: 5 },
        { type: 'midboss', count: 1 }
      ];
    }
    return [
      { type: 'normal', count: 12 },
      { type: 'fast', count: 14 },
      { type: 'tank', count: 8 }
    ];
  }

  function waveDef(rules, waveNum) {
    if (!rules || !Array.isArray(rules.waves) || !Number.isInteger(waveNum) || waveNum < 1) {
      return null;
    }
    if (waveNum <= rules.waves.length) {
      return rules.waves[waveNum - 1] || null;
    }
    if (rules.infinite === true && rules.waves.length > 0) {
      var baseWave = rules.waves[rules.waves.length - 1];
      var delta = waveNum - rules.waves.length;
      var hpRate = getTuning(rules, 'hpRatePost500', 1.014);
      var speedCap = getTuning(rules, 'speedCap', 1.60);
      var coinMultPost500 = getTuning(rules, 'coinMultPost500', 0.5);
      var rawHpMult = baseWave.hpMult * Math.pow(hpRate, delta);
      var clampedHp = Number.isFinite(rawHpMult) ? Math.min(1e100, rawHpMult) : 1e100;
      var hpMult = clampedHp < 1e15 ? Number(clampedHp.toFixed(3)) : clampedHp;
      if (!Number.isFinite(hpMult)) hpMult = 1e100;
      var speedMult = speedCap;
      var baseReward = typeof baseWave.rewardMult === 'number' && Number.isFinite(baseWave.rewardMult) ? baseWave.rewardMult : 5.3;
      var rewardMult = Number((baseReward * coinMultPost500).toFixed(4));
      return {
        wave: waveNum,
        hpMult: hpMult,
        speedMult: speedMult,
        rewardMult: rewardMult,
        groups: buildGroupsForWave(waveNum)
      };
    }
    return null;
  }

  function isAbilityWave(rules, wave) {
    if (!rules || !Number.isInteger(wave) || wave < 1) return false;
    if (wave <= rules.totalWaves) {
      return Array.isArray(rules.abilityWaves) && rules.abilityWaves.indexOf(wave) >= 0;
    }
    if (rules.infinite === true) {
      return wave % 5 === 0;
    }
    return false;
  }

  function isBossWave(rules, wave) {
    if (!rules || !Number.isInteger(wave) || wave < 1) return false;
    if (rules.infinite === true) {
      return wave >= 10 && wave % 10 === 0;
    }
    return !!(rules.bossReward && Array.isArray(rules.bossReward.waves) && rules.bossReward.waves.indexOf(wave) >= 0);
  }

  function isMidBossWave(rules, wave) {
    if (!rules || !Number.isInteger(wave) || wave < 1) return false;
    if (rules.infinite === true) {
      return wave >= 5 && wave % 10 === 5;
    }
    return !!(rules.midBossReward && Array.isArray(rules.midBossReward.waves) && rules.midBossReward.waves.indexOf(wave) >= 0);
  }

  function buildWaveQueue(waveNum, rules) {
    var def = waveDef(rules, waveNum);
    if (!def) return [];
    var pathCount = (Array.isArray(rules.paths) && rules.paths.length > 0) ? rules.paths.length : 1;
    var queue = [];
    var spawnIdx = 0;
    for (var g = 0; g < def.groups.length; g++) {
      var grp = def.groups[g];
      var eDef = rules.enemyTypes[grp.type];
      for (var c = 0; c < grp.count; c++) {
        var item = {
          type: grp.type,
          hp: Math.max(1, Math.round(eDef.hp * def.hpMult)),
          maxHp: Math.max(1, Math.round(eDef.hp * def.hpMult)),
          speed: Number((eDef.speed * def.speedMult).toFixed(4)),
          coins: Math.max(1, Math.round(eDef.coins * def.rewardMult)),
          baseDamage: eDef.baseDamage,
          score: eDef.score
        };
        if (pathCount > 1) {
          item.pathIndex = (grp.type === 'boss' || grp.type === 'midboss')
            ? ((waveNum - 1) % pathCount)
            : (spawnIdx % pathCount);
        }
        spawnIdx += 1;
        queue.push(item);
      }
    }
    return queue;
  }

  function addLuck(state, delta, rules) {
    state.luck = clamp(state.luck + delta, rules.luck.min, rules.luck.max);
  }

  function segmentCoverLength(seg, px, py, range) {
    var ox = seg.x0 - px;
    var oy = seg.y0 - py;
    var a = seg.dx * seg.dx + seg.dy * seg.dy;
    var c = ox * ox + oy * oy - range * range;
    if (a <= 0) return c <= 0 ? (seg.len || 0) : 0;
    var b = 2 * (ox * seg.dx + oy * seg.dy);
    var disc = b * b - 4 * a * c;
    if (disc <= 0) return 0;
    var sqrtD = Math.sqrt(disc);
    var t1 = Math.max(0, (-b - sqrtD) / (2 * a));
    var t2 = Math.min(1, (-b + sqrtD) / (2 * a));
    return t2 > t1 ? (t2 - t1) * (seg.len || Math.sqrt(a)) : 0;
  }

  function getBranchSlotCover(state, rules) {
    var pathInfo = getPathInfo(rules);
    var slotPoints = getSlotPoints(state, rules);
    var cfg = rules.layoutConfig || {};
    var baseRange = typeof cfg.baseRange === 'number' ? cfg.baseRange : 105;
    var covers = [];
    for (var s = 0; s < rules.maxSlots; s++) {
      var pt = slotPoints[s];
      var c0 = 0;
      var c1 = 0;
      if (pt) {
        var segs0 = pathInfo.paths[0].segments;
        for (var i = 0; i < segs0.length; i++) c0 += segmentCoverLength(segs0[i], pt.x, pt.y, baseRange);
        var segs1 = pathInfo.paths[1].segments;
        for (var j = 0; j < segs1.length; j++) c1 += segmentCoverLength(segs1[j], pt.x, pt.y, baseRange);
      }
      covers.push([c0, c1, c1 > c0 ? 1 : 0]);
    }
    return covers;
  }

  function findFreeSlotIndex(state, rules) {
    var used = Object.create(null);
    for (var i = 0; i < state.units.length; i++) {
      used[state.units[i].slotIndex] = true;
    }
    var pathInfo = getPathInfo(rules);
    if (rules.randomSlots === true && pathInfo.paths && pathInfo.paths.length >= 2) {
      var covers = getBranchSlotCover(state, rules);
      var pathCounts = [0, 0];
      for (var u = 0; u < state.units.length; u++) {
        var si = state.units[u].slotIndex;
        if (covers[si]) pathCounts[covers[si][2]] += 1;
      }
      var targetPath = pathCounts[0] <= pathCounts[1] ? 0 : 1;
      var bestSlot = -1;
      var bestCover = -1;
      for (var s = 0; s < rules.maxSlots; s++) {
        if (used[s]) continue;
        var cov = covers[s][targetPath];
        if (cov > bestCover + 1e-6) {
          bestCover = cov;
          bestSlot = s;
        }
      }
      if (bestSlot >= 0) return bestSlot;
    }
    for (var s = 0; s < rules.maxSlots; s++) {
      if (!used[s]) return s;
    }
    return -1;
  }

  function resolveRules(customRules) {
    return customRules || defaultRules;
  }

  function getTraitsRegistry() {
    if (typeof LuckTraits !== 'undefined' && LuckTraits) return LuckTraits;
    if (typeof globalThis !== 'undefined' && globalThis.LuckTraits) return globalThis.LuckTraits;
    return null;
  }

  function assertTraitsLoaded(rules) {
    if (!rules || !rules.traits || typeof rules.traits !== 'object') return null;
    var reg = getTraitsRegistry();
    if (!reg || typeof reg.createContext !== 'function' || typeof reg.assertLoaded !== 'function') {
      throw new Error('TRAITS_NOT_LOADED: rules.traits가 있으나 traits/core.js가 로드되지 않았습니다.');
    }
    reg.assertLoaded(rules.traits);
    return reg;
  }

  function createTraitContext(state, rules) {
    var reg = assertTraitsLoaded(rules);
    if (!reg) return null;
    return reg.createContext(state, rules);
  }

  function validateRules(rules) {
    if (!rules || typeof rules !== 'object' || Array.isArray(rules)) return false;
    if (!Number.isInteger(rules.drawCost) || rules.drawCost <= 0) return false;
    if (!Number.isInteger(rules.pityLimit) || rules.pityLimit < 1) return false;
    if (!Number.isInteger(rules.mythicPityLimit) || rules.mythicPityLimit < 1) return false;
    if (!rules.sell || typeof rules.sell !== 'object' || Array.isArray(rules.sell)) return false;
    if (typeof rules.sell.enabled !== 'boolean') return false;
    if (!Number.isInteger(rules.sell.refund) || rules.sell.refund < 0 || rules.sell.refund >= rules.drawCost) return false;
    if (!Number.isInteger(rules.sell.perWaveLimit) || rules.sell.perWaveLimit < 0) return false;
    if (!rules.exchange || typeof rules.exchange !== 'object' || Array.isArray(rules.exchange)) return false;
    if (!Number.isInteger(rules.exchange.cost) || rules.exchange.cost < 0) return false;
    if (!rules.bossReward || typeof rules.bossReward !== 'object' || Array.isArray(rules.bossReward)) return false;
    if (!Array.isArray(rules.bossReward.waves)) return false;
    if (!Number.isInteger(rules.bossReward.bonusCoins) || rules.bossReward.bonusCoins < 0) return false;
    if (!Number.isInteger(rules.bossReward.freeDraws) || rules.bossReward.freeDraws < 0) return false;
    if (rules.midBossReward !== undefined) {
      var mb = rules.midBossReward;
      if (!mb || typeof mb !== 'object' || Array.isArray(mb) || !Array.isArray(mb.waves)) return false;
      if (!Number.isInteger(mb.bonusCoins) || mb.bonusCoins < 0) return false;
    }
    if (!Array.isArray(rules.abilityWaves) || !Array.isArray(rules.abilities) || rules.abilities.length < 3) return false;
    if (rules.costScaling !== undefined) {
      var cs = rules.costScaling;
      if (!cs || typeof cs !== 'object' || Array.isArray(cs)) return false;
      if (!Number.isInteger(cs.everyWaves) || cs.everyWaves < 1) return false;
      if (typeof cs.pctPerStep !== 'number' || !Number.isFinite(cs.pctPerStep) || cs.pctPerStep < 0) return false;
      if (typeof cs.maxMult !== 'number' || !Number.isFinite(cs.maxMult) || cs.maxMult < 1) return false;
      if (!Array.isArray(cs.targets)) return false;
    }
    if (rules.infinite !== undefined && typeof rules.infinite !== 'boolean') return false;
    if (rules.tuning !== undefined) {
      if (!rules.tuning || typeof rules.tuning !== 'object' || Array.isArray(rules.tuning)) return false;
    }
    if (rules.paths !== undefined) {
      if (!Array.isArray(rules.paths) || rules.paths.length < 1) return false;
      for (var rp = 0; rp < rules.paths.length; rp++) {
        if (!Array.isArray(rules.paths[rp]) || rules.paths[rp].length < 2) return false;
      }
    }
    if (rules.randomSlots === true) {
      if (!Number.isInteger(rules.layoutVersion) || rules.layoutVersion < 1) return false;
      if (!rules.grid || !Number.isInteger(rules.grid.cols) || !Number.isInteger(rules.grid.rows)) return false;
      if (!Array.isArray(rules.slots) || rules.slots.length !== rules.maxSlots) return false;
    }
    return true;
  }

  function costOf(state, customRules, kind) {
    var rules = resolveRules(customRules);
    if (!rules) return 0;
    var baseCost = 0;
    if (kind === 'draw') baseCost = rules.drawCost;
    else if (kind === 'upgrade') baseCost = rules.upgrade && rules.upgrade.cost;
    else if (kind === 'exchange') baseCost = rules.exchange && rules.exchange.cost;
    else return 0;
    if (!Number.isFinite(baseCost)) return 0;
    var cs = rules.costScaling;
    if (cs && Array.isArray(cs.targets) && cs.targets.indexOf(kind) !== -1) {
      var everyWaves = rules.infinite === true ? getTuning(rules, 'costEveryWaves', cs.everyWaves) : cs.everyWaves;
      var pctPerStep = rules.infinite === true ? getTuning(rules, 'costPctPerStep', cs.pctPerStep) : cs.pctPerStep;
      var maxMult = rules.infinite === true ? getTuning(rules, 'costMaxMult', cs.maxMult) : cs.maxMult;
      if (everyWaves > 0) {
        var wave = state && Number.isFinite(state.wave) ? state.wave : 1;
        var mult = Math.min(maxMult, 1 + pctPerStep * Math.floor(wave / everyWaves));
        return Math.round(baseCost * mult);
      }
    }
    return baseCost;
  }

  // 한 판에 쓰는 유닛 종류 고르기: rules.typesPerRun(예: 6)종을 시드로 고정해 뽑는다.
  // 경제·전투 난수열을 소비하지 않도록 hash32(seed,'types') 별도 줄기를 쓴다.
  function pickActiveTypes(seed, rules) {
    var all = rules.unitTypes;
    var n = rules.typesPerRun;
    if (!Number.isInteger(n) || n < 1 || n >= all.length) return null;
    var idx = [];
    for (var i = 0; i < all.length; i++) idx.push(i);
    var st = hash32(seed, 'types');
    for (var k = idx.length - 1; k > 0; k--) {
      var r = mulberry32Step(st);
      st = r.state;
      var j = Math.floor(r.value * (k + 1));
      if (j > k) j = k;
      var tmp = idx[k]; idx[k] = idx[j]; idx[j] = tmp;
    }
    var chosen = idx.slice(0, n).sort(function (a, b) { return a - b; });
    var ids = [];
    for (var c = 0; c < chosen.length; c++) ids.push(all[chosen[c]].id);
    return ids;
  }

  // 이번 판에 나올 수 있는 종류 목록(옛 저장 판은 activeTypes가 없어 전체 12종)
  function getActiveUnitTypes(state, rules) {
    var ids = state && state.activeTypes;
    if (!Array.isArray(ids) || ids.length === 0) return rules.unitTypes;
    var out = [];
    for (var i = 0; i < rules.unitTypes.length; i++) {
      if (ids.indexOf(rules.unitTypes[i].id) >= 0) out.push(rules.unitTypes[i]);
    }
    return out.length ? out : rules.unitTypes;
  }

  function createGame(options) {
    var opts = options || {};
    var rules = resolveRules(opts.rules);
    if (!rules) {
      return envelope(false, null, 'RULES_NOT_LOADED', {});
    }
    if (!validateRules(rules)) {
      return envelope(false, null, 'INVALID_RULES', {});
    }
    assertTraitsLoaded(rules);
    if (opts.rulesVersion !== undefined && opts.rulesVersion !== rules.rulesVersion) {
      return envelope(false, null, 'RULES_VERSION_MISMATCH', {
        expected: rules.rulesVersion,
        got: opts.rulesVersion
      });
    }
    var seed = normalizeSeed(opts.seed, rules);
    var state = {
      seed: seed,
      rulesVersion: rules.rulesVersion,
      ecoRngState: hash32(seed, 'eco'),
      combatRngState: hash32(seed, 'combat'),
      activeTypes: pickActiveTypes(seed, rules),
      tick: 0,
      wave: 1,
      hp: rules.startHp,
      maxHp: rules.maxHp,
      coins: rules.startCoins,
      luck: rules.luck.initial,
      pityCount: 0,
      mythicPityCount: 0,
      freeDraws: 0,
      bossRewardsGiven: 0,
      freeDrawsUsed: 0,
      bossRewardedWaves: [],
      abilities: [],
      pendingAbility: null,
      waveSells: 0,
      units: [],
      enemies: [],
      spawnQueue: buildWaveQueue(1, rules),
      spawnCooldown: 0,
      waveWaitTicks: 0,
      ended: false,
      victory: false,
      finalBossKilled: false,
      killScore: 0,
      kills: 0,
      nextUnitId: 1,
      nextEnemyId: 1,
      stats: {
        draws: 0,
        drawCommon: 0,
        drawRare: 0,
        drawLegend: 0,
        drawMythic: 0,
        pityTriggers: 0,
        mythicPityTriggers: 0,
        freeDrawsUsed: 0,
        merges: 0,
        exchanges: 0,
        upgrades: 0,
        allins: 0,
        sells: 0
      }
    };
    if (rules.coinShop && typeof rules.coinShop === 'object') {
      state.shopLevels = { dmg: 0, speed: 0 };
      state.stats.shopBuys = 0;
    }
    if (rules.randomSlots === true) {
      state.layoutVersion = rules.layoutVersion;
      var genSlots = getLayoutSlots(seed, rules);
      if (!genSlots || !Array.isArray(genSlots.slots) || genSlots.slots.length !== rules.maxSlots) {
        return envelope(false, null, 'LAYOUT_SLOT_COUNT_MISMATCH', {
          expected: rules.maxSlots,
          got: genSlots && genSlots.slots ? genSlots.slots.length : 0
        });
      }
    }
    return envelope(true, state, null, { seed: seed, rulesVersion: rules.rulesVersion });
  }

  function handleDraw(state, action, rules) {
    var count = action.count === undefined ? 1 : action.count;
    if (!Number.isInteger(count) || count < 1) {
      return envelope(false, state, 'INVALID_DRAW_COUNT', { count: count });
    }
    var useFree = false;
    if (action.free === true) {
      if (count !== 1) {
        return envelope(false, state, 'INVALID_DRAW_COUNT', { count: count });
      }
      if ((state.freeDraws || 0) <= 0) {
        return envelope(false, state, 'NO_FREE_DRAWS', { freeDraws: state.freeDraws || 0 });
      }
      useFree = true;
    } else if (action.free !== false && count === 1 && (state.freeDraws || 0) > 0) {
      useFree = true;
    }

    // 칸 지정 뽑기: count 1일 때만 slotIndex를 줄 수 있고, 비어 있는 칸이어야 한다(난수 안 씀).
    var wantSlot = -1;
    if (action.slotIndex !== undefined && action.slotIndex !== null) {
      var ws = action.slotIndex;
      if (count !== 1 || !Number.isInteger(ws) || ws < 0 || ws >= rules.maxSlots) {
        return envelope(false, state, 'INVALID_SLOT', { slotIndex: ws });
      }
      for (var q = 0; q < state.units.length; q++) {
        if (state.units[q].slotIndex === ws) return envelope(false, state, 'SLOT_OCCUPIED', { slotIndex: ws });
      }
      wantSlot = ws;
    }

    var totalCost = useFree ? 0 : costOf(state, rules, 'draw') * count;
    if (state.coins < totalCost) {
      return envelope(false, state, 'INSUFFICIENT_COINS', { required: totalCost, coins: state.coins });
    }
    if (state.units.length + count > rules.maxSlots) {
      return envelope(false, state, 'NO_FREE_SLOT', { free: rules.maxSlots - state.units.length, count: count });
    }

    state.coins -= totalCost;
    if (useFree) {
      state.freeDraws -= 1;
      state.freeDrawsUsed = (state.freeDrawsUsed || 0) + 1;
      if (!state.stats) state.stats = {};
      state.stats.freeDrawsUsed = (state.stats.freeDrawsUsed || 0) + 1;
    }

    var mods = getAbilityModifiers(state, rules);
    var effectivePityLimit = effectivePityLimitOf(rules, mods);
    var mythicPityLimit = rules.mythicPityLimit;
    var drawnUnits = [];
    for (var i = 0; i < count; i++) {
      var slotIdx = wantSlot >= 0 ? wantSlot : findFreeSlotIndex(state, rules);
      var rarity;
      if ((state.mythicPityCount || 0) >= mythicPityLimit - 1) {
        rarity = 'mythic';
        state.mythicPityCount = 0;
        state.pityCount = 0;
        state.stats.mythicPityTriggers = (state.stats.mythicPityTriggers || 0) + 1;
        addLuck(state, rules.luck.events.pityTriggered, rules);
      } else if (state.pityCount >= effectivePityLimit - 1) {
        rarity = 'legend';
        state.pityCount = 0;
        state.mythicPityCount = (state.mythicPityCount || 0) + 1;
        state.stats.pityTriggers += 1;
        addLuck(state, rules.luck.events.pityTriggered, rules);
      } else {
        var mythicRate = clamp(
          (rules.drawRates.mythic || 0) + state.luck * (rules.luck.drawMythicPerLuck || 0),
          0.0005,
          0.05
        );
        var legendRate = clamp(
          rules.drawRates.legend + state.luck * rules.luck.drawLegendPerLuck,
          0.005,
          0.5
        );
        var rareRate = clamp(
          rules.drawRates.rare + state.luck * rules.luck.drawRarePerLuck,
          0.05,
          0.95 - legendRate - mythicRate
        );
        var rRarity = nextEcoRand(state);
        if (rRarity < mythicRate) {
          rarity = 'mythic';
          state.mythicPityCount = 0;
          state.pityCount = 0;
          addLuck(state, rules.luck.events.drawMythic !== undefined ? rules.luck.events.drawMythic : rules.luck.events.drawLegend, rules);
        } else if (rRarity < mythicRate + legendRate) {
          rarity = 'legend';
          state.pityCount = 0;
          state.mythicPityCount = (state.mythicPityCount || 0) + 1;
          addLuck(state, rules.luck.events.drawLegend, rules);
        } else if (rRarity < mythicRate + legendRate + rareRate) {
          rarity = 'rare';
          state.pityCount += 1;
          state.mythicPityCount = (state.mythicPityCount || 0) + 1;
        } else {
          rarity = useFree ? 'rare' : 'common';
          state.pityCount += 1;
          state.mythicPityCount = (state.mythicPityCount || 0) + 1;
        }
      }

      var rType = nextEcoRand(state);
      var drawPool = getActiveUnitTypes(state, rules);
      var typeIdx = Math.floor(rType * drawPool.length);
      if (typeIdx >= drawPool.length) typeIdx = drawPool.length - 1;
      var typeId = drawPool[typeIdx].id;

      var unit = {
        id: state.nextUnitId++,
        typeId: typeId,
        rarity: rarity,
        enhance: 0,
        slotIndex: slotIdx,
        cooldown: 0
      };
      state.units.push(unit);
      drawnUnits.push(unit);
      state.stats.draws += 1;
      if (rarity === 'common') state.stats.drawCommon += 1;
      else if (rarity === 'rare') state.stats.drawRare += 1;
      else if (rarity === 'legend') state.stats.drawLegend += 1;
      else if (rarity === 'mythic') state.stats.drawMythic = (state.stats.drawMythic || 0) + 1;
    }

    return envelope(true, state, null, {
      drawn: drawnUnits,
      pityCount: state.pityCount,
      mythicPityCount: state.mythicPityCount,
      freeUsed: useFree
    });
  }

  function handleMerge(state, action, rules) {
    var ids = action.unitIds;
    if (!Array.isArray(ids) || ids.length !== rules.mergeCount) {
      return envelope(false, state, 'INVALID_MERGE_COUNT', {});
    }
    var seen = Object.create(null);
    var targets = [];
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i];
      if (seen[id]) {
        return envelope(false, state, 'DUPLICATE_UNIT_ID', { unitId: id });
      }
      seen[id] = true;
      var found = null;
      for (var u = 0; u < state.units.length; u++) {
        if (state.units[u].id === id) {
          found = state.units[u];
          break;
        }
      }
      if (!found) {
        return envelope(false, state, 'UNIT_NOT_FOUND', { unitId: id });
      }
      targets.push(found);
    }

    var baseType = targets[0].typeId;
    var baseRarity = targets[0].rarity;
    for (var k = 1; k < targets.length; k++) {
      if (targets[k].typeId !== baseType) {
        return envelope(false, state, 'DIFFERENT_UNIT_TYPE', {});
      }
      if (targets[k].rarity !== baseRarity) {
        return envelope(false, state, 'DIFFERENT_UNIT_RARITY', {});
      }
    }

    var orderIdx = rules.mergeOrder.indexOf(baseRarity);
    if (orderIdx < 0 || orderIdx >= rules.mergeOrder.length - 1) {
      return envelope(false, state, 'MAX_RARITY_CANNOT_MERGE', { rarity: baseRarity });
    }

    var nextRarity = rules.mergeOrder[orderIdx + 1];
    var targetSlot = targets[0].slotIndex;
    var remaining = [];
    for (var j = 0; j < state.units.length; j++) {
      if (!seen[state.units[j].id]) {
        remaining.push(state.units[j]);
      }
    }
    var mergedUnit = {
      id: state.nextUnitId++,
      typeId: baseType,
      rarity: nextRarity,
      enhance: 0,
      slotIndex: targetSlot,
      cooldown: 0
    };
    remaining.push(mergedUnit);
    state.units = remaining;
    state.stats.merges += 1;

    return envelope(true, state, null, { merged: mergedUnit });
  }

  function handleUpgrade(state, action, rules) {
    var unitId = action.unitId;
    var unit = null;
    for (var i = 0; i < state.units.length; i++) {
      if (state.units[i].id === unitId) {
        unit = state.units[i];
        break;
      }
    }
    if (!unit) {
      return envelope(false, state, 'UNIT_NOT_FOUND', { unitId: unitId });
    }
    if (unit.enhance >= rules.upgrade.maxLevel) {
      return envelope(false, state, 'MAX_ENHANCE_REACHED', { enhance: unit.enhance });
    }
    var cost = costOf(state, rules, 'upgrade');
    if (state.coins < cost) {
      return envelope(false, state, 'INSUFFICIENT_COINS', { required: cost, coins: state.coins });
    }

    state.coins -= cost;
    state.stats.upgrades += 1;

    var mods = getAbilityModifiers(state, rules);
    var successRate = clamp(
      rules.upgrade.successRate + state.luck * rules.luck.upgradeSuccessPerLuck + mods.upgradeSuccessAdd,
      0.10,
      0.90
    );
    var baseKeep = rules.upgrade.keepRate;
    var baseDrop = rules.upgrade.dropRate;
    var baseFail = baseKeep + baseDrop;
    var rem = Math.max(0, 1 - successRate);
    var keepRate = baseFail > 0 ? rem * (baseKeep / baseFail) : rem;
    var dropRate = rem - keepRate;

    var roll = nextEcoRand(state);
    var outcome;
    if (roll < successRate) {
      unit.enhance += 1;
      outcome = 'success';
      addLuck(state, rules.luck.events.upgradeSuccess, rules);
    } else if (roll < successRate + keepRate) {
      outcome = 'keep';
    } else {
      unit.enhance = Math.max(rules.upgrade.minLevel, unit.enhance - rules.upgrade.dropAmount);
      outcome = 'drop';
      addLuck(state, rules.luck.events.upgradeDrop, rules);
    }

    return envelope(true, state, null, { outcome: outcome, unitId: unit.id, enhance: unit.enhance, dropRate: dropRate });
  }

  function handleAllin(state, rules) {
    if (state.coins <= 0) {
      return envelope(false, state, 'NO_COINS_FOR_ALLIN', { coins: state.coins });
    }
    var stake = state.coins;
    state.stats.allins += 1;
    var roll = nextEcoRand(state);
    var allinPerLuck = (rules.luck && typeof rules.luck.allinPerLuck === 'number') ? rules.luck.allinPerLuck : 0;
    var winRate = clamp(rules.allin.winRate + state.luck * allinPerLuck, 0, 1);
    var won = roll < winRate;
    if (won) {
      state.coins = Math.floor(stake * rules.allin.winMultiplier);
      addLuck(state, rules.luck.events.allinWin, rules);
    } else {
      state.coins = 0;
      addLuck(state, rules.luck.events.allinLose, rules);
    }
    return envelope(true, state, null, { won: won, stake: stake, coins: state.coins });
  }

  function handleExchange(state, action, rules) {
    var unitId = action.unitId;
    var unit = null;
    for (var i = 0; i < state.units.length; i++) {
      if (state.units[i].id === unitId) {
        unit = state.units[i];
        break;
      }
    }
    if (!unit) {
      return envelope(false, state, 'UNIT_NOT_FOUND', { unitId: unitId });
    }
    if (unit.rarity === 'mythic' || unit.rarity === 'transcend') {
      return envelope(false, state, unit.rarity === 'transcend' ? 'TRANSCEND_CANNOT_EXCHANGE' : 'MYTHIC_CANNOT_EXCHANGE', { unitId: unitId });
    }
    var cost = costOf(state, rules, 'exchange');
    if (state.coins < cost) {
      return envelope(false, state, 'INSUFFICIENT_COINS', { required: cost, coins: state.coins });
    }
    var candidates = [];
    var exPool = getActiveUnitTypes(state, rules);
    for (var j = 0; j < exPool.length; j++) {
      if (exPool[j].id !== unit.typeId) {
        candidates.push(exPool[j]);
      }
    }
    if (candidates.length === 0) {
      return envelope(false, state, 'NO_OTHER_UNIT_TYPE', {});
    }
    state.coins -= cost;
    var r = nextEcoRand(state);
    var idx = Math.floor(r * candidates.length);
    if (idx >= candidates.length) idx = candidates.length - 1;
    var oldTypeId = unit.typeId;
    unit.typeId = candidates[idx].id;
    if (!state.stats) state.stats = {};
    state.stats.exchanges = (state.stats.exchanges || 0) + 1;
    return envelope(true, state, null, {
      unit: unit,
      oldTypeId: oldTypeId,
      newTypeId: unit.typeId,
      cost: cost
    });
  }

  function handleChooseAbility(state, action, rules) {
    if (!state.pendingAbility || !Array.isArray(state.pendingAbility.choices)) {
      return envelope(false, state, 'NO_PENDING_ABILITY', {});
    }
    var index = action.index;
    if (!Number.isInteger(index) || index < 0 || index >= state.pendingAbility.choices.length) {
      return envelope(false, state, 'INVALID_ABILITY_INDEX', { index: index });
    }
    var chosenId = state.pendingAbility.choices[index];
    var abilityMap = buildAbilityMap(rules);
    var def = abilityMap[chosenId];
    if (!def) {
      return envelope(false, state, 'UNKNOWN_ABILITY', { abilityId: chosenId });
    }
    if (!Array.isArray(state.abilities)) state.abilities = [];
    state.abilities.push(chosenId);
    state.pendingAbility = null;

    if (def.effect === 'luckAdd') {
      addLuck(state, def.value, rules);
    } else if (def.effect === 'hpHeal') {
      state.hp = Math.min(state.maxHp, state.hp + def.value);
    }

    return envelope(true, state, null, { chosen: chosenId, abilities: state.abilities });
  }

  function handleSell(state, action, rules) {
    if (!rules.sell.enabled) {
      return envelope(false, state, 'SELL_DISABLED', {});
    }
    if ((state.waveSells || 0) >= rules.sell.perWaveLimit) {
      return envelope(false, state, 'SELL_WAVE_LIMIT_REACHED', { limit: rules.sell.perWaveLimit });
    }
    var unitId = action.unitId;
    var idx = -1;
    for (var i = 0; i < state.units.length; i++) {
      if (state.units[i].id === unitId) {
        idx = i;
        break;
      }
    }
    if (idx < 0) {
      return envelope(false, state, 'UNIT_NOT_FOUND', { unitId: unitId });
    }
    var sold = state.units.splice(idx, 1)[0];
    var refund = rules.sell.refund;
    state.coins += refund;
    state.waveSells = (state.waveSells || 0) + 1;
    if (!state.stats) state.stats = {};
    state.stats.sells = (state.stats.sells || 0) + 1;
    return envelope(true, state, null, { sold: sold, refund: refund, coins: state.coins, waveSells: state.waveSells });
  }

  function handleBuyShop(state, action, rules) {
    if (!rules.coinShop || typeof rules.coinShop !== 'object') {
      return envelope(false, state, 'SHOP_NOT_AVAILABLE', {});
    }
    var key = action.key;
    if (key !== 'dmg' && key !== 'speed') {
      return envelope(false, state, 'INVALID_SHOP_KEY', { key: key });
    }
    if (!state.shopLevels || typeof state.shopLevels !== 'object' || Array.isArray(state.shopLevels)) {
      state.shopLevels = { dmg: 0, speed: 0 };
    }
    var curLevel = (Number.isInteger(state.shopLevels[key]) && state.shopLevels[key] >= 0) ? state.shopLevels[key] : 0;
    var maxLevel = getShopMaxLevel(rules.coinShop, key);
    if (curLevel >= maxLevel) {
      return envelope(false, state, 'MAX_SHOP_EFFECT', { key: key, level: curLevel, maxLevel: maxLevel });
    }
    var cost = shopCostOf(state, rules, key);
    if (state.coins < cost) {
      return envelope(false, state, 'INSUFFICIENT_COINS', { need: cost, have: state.coins });
    }
    state.coins -= cost;
    state.shopLevels[key] = curLevel + 1;
    if (!state.stats) state.stats = {};
    state.stats.shopBuys = (state.stats.shopBuys || 0) + 1;
    var sm = getShopModifiers(state, rules);
    return envelope(true, state, null, {
      key: key,
      level: state.shopLevels[key],
      cost: cost,
      mult: key === 'dmg' ? sm.damageMult : sm.intervalMult
    });
  }

  function act(stateInput, action, customRules) {
    var state = unwrapState(stateInput);
    var rules = resolveRules(customRules);
    if (!state || typeof state !== 'object') {
      return envelope(false, null, 'INVALID_STATE', {});
    }
    if (!rules) {
      return envelope(false, state, 'RULES_NOT_LOADED', {});
    }
    if (!validateRules(rules)) {
      return envelope(false, state, 'INVALID_RULES', {});
    }
    if (state.ended) {
      return envelope(false, state, 'GAME_ALREADY_ENDED', {});
    }
    if (!Number.isInteger(state.coins) || state.coins < 0) {
      return envelope(false, state, 'INVALID_COINS', { coins: state.coins });
    }
    if (!action || typeof action !== 'object') {
      return envelope(false, state, 'INVALID_ACTION', {});
    }

    if (action.type === 'draw') {
      return handleDraw(state, action, rules);
    }
    if (action.type === 'merge') {
      return handleMerge(state, action, rules);
    }
    if (action.type === 'upgrade') {
      return handleUpgrade(state, action, rules);
    }
    if (action.type === 'allin') {
      return handleAllin(state, rules);
    }
    if (action.type === 'sell') {
      return handleSell(state, action, rules);
    }
    if (action.type === 'exchange') {
      return handleExchange(state, action, rules);
    }
    if (action.type === 'chooseAbility') {
      return handleChooseAbility(state, action, rules);
    }
    if (action.type === 'buyShop') {
      return handleBuyShop(state, action, rules);
    }
    return envelope(false, state, 'UNKNOWN_ACTION_TYPE', { type: action.type });
  }

  function rollAbilityChoices(state, rules) {
    var pool = [];
    var mods = getAbilityModifiers(state, rules);
    // 전설 천장이 이미 바닥(PITY_FLOOR)에 닿았으면 '전설 천장 감소' 능력은 더 이상 목록에 내지 않는다(30웨이브는 바닥에 못 닿아 목록·난수가 그대로다).
    var atPityFloor = effectivePityLimitOf(rules, mods) <= Math.min(PITY_FLOOR, rules.pityLimit);
    var caps = rules.abilityCaps && typeof rules.abilityCaps === 'object' ? rules.abilityCaps : null;
    var luckMaxed = Boolean(caps && rules.luck && typeof rules.luck.max === 'number' && state.luck >= rules.luck.max);
    var eps = 1e-9;
    for (var i = 0; i < rules.abilities.length; i++) {
      var ab = rules.abilities[i];
      if (atPityFloor && ab.effect === 'pityReduce') continue;
      if (ab.effect !== 'hpHeal') {
        if (luckMaxed && ab.effect === 'luckAdd') continue;
        if (caps) {
          if (ab.effect === 'damageMult' && typeof caps.damageMult === 'number' && (mods.damageMult - 1) >= caps.damageMult - eps) continue;
          if (ab.effect === 'intervalMult' && typeof caps.intervalMult === 'number' && (mods.intervalMult - 1) <= caps.intervalMult + eps) continue;
          if (ab.effect === 'rangeMult' && typeof caps.rangeMult === 'number' && (mods.rangeMult - 1) >= caps.rangeMult - eps) continue;
          if (ab.effect === 'coinGainMult' && typeof caps.coinGainMult === 'number' && (mods.coinGainMult - 1) >= caps.coinGainMult - eps) continue;
          if (ab.effect === 'upgradeSuccessAdd' && typeof caps.upgradeSuccessAdd === 'number' && mods.upgradeSuccessAdd >= caps.upgradeSuccessAdd - eps) continue;
          if (ab.effect === 'bossDamageMult' && typeof caps.bossDamageMult === 'number' && (mods.bossDamageMult - 1) >= caps.bossDamageMult - eps) continue;
        }
      }
      pool.push(ab.id);
    }
    var choices = [];
    for (var k = 0; k < 3 && pool.length > 0; k++) {
      var r = nextEcoRand(state);
      var idx = Math.floor(r * pool.length);
      if (idx >= pool.length) idx = pool.length - 1;
      choices.push(pool.splice(idx, 1)[0]);
    }
    return choices;
  }

  function step(stateInput, customRules) {
    var state = unwrapState(stateInput);
    var rules = resolveRules(customRules);
    if (!state || typeof state !== 'object') {
      return envelope(false, null, 'INVALID_STATE', {});
    }
    if (!rules) {
      return envelope(false, state, 'RULES_NOT_LOADED', {});
    }
    if (!validateRules(rules)) {
      return envelope(false, state, 'INVALID_RULES', {});
    }
    if (state.ended) {
      return envelope(true, state, null, { ended: true, victory: state.victory });
    }
    if (state.pendingAbility) {
      return envelope(true, state, null, { pausedForAbility: true, pendingAbility: state.pendingAbility });
    }

    var pathInfo = getPathInfo(rules);
    var unitMap = buildUnitMap(rules);
    var mods = getAbilityModifiers(state, rules);
    var shopMods = getShopModifiers(state, rules);
    var traitCtx = createTraitContext(state, rules);

    state.tick += 1;
    // 전투 난수 1회 소비 (틱 동기화)
    nextCombatRand(state);

    // 1. 웨이브 대기 또는 스폰
    if (state.waveWaitTicks > 0) {
      state.waveWaitTicks -= 1;
      if (state.waveWaitTicks === 0 && (rules.infinite === true || state.wave < rules.totalWaves)) {
        state.wave += 1;
        state.waveSells = 0;
        state.spawnQueue = buildWaveQueue(state.wave, rules);
        state.spawnCooldown = 0;
        if (isAbilityWave(rules, state.wave)) {
          state.pendingAbility = {
            wave: state.wave,
            choices: rollAbilityChoices(state, rules)
          };
          return envelope(true, state, null, {
            tick: state.tick,
            wave: state.wave,
            pausedForAbility: true,
            pendingAbility: state.pendingAbility
          });
        }
      }
    } else if (state.spawnQueue.length > 0) {
      if (state.spawnCooldown <= 0) {
        var spec = state.spawnQueue.shift();
        var isMultiPath = pathInfo.paths.length > 1;
        var spawnPathIdx = (isMultiPath && Number.isInteger(spec.pathIndex)) ? (spec.pathIndex % pathInfo.paths.length) : 0;
        var startPt = getPointAtProgress(pathInfo, 0, spawnPathIdx);
        var enemyObj = {
          id: state.nextEnemyId++,
          type: spec.type,
          hp: spec.hp,
          maxHp: spec.maxHp,
          speed: spec.speed,
          coins: spec.coins,
          baseDamage: spec.baseDamage,
          score: spec.score,
          progress: 0,
          x: startPt.x,
          y: startPt.y
        };
        if (isMultiPath) {
          enemyObj.pathIndex = spawnPathIdx;
        }
        state.enemies.push(enemyObj);
        state.spawnCooldown = state.spawnQueue.length > 0 ? rules.spawnIntervalTicks - 1 : 0;
      } else {
        state.spawnCooldown -= 1;
      }
    }

    // 2. 적 이동 및 기지 도달 처리
    var surviving = [];
    for (var ei = 0; ei < state.enemies.length; ei++) {
      var enemy = state.enemies[ei];
      var ePathIdx = (pathInfo.paths.length > 1 && Number.isInteger(enemy.pathIndex)) ? enemy.pathIndex : 0;
      var ePathObj = pathInfo.paths[ePathIdx] || pathInfo.paths[0];
      var moveMult = traitCtx ? traitCtx.getMoveMult(enemy) : 1;
      enemy.progress += enemy.speed * moveMult;
      if (enemy.progress >= ePathObj.totalLen) {
        state.hp = Math.max(0, state.hp - enemy.baseDamage);
        if (state.hp <= 0) {
          state.hp = 0;
          state.ended = true;
          state.victory = false;
          state.enemies = surviving;
          return envelope(true, state, null, { ended: true, victory: false });
        }
      } else {
        var pt = getPointAtProgress(pathInfo, enemy.progress, ePathIdx);
        enemy.x = pt.x;
        enemy.y = pt.y;
        surviving.push(enemy);
      }
    }
    state.enemies = surviving;

    // 3. 유닛 공격 처리
    var slotPoints = getSlotPoints(state, rules);
    var multiPathTarget = pathInfo.paths.length > 1;
    for (var ui = 0; ui < state.units.length; ui++) {
      var unit = state.units[ui];
      if (unit.cooldown > 0) {
        unit.cooldown -= 1;
      }
      if (unit.cooldown === 0 && state.enemies.length > 0) {
        var uPt = slotPoints[unit.slotIndex];
        var stats = getUnitStats(unit, rules, unitMap, mods, shopMods);
        var rangeSq = stats.range * stats.range;
        var target = null;
        var targetRem = Infinity;
        for (var ti = 0; ti < state.enemies.length; ti++) {
          var cand = state.enemies[ti];
          if (cand.hp <= 0) continue;
          var dx = cand.x - uPt.x;
          var dy = cand.y - uPt.y;
          if (dx * dx + dy * dy <= rangeSq) {
            if (multiPathTarget) {
              var cPath = pathInfo.paths[cand.pathIndex || 0] || pathInfo.paths[0];
              var candRem = cPath.totalLen - cand.progress;
              if (
                !target ||
                candRem < targetRem ||
                (candRem === targetRem && cand.id < target.id)
              ) {
                target = cand;
                targetRem = candRem;
              }
            } else if (
              !target ||
              cand.progress > target.progress ||
              (cand.progress === target.progress && cand.id < target.id)
            ) {
              target = cand;
            }
          }
        }
        if (target) {
          var finalDmg = (target.type === 'boss' || target.type === 'midboss')
            ? Math.max(1, Math.round(stats.damage * mods.bossDamageMult))
            : stats.damage;
          if (traitCtx) {
            finalDmg = traitCtx.applyDamageMods(unit, target, finalDmg);
          }
          target.hp -= finalDmg;
          unit.cooldown = stats.attackInterval;
          if (traitCtx) {
            traitCtx.applyOnHit(unit, target, finalDmg);
          }
        }
      }
    }

    // 4. 적 처치 보상 및 웨이브 완료 확인
    var aliveAfter = [];
    for (var ai = 0; ai < state.enemies.length; ai++) {
      var e = state.enemies[ai];
      if (e.hp <= 0) {
        state.coins += Math.max(0, Math.floor((e.coins || 0) * mods.coinGainMult));
        state.kills += 1;
        state.killScore += e.score;
        if (e.type === 'midboss' && rules.midBossReward && isMidBossWave(rules, state.wave)) {
          // 중간 보스: 한 웨이브에 한 마리라 처치당 한 번만 코인 보상(무료 뽑기는 대형 보스만)
          var mbMult = rules.infinite === true ? getTuning(rules, 'midBossBonusMult', 1) : 1;
          state.coins += Math.max(0, Math.round(rules.midBossReward.bonusCoins * mbMult));
        }
        if (e.type === 'boss') {
          if (
            isBossWave(rules, state.wave) &&
            (!Array.isArray(state.bossRewardedWaves) || state.bossRewardedWaves.indexOf(state.wave) < 0)
          ) {
            if (!Array.isArray(state.bossRewardedWaves)) state.bossRewardedWaves = [];
            state.bossRewardedWaves.push(state.wave);
            var bMult = rules.infinite === true ? getTuning(rules, 'bossBonusCoinsMult', 1) : 1;
            state.coins += Math.max(0, Math.round(rules.bossReward.bonusCoins * bMult));
            state.freeDraws = (state.freeDraws || 0) + rules.bossReward.freeDraws;
            state.bossRewardsGiven = (state.bossRewardsGiven || 0) + rules.bossReward.freeDraws;
          }
          if (rules.infinite !== true && state.wave >= rules.totalWaves) {
            state.finalBossKilled = true;
          }
        }
      } else {
        aliveAfter.push(e);
      }
    }
    state.enemies = aliveAfter;

    if (state.spawnQueue.length === 0 && state.enemies.length === 0) {
      if (rules.infinite !== true && state.wave >= rules.totalWaves) {
        if (state.finalBossKilled) {
          state.ended = true;
          state.victory = true;
          return envelope(true, state, null, { ended: true, victory: true });
        }
        state.ended = true;
        state.victory = false;
        return envelope(true, state, null, { ended: true, victory: false });
      }
      if (state.waveWaitTicks === 0) {
        state.waveWaitTicks = rules.waveWaitTicks;
      }
    }

    return envelope(true, state, null, { tick: state.tick, wave: state.wave });
  }

  function isOver(stateInput) {
    var state = unwrapState(stateInput);
    return Boolean(state && state.ended);
  }

  function score(stateInput, rules) {
    var state = unwrapState(stateInput);
    if (!state || typeof state !== 'object') return 0;
    var isInf = !!(rules && rules.infinite === true);
    var waveWeight = isInf ? getTuning(rules, 'scoreWaveWeight', 100) : 100;
    var base = (state.killScore || 0) + (state.wave || 1) * waveWeight;
    var bonus = isInf ? 0 : (state.victory ? 5000 + (state.hp || 0) * 50 : 0);
    var timeBonus = 0;
    if (rules && !isInf && rules.totalWaves === 100 && state.victory) {
      var tick = typeof state.tick === 'number' && Number.isFinite(state.tick) ? state.tick : 0;
      timeBonus = Math.min(20000, Math.max(0, Math.floor((80000 - tick) * 0.5)));
    }
    return Math.max(0, Math.floor(base + bonus + timeBonus));
  }

  function serialize(stateInput) {
    var state = unwrapState(stateInput);
    if (!state || typeof state !== 'object') {
      return envelope(false, null, 'INVALID_STATE', {});
    }
    try {
      var json = JSON.stringify(state);
      return envelope(true, json, null, { tick: state.tick, wave: state.wave });
    } catch (err) {
      return envelope(false, null, 'SERIALIZE_ERROR', { message: String(err) });
    }
  }

  function isValidRestoredState(obj, rules) {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return false;
    var isInf = rules.infinite === true;
    if (!Number.isInteger(obj.seed) || obj.seed < 1 || obj.seed > 99999999) return false;
    if (obj.rulesVersion !== rules.rulesVersion) return false;
    if (typeof obj.ecoRngState !== 'number' || !Number.isFinite(obj.ecoRngState)) return false;
    if (typeof obj.combatRngState !== 'number' || !Number.isFinite(obj.combatRngState)) return false;
    if (!Number.isInteger(obj.tick) || obj.tick < 0) return false;
    if (isInf) {
      if (!Number.isSafeInteger(obj.wave) || obj.wave < 1) return false;
    } else {
      if (!Number.isInteger(obj.wave) || obj.wave < 1 || obj.wave > rules.totalWaves) return false;
    }
    if (!Number.isInteger(obj.hp) || obj.hp < 0 || obj.hp > rules.maxHp) return false;
    if (!Number.isInteger(obj.coins) || obj.coins < 0) return false;
    if (typeof obj.luck !== 'number' || !Number.isFinite(obj.luck) || obj.luck < rules.luck.min || obj.luck > rules.luck.max) return false;
    if (!Number.isInteger(obj.pityCount) || obj.pityCount < 0 || obj.pityCount > rules.pityLimit - 1) return false;
    if (!Number.isInteger(obj.mythicPityCount) || obj.mythicPityCount < 0 || obj.mythicPityCount > rules.mythicPityLimit - 1) return false;
    var maxFreeDraws = isInf
      ? (Math.floor(obj.wave / 10) * rules.bossReward.freeDraws)
      : (rules.bossReward.waves.length * rules.bossReward.freeDraws);
    if (!Number.isInteger(obj.freeDraws) || obj.freeDraws < 0 || obj.freeDraws > maxFreeDraws) return false;
    if (!Number.isInteger(obj.waveSells) || obj.waveSells < 0 || obj.waveSells > rules.sell.perWaveLimit) return false;
    if (!Array.isArray(obj.bossRewardedWaves)) return false;
    var seenBossWaves = Object.create(null);
    for (var bw = 0; bw < obj.bossRewardedWaves.length; bw++) {
      var bWave = obj.bossRewardedWaves[bw];
      var validBossWave = isInf ? isBossWave(rules, bWave) : (rules.bossReward.waves.indexOf(bWave) >= 0);
      if (!Number.isInteger(bWave) || !validBossWave || bWave > obj.wave || seenBossWaves[bWave]) {
        return false;
      }
      seenBossWaves[bWave] = true;
    }
    var maxGivenByWaves = obj.bossRewardedWaves.length * rules.bossReward.freeDraws;
    if (!Number.isInteger(obj.bossRewardsGiven) || obj.bossRewardsGiven < 0 || obj.bossRewardsGiven > maxGivenByWaves) return false;
    if (!Number.isInteger(obj.freeDrawsUsed) || obj.freeDrawsUsed < 0 || obj.freeDrawsUsed > obj.bossRewardsGiven) return false;
    if (obj.freeDraws > obj.bossRewardsGiven - obj.freeDrawsUsed) return false;

    if (obj.activeTypes !== undefined && obj.activeTypes !== null) {
      if (!Array.isArray(obj.activeTypes) || obj.activeTypes.length < 1 || obj.activeTypes.length > rules.unitTypes.length) return false;
      var knownType = Object.create(null);
      for (var kt = 0; kt < rules.unitTypes.length; kt++) knownType[rules.unitTypes[kt].id] = true;
      var seenType = Object.create(null);
      for (var at = 0; at < obj.activeTypes.length; at++) {
        var tid = obj.activeTypes[at];
        if (typeof tid !== 'string' || !knownType[tid] || seenType[tid]) return false;
        seenType[tid] = true;
      }
    }
    var passedAbilityWaves = 0;
    for (var aw = 0; aw < rules.abilityWaves.length; aw++) {
      if (rules.abilityWaves[aw] <= obj.wave) passedAbilityWaves += 1;
    }
    if (isInf && obj.wave > rules.totalWaves) {
      passedAbilityWaves += Math.floor((obj.wave - rules.totalWaves) / 5);
    }
    var abilityMap = buildAbilityMap(rules);
    var maxAbilities = isInf ? passedAbilityWaves : rules.abilityWaves.length;
    if (!Array.isArray(obj.abilities) || obj.abilities.length > maxAbilities) return false;
    for (var ab = 0; ab < obj.abilities.length; ab++) {
      if (typeof obj.abilities[ab] !== 'string' || !abilityMap[obj.abilities[ab]]) return false;
    }
    if (obj.pendingAbility !== null) {
      var pa = obj.pendingAbility;
      if (!pa || typeof pa !== 'object' || Array.isArray(pa)) return false;
      var validAbilityWave = isInf ? isAbilityWave(rules, pa.wave) : (rules.abilityWaves.indexOf(pa.wave) >= 0);
      if (!Number.isInteger(pa.wave) || !validAbilityWave || pa.wave > obj.wave) return false;
      // 상한에 닿아 후보가 줄어든 판(abilityCaps 규칙)은 1~3개를 허용하고, 그 밖의 규칙은 예전처럼 정확히 3개여야 한다.
      var minChoices = rules.abilityCaps ? 1 : 3;
      if (!Array.isArray(pa.choices) || pa.choices.length < minChoices || pa.choices.length > 3) return false;
      var seenChoices = Object.create(null);
      for (var pc = 0; pc < pa.choices.length; pc++) {
        var cid = pa.choices[pc];
        if (typeof cid !== 'string' || !abilityMap[cid] || seenChoices[cid]) return false;
        seenChoices[cid] = true;
      }
    }
    if (obj.abilities.length > passedAbilityWaves) return false;
    var allowLegacyBranch100 = (isInf && rules.modeId === 'branch' && obj.wave === 100 && obj.abilities.length === passedAbilityWaves - 1 && obj.pendingAbility === null);
    if (obj.abilities.length < passedAbilityWaves && !allowLegacyBranch100) {
      if (obj.pendingAbility === null || obj.abilities.length + 1 < passedAbilityWaves) return false;
    }
    if (typeof obj.ended !== 'boolean' || typeof obj.victory !== 'boolean' || typeof obj.finalBossKilled !== 'boolean') return false;
    if (!Array.isArray(obj.units) || !Array.isArray(obj.enemies) || !Array.isArray(obj.spawnQueue)) return false;
    if (obj.units.length > rules.maxSlots) return false;

    if (isInf) {
      if (obj.victory !== false) return false;
    } else {
      // 최종 보스를 먼저 잡고 남은 적이 아직 있는 중간 상태도 정상이다(승리는 남은 적까지 전부 정리돼야 확정)
      if (obj.finalBossKilled && (obj.wave !== rules.totalWaves || obj.hp <= 0)) {
        return false;
      }
    }

    var unitMap = buildUnitMap(rules);
    var usedSlots = Object.create(null);
    var usedIds = Object.create(null);
    var maxUnitId = 0;
    for (var i = 0; i < obj.units.length; i++) {
      var u = obj.units[i];
      if (!u || typeof u !== 'object' || Array.isArray(u)) return false;
      if (!Number.isInteger(u.id) || u.id < 1 || usedIds[u.id]) return false;
      usedIds[u.id] = true;
      if (u.id > maxUnitId) maxUnitId = u.id;
      if (typeof u.typeId !== 'string' || !unitMap[u.typeId]) return false;
      if (Array.isArray(obj.activeTypes) && obj.activeTypes.indexOf(u.typeId) < 0) return false;
      if (typeof u.rarity !== 'string' || !Object.prototype.hasOwnProperty.call(rules.rarities, u.rarity)) return false;
      if (!Number.isInteger(u.enhance) || u.enhance < rules.upgrade.minLevel || u.enhance > rules.upgrade.maxLevel) return false;
      if (!Number.isInteger(u.slotIndex) || u.slotIndex < 0 || u.slotIndex >= rules.maxSlots) return false;
      if (usedSlots[u.slotIndex]) return false;
      usedSlots[u.slotIndex] = true;
      if (!Number.isInteger(u.cooldown) || u.cooldown < 0) return false;
    }
    if (!Number.isInteger(obj.nextUnitId) || obj.nextUnitId < 1 || obj.nextUnitId <= maxUnitId) return false;
    if (rules.randomSlots === true) {
      if (obj.layoutVersion !== rules.layoutVersion) return false;
      var restoredSlots = getLayoutSlots(obj.seed, rules);
      if (!restoredSlots || !Array.isArray(restoredSlots.slots) || restoredSlots.slots.length !== rules.maxSlots) {
        return false;
      }
    }
    var hasMultiPaths = Array.isArray(rules.paths) && rules.paths.length > 1;
    for (var ei = 0; ei < obj.enemies.length; ei++) {
      var re = obj.enemies[ei];
      if (!re || typeof re !== 'object') return false;
      if (hasMultiPaths && (!Number.isInteger(re.pathIndex) || re.pathIndex < 0 || re.pathIndex >= rules.paths.length)) {
        return false;
      }
      if (re.slowMult !== undefined || re.slowUntilTick !== undefined) {
        if (typeof re.slowMult !== 'number' || !Number.isFinite(re.slowMult) || re.slowMult <= 0 || re.slowMult > 1) {
          return false;
        }
        if (!Number.isInteger(re.slowUntilTick) || re.slowUntilTick < 0) {
          return false;
        }
      }
    }
    if (hasMultiPaths) {
      for (var qi = 0; qi < obj.spawnQueue.length; qi++) {
        var rq = obj.spawnQueue[qi];
        if (!rq || typeof rq !== 'object' || !Number.isInteger(rq.pathIndex) || rq.pathIndex < 0 || rq.pathIndex >= rules.paths.length) {
          return false;
        }
      }
    }
    if (rules.coinShop && typeof rules.coinShop === 'object' && obj.shopLevels !== undefined) {
      if (!obj.shopLevels || typeof obj.shopLevels !== 'object' || Array.isArray(obj.shopLevels)) return false;
      var shopKeys = ['dmg', 'speed'];
      for (var sk = 0; sk < shopKeys.length; sk++) {
        var skey = shopKeys[sk];
        if (obj.shopLevels[skey] !== undefined) {
          var slv = obj.shopLevels[skey];
          if (!Number.isInteger(slv) || slv < 0 || slv > getShopMaxLevel(rules.coinShop, skey)) return false;
        }
      }
    }
    return true;
  }

  function restore(raw, customRules) {
    var rules = resolveRules(customRules);
    if (!rules) {
      return envelope(false, null, 'RULES_NOT_LOADED', {});
    }
    if (!validateRules(rules)) {
      return envelope(false, null, 'INVALID_RULES', {});
    }
    assertTraitsLoaded(rules);
    try {
      var parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (!isValidRestoredState(parsed, rules)) {
        var fb1 = createGame({ rules: rules });
        return envelope(true, fb1.payload, null, { restored: false, fallback: true, reason: 'INVALID_SCHEMA' });
      }
      var cloned = JSON.parse(JSON.stringify(parsed));
      if (rules.infinite === true && cloned.finalBossKilled === true) {
        cloned.finalBossKilled = false;
      }
      // 옛 100웨이브 갈래길 판만: 100웨이브 능력을 아직 안 받은(개수가 모자란) 경우에 한 번 채운다. 이미 골랐으면 다시 내지 않는다.
      var owed100 = (rules.abilityWaves || []).filter(function (w) { return w <= 100; }).length;
      if (rules.infinite === true && rules.modeId === 'branch' && cloned.wave === 100 && !cloned.pendingAbility && (cloned.abilities || []).length < owed100) {
        var b100Choices = rollAbilityChoices(cloned, rules);
        if (b100Choices.length > 0) {
          cloned.pendingAbility = { wave: 100, choices: b100Choices };
        }
      }
      if (rules.coinShop && typeof rules.coinShop === 'object') {
        if (!cloned.shopLevels || typeof cloned.shopLevels !== 'object' || Array.isArray(cloned.shopLevels)) {
          cloned.shopLevels = { dmg: 0, speed: 0 };
        } else {
          if (!Number.isInteger(cloned.shopLevels.dmg)) cloned.shopLevels.dmg = 0;
          if (!Number.isInteger(cloned.shopLevels.speed)) cloned.shopLevels.speed = 0;
        }
      }
      return envelope(true, cloned, null, { restored: true, fallback: false });
    } catch (_) {
      var fb2 = createGame({ rules: rules });
      return envelope(true, fb2.payload, null, { restored: false, fallback: true, reason: 'PARSE_ERROR' });
    }
  }

  return {
    createGame: createGame,
    act: act,
    step: step,
    isOver: isOver,
    score: score,
    costOf: costOf,
    shopCostOf: shopCostOf,
    getShopModifiers: getShopModifiers,
    getShopMaxLevel: getShopMaxLevel,
    waveDef: waveDef,
    serialize: serialize,
    restore: restore,
    getAbilityModifiers: getAbilityModifiers,
    getLayoutSlots: getLayoutSlots
  };
}));
