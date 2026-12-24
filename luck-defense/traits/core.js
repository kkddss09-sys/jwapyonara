// 입력: rules.traits(태그·유닛별 특성·조합·켜짐 설정), 게임 state, 유닛/적 객체
// 출력: window.LuckTraits / module.exports (조각 등록소, 해시 확률, 이동·피해·명중 훅 컨텍스트)
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    var g = typeof globalThis !== 'undefined' ? globalThis : root;
    if (!g.LuckTraits) {
      g.LuckTraits = factory();
    }
    module.exports = g.LuckTraits;
  } else {
    root.LuckTraits = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var registry = Object.create(null);

  function register(id, def) {
    if (typeof id !== 'string' || !id) {
      throw new Error('LuckTraits.register: id must be a non-empty string');
    }
    if (!def || typeof def !== 'object') {
      throw new Error('LuckTraits.register: def must be an object for ' + id);
    }
    registry[id] = def;
  }

  function has(id) {
    return Object.prototype.hasOwnProperty.call(registry, id);
  }

  function get(id) {
    return has(id) ? registry[id] : null;
  }

  function list() {
    return Object.keys(registry);
  }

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

  function rollChance(seed, traitId, tick, unitId, chance) {
    if (typeof chance !== 'number' || !Number.isFinite(chance) || chance <= 0) return false;
    if (chance >= 1) return true;
    var h = hash32(seed, String(traitId) + ':' + String(tick) + ':' + String(unitId));
    return (h >>> 0) / 4294967296 < chance;
  }

  function isTraitEnabled(traitsRules, id) {
    if (!traitsRules || typeof traitsRules !== 'object') return false;
    if (traitsRules.enabled && Object.prototype.hasOwnProperty.call(traitsRules.enabled, id)) {
      return traitsRules.enabled[id] !== false;
    }
    return true;
  }

  function collectRequiredTraitIds(traitsRules) {
    var needed = Object.create(null);
    if (traitsRules.enabled && typeof traitsRules.enabled === 'object') {
      var eKeys = Object.keys(traitsRules.enabled);
      for (var i = 0; i < eKeys.length; i++) {
        if (traitsRules.enabled[eKeys[i]] !== false) needed[eKeys[i]] = true;
      }
    }
    if (traitsRules.units && typeof traitsRules.units === 'object') {
      var uKeys = Object.keys(traitsRules.units);
      for (var ui = 0; ui < uKeys.length; ui++) {
        var uTraits = traitsRules.units[uKeys[ui]];
        if (!uTraits || typeof uTraits !== 'object') continue;
        var tKeys = Object.keys(uTraits);
        for (var ti = 0; ti < tKeys.length; ti++) {
          var tId = tKeys[ti];
          if (uTraits[tId] && uTraits[tId].enabled !== false && isTraitEnabled(traitsRules, tId)) {
            needed[tId] = true;
          }
        }
      }
    }
    if (traitsRules.combos && typeof traitsRules.combos === 'object') {
      var cKeys = Object.keys(traitsRules.combos);
      for (var ci = 0; ci < cKeys.length; ci++) {
        var cId = cKeys[ci];
        if (traitsRules.combos[cId] && traitsRules.combos[cId].enabled !== false && isTraitEnabled(traitsRules, cId)) {
          needed[cId] = true;
        }
      }
    }
    return Object.keys(needed);
  }

  function assertLoaded(traitsRules) {
    if (!traitsRules || typeof traitsRules !== 'object') return;
    var required = collectRequiredTraitIds(traitsRules);
    for (var i = 0; i < required.length; i++) {
      if (!has(required[i])) {
        throw new Error('TRAIT_NOT_LOADED: 특성 조각이 로드되지 않았습니다: ' + required[i]);
      }
    }
  }

  function isSlowed(enemy, state) {
    if (!enemy || !state) return false;
    return (
      typeof enemy.slowUntilTick === 'number' &&
      state.tick <= enemy.slowUntilTick &&
      typeof enemy.slowMult === 'number' &&
      enemy.slowMult > 0 &&
      enemy.slowMult < 1
    );
  }

  function createContext(state, rules) {
    var traitsRules = rules && rules.traits;
    if (!traitsRules || typeof traitsRules !== 'object') return null;
    assertLoaded(traitsRules);

    var tagsMap = traitsRules.tags || {};
    var unitsCfg = traitsRules.units || {};
    var combosCfg = traitsRules.combos || {};

    var tagCounts = Object.create(null);
    var units = Array.isArray(state && state.units) ? state.units : [];
    for (var i = 0; i < units.length; i++) {
      var u = units[i];
      if (!u || !u.typeId) continue;
      var tag = tagsMap[u.typeId];
      if (tag) {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      }
    }

    var activeTraits = [];
    var regKeys = Object.keys(registry);
    for (var rk = 0; rk < regKeys.length; rk++) {
      var id = regKeys[rk];
      if (isTraitEnabled(traitsRules, id)) {
        activeTraits.push({ id: id, def: registry[id] });
      }
    }

    var ctx = {
      state: state,
      rules: rules,
      traitsRules: traitsRules,
      tagCounts: tagCounts,
      getUnitTag: function (unit) {
        return unit && unit.typeId ? (tagsMap[unit.typeId] || null) : null;
      },
      getUnitTrait: function (unit, traitId) {
        if (!unit || !unit.typeId) return null;
        if (!isTraitEnabled(traitsRules, traitId)) return null;
        var uEntry = unitsCfg[unit.typeId];
        if (!uEntry || !uEntry[traitId]) return null;
        if (uEntry[traitId].enabled === false) return null;
        return uEntry[traitId];
      },
      getComboConfig: function (comboId) {
        if (!isTraitEnabled(traitsRules, comboId)) return null;
        var cEntry = combosCfg[comboId];
        if (!cEntry || cEntry.enabled === false) return null;
        return cEntry;
      },
      hasTagCombo: function (requireTags, minCount) {
        if (!Array.isArray(requireTags) || requireTags.length === 0) return false;
        var min = typeof minCount === 'number' ? minCount : 1;
        for (var j = 0; j < requireTags.length; j++) {
          if ((tagCounts[requireTags[j]] || 0) < min) return false;
        }
        return true;
      },
      isSlowed: function (enemy) {
        return isSlowed(enemy, state);
      },
      rollChance: function (traitId, unit, chance) {
        return rollChance(state.seed, traitId, state.tick, unit.id, chance);
      },
      getChainBonus: function (unit) {
        var bonus = { addChance: 0, defaultTargets: 0, defaultDamageRatio: 0 };
        for (var k = 0; k < activeTraits.length; k++) {
          var t = activeTraits[k];
          if (typeof t.def.getChainBonus === 'function') {
            var b = t.def.getChainBonus(unit, ctx);
            if (b && b.addChance > 0) {
              bonus.addChance += b.addChance;
              if (b.defaultTargets > bonus.defaultTargets) bonus.defaultTargets = b.defaultTargets;
              if (b.defaultDamageRatio > bonus.defaultDamageRatio) bonus.defaultDamageRatio = b.defaultDamageRatio;
            }
          }
        }
        return bonus;
      },
      getMoveMult: function (enemy) {
        var mult = 1;
        for (var k = 0; k < activeTraits.length; k++) {
          var t = activeTraits[k];
          if (typeof t.def.getMoveMult === 'function') {
            var m = t.def.getMoveMult(enemy, ctx);
            if (typeof m === 'number' && Number.isFinite(m) && m > 0 && m < mult) {
              mult = m;
            }
          }
        }
        return mult;
      },
      applyDamageMods: function (unit, target, baseDamage) {
        var dmg = baseDamage;
        for (var k = 0; k < activeTraits.length; k++) {
          var t = activeTraits[k];
          if (typeof t.def.modifyDamage === 'function') {
            dmg = t.def.modifyDamage(unit, target, dmg, ctx);
          }
        }
        return Math.max(1, Math.round(dmg));
      },
      applyOnHit: function (unit, target, finalDamage) {
        for (var k = 0; k < activeTraits.length; k++) {
          var t = activeTraits[k];
          if (typeof t.def.onHit === 'function') {
            t.def.onHit(unit, target, finalDamage, ctx);
          }
        }
      }
    };

    return ctx;
  }

  return {
    register: register,
    has: has,
    get: get,
    list: list,
    hash32: hash32,
    rollChance: rollChance,
    isTraitEnabled: isTraitEnabled,
    assertLoaded: assertLoaded,
    isSlowed: isSlowed,
    createContext: createContext
  };
}));
