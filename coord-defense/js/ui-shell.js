/*
 * [레고 조각 8] js/ui-shell.js — 360×640 화면 배치·터치 분배·조각 조립
 * 입력: 사용자 터치/클릭, event-bus 모든 상태 이벤트, tuning 값
 * 출력: DOM 화면 갱신, 각 조각에 시작/정지/뽑기/합성/스위치 이벤트 전달
 * 켜고 끄기: index.html에서 조각들을 조립하는 껍데기 (각 조각 스위치는 ⚙ 메뉴에서 제어)
 */
(function (root) {
  'use strict';

  function mountGame(options) {
    var opts = options || {};
    var tuning = opts.tuning || root.TUNING_DATA || {};
    var bus = root.CoordEventBus.createEventBus();

    var puzzle = root.CoordPuzzleBoard.createPuzzleBoard({ bus: bus, tuning: tuning });
    var defense = root.CoordDefenseMap.createDefenseMap({ bus: bus, tuning: tuning });
    var nuke = root.CoordNukeAlert.createNukeAlert({ bus: bus, tuning: tuning });
    var waveLoop = root.CoordWaveLoop.createWaveLoop({ bus: bus, tuning: tuning });
    var audio = root.CoordAudioFx.createAudioFx({ bus: bus });

    var rootEl = opts.rootEl || document.getElementById('game-root');
    var waveEl = document.getElementById('hud-wave');
    var livesEl = document.getElementById('hud-lives');
    var coinsEl = document.getElementById('hud-coins');
    var bannerEl = document.getElementById('alert-banner');
    var canvasEl = document.getElementById('defense-canvas');
    var puzzleEl = document.getElementById('puzzle-area');
    var summonBtn = document.getElementById('btn-summon');
    var mergeBtn = document.getElementById('btn-merge');
    var muteBtn = document.getElementById('btn-mute');
    var pauseBtn = document.getElementById('btn-pause');
    var moduleBtn = document.getElementById('btn-modules');
    var moduleModal = document.getElementById('module-modal');
    var moduleCloseBtn = document.getElementById('btn-module-close');
    var startOverlay = document.getElementById('start-overlay');
    var startBtn = document.getElementById('btn-start');
    var endOverlay = document.getElementById('end-overlay');
    var endTitle = document.getElementById('end-title');
    var endStats = document.getElementById('end-stats');
    var restartBtn = document.getElementById('btn-restart');

    var paused = false;
    var started = false;
    var lastTime = 0;
    var rafId = null;

    var summonCost = tuning.summonCost || 30;
    summonBtn.textContent = '🎲 뽑기 (' + summonCost + '🪙)';

    // 캔버스 해상도 보정
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasEl.width = 344 * dpr;
    canvasEl.height = 216 * dpr;

    defense.mount(canvasEl);
    puzzle.mount(puzzleEl);

    function updateHud(state) {
      var ws = state || waveLoop.getState();
      waveEl.textContent = 'W ' + ws.wave + '/' + ws.totalWaves;
      livesEl.textContent = '♥ ' + ws.lives;
      coinsEl.textContent = '🪙 ' + defense.getCoins();

      var mergeTier = defense.canMergeAny();
      mergeBtn.disabled = !mergeTier;
      mergeBtn.style.opacity = mergeTier ? '1' : '0.5';
      summonBtn.disabled = defense.getCoins() < summonCost;
      summonBtn.style.opacity = defense.getCoins() >= summonCost ? '1' : '0.6';
    }

    bus.on('defense:coinsChanged', function () {
      updateHud();
    }, 'ui');

    bus.on('defense:stateChanged', function () {
      updateHud();
    }, 'ui');

    bus.on('wave:stateChanged', function (env) {
      updateHud(env.payload);
      if (env.payload.timeScale < 1 && !rootEl.classList.contains('nuke-flash')) {
        bannerEl.textContent = '⏳ 퍼즐 긋는 중 — 적 속도 ' + env.payload.timeScale + '배';
        bannerEl.className = 'alert-banner slow';
      } else if (!rootEl.classList.contains('nuke-flash')) {
        if (!bus.isEnabled('wave')) {
          bannerEl.textContent = '🧪 연습 모드 (웨이브 꺼짐)';
        } else {
          bannerEl.textContent = '웨이브 ' + env.payload.wave + ' 진행 중 — 유닛을 배치하세요';
        }
        bannerEl.className = 'alert-banner';
      }
    }, 'ui');

    bus.on('nuke:warning', function (env) {
      var sec = Math.max(0, env.payload.remainingSec).toFixed(1);
      bannerEl.textContent = '⚠ 핵 경보! ' + sec + '초 내 빨간 칸 유닛 대피!';
      bannerEl.className = 'alert-banner danger';
      rootEl.classList.add('nuke-flash');
    }, 'ui');

    bus.on('nuke:impact', function (env) {
      rootEl.classList.remove('nuke-flash');
      var cnt = (env.payload.affectedUnitIds || []).length;
      bannerEl.textContent = cnt > 0 ? '💥 핵 폭발! 유닛 ' + cnt + '개 파괴!' : '✅ 핵 폭발 회피 성공!';
      bannerEl.className = cnt > 0 ? 'alert-banner danger' : 'alert-banner';
    }, 'ui');

    bus.on('game:over', function (env) {
      var p = env.payload;
      endOverlay.style.display = 'flex';
      endTitle.textContent = p.victory ? '🎉 10웨이브 방어 성공!' : '💥 기지가 무너졌습니다';
      endStats.textContent = '도달 웨이브: ' + p.wave + '/' + (tuning.totalWaves || 10) +
        ' · 남은 체력: ' + p.lives + ' · 남은 코인: ' + defense.getCoins() + '🪙';
    }, 'ui');

    summonBtn.addEventListener('click', function () {
      if (!started || paused) return;
      bus.emit('defense:summonRequested', {});
    });

    mergeBtn.addEventListener('click', function () {
      if (!started || paused) return;
      bus.emit('defense:mergeRequested', {});
    });

    muteBtn.addEventListener('click', function () {
      var next = !bus.isEnabled('audio');
      bus.setEnabled('audio', next);
      muteBtn.textContent = next ? '🔊' : '🔇';
    });

    pauseBtn.addEventListener('click', function () {
      if (!started) return;
      paused = !paused;
      pauseBtn.textContent = paused ? '▶' : '⏸';
    });

    // 모듈 스위치 UI
    function syncModuleCheckboxes() {
      var states = bus.getModuleStates();
      var inputs = moduleModal.querySelectorAll('input[data-mod]');
      for (var i = 0; i < inputs.length; i++) {
        var mod = inputs[i].getAttribute('data-mod');
        inputs[i].checked = states[mod] !== false;
      }
    }

    moduleBtn.addEventListener('click', function () {
      syncModuleCheckboxes();
      moduleModal.style.display = 'flex';
      paused = true;
      pauseBtn.textContent = '▶';
    });

    moduleCloseBtn.addEventListener('click', function () {
      moduleModal.style.display = 'none';
      paused = false;
      pauseBtn.textContent = '⏸';
    });

    moduleModal.addEventListener('change', function (e) {
      var target = e.target;
      if (target && target.getAttribute('data-mod')) {
        bus.setEnabled(target.getAttribute('data-mod'), target.checked);
        if (target.getAttribute('data-mod') === 'audio') {
          muteBtn.textContent = target.checked ? '🔊' : '🔇';
        }
        updateHud();
      }
    });

    function startNewGame() {
      paused = false;
      started = true;
      pauseBtn.textContent = '⏸';
      startOverlay.style.display = 'none';
      endOverlay.style.display = 'none';
      rootEl.classList.remove('nuke-flash');
      nuke.reset();
      defense.reset();
      puzzle.initGrid();
      puzzle.render();
      waveLoop.startGame();
      updateHud();
    }

    startBtn.addEventListener('click', startNewGame);
    restartBtn.addEventListener('click', startNewGame);

    function loop(ts) {
      if (!lastTime) lastTime = ts;
      var dt = Math.min(0.05, (ts - lastTime) / 1000);
      lastTime = ts;

      if (started && !paused) {
        waveLoop.tick(dt);
        nuke.tick(dt);
        defense.tick(dt);
      }
      defense.render();
      rafId = window.requestAnimationFrame(loop);
    }

    // 그림 조각(js/art-*.js)이 있으면 꽂는다. 없으면 기본 그림 그대로 돈다.
    var art = null;
    if (root.CoordArt) {
      try {
        art = root.CoordArt.install({
          bus: bus, tuning: tuning, defense: defense, puzzle: puzzle, rootEl: rootEl, canvasEl: canvasEl,
          puzzleEl: puzzleEl, baseCanvasSize: { width: canvasEl.width, height: canvasEl.height }
        });
      } catch (err) {
        console.warn('[그림 조각 오류] 설치 실패 → 기본 그림 사용', err);
      }
    }

    updateHud();
    rafId = window.requestAnimationFrame(loop);

    return {
      bus: bus,
      puzzle: puzzle,
      defense: defense,
      nuke: nuke,
      waveLoop: waveLoop,
      audio: audio,
      art: art,
      startNewGame: startNewGame,
      destroy: function () {
        if (rafId) window.cancelAnimationFrame(rafId);
      }
    };
  }

  root.CoordUiShell = {
    mountGame: mountGame
  };

  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    window.addEventListener('DOMContentLoaded', function () {
      if (document.getElementById('game-root')) {
        mountGame();
      }
    });
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
