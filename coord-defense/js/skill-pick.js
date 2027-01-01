/*
 * [레고 조각] js/skill-pick.js — 웨이브를 넘길 때 스킬 3택1
 * 입력: createSkillPick({ bus, mods, rng, getLevel(), hasJob() }) · wave:cleared { wave, totalWaves } · pick(스킬id)
 * 출력: skill:offered { choices } · skill:picked { skill, count } · 보너스 합계표(mods) · 즉시 효과(coin:gain·wave:heal·defense:grant)
 * 켜고 끄기: bus.setEnabled('skill', false) 또는 파일 삭제 → 고르기 없이 바로 다음 웨이브
 */
(function (root) {
  'use strict';

  // add: 보너스 합계표에 더할 값 / emit: 고르는 순간 보낼 소식 / max: 한 판에 고를 수 있는 횟수
  var SKILLS = [
    { id: 'power', icon: '💪', name: '화력 강화', text: '모두 공격력 +12%', max: 5, add: { dmg: 0.12 } },
    { id: 'speed', icon: '⚡', name: '속사 훈련', text: '모두 공격속도 +12%', max: 5, add: { rate: 0.12 } },
    { id: 'range', icon: '🔭', name: '망원경', text: '모두 사거리 증가', max: 2, add: { range: 0.35 } },
    { id: 'crit', icon: '🎯', name: '급소 찾기', text: '10% 확률로 피해 2배', max: 4, add: { crit: 0.1 } },
    { id: 'cheap', icon: '🏷️', name: '단골 할인', text: '뽑기 값 -3 코인', max: 3, add: { summonCut: 3 } },
    { id: 'puzzle', icon: '🧩', name: '금빛 퍼즐', text: '퍼즐 코인 +20%', max: 3, add: { puzzleCoin: 0.2 } },
    { id: 'supply', icon: '📦', name: '보급 상자', text: '지금 바로 코인 +22', max: 9, emit: ['coin:gain', { coins: 22, reason: 'skill' }] },
    { id: 'repair', icon: '🧱', name: '성벽 수리', text: '성 체력 +3', max: 9, emit: ['wave:heal', { amount: 3 }] },
    { id: 'luck', icon: '🍀', name: '행운 부적', text: '희귀·전설 확률 1.5배', max: 2, add: { luck: 0.5 } },
    { id: 'hunter', icon: '👑', name: '보스 사냥꾼', text: '보스에게 피해 +50%', max: 2, add: { bossDmg: 0.5 } },
    { id: 'job', icon: '🎖️', name: '지휘관 특기', text: '내 직업 능력 +40%', max: 3, needJob: true, add: { jobPower: 0.4 } },
    { id: 'study', icon: '📘', name: '능력 연구', text: '캐릭터 고유 능력 +25%', max: 3, unlock: 5, add: { ability: 0.25 } },
    { id: 'helper', icon: '🎁', name: '지원군', text: '희귀 캐릭터 1명 바로 도착', max: 3, unlock: 6, emit: ['defense:grant', { tier: 2, fallbackCoins: 30 }] }
  ];

  function createSkillPick(options) {
    var bus = options.bus;
    var rng = options.rng || Math.random;
    var mods = options.mods;
    var getLevel = options.getLevel || function () { return 99; };
    var hasJob = options.hasJob || function () { return true; };
    var taken = {}, choices = null;

    function offer() {
      var allOpen = Boolean(root.CoordUnlockAll && root.CoordUnlockAll.isEnabled(bus));
      var list = SKILLS.filter(function (s) {
        return (allOpen || (s.unlock || 1) <= getLevel()) && (taken[s.id] || 0) < s.max && (!s.needJob || hasJob()) && (mods || !s.add);
      });
      choices = [];
      while (choices.length < 3 && list.length) choices.push(list.splice(Math.floor(rng() * list.length), 1)[0]);
      if (!choices.length) { choices = null; return; }
      bus.emit('skill:offered', { choices: choices.slice() });
    }

    bus.on('wave:cleared', function (e) {
      if (e.payload.wave < (e.payload.totalWaves || 10) || (e.payload.endless && e.payload.wave % 3 === 0)) offer();
    }, 'skill');
    bus.on('module:toggled', function (e) {
      if (e.payload.module === 'skill' && !e.payload.enabled && choices) { choices = null; bus.emit('skill:closed', {}); }
    });

    return {
      isOpen: function () { return Boolean(choices); },
      getChoices: function () { return choices ? choices.slice() : []; },
      getTaken: function () { return Object.assign({}, taken); },
      pick: function (id) {
        var s = choices && choices.filter(function (c) { return c.id === id; })[0];
        if (!s) return false;
        choices = null;
        taken[id] = (taken[id] || 0) + 1;
        for (var k in s.add || {}) mods.add('skill', k, s.add[k]);
        if (s.emit) bus.emit(s.emit[0], Object.assign({}, s.emit[1]));
        bus.emit('skill:picked', { skill: s, count: taken[id] });
        return true;
      },
      restoreTaken: function (savedTaken) {
        taken = {};
        choices = null;
        if (mods) mods.clear('skill');
        if (!savedTaken || typeof savedTaken !== 'object') return;
        for (var id in savedTaken) {
          var count = Math.max(0, Math.floor(Number(savedTaken[id]) || 0));
          if (!count) continue;
          var s = SKILLS.filter(function (x) { return x.id === id; })[0];
          if (!s) continue;
          taken[id] = count;
          if (mods && s.add) {
            for (var k in s.add) mods.add('skill', k, s.add[k] * count);
          }
        }
      },
      restoreChoices: function (savedIds) {
        if (!Array.isArray(savedIds) || !savedIds.length) { choices = null; return false; }
        var restored = [];
        for (var i = 0; i < savedIds.length; i++) {
          var s = SKILLS.filter(function (x) { return x.id === savedIds[i]; })[0];
          if (s) restored.push(s);
        }
        if (!restored.length) { choices = null; return false; }
        choices = restored;
        bus.emit('skill:offered', { choices: choices.slice(), resumed: true });
        return true;
      },
      reset: function () { taken = {}; choices = null; if (mods) mods.clear('skill'); }
    };
  }

  var api = { createSkillPick: createSkillPick, SKILLS: SKILLS };
  root.CoordSkillPick = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
