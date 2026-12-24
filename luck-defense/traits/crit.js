// 입력: 공격 유닛, 주 대상(target), 현재 피해량(dmg), 특성 컨텍스트(ctx)
// 출력: hash32 확률 판정 후 치명타 배율(mult)이 적용된 피해량 반환
(function (root, factory) {
  var core = (typeof module === 'object' && module.exports)
    ? require('./core.js')
    : root.LuckTraits;
  if (core) core.register('crit', factory());
  if (typeof module === 'object' && module.exports) module.exports = core;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  return {
    modifyDamage: function (unit, _target, dmg, ctx) {
      var cfg = ctx.getUnitTrait(unit, 'crit');
      if (!cfg) return dmg;
      var chance = typeof cfg.chance === 'number' ? cfg.chance : 0;
      var mult = typeof cfg.mult === 'number' ? cfg.mult : 1;
      if (chance <= 0 || mult <= 1) return dmg;
      if (ctx.rollChance('crit', unit, chance)) {
        return dmg * mult;
      }
      return dmg;
    }
  };
}));
