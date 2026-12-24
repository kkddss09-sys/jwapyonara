/*
 * [레고 조각] js/sword-gem.js — 칼 보석 (퍼즐판에 섞여 나오는 베기 전용 보석)
 * 입력: createSwordGem({ bus, tuning })
 *       이벤트 wave:started (enemyHp) · wave:enemiesUpdated (enemies) · puzzle:cleared ({ type, length })
 * 출력: pickTile(rng, numTypes) · calcTargets(length) · calcDamage(length, waveHp, enemy) · getConfig()
 *       발행 defense:enemyDamaged ({ enemyId, damage, via: 'sword' }) · hero:effect ({ kind: 'slash', x, y, length })
 * 켜고 끄기: bus.setEnabled('swordGem', false) 또는 파일 삭제 → 칼 보석 없이 기존 게임과 완전히 같다
 */
(function (root) {
  'use strict';

  var SWORD_TYPE = 4;
  var TILE_INFO = {
    id: SWORD_TYPE,
    symbol: '⚔',
    color: '#f43f5e',
    bg: 'rgba(244, 63, 94, 0.18)',
    border: '#f43f5e',
    isSword: true
  };

  var DEFAULT_CFG = {
    rate: 0.18,
    targets: { 3: 1, 4: 2, 5: 3, extraPerTile: 1 },
    pct: { 3: 0.75, 4: 1.15, 5: 1.60, extraPerTile: 0.45 },
    bossCapPct: 0.22
  };

  function isSwordType(type) {
    return type === SWORD_TYPE;
  }

  function isSwordPayload(payload) {
    return Boolean(payload && (payload.isSword || payload.type === SWORD_TYPE));
  }

  function readConfig(tuning) {
    var t = tuning || root.TUNING_DATA || {};
    var sg = t.swordGem || {};
    return {
      rate: typeof sg.rate === 'number' ? sg.rate : DEFAULT_CFG.rate,
      targets: Object.assign({}, DEFAULT_CFG.targets, sg.targets || {}),
      pct: Object.assign({}, DEFAULT_CFG.pct, sg.pct || {}),
      bossCapPct: typeof sg.bossCapPct === 'number' ? sg.bossCapPct : DEFAULT_CFG.bossCapPct,
      minChain: t.puzzleMinChain || 3
    };
  }

  function createSwordGem(options) {
    var opts = options || {};
    var bus = opts.bus || null;
    var tuning = opts.tuning || root.TUNING_DATA || {};
    var waveHp = tuning.waveBaseHp || 40;
    var enemies = [];

    function isEnabled() {
      return !bus || bus.isEnabled('swordGem');
    }

    function getConfig() {
      return readConfig(tuning);
    }

    function pickTile(rng, numTypes) {
      var rand = typeof rng === 'function' ? rng : Math.random;
      var count = numTypes || 4;
      if (!isEnabled()) {
        return Math.floor(rand() * count);
      }
      var cfg = getConfig();
      if (cfg.rate > 0 && rand() < cfg.rate) {
        return SWORD_TYPE;
      }
      return Math.floor(rand() * count);
    }

    function calcTargets(length) {
      var cfg = getConfig();
      if (length < cfg.minChain) return 0;
      if (Object.prototype.hasOwnProperty.call(cfg.targets, length)) {
        return cfg.targets[length];
      }
      var base5 = cfg.targets[5] || 3;
      var extra = cfg.targets.extraPerTile || 1;
      if (length > 5) return base5 + (length - 5) * extra;
      return cfg.targets[3] || 1;
    }

    function calcDamage(length, curWaveHp, enemy) {
      var cfg = getConfig();
      if (length < cfg.minChain) return 0;
      var pct;
      if (Object.prototype.hasOwnProperty.call(cfg.pct, length)) {
        pct = cfg.pct[length];
      } else if (length > 5) {
        pct = (cfg.pct[5] || 1.6) + (length - 5) * (cfg.pct.extraPerTile || 0.45);
      } else {
        pct = cfg.pct[3] || 0.75;
      }
      var baseHp = curWaveHp || waveHp || 40;
      var dmg = Math.max(1, Math.round(baseHp * pct));
      if (enemy && enemy.boss) {
        var cap = Math.max(1, Math.round((enemy.maxHp || baseHp) * cfg.bossCapPct));
        if (dmg > cap) dmg = cap;
      }
      return dmg;
    }

    function slash(length) {
      if (!isEnabled()) return [];
      var targetCount = calcTargets(length);
      if (targetCount <= 0 || enemies.length === 0) return [];

      var sorted = enemies.filter(function (e) { return e && e.hp > 0; }).sort(function (a, b) {
        return b.progress - a.progress;
      });
      var hitList = [];
      var n = Math.min(targetCount, sorted.length);
      for (var i = 0; i < n; i++) {
        var en = sorted[i];
        var dmg = calcDamage(length, waveHp, en);
        hitList.push({ enemyId: en.id, damage: dmg, boss: Boolean(en.boss) });
        if (bus) {
          bus.emit('hero:effect', { kind: 'slash', x: en.x, y: en.y, length: length, boss: Boolean(en.boss) });
          bus.emit('defense:enemyDamaged', { enemyId: en.id, damage: dmg, via: 'sword' });
        }
      }
      return hitList;
    }

    if (bus) {
      bus.on('wave:started', function (e) {
        var p = e.payload || {};
        waveHp = p.enemyHp || p.baseEnemyHp || waveHp;
      }, 'swordGem');

      bus.on('wave:enemiesUpdated', function (e) {
        enemies = (e.payload && e.payload.enemies) || [];
      }, 'swordGem');

      bus.on('puzzle:cleared', function (e) {
        var p = e.payload || {};
        if (isSwordPayload(p)) {
          slash(p.length || 3);
        }
      }, 'swordGem');

      bus.on('game:over', function () {
        enemies = [];
      }, 'swordGem');
    }

    return {
      SWORD_TYPE: SWORD_TYPE,
      TILE_INFO: TILE_INFO,
      isEnabled: isEnabled,
      getConfig: getConfig,
      pickTile: pickTile,
      calcTargets: calcTargets,
      calcDamage: calcDamage,
      slash: slash
    };
  }

  var api = {
    SWORD_TYPE: SWORD_TYPE,
    TILE_INFO: TILE_INFO,
    isSwordType: isSwordType,
    isSwordPayload: isSwordPayload,
    createSwordGem: createSwordGem
  };

  root.CoordSwordGem = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
