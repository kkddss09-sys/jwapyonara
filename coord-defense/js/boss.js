/*
 * [레고 조각] js/boss.js — 보스 2마리와 고유 능력
 * 입력: createBoss({ bus, tuning }) · forWave(웨이브) · onHit(적, 피해) · onDeath(적) · tick(적, dt)
 * 출력: 보스 설명표(체력 배수·속도 배수·새면 깎이는 체력·안내 글), 막기 상태(적.guard: 받는 피해 배율), 죽을 때 나오는 새끼 목록
 * 켜고 끄기: bus.setEnabled('boss', false) 또는 파일 삭제 → 보스 없이 보통 적만 나온다
 */
(function (root) {
  'use strict';

  var BOSSES = {
    5: { id: 'jelly', name: '젤리 대왕', hp: 9, speed: 0.62, leak: 5, split: 3, text: '쓰러지면 셋으로 갈라져요!', tip: '출구에서 멀 때 미리 잡거나 광역 캐릭터를 모으세요.' },
    10: { id: 'knight', name: '유령 기사단장', hp: 14, speed: 0.55, leak: 10, guardEvery: 6, guardSec: 2, guard: 0.3, text: '방패를 들면 피해가 줄어요!', tip: '방패가 내려간 6초 동안 화력을 집중하세요.' }
  };

  function createBoss(options) {
    var bus = options && options.bus;
    var hpMul = (options && options.tuning && options.tuning.bossHp) || {};
    function on() { return !bus || bus.isEnabled('boss'); }

    return {
      forWave: function (wave) {
        var b = BOSSES[wave] || (wave > 10 && wave % 5 === 0 ? BOSSES[wave % 10 === 5 ? 5 : 10] : null);
        if (!b || !on()) return null;
        var copy = Object.assign({}, b);
        if (hpMul[wave]) copy.hp = hpMul[wave];
        else if (wave > 10) copy.hp = BOSSES[wave % 10 === 5 ? 5 : 10].hp;
        return copy;
      },
      onHit: function (en, dmg) { return en.guard ? dmg * en.guard : dmg; },
      tick: function (en, dt) {
        var s = en.boss;
        if (!s || !s.guardEvery) return;
        en.guardClock = ((en.guardClock || 0) + dt) % (s.guardEvery + s.guardSec);
        en.guard = on() && en.guardClock > s.guardEvery ? s.guard : 0;
      },
      // 젤리 대왕: 자리 앞뒤로 새끼가 나온다(hp는 보통 적의 배수)
      onDeath: function (en) {
        var list = [], n = (en.boss && en.boss.split) || 0;
        for (var i = 0; i < n; i++) list.push({ hp: 1, progress: Math.max(0, en.progress - i * 0.035) });
        return list;
      }
    };
  }

  var api = { createBoss: createBoss, BOSSES: BOSSES };
  root.CoordBoss = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
