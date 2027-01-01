/*
 * [레고 조각] js/hero-skill.js — 캐릭터 능력 계산
 * 입력: createHeroSkill({ bus, mods, rng, byId(id), tierStats })
 *       fire({ unit, target, enemies, units, hit(적, 피해, 종류) }) · tick(dt, units, enemies) · wave:cleared
 * 출력: stat(unit, units) → { dmg(한 발), fireRate, range, aim, color }, hit 호출, 이벤트 enemy:effect·coin:gain·hero:effect(그림용)
 * 켜고 끄기: bus.setEnabled('hero', false) 또는 파일 삭제 → defense-map이 기본 공격을 쓴다
 * 새 능력 넣기: ABILITY에 함수 하나 추가하고 hero-data.js의 ability에 이름을 적는다
 */
(function (root) {
  'use strict';

  function near(a, b, r) { var dx = a.x - b.x, dy = a.y - b.y; return dx * dx + dy * dy <= r * r; }

  function createHeroSkill(options) {
    var bus = options.bus;
    var rng = options.rng || Math.random;
    var mods = options.mods || { get: function () { return 0; } };
    var byId = options.byId;
    var tierStats = options.tierStats || {};
    var lastUnits = [];

    function power(def) { return def.power * Math.max(0, 1 + mods.get('ability')); }
    function effect(e, kind, amount, sec) {
      bus.emit('enemy:effect', { enemyId: e.id, kind: kind, amount: amount, sec: sec, boss: Boolean(e.boss) });
    }
    function show(kind, data) { data.kind = kind; bus.emit('hero:effect', data); }
    function blast(c, center, radius, dmg, via) {
      for (var i = 0; i < c.enemies.length; i++) {
        var e = c.enemies[i];
        if (e.hp > 0 && near(e, center, radius)) c.hit(e, dmg, via);
      }
    }

    // c = { unit, target, enemies, hit, dmg, def }
    var ABILITY = {
      slow: function (c) { c.hit(c.target, c.dmg); effect(c.target, 'slow', Math.min(0.7, power(c.def)), 1.6); },
      crit: function (c) {
        var big = rng() < power(c.def);
        c.hit(c.target, c.dmg * (big ? 3 : 1), big ? 'crit' : undefined);
      },
      splash: function (c) {
        var at = { x: c.target.x, y: c.target.y }, main = c.target;
        c.hit(main, c.dmg);
        for (var i = 0; i < c.enemies.length; i++) {
          var e = c.enemies[i];
          if (e !== main && e.hp > 0 && near(e, at, 0.62)) c.hit(e, c.dmg * power(c.def), 'splash');
        }
        show('boom', { x: at.x, y: at.y, r: 0.62 });
      },
      snipe: function (c) { c.hit(c.target, c.dmg * (c.target.boss ? 1 + power(c.def) : 1), 'snipe'); },
      chain: function (c) {
        c.hit(c.target, c.dmg);
        var from = c.target, used = [from], pts = [{ x: from.x, y: from.y }];
        for (var n = 0; n < 2; n++) {
          var best = null, bd = 1.1 * 1.1;
          for (var i = 0; i < c.enemies.length; i++) {
            var e = c.enemies[i];
            if (e.hp <= 0 || used.indexOf(e) !== -1) continue;
            var d = (e.x - from.x) * (e.x - from.x) + (e.y - from.y) * (e.y - from.y);
            if (d < bd) { bd = d; best = e; }
          }
          if (!best) break;
          c.hit(best, c.dmg * power(c.def), 'chain');
          used.push(best); pts.push({ x: best.x, y: best.y }); from = best;
        }
        if (pts.length > 1) show('chain', { pts: pts });
      },
      meteor: function (c) {
        c.unit.shots = (c.unit.shots || 0) + 1;
        if (c.unit.shots % 4 !== 0) { c.hit(c.target, c.dmg); return; }
        var at = { x: c.target.x, y: c.target.y };
        c.hit(c.target, 0.01, 'aim');
        blast(c, at, 0.95, c.dmg * power(c.def), 'meteor');
        show('meteor', { x: at.x, y: at.y, r: 0.95 });
      },
      burn: function (c) {
        c.hit(c.target, c.dmg);
        var perSec = c.dmg * power(c.def);
        for (var i = 0; i < c.enemies.length; i++) {
          if (c.enemies[i].hp > 0 && near(c.enemies[i], c.target, 0.5)) effect(c.enemies[i], 'burn', perSec, 3);
        }
        show('fire', { x: c.target.x, y: c.target.y });
      }
    };

    function aura(unit, units) {
      var best = 0;
      for (var i = 0; i < units.length; i++) {
        var u = units[i];
        if (u === unit || !u.kind) continue;
        var def = byId(u.kind);
        if (def && def.ability === 'aura' && Math.abs(u.col - unit.col) <= 1 && Math.abs(u.row - unit.row) <= 1) best = Math.max(best, power(def));
      }
      return best; // 토끼 여러 마리가 붙어도 가장 센 응원 하나만
    }

    bus.on('wave:cleared', function () {
      for (var i = 0; i < lastUnits.length; i++) {
        var u = lastUnits[i], def = u.kind && byId(u.kind);
        if (def && def.ability === 'coin') bus.emit('coin:gain', { coins: Math.round(power(def)), reason: 'pig', unitId: u.id });
      }
    }, 'hero');

    return {
      stat: function (unit, units) {
        var def = byId(unit.kind);
        if (!def) return null;
        var base = tierStats[def.tier] || { dps: 18, fireRate: 1.5, range: 2.4 };
        var rate = base.fireRate * def.rate;
        return {
          name: def.name, color: def.color, def: def,
          dmg: (base.dps * def.dps * Math.max(0.1, 1 + mods.get('dmg'))) / rate,
          fireRate: rate * Math.max(0.1, 1 + mods.get('rate') + aura(unit, units)),
          range: Math.max(0.5, base.range + def.range + mods.get('range')),
          aim: def.ability === 'snipe' ? 'strong' : 'first'
        };
      },
      fire: function (c) {
        c.def = byId(c.unit.kind);
        c.dmg = c.stat.dmg;
        // 누구에게나 붙는 치명타(스킬 '급소 찾기')
        if (c.def.ability !== 'crit' && mods.get('crit') > 0 && rng() < mods.get('crit')) c.dmg *= 2;
        (ABILITY[c.def.ability] || function () { c.hit(c.target, c.dmg); })(c);
      },
      tick: function (dt, units, enemies) {
        lastUnits = units;
        for (var i = 0; i < units.length; i++) {
          var u = units[i], def = u.kind && byId(u.kind);
          if (!def || def.ability !== 'freeze' || !enemies.length) continue;
          u.clock = (u.clock || 0) + dt;
          if (u.clock < 8) continue;
          u.clock = 0;
          enemies.forEach(function (e) { effect(e, 'stun', 1, power(def)); });
          show('freeze', { unitId: u.id, col: u.col, row: u.row });
        }
      },
      reset: function () { lastUnits = []; }
    };
  }

  var api = { createHeroSkill: createHeroSkill };
  root.CoordHeroSkill = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
