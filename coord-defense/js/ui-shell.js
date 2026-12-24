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
    // 규칙 조각 조립은 game-kit이 맡고, 여기는 화면과 손가락만 맡는다
    var game = root.CoordGameKit.createGame({ tuning: tuning });
    var bus = game.bus, puzzle = game.puzzle, defense = game.defense, nuke = game.nuke, waveLoop = game.waveLoop, audio = game.audio;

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

    // 멈춘 이유를 따로 센다(멈춤 단추·조각 메뉴). 스킬 고르기 멈춤은 game-kit이 스스로 한다
    var pausedBy = { button: false, menu: false };
    function isPaused() { return pausedBy.button || pausedBy.menu; }
    // 멈춘 동안 퍼즐로 공짜 코인을 모으지 못하게 손길도 막는다
    function lockPuzzle() { puzzleEl.style.pointerEvents = isPaused() ? 'none' : ''; }
    var rpgUi = null;
    var diffUi = null;
    var started = false;
    var lastTime = 0;
    var rafId = null;

    var summonLabel = '';
    function updateSummon() {
      var hero = game.heroes && bus.isEnabled('hero') ? game.heroes : null;
      var label = '🎲 뽑기 (' + defense.getSummonCost() + '🪙)', left = hero ? hero.untilRare() : 0;
      var note = !hero ? '' : left <= 1 ? '이번 뽑기 희귀 이상 확정!' : '희귀 확정까지 ' + left + '번';
      var swap = defense.getSwapTarget();
      if (swap) note = '꽉 참: ' + (hero ? hero.rarity[swap.tier].name : swap.tier + '단계') + ' 1명과 교체';
      if (label + note !== summonLabel) {
        summonLabel = label + note;
        summonBtn.textContent = label;
        if (note) {
          var small = document.createElement('small');
          small.textContent = note;
          summonBtn.appendChild(small);
        }
      }
    }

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

      updateSummon();
      var summonCost = defense.getSummonCost();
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

    function updateBannerState(ws) {
      if (ws.timeScale < 1 && !rootEl.classList.contains('nuke-flash')) {
        var sg = game.slowGauge && bus.isEnabled('slow') ? game.slowGauge.getState() : null;
        var secTxt = sg ? ' (' + sg.remaining.toFixed(1) + '초)' : '';
        bannerEl.textContent = '⏳ 퍼즐 긋는 중' + secTxt + ' — 적 속도 ' + ws.timeScale + '배';
        bannerEl.className = 'alert-banner slow';
      } else if (!rootEl.classList.contains('nuke-flash')) {
        var cpList = game.colorPower && bus.isEnabled('colorPower') ? game.colorPower.getActiveBuffs() : [];
        if (cpList.length > 0) {
          var cpTxt = cpList.map(function (b) { return b.info.name + b.info.symbol + ' ' + b.remaining.toFixed(1) + '초'; }).join(' · ');
          bannerEl.textContent = '⚡ 색 힘 공속↑: ' + cpTxt;
          bannerEl.className = 'alert-banner';
        } else if (!bus.isEnabled('wave')) {
          bannerEl.textContent = '🧪 연습 모드 (웨이브 꺼짐)';
          bannerEl.className = 'alert-banner';
        } else {
          bannerEl.textContent = '웨이브 ' + ws.wave + ' — ' + (game.commander && game.commander.getJob() ? game.commander.getJob().tip : '유닛을 배치하세요');
          bannerEl.className = 'alert-banner';
        }
      }
    }

    bus.on('wave:stateChanged', function (env) {
      updateHud(env.payload);
      updateBannerState(env.payload);
    }, 'ui');

    bus.on('slow:changed', function () {
      var ws = waveLoop.getState();
      if (ws.running && ws.timeScale < 1) updateBannerState(ws);
    }, 'ui');

    bus.on('colorPower:activated', function (env) {
      if (rootEl.classList.contains('nuke-flash')) return;
      var p = env.payload;
      bannerEl.textContent = '⚡ ' + p.name + p.symbol + ' 캐릭터 ' + Math.round(p.sec) + '초간 공속 +' + Math.round(p.rateBonus * 100) + '%!';
      bannerEl.className = 'alert-banner';
    }, 'ui');

    bus.on('colorPower:changed', function () {
      var ws = waveLoop.getState();
      if (ws.running) updateBannerState(ws);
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

    bus.on('boss:appeared', function (env) {
      if (rootEl.classList.contains('nuke-flash')) return;
      bannerEl.textContent = env.payload.name + ' 등장! ' + env.payload.text;
      bannerEl.className = 'alert-banner danger';
    }, 'ui');

    bus.on('game:over', function (env) {
      var p = env.payload;
      endOverlay.style.display = 'flex';
      endTitle.textContent = p.victory ? '🎉 10웨이브 방어 성공!' : '💥 기지가 무너졌습니다';
      endStats.textContent = '도달 웨이브: ' + p.wave + '/' + (tuning.totalWaves || 10) +
        ' · 남은 체력: ' + p.lives + ' · 남은 코인: ' + defense.getCoins() + '🪙';
    }, 'ui');

    summonBtn.addEventListener('click', function () {
      if (!started || isPaused()) return;
      bus.emit('defense:summonRequested', {});
    });

    mergeBtn.addEventListener('click', function () {
      if (!started || isPaused()) return;
      bus.emit('defense:mergeRequested', {});
    });

    muteBtn.addEventListener('click', function () {
      var next = !bus.isEnabled('audio');
      bus.setEnabled('audio', next);
      muteBtn.textContent = next ? '🔊' : '🔇';
    });

    pauseBtn.addEventListener('click', function () {
      if (!started) return;
      pausedBy.button = !pausedBy.button;
      lockPuzzle();
      pauseBtn.textContent = pausedBy.button ? '▶' : '⏸';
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
      pausedBy.menu = true;
      lockPuzzle();
    });

    moduleCloseBtn.addEventListener('click', function () {
      moduleModal.style.display = 'none';
      pausedBy.menu = false;
      lockPuzzle();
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

    function startNewGame(overrideDiffId) {
      pausedBy.button = pausedBy.menu = false;
      lockPuzzle();
      started = true;
      pauseBtn.textContent = '⏸';
      startOverlay.style.display = 'none';
      endOverlay.style.display = 'none';
      rootEl.classList.remove('nuke-flash');
      game.start(rpgUi ? rpgUi.getJob() : null, overrideDiffId || (diffUi ? diffUi.getDiff() : null));
      updateHud();
    }

    startBtn.addEventListener('click', function () { startNewGame(); });
    restartBtn.addEventListener('click', function () { startNewGame(); });

    function loop(ts) {
      if (!lastTime) lastTime = ts;
      var dt = Math.min(0.05, (ts - lastTime) / 1000);
      lastTime = ts;

      if (started && !isPaused()) game.tick(dt);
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

    // RPG 화면 조각(직업 고르기·스킬 창·설명 카드·경험치). 없으면 첫 직업으로 바로 시작한다
    if (root.CoordRpgUi) {
      try {
        rpgUi = root.CoordRpgUi.install({
          game: game, art: art, rootEl: rootEl, canvasEl: canvasEl, startOverlay: startOverlay, startBtn: startBtn,
          endOverlay: endOverlay, restartBtn: restartBtn, toStart: function () { started = false; endOverlay.style.display = 'none'; startOverlay.style.display = 'flex'; }
        });
      } catch (err) {
        console.warn('[RPG 화면 오류] 직업 화면 없이 진행', err);
      }
    }

    // 스킬 창을 띄울 화면이 없으면 게임이 멈춘 채 남지 않게 스킬 조각을 끈다
    if (!rpgUi) bus.setEnabled('skill', false);

    // 난이도 UI 조각. 없으면 보통으로 돈다
    if (root.CoordDiffUi) {
      try {
        diffUi = root.CoordDiffUi.install({
          game: game, rootEl: rootEl, startOverlay: startOverlay, startBtn: startBtn,
          endOverlay: endOverlay, restartBtn: restartBtn,
          startNewGame: startNewGame,
          getJob: function () { return rpgUi ? rpgUi.getJob() : ''; }
        });
      } catch (err) {
        console.warn('[난이도 화면 오류] 보통 난이도로 진행', err);
      }
    }

    updateHud();
    rafId = window.requestAnimationFrame(loop);

    return {
      game: game,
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
        root.CoordUiShell.current = mountGame(); // 시험·점검용으로 열어 둔다
      }
    });
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
