/*
 * [레고 조각] js/commander.js — 지휘관 직업 3종
 * 입력: createCommander({ bus, mods, tuning }) · select(직업id) · tick(dt) · 이벤트 puzzle:cleared / defense:merged / defense:moved / wave:enemiesUpdated
 * 출력: 보너스 합계표(mods) 값, defense:enemyDamaged(via:'job') · coin:gain · unit:buff · hero:effect(그림용)
 * 켜고 끄기: bus.setEnabled('commander', false) 또는 파일 삭제 → 직업 없이 돈다
 */
(function (root) {
  'use strict';

  var JOBS = [
    { id: 'gunner', name: '포격대장', unlock: 1, verb: '퍼즐', color: '#ff6b5e', text: '선을 이은 칸 수만큼 맨 앞 적에게 포격!', tip: '길게 이을수록 포격이 많아져요' },
    { id: 'summoner', name: '행운소환사', unlock: 1, verb: '뽑기', color: '#b06bff', text: '4번째 뽑기마다 희귀 이상! 합성하면 코인도 받아요', tip: '4번째 뽑기는 희귀 이상이에요' },
    { id: 'tactician', name: '돌격전술가', unlock: 3, verb: '끌기', color: '#3fbf7a', text: '캐릭터를 끌어 옮기면 5초 동안 공격속도 폭발!', tip: '캐릭터를 끌어 옮기면 빨라져요' }
  ];

  function byId(id) {
    for (var i = 0; i < JOBS.length; i++) if (JOBS[i].id === id) return JOBS[i];
    return null;
  }

  function createCommander(options) {
    var bus = options.bus;
    var mods = options.mods || { add: function () {}, clear: function () {}, get: function () { return 0; } };
    var t = Object.assign({ shellPct: 0.65, mergeCoins: 2.5, rushRate: 0.7, rushSec: 5, rushCool: 9, rareEvery: 4 }, (options.tuning || {}).job || {});
    var job = null, waveHp = 40, enemies = [], shells = 0, shellTimer = 0, cool = {};

    function power() { return 1 + mods.get('jobPower'); }

    bus.on('wave:started', function (e) { waveHp = e.payload.baseEnemyHp || e.payload.enemyHp || waveHp; }, 'commander');
    bus.on('wave:enemiesUpdated', function (e) { enemies = e.payload.enemies || []; }, 'commander');

    bus.on('puzzle:cleared', function (e) {
      var p = e.payload || {};
      if (p.isSword || p.type === 4) return;
      if (job && job.id === 'gunner') shells = Math.min(24, shells + p.length);
    }, 'commander');

    bus.on('defense:merged', function (e) {
      if (job && job.id === 'summoner') {
        bus.emit('coin:gain', { coins: Math.round(t.mergeCoins * e.payload.fromTier * power()), reason: 'merge', unitId: e.payload.newUnit.id });
      }
    }, 'commander');

    bus.on('defense:moved', function (e) {
      var id = e.payload.unitId;
      if (!job || job.id !== 'tactician' || cool[id] > 0) return;
      cool[id] = t.rushCool;
      bus.emit('unit:buff', { unitId: id, rate: t.rushRate * power(), sec: t.rushSec });
    }, 'commander');

    return {
      select: function (id) {
        job = byId(id);
        mods.clear('commander');
        shells = 0; shellTimer = 0; cool = {}; enemies = []; waveHp = 40;
        if (job && job.id === 'summoner') mods.add('commander', 'rareEvery', t.rareEvery);
        return job;
      },
      getJob: function () { return bus.isEnabled('commander') ? job : null; },
      getStatus: function () {
        var c = {};
        for (var k in cool) if (Object.prototype.hasOwnProperty.call(cool, k)) c[k] = cool[k];
        return { job: bus.isEnabled('commander') ? job : null, shells: shells, cool: c, maxCool: t.rushCool };
      },
      tick: function (dt) {
        for (var id in cool) if ((cool[id] -= dt) <= 0) delete cool[id];
        if (!shells || !bus.isEnabled('commander')) return;
        // 적이 없으면 포탄을 아껴 둔다. 0.12초마다 한 발씩 맨 앞 적에게
        shellTimer -= dt;
        if (shellTimer > 0) return;
        var best = null;
        for (var i = 0; i < enemies.length; i++) {
          if (enemies[i].hp > 0 && (!best || enemies[i].progress > best.progress)) best = enemies[i];
        }
        if (!best) return;
        shells--;
        shellTimer = 0.12;
        var dmg = Math.max(1, Math.round(waveHp * t.shellPct * power())); // 그 웨이브 보통 적 체력의 몇 할
        best.hp -= dmg;
        bus.emit('hero:effect', { kind: 'shell', x: best.x, y: best.y });
        bus.emit('defense:enemyDamaged', { enemyId: best.id, damage: dmg, via: 'job' });
      }
    };
  }

  var api = { createCommander: createCommander, JOBS: JOBS, byId: byId };
  root.CoordCommander = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
