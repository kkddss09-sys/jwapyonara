// 입력: 공격 유닛, 주 대상(target), 최종 피해량, 특성 컨텍스트(ctx) + 조합 연쇄 보너스
// 출력: hash32 확률 판정 후 다른 살아있는 적에게 연쇄 피해 적용(재귀 발동 없음)
(function (root, factory) {
  var core = (typeof module === 'object' && module.exports)
    ? require('./core.js')
    : root.LuckTraits;
  if (core) core.register('chain', factory());
  if (typeof module === 'object' && module.exports) module.exports = core;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  return {
    onHit: function (unit, target, finalDamage, ctx) {
      var cfg = ctx.getUnitTrait(unit, 'chain');
      var bonus = ctx.getChainBonus(unit);
      var baseChance = cfg && typeof cfg.chance === 'number' ? cfg.chance : 0;
      var totalChance = baseChance + (bonus ? bonus.addChance : 0);
      if (totalChance <= 0) return;

      var targets = cfg && Number.isInteger(cfg.targets) && cfg.targets > 0
        ? cfg.targets
        : (bonus && bonus.defaultTargets > 0 ? bonus.defaultTargets : 1);
      var ratio = cfg && typeof cfg.damageRatio === 'number' && cfg.damageRatio > 0
        ? cfg.damageRatio
        : (bonus && bonus.defaultDamageRatio > 0 ? bonus.defaultDamageRatio : 0.5);

      if (!ctx.rollChance('chain', unit, totalChance)) return;

      var enemies = ctx.state.enemies || [];
      var candidates = [];
      for (var i = 0; i < enemies.length; i++) {
        var e = enemies[i];
        if (!e || e.id === target.id || e.hp <= 0) continue;
        var dx = e.x - target.x;
        var dy = e.y - target.y;
        candidates.push({ enemy: e, distSq: dx * dx + dy * dy });
      }
      if (candidates.length === 0) return;

      candidates.sort(function (a, b) {
        if (a.distSq !== b.distSq) return a.distSq - b.distSq;
        return a.enemy.id - b.enemy.id;
      });

      var extraDmg = Math.max(1, Math.round(finalDamage * ratio));
      var limit = Math.min(targets, candidates.length);
      for (var c = 0; c < limit; c++) {
        candidates[c].enemy.hp -= extraDmg;
      }
    }
  };
}));
