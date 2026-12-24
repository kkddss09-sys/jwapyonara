/*
 * [레고 조각] js/endless.js — 무한 모드 (10웨이브 뒤 계속, 이 폰의 최고 기록만, 순위 없음)
 * 입력: createEndless({ bus, storage }) · install({ game, endOverlay, restartBtn, onContinueEndless })
 * 출력: getBestWave(diffId) · recordWave(diffId, wave) · endless:updated
 * 저장 칸: coord_defense_endless_v1 (이 폰의 최고 웨이브만 저장, 서버/순위 없음)
 * 켜고 끄기: bus.setEnabled('endless', false) 또는 파일 삭제 → 10웨이브 승리로 끝난다
 */
(function (root) {
  'use strict';

  var KEY = 'coord_defense_endless_v1';

  function createEndless(options) {
    var opts = options || {};
    var bus = opts.bus || null;
    var storage = opts.storage;
    if (storage === undefined) {
      try { storage = root.localStorage; } catch (_) { storage = null; }
    }

    var data = load();

    function load() {
      var d = null;
      try { d = JSON.parse(storage && storage.getItem(KEY)); } catch (_) {}
      if (!d || typeof d !== 'object' || Array.isArray(d)) d = {};
      var bestByDiff = (d.bestByDiff && typeof d.bestByDiff === 'object' && !Array.isArray(d.bestByDiff)) ? d.bestByDiff : {};
      var bestOverall = typeof d.bestOverall === 'number' && isFinite(d.bestOverall) ? Math.floor(d.bestOverall) : 0;
      return { v: 1, bestOverall: bestOverall, bestByDiff: bestByDiff };
    }

    function store() {
      try {
        if (!storage) return false;
        storage.setItem(KEY, JSON.stringify(data));
        return true;
      } catch (_) {
        return false;
      }
    }

    function getBestWave(diffId) {
      if (diffId && typeof data.bestByDiff[diffId] === 'number') {
        return data.bestByDiff[diffId];
      }
      return data.bestOverall;
    }

    function recordWave(diffId, wave) {
      if (bus && !bus.isEnabled('endless')) return false;
      var w = Math.floor(Number(wave) || 0);
      if (w < 1) return false;
      var dKey = diffId || 'normal';
      var prevDiff = data.bestByDiff[dKey] || 0;
      var isNew = w > data.bestOverall;
      if (w > data.bestOverall) data.bestOverall = w;
      if (w > prevDiff) data.bestByDiff[dKey] = w;
      store();
      if (bus) {
        bus.emit('endless:updated', { wave: w, diffId: dKey, bestOverall: data.bestOverall, isNewBest: isNew });
      }
      return isNew;
    }

    if (bus) {
      bus.on('game:over', function (e) {
        var p = e.payload;
        if ((p.endless || !bus.isEnabled('endless') === false) && !p.practiceMode && p.wave >= 1) {
          recordWave(p.diffId, p.wave);
        }
      }, 'endless');
    }

    return {
      KEY: KEY,
      getBestWave: getBestWave,
      getBestOverall: function () { return data.bestOverall; },
      recordWave: recordWave
    };
  }

  function install(o) {
    var opts = o || {};
    var game = opts.game;
    if (!game || !game.endless || typeof document === 'undefined') return null;
    var bus = game.bus;
    var endless = game.endless;

    var startBestEl = null;
    function refreshStartBest() {
      if (!startBestEl) return;
      var enabled = !bus || bus.isEnabled('endless');
      if (!enabled) {
        startBestEl.style.display = 'none';
        return;
      }
      var best = endless.getBestOverall();
      startBestEl.textContent = best > 0 ? ('♾ 이 폰 최고 기록: ' + best + '웨이브') : '♾ 무한 도전: 첫 최고 웨이브를 세워보세요!';
      startBestEl.style.display = '';
    }
    if (opts.startOverlay && opts.startBtn) {
      startBestEl = document.createElement('div');
      startBestEl.id = 'endless-best-start';
      startBestEl.className = 'diff-end-box';
      opts.startOverlay.insertBefore(startBestEl, opts.startBtn);
      refreshStartBest();
    }

    var infoEl = document.createElement('div');
    infoEl.id = 'endless-info';
    infoEl.className = 'diff-end-box';
    infoEl.style.display = 'none';
    opts.endOverlay.insertBefore(infoEl, opts.restartBtn);

    var contBtn = document.createElement('button');
    contBtn.id = 'btn-endless-cont';
    contBtn.type = 'button';
    contBtn.className = 'primary-btn';
    contBtn.style.cssText = 'margin-bottom:6px;background:linear-gradient(#e9d5ff,#a855f7)!important;box-shadow:inset 0 -5px 0 #7e22ce!important;color:#fff!important';
    contBtn.textContent = '♾ 무한 모드 계속 (11W~)';
    contBtn.style.display = 'none';
    opts.endOverlay.insertBefore(contBtn, opts.restartBtn);

    bus.on('endless:updated', function () {
      refreshStartBest();
    });

    bus.on('module:toggled', function (e) {
      if (e.payload && e.payload.module === 'endless') refreshStartBest();
    });

    bus.on('game:over', function (e) {
      var p = e.payload;
      var enabled = !bus || bus.isEnabled('endless');
      refreshStartBest();
      if (!enabled) {
        contBtn.style.display = 'none';
        infoEl.style.display = 'none';
        return;
      }

      var best = endless.getBestOverall();
      if (p.endless) {
        infoEl.textContent = '♾ 무한 도전: ' + p.wave + '웨이브 · 이 폰 최고: ' + Math.max(best, p.wave) + '웨이브';
        infoEl.style.display = '';
        contBtn.style.display = 'none';
      } else if (p.victory && !p.practiceMode) {
        infoEl.textContent = best > 0 ? '♾ 이 폰 무한 최고 기록: ' + best + '웨이브' : '♾ 10웨이브를 넘어 무한 도전을 이어갈 수 있어요!';
        infoEl.style.display = '';
        contBtn.style.display = '';
      } else {
        infoEl.style.display = best > 0 ? '' : 'none';
        if (best > 0) infoEl.textContent = '♾ 이 폰 무한 최고 기록: ' + best + '웨이브';
        contBtn.style.display = 'none';
      }
    });

    contBtn.addEventListener('click', function () {
      if (typeof opts.onContinueEndless === 'function') {
        opts.onContinueEndless();
      }
    });

    return { infoEl: infoEl, contBtn: contBtn };
  }

  var api = {
    KEY: KEY,
    createEndless: createEndless,
    install: install
  };

  root.CoordEndless = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
