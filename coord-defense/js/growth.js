/*
 * [레고 조각] js/growth.js — 지휘관 레벨업 성장 포인트 규칙·저장·적용
 * 입력: createGrowth({ bus, storage, mods, tuning, getLevel }) · upgrade(stat) · reset() · applyMods()
 * 출력: getState() · getModifiers() → { dmgBonus, addCoins, addLives } · growth:changed
 * 저장 칸: coord_defense_growth_v1 ({ atk, coin, hp }) — 남은 포인트는 저장하지 않고 (레벨 총점 - 쓴 점수)로 계산
 * 켜고 끄기: bus.setEnabled('growth', false) 또는 파일 삭제 → 성장 보너스 없이 돈다
 */
(function (root) {
  'use strict';

  var KEY = 'coord_defense_growth_v1';
  var DEFAULTS = {
    maxLevel: 20,
    pointsPerLevel: 1,
    atkPerPoint: 0.03,
    atkMax: 10,
    coinPerPoint: 5,
    coinMax: 10,
    hpPerPoint: 1,
    hpMax: 5
  };

  function num(v, max) {
    if (typeof v !== 'number' || !isFinite(v) || v < 0) return 0;
    var n = Math.floor(v);
    return max !== undefined && n > max ? max : n;
  }

  function readConfig(tuning) {
    var g = (tuning && tuning.growth) || (root.TUNING_DATA && root.TUNING_DATA.growth) || {};
    return {
      maxLevel: typeof g.maxLevel === 'number' && g.maxLevel >= 1 ? Math.floor(g.maxLevel) : DEFAULTS.maxLevel,
      pointsPerLevel: typeof g.pointsPerLevel === 'number' && g.pointsPerLevel >= 0 ? Math.floor(g.pointsPerLevel) : DEFAULTS.pointsPerLevel,
      atkPerPoint: typeof g.atkPerPoint === 'number' && g.atkPerPoint >= 0 ? g.atkPerPoint : DEFAULTS.atkPerPoint,
      atkMax: typeof g.atkMax === 'number' && g.atkMax >= 0 ? Math.floor(g.atkMax) : DEFAULTS.atkMax,
      coinPerPoint: typeof g.coinPerPoint === 'number' && g.coinPerPoint >= 0 ? g.coinPerPoint : DEFAULTS.coinPerPoint,
      coinMax: typeof g.coinMax === 'number' && g.coinMax >= 0 ? Math.floor(g.coinMax) : DEFAULTS.coinMax,
      hpPerPoint: typeof g.hpPerPoint === 'number' && g.hpPerPoint >= 0 ? g.hpPerPoint : DEFAULTS.hpPerPoint,
      hpMax: typeof g.hpMax === 'number' && g.hpMax >= 0 ? Math.floor(g.hpMax) : DEFAULTS.hpMax
    };
  }

  function createGrowth(options) {
    var opts = options || {};
    var bus = opts.bus || null;
    var mods = opts.mods || null;
    var getLevelFn = typeof opts.getLevel === 'function' ? opts.getLevel : null;
    var storage = opts.storage;
    if (storage === undefined) {
      try { storage = root.localStorage; } catch (_) { storage = null; }
    }
    var cfg = readConfig(opts.tuning);
    var data = load();
    if (clampToTotal(data)) store();

    function clampToTotal(d) {
      var total = getTotalPoints();
      var spent = d.atk + d.coin + d.hp;
      if (spent <= total) return false;
      var keys = ['hp', 'coin', 'atk'];
      for (var i = 0; i < keys.length && spent > total; i++) {
        var k = keys[i];
        var cut = Math.min(d[k], spent - total);
        d[k] -= cut;
        spent -= cut;
      }
      return true;
    }

    function load() {
      var d = null;
      try { d = JSON.parse(storage && storage.getItem(KEY)); } catch (_) {}
      if (!d || typeof d !== 'object' || Array.isArray(d)) d = {};
      return {
        atk: num(d.atk, cfg.atkMax),
        coin: num(d.coin, cfg.coinMax),
        hp: num(d.hp, cfg.hpMax)
      };
    }

    function store() {
      try {
        if (!storage) return false;
        storage.setItem(KEY, JSON.stringify({ atk: data.atk, coin: data.coin, hp: data.hp }));
        return true;
      } catch (_) {
        return false;
      }
    }

    function isEnabled() {
      return !bus || bus.isEnabled('growth');
    }

    function getLevel() {
      var raw = getLevelFn ? Number(getLevelFn()) : 1;
      if (!isFinite(raw) || raw < 1) return 1;
      return Math.min(cfg.maxLevel, Math.floor(raw));
    }

    function getTotalPoints() {
      return Math.max(0, (getLevel() - 1) * cfg.pointsPerLevel);
    }

    function getSpentPoints() {
      return data.atk + data.coin + data.hp;
    }

    function getRemainingPoints() {
      return Math.max(0, getTotalPoints() - getSpentPoints());
    }

    function getModifiers() {
      if (!isEnabled()) {
        return { dmgBonus: 0, addCoins: 0, addLives: 0 };
      }
      return {
        dmgBonus: data.atk * cfg.atkPerPoint,
        addCoins: data.coin * cfg.coinPerPoint,
        addLives: data.hp * cfg.hpPerPoint
      };
    }

    function applyMods() {
      if (mods) mods.clear('growth');
      if (!isEnabled() || !mods) return;
      if (data.atk > 0) {
        mods.add('growth', 'dmg', data.atk * cfg.atkPerPoint);
      }
    }

    function getState() {
      return {
        atk: data.atk,
        coin: data.coin,
        hp: data.hp,
        level: getLevel(),
        maxLevel: cfg.maxLevel,
        totalPoints: getTotalPoints(),
        spentPoints: getSpentPoints(),
        remainingPoints: getRemainingPoints(),
        max: { atk: cfg.atkMax, coin: cfg.coinMax, hp: cfg.hpMax },
        perPoint: { atk: cfg.atkPerPoint, coin: cfg.coinPerPoint, hp: cfg.hpPerPoint },
        modifiers: getModifiers(),
        enabled: isEnabled()
      };
    }

    function emitChanged() {
      if (bus) bus.emit('growth:changed', getState());
    }

    function upgrade(stat) {
      if (!isEnabled()) return false;
      var maxMap = { atk: cfg.atkMax, coin: cfg.coinMax, hp: cfg.hpMax };
      if (!Object.prototype.hasOwnProperty.call(maxMap, stat)) return false;
      if (getRemainingPoints() <= 0) return false;
      if (data[stat] >= maxMap[stat]) return false;
      data[stat] += 1;
      store();
      applyMods();
      emitChanged();
      return true;
    }

    function reset() {
      data.atk = 0;
      data.coin = 0;
      data.hp = 0;
      store();
      applyMods();
      emitChanged();
      return true;
    }

    if (bus) {
      bus.on('module:toggled', function (e) {
        if (e.payload && e.payload.module === 'growth') {
          applyMods();
          emitChanged();
        }
      });
      bus.on('rpg:progress', function () {
        emitChanged();
      }, 'growth');
    }

    applyMods();

    return {
      KEY: KEY,
      upgrade: upgrade,
      reset: reset,
      applyMods: applyMods,
      getModifiers: getModifiers,
      getState: getState,
      getRemainingPoints: getRemainingPoints,
      getTotalPoints: getTotalPoints,
      getSpentPoints: getSpentPoints,
      getConfig: function () { return Object.assign({}, cfg); }
    };
  }

  var api = {
    KEY: KEY,
    DEFAULTS: DEFAULTS,
    createGrowth: createGrowth
  };

  root.CoordGrowth = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
