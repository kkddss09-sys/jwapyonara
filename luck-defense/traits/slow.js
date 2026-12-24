// 입력: 적 객체(enemy), 공격 유닛, 특성 컨텍스트(ctx)
// 출력: 적에게 slowMult·slowUntilTick 저장(겹치면 강한 것 하나, enemy.speed 불변) 및 이동 배율 반환
(function (root, factory) {
  var core = (typeof module === 'object' && module.exports)
    ? require('./core.js')
    : root.LuckTraits;
  if (core) core.register('slow', factory());
  if (typeof module === 'object' && module.exports) module.exports = core;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  return {
    getMoveMult: function (enemy, ctx) {
      return ctx.isSlowed(enemy) ? enemy.slowMult : 1;
    },

    onHit: function (unit, target, _finalDamage, ctx) {
      var cfg = ctx.getUnitTrait(unit, 'slow');
      if (!cfg || !target) return;
      var rate = typeof cfg.rate === 'number' ? cfg.rate : 0;
      var durationSec = typeof cfg.durationSec === 'number' ? cfg.durationSec : 0;
      if (rate <= 0 || rate >= 1 || durationSec <= 0) return;

      var tickMs = (ctx.rules && typeof ctx.rules.tickMs === 'number' && ctx.rules.tickMs > 0) ? ctx.rules.tickMs : 50;
      var durationTicks = Math.max(1, Math.round((durationSec * 1000) / tickMs));
      var newMult = Number((1 - rate).toFixed(4));
      var newUntil = ctx.state.tick + durationTicks;

      var active = ctx.isSlowed(target);
      if (!active || newMult < target.slowMult) {
        target.slowMult = newMult;
        target.slowUntilTick = newUntil;
      } else if (newMult === target.slowMult) {
        target.slowUntilTick = Math.max(target.slowUntilTick, newUntil);
      }
    }
  };
}));
