// 입력: 공격 유닛, 주 대상(target), 최종 피해량, 특성 컨텍스트(ctx)
// 출력: 대상 주변 radius(px) 내 다른 살아있는 적에게 damageRatio 비율의 추가 피해(재귀 발동 없음)
(function (root, factory) {
  var core = (typeof module === 'object' && module.exports)
    ? require('./core.js')
    : root.LuckTraits;
  if (core) core.register('splash', factory());
  if (typeof module === 'object' && module.exports) module.exports = core;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  return {
    onHit: function (unit, target, finalDamage, ctx) {
      var cfg = ctx.getUnitTrait(unit, 'splash');
      if (!cfg) return;
      var radius = typeof cfg.radius === 'number' ? cfg.radius : 0;
      var ratio = typeof cfg.damageRatio === 'number' ? cfg.damageRatio : 0;
      if (radius <= 0 || ratio <= 0) return;

      var rSq = radius * radius;
      var extraDmg = Math.max(1, Math.round(finalDamage * ratio));
      var enemies = ctx.state.enemies || [];
      for (var i = 0; i < enemies.length; i++) {
        var e = enemies[i];
        if (!e || e.id === target.id || e.hp <= 0) continue;
        var dx = e.x - target.x;
        var dy = e.y - target.y;
        if (dx * dx + dy * dy <= rSq) {
          e.hp -= extraDmg;
        }
      }
    }
  };
}));
