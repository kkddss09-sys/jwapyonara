/*
 * [레고 조각] js/commander.js — 지휘관 직업 6종 및 5·10웨이브 직업 승급
 * 입력: createCommander({ bus, mods, tuning }) · select(직업id) · tick(dt) · restoreState(saved)
 *       이벤트 wave:started / wave:cleared / wave:enemiesUpdated / puzzle:cleared / defense:merged / defense:moved / enemy:killed
 * 출력: 보너스 합계표(mods) 값, defense:enemyDamaged(via:'job') · coin:gain · unit:buff · wave:heal · commander:promoted · hero:effect(그림용)
 *       getJob() · getStatus() · exportState() · restoreState(saved)
 * 켜고 끄기: bus.setEnabled('commander', false) 또는 파일 삭제 → 직업 없이 돈다
 */
(function (root) {
  'use strict';

  var JOBS = [
    { id: 'gunner', name: '포격대장', unlock: 1, verb: '퍼즐', color: '#ff6b5e', text: '선을 이은 칸 수만큼 맨 앞 적에게 포격!', tip: '길게 이을수록 포격이 많아져요' },
    { id: 'summoner', name: '행운소환사', unlock: 1, verb: '뽑기', color: '#b06bff', text: '4번째 뽑기마다 희귀 이상! 합성하면 코인도 받아요', tip: '4번째 뽑기는 희귀 이상이에요' },
    { id: 'tactician', name: '돌격전술가', unlock: 3, verb: '끌기', color: '#3fbf7a', text: '캐릭터를 끌어 옮기면 5초 동안 공격속도 폭발!', tip: '캐릭터를 끌어 옮기면 빨라져요' },
    { id: 'engineer', name: '성벽기술자', unlock: 1, verb: '수리', color: '#38bdf8', text: '웨이브를 넘길 때 성 체력 +1!', tip: '웨이브를 넘길 때마다 성이 회복돼요' },
    { id: 'sniper', name: '저격지휘관', unlock: 2, verb: '저격', color: '#f59e0b', text: '4초마다 체력이 가장 많은 적에게 큰 한 발!', tip: '4초마다 가장 튼튼한 적을 저격해요' },
    { id: 'merchant', name: '보물상인', unlock: 4, verb: '장사', color: '#ec4899', text: '적 5마리 처치마다 코인 +4!', tip: '적 5마리를 잡을 때마다 코인을 벌어요' }
  ];

  function byId(id) {
    for (var i = 0; i < JOBS.length; i++) if (JOBS[i].id === id) return JOBS[i];
    return null;
  }

  function calcPromoForWave(wave, waveCleared) {
    var w = Number(wave) || 0;
    var cleared = waveCleared ? w : Math.max(0, w - 1);
    if (cleared >= 10) return 2;
    if (cleared >= 5) return 1;
    return 0;
  }

  function createCommander(options) {
    var bus = options.bus;
    var mods = options.mods || { add: function () {}, clear: function () {}, get: function () { return 0; } };
    var t = Object.assign({
      shellPct: 0.65,
      mergeCoins: 2.5,
      rushRate: 0.7,
      rushSec: 5,
      rushCool: 9,
      rareEvery: 4,
      engineerHeal: 1,
      snipeInterval: 4,
      snipePct: 1.8,
      merchantEvery: 5,
      merchantCoins: 4,
      promoBonus: 0.25
    }, (options.tuning || {}).job || {});

    var job = null, waveHp = 40, enemies = [], shells = 0, shellTimer = 0, cool = {};
    var promoCount = 0, snipeTimer = t.snipeInterval, merchantKills = 0;

    function power() { return Math.max(0.1, 1 + mods.get('jobPower')); }

    function applyPromoMods(targetCount) {
      var next = Math.max(0, Math.min(2, Math.floor(Number(targetCount) || 0)));
      while (promoCount < next) {
        promoCount++;
        mods.add('commander', 'jobPower', t.promoBonus);
        // 행운소환사: 첫 승급부터 4번째 → 3번째 뽑기마다 희귀 이상
        if (promoCount === 1 && job && job.id === 'summoner') mods.add('commander', 'rareEvery', -1);
      }
    }

    bus.on('wave:started', function (e) {
      waveHp = e.payload.baseEnemyHp || e.payload.enemyHp || waveHp;
    }, 'commander');

    bus.on('wave:enemiesUpdated', function (e) {
      enemies = e.payload.enemies || [];
    }, 'commander');

    bus.on('puzzle:cleared', function (e) {
      var p = e.payload || {};
      if (p.isSword || p.type === 4) return;
      if (job && job.id === 'gunner') {
        var bonus = Math.round(mods.get('jobShellBonus') || 0);
        shells = Math.min(24, shells + p.length + bonus);
      }
    }, 'commander');

    bus.on('defense:merged', function (e) {
      if (job && job.id === 'summoner') {
        var bonus = Math.round(mods.get('jobMergeCoin') || 0);
        var coins = Math.max(1, Math.round(t.mergeCoins * e.payload.fromTier * power()) + bonus);
        bus.emit('coin:gain', { coins: coins, reason: 'merge', unitId: e.payload.newUnit.id });
      }
    }, 'commander');

    bus.on('defense:moved', function (e) {
      var id = e.payload.unitId;
      if (!job || job.id !== 'tactician' || cool[id] > 0) return;
      var coolCut = mods.get('jobRushCoolCut') || 0;
      var rateBonus = mods.get('jobRushRate') || 0;
      cool[id] = Math.max(2, t.rushCool - coolCut);
      bus.emit('unit:buff', { unitId: id, rate: (t.rushRate + rateBonus) * power(), sec: t.rushSec });
    }, 'commander');

    bus.on('enemy:killed', function () {
      if (!job || job.id !== 'merchant' || !bus.isEnabled('commander')) return;
      merchantKills++;
      var cut = Math.round(mods.get('jobMerchCut') || 0);
      var need = Math.max(2, t.merchantEvery - cut);
      while (merchantKills >= need) {
        merchantKills -= need;
        var extra = Math.round(mods.get('jobMerchCoin') || 0);
        var coins = Math.max(1, Math.round(t.merchantCoins * power()) + extra);
        bus.emit('coin:gain', { coins: coins, reason: 'merchant' });
      }
    }, 'commander');

    bus.on('wave:cleared', function (e) {
      var p = e.payload || {};
      var w = Number(p.wave) || 0;
      if (job && job.id === 'engineer' && bus.isEnabled('commander')) {
        var extraHeal = mods.get('jobEngHeal') || 0;
        var heal = Math.max(1, Math.round((t.engineerHeal + extraHeal) * power()) + (promoCount >= 1 ? 1 : 0));
        bus.emit('wave:heal', { amount: heal, reason: 'engineer' });
      }
      if ((w === 5 && promoCount < 1) || (w === 10 && promoCount < 2)) {
        applyPromoMods(w >= 10 ? 2 : 1);
        if (job && bus.isEnabled('commander')) {
          bus.emit('commander:promoted', {
            job: job,
            level: promoCount,
            bonusPct: Math.round(promoCount * t.promoBonus * 100),
            text: '직업 승급!'
          });
        }
      }
    }, 'commander');

    return {
      select: function (id) {
        job = byId(id);
        mods.clear('commander');
        shells = 0; shellTimer = 0; cool = {}; enemies = []; waveHp = 40;
        promoCount = 0; snipeTimer = t.snipeInterval; merchantKills = 0;
        if (job && job.id === 'summoner') mods.add('commander', 'rareEvery', t.rareEvery);
        return job;
      },
      getJob: function () { return bus.isEnabled('commander') ? job : null; },
      getStatus: function () {
        var c = {};
        for (var k in cool) if (Object.prototype.hasOwnProperty.call(cool, k)) c[k] = cool[k];
        return {
          job: bus.isEnabled('commander') ? job : null,
          shells: shells,
          cool: c,
          maxCool: t.rushCool,
          promoCount: promoCount,
          snipeTimer: snipeTimer,
          merchantKills: merchantKills
        };
      },
      exportState: function () {
        var c = {};
        for (var k in cool) if (Object.prototype.hasOwnProperty.call(cool, k)) c[k] = cool[k];
        return {
          shells: shells,
          cool: c,
          promoCount: promoCount,
          snipeTimer: snipeTimer,
          merchantKills: merchantKills
        };
      },
      restoreState: function (saved, wave, waveCleared) {
        var s = saved && typeof saved === 'object' ? saved : {};
        shells = Math.max(0, Math.floor(Number(s.shells) || 0));
        merchantKills = Math.max(0, Math.floor(Number(s.merchantKills) || 0));
        snipeTimer = typeof s.snipeTimer === 'number' && isFinite(s.snipeTimer) ? Math.max(0, s.snipeTimer) : t.snipeInterval;
        cool = {};
        if (s.cool && typeof s.cool === 'object') {
          for (var k in s.cool) {
            if (Object.prototype.hasOwnProperty.call(s.cool, k) && Number(s.cool[k]) > 0) {
              cool[k] = Number(s.cool[k]);
            }
          }
        }
        var targetPromo = calcPromoForWave(wave, waveCleared);
        if (typeof s.promoCount === 'number' && s.promoCount > targetPromo) {
          targetPromo = Math.min(2, Math.floor(s.promoCount));
        }
        applyPromoMods(targetPromo);
      },
      tick: function (dt) {
        for (var id in cool) if ((cool[id] -= dt) <= 0) delete cool[id];
        if (!bus.isEnabled('commander') || !job) return;

        if (job.id === 'gunner' && shells > 0) {
          // 적이 없으면 포탄을 아껴 둔다. 0.12초마다 한 발씩 맨 앞 적에게
          shellTimer -= dt;
          if (shellTimer <= 0) {
            var best = null;
            for (var i = 0; i < enemies.length; i++) {
              if (enemies[i].hp > 0 && (!best || enemies[i].progress > best.progress)) best = enemies[i];
            }
            if (best) {
              shells--;
              shellTimer = 0.12;
              var shellMult = Math.max(0.1, 1 + (mods.get('jobShellDmg') || 0));
              var dmg = Math.max(1, Math.round(waveHp * t.shellPct * power() * shellMult));
              best.hp -= dmg;
              bus.emit('hero:effect', { kind: 'shell', x: best.x, y: best.y });
              bus.emit('defense:enemyDamaged', { enemyId: best.id, damage: dmg, via: 'job' });
            }
          }
        }

        if (job.id === 'sniper') {
          snipeTimer -= dt;
          if (snipeTimer <= 0) {
            var strongest = null;
            for (var j = 0; j < enemies.length; j++) {
              if (enemies[j].hp > 0 && (!strongest || enemies[j].hp > strongest.hp)) strongest = enemies[j];
            }
            if (strongest) {
              var intervalCut = mods.get('jobSnipeCut') || 0;
              snipeTimer = Math.max(1.2, t.snipeInterval - intervalCut);
              var snipeMult = Math.max(0.1, 1 + (mods.get('jobSnipeDmg') || 0));
              var sdmg = Math.max(1, Math.round(waveHp * t.snipePct * power() * snipeMult));
              strongest.hp -= sdmg;
              bus.emit('hero:effect', { kind: 'snipe', x: strongest.x, y: strongest.y });
              bus.emit('defense:enemyDamaged', { enemyId: strongest.id, damage: sdmg, via: 'job' });
            } else {
              snipeTimer = 0;
            }
          }
        }
      }
    };
  }

  var api = { createCommander: createCommander, JOBS: JOBS, byId: byId, calcPromoForWave: calcPromoForWave };
  root.CoordCommander = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
