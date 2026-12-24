// 입력: 공격 유닛, 특성 컨텍스트(ctx)
// 출력: 판 위 조건 태그(불+번개) 충족 시 targetTag 유닛에 연쇄 확률 보너스 제공
(function (root, factory) {
  var core = (typeof module === 'object' && module.exports)
    ? require('./core.js')
    : root.LuckTraits;
  if (core) core.register('combo-overload', factory());
  if (typeof module === 'object' && module.exports) module.exports = core;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  return {
    getChainBonus: function (unit, ctx) {
      var cfg = ctx.getComboConfig('combo-overload');
      if (!cfg) return null;
      if (!ctx.hasTagCombo(cfg.requireTags, cfg.minCount)) return null;
      if (ctx.getUnitTag(unit) !== cfg.targetTag) return null;
      return {
        addChance: typeof cfg.addChance === 'number' ? cfg.addChance : 0,
        defaultTargets: Number.isInteger(cfg.defaultTargets) ? cfg.defaultTargets : 1,
        defaultDamageRatio: typeof cfg.defaultDamageRatio === 'number' ? cfg.defaultDamageRatio : 0.5
      };
    }
  };
}));
