/*
 * [레고 조각 6] js/wave-loop.js — 1~10웨이브 적 출현·이동·슬로우 모션·승패 판정
 * 입력: puzzle:dragStart/End, nuke:warning/impact, defense:enemyDamaged, 시간 흐름(dt)
 * 출력: wave:started, wave:cleared, wave:enemiesUpdated, wave:stateChanged, puzzle:autoCoin, game:over
 *       enemy:killed, boss:appeared, boss:defeated. 선택 입력: opts.boss(보스 조각), opts.status(느려짐·화상 조각), wave:heal { amount }
 * 켜고 끄기: bus.setEnabled('wave', false) 시 적 출현·패배 없는 연습 모드
 */
(function (root) {
  'use strict';

  var PATH_WAYPOINTS = [
    { x: 0.22, y: 0.35 },
    { x: 3.68, y: 0.35 },
    { x: 3.68, y: 3.65 },
    { x: 0.22, y: 3.65 }
  ];

  function computePathSegments(pts) {
    var segs = [];
    var total = 0;
    for (var i = 0; i < pts.length - 1; i++) {
      var dx = pts[i + 1].x - pts[i].x;
      var dy = pts[i + 1].y - pts[i].y;
      var len = Math.sqrt(dx * dx + dy * dy);
      segs.push({ x1: pts[i].x, y1: pts[i].y, x2: pts[i + 1].x, y2: pts[i + 1].y, len: len });
      total += len;
    }
    return { segs: segs, total: total };
  }

  var PATH_DATA = computePathSegments(PATH_WAYPOINTS);

  function getPointAtProgress(progress) {
    var clamped = Math.max(0, Math.min(1, progress));
    var targetDist = clamped * PATH_DATA.total;
    var acc = 0;
    for (var i = 0; i < PATH_DATA.segs.length; i++) {
      var s = PATH_DATA.segs[i];
      if (acc + s.len >= targetDist || i === PATH_DATA.segs.length - 1) {
        var localT = s.len > 0 ? (targetDist - acc) / s.len : 0;
        return {
          x: s.x1 + (s.x2 - s.x1) * localT,
          y: s.y1 + (s.y2 - s.y1) * localT
        };
      }
      acc += s.len;
    }
    return { x: PATH_WAYPOINTS[0].x, y: PATH_WAYPOINTS[0].y };
  }

  function createWaveLoop(options) {
    var opts = options || {};
    var bus = opts.bus;
    var tuning = opts.tuning || root.TUNING_DATA || {};

    var bossPart = opts.boss || null;
    var status = opts.status || null;
    var difficulty = opts.difficulty || null;
    var slowGauge = opts.slowGauge || null;
    var getJobId = typeof opts.getJobId === 'function' ? opts.getJobId : null;
    var bossSpec = null; // 이번 웨이브에 아직 안 나온 보스

    var totalWaves = tuning.totalWaves || 10;
    var waveDurationSec = tuning.waveDurationSec || 20;
    var waveBaseCount = tuning.waveBaseCount || 6;
    var waveCountGrowth = tuning.waveCountGrowth || 1;
    var waveBaseHp = tuning.waveBaseHp || 40;
    var waveHpGrowth = tuning.waveHpGrowth || 1.28;
    var enemyBaseSpeed = tuning.enemyBaseSpeed || 0.14;
    var startLives = tuning.startLives || 10;
    var puzzleSlowScale = tuning.puzzleSlowScale !== undefined ? tuning.puzzleSlowScale : 0.25;
    var nukeSlowScale = tuning.nukeSlowScale !== undefined ? tuning.nukeSlowScale : 0.30;
    var autoCoinPerSec = tuning.autoCoinPerSec || 2;

    var wave = 0;
    var lives = startLives;
    var enemies = [];
    var nextEnemyId = 1;
    var spawnedInWave = 0;
    var totalInWave = 0;
    var waveHp = waveBaseHp;
    var spawnTimer = 0;
    var spawnInterval = 1;
    var waveGapTimer = 0;
    var running = false;
    var gameOver = false;
    var victory = false;
    var puzzleDragging = false;
    var nukeActive = false;
    var autoCoinAcc = 0;

    function getTimeScale() {
      var scale = 1.0;
      if (puzzleDragging && (!slowGauge || slowGauge.canSlow())) {
        scale = Math.min(scale, puzzleSlowScale);
      }
      if (nukeActive) {
        scale = Math.min(scale, nukeSlowScale);
      }
      return scale;
    }

    function emitState() {
      if (!bus) return;
      bus.emit('wave:stateChanged', {
        wave: wave,
        totalWaves: totalWaves,
        lives: lives,
        maxLives: startLives,
        timeScale: getTimeScale(),
        running: running,
        gameOver: gameOver,
        victory: victory
      });
    }

    function startWave(waveNum) {
      wave = waveNum;
      spawnedInWave = 0;
      totalInWave = waveBaseCount + (wave - 1) * waveCountGrowth;
      var activeGrowth = difficulty ? difficulty.get().waveHpGrowth : waveHpGrowth;
      var normalHp = Math.round(waveBaseHp * Math.pow(waveHpGrowth, wave - 1));
      waveHp = Math.round(waveBaseHp * Math.pow(activeGrowth, wave - 1));
      spawnInterval = (waveDurationSec * 0.72) / Math.max(1, totalInWave);
      spawnTimer = 0.2;
      bossSpec = bossPart ? bossPart.forWave(wave) : null;

      if (bus) {
        bus.setWave(wave);
        bus.emit('wave:started', {
          wave: wave,
          totalWaves: totalWaves,
          enemyCount: totalInWave,
          enemyHp: waveHp,
          baseEnemyHp: normalHp
        });
      }
      emitState();
    }

    function startGame() {
      wave = 0;
      lives = startLives;
      enemies = [];
      bossSpec = null;
      nextEnemyId = 1;
      running = true;
      gameOver = false;
      victory = false;
      puzzleDragging = false;
      nukeActive = false;
      autoCoinAcc = 0;
      waveGapTimer = 0;
      if (slowGauge) slowGauge.reset();

      if (bus && !bus.isEnabled('wave')) {
        emitState();
        return;
      }
      startWave(1);
    }

    function addEnemy(hp, progress, boss) {
      var pos = getPointAtProgress(progress);
      var en = {
        id: nextEnemyId++, hp: hp, maxHp: hp, progress: progress, x: pos.x, y: pos.y,
        boss: boss || null, guard: 0, speed: boss ? boss.speed : 1, leak: boss ? boss.leak : 1
      };
      enemies.push(en);
      return en;
    }

    function spawnEnemy() {
      addEnemy(waveHp, 0, null);
      spawnedInWave++;
      // 보스는 웨이브 중간에 나온다
      if (bossSpec && spawnedInWave >= Math.ceil(totalInWave / 2)) {
        var b = addEnemy(Math.round(waveHp * bossSpec.hp), 0, bossSpec);
        if (bus) bus.emit('boss:appeared', { enemyId: b.id, id: bossSpec.id, name: bossSpec.name, text: bossSpec.text });
        bossSpec = null;
      }
    }

    function killEnemy(index) {
      var en = enemies[index];
      enemies.splice(index, 1);
      if (status) status.remove(en.id);
      if (bus) {
        bus.emit('enemy:killed', { enemyId: en.id, boss: Boolean(en.boss) });
        if (en.boss) bus.emit('boss:defeated', { id: en.boss.id, name: en.boss.name, x: en.x, y: en.y });
      }
      if (bossPart && en.boss) {
        bossPart.onDeath(en).forEach(function (c) { addEnemy(Math.round(waveHp * c.hp), c.progress, null); });
      }
    }

    function finishGame(isVictory) {
      running = false;
      gameOver = true;
      victory = isVictory;
      var practice = bus ? !bus.isEnabled('defense') || !bus.isEnabled('wave') : false;
      var diff = difficulty ? difficulty.get() : null;
      if (bus) {
        bus.emit('game:over', {
          victory: isVictory,
          wave: wave,
          lives: lives,
          practiceMode: practice,
          diffId: diff ? diff.id : 'normal',
          xpMult: diff ? diff.xpMult : 1,
          jobId: getJobId ? getJobId() : ''
        });
      }
      emitState();
    }

    function tick(dt) {
      if (!running || gameOver) return;

      var prevScale = getTimeScale();
      if (slowGauge) slowGauge.tick(dt);
      if (getTimeScale() !== prevScale) emitState();

      // 퍼즐 조각이 꺼졌을 때 자동 코인 지급
      if (bus && !bus.isEnabled('puzzle')) {
        puzzleDragging = false;
        autoCoinAcc += autoCoinPerSec * dt;
        if (autoCoinAcc >= 1) {
          var whole = Math.floor(autoCoinAcc);
          autoCoinAcc -= whole;
          bus.emit('puzzle:autoCoin', { coinsEarned: whole });
        }
      }

      // 웨이브 조각이 꺼졌을 때는 연습 모드 (적 스폰 없음)
      if (bus && !bus.isEnabled('wave')) {
        return;
      }

      var scale = getTimeScale();
      var scaledDt = dt * scale;

      if (waveGapTimer > 0) {
        waveGapTimer -= dt;
        if (waveGapTimer <= 0 && wave < totalWaves) {
          startWave(wave + 1);
        }
        return;
      }

      // 적 스폰
      if (spawnedInWave < totalInWave) {
        spawnTimer -= scaledDt;
        if (spawnTimer <= 0) {
          spawnEnemy();
          spawnTimer = spawnInterval;
        }
      }

      if (status) status.tick(scaledDt); // 화상으로 쓰러질 수 있어 이동보다 먼저

      // 적 이동 및 탈출 처리
      var defenseEnabled = !bus || bus.isEnabled('defense');
      for (var i = enemies.length - 1; i >= 0; i--) {
        var en = enemies[i];
        if (en.boss && bossPart) bossPart.tick(en, scaledDt);
        en.progress += enemyBaseSpeed * scaledDt * en.speed * (status ? status.speed(en.id) : 1);
        if (en.progress >= 1) {
          enemies.splice(i, 1);
          if (defenseEnabled) {
            lives = Math.max(0, lives - en.leak);
            if (status) status.remove(en.id);
            if (bus) {
              bus.emit('enemy:leaked', { enemyId: en.id, livesRemaining: lives, damage: en.leak });
            }
            emitState();
            if (lives <= 0) {
              if (bus) {
                bus.emit('wave:enemiesUpdated', { enemies: [] });
              }
              finishGame(false);
              return;
            }
          }
          continue;
        }
        var pt = getPointAtProgress(en.progress);
        en.x = pt.x;
        en.y = pt.y;
      }

      if (bus) {
        bus.emit('wave:enemiesUpdated', {
          enemies: enemies.map(function (e) {
            return {
              id: e.id, x: e.x, y: e.y, hp: e.hp, maxHp: e.maxHp, progress: e.progress,
              boss: e.boss ? e.boss.id : null, bossName: e.boss ? e.boss.name : null, guard: e.guard, state: status ? status.flags(e.id) : null
            };
          })
        });
      }

      // 웨이브 클리어 확인
      if (spawnedInWave >= totalInWave && !bossSpec && enemies.length === 0) {
        if (bus) {
          bus.emit('wave:cleared', { wave: wave, totalWaves: totalWaves, lives: lives });
        }
        if (wave >= totalWaves) {
          finishGame(true);
        } else {
          waveGapTimer = 0.6;
          emitState();
        }
      }
    }

    function getState() {
      return {
        wave: wave,
        totalWaves: totalWaves,
        lives: lives,
        timeScale: getTimeScale(),
        enemyCount: enemies.length,
        running: running,
        gameOver: gameOver,
        victory: victory
      };
    }

    if (bus) {
      bus.on('puzzle:dragStart', function () {
        puzzleDragging = true;
        emitState();
      }, 'wave');

      bus.on('puzzle:dragEnd', function () {
        puzzleDragging = false;
        emitState();
      }, 'wave');

      bus.on('wave:heal', function (env) {
        if (gameOver) return;
        lives += Math.max(0, env.payload.amount || 0);
        emitState();
      }, 'wave');

      bus.on('nuke:warning', function () {
        nukeActive = true;
      }, 'wave');

      bus.on('nuke:impact', function () {
        nukeActive = false;
        emitState();
      }, 'wave');

      bus.on('defense:enemyDamaged', function (env) {
        var id = env.payload.enemyId;
        var dmg = env.payload.damage || 0;
        for (var i = enemies.length - 1; i >= 0; i--) {
          if (enemies[i].id === id) {
            enemies[i].hp -= bossPart ? bossPart.onHit(enemies[i], dmg) : dmg;
            if (enemies[i].hp <= 0) killEnemy(i);
            break;
          }
        }
      }, 'wave');

      bus.on('module:toggled', function (env) {
        if (env.payload.module === 'puzzle' && !env.payload.enabled) {
          puzzleDragging = false;
          emitState();
        }
        if (env.payload.module === 'nuke' && !env.payload.enabled) {
          nukeActive = false;
          emitState();
        }
      });
    }

    return {
      startGame: startGame,
      tick: tick,
      getTimeScale: getTimeScale,
      getState: getState,
      getPointAtProgress: getPointAtProgress,
      finishGame: finishGame
    };
  }

  var api = {
    createWaveLoop: createWaveLoop,
    getPointAtProgress: getPointAtProgress,
    PATH_WAYPOINTS: PATH_WAYPOINTS
  };

  root.CoordWaveLoop = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
