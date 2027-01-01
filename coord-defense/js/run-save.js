/*
 * [레고 조각] js/run-save.js — 하던 판 이어하기 (웨이브가 시작될 때 저장)
 * 입력: createRunSave({ bus, storage, exportRun }) · install({ game, startOverlay, startBtn, onResume })
 * 출력: hasSave() · load() · save(snapshot) · clear() · 시작 화면 이어하기 단추
 * 저장 칸: coord_defense_run_v1 (기존 coord_defense_save_v1 / diff_v1 / settings_v1 과 분리)
 * 켜고 끄기: bus.setEnabled('runSave', false) 또는 파일 삭제 → 이어하기 저장/복원 없이 돈다
 */
(function (root) {
  'use strict';

  var KEY = 'coord_defense_run_v1';

  function createRunSave(options) {
    var opts = options || {};
    var bus = opts.bus || null;
    var storage = opts.storage;
    if (storage === undefined) {
      try { storage = root.localStorage; } catch (_) { storage = null; }
    }
    var exportRun = typeof opts.exportRun === 'function' ? opts.exportRun : null;

    function isEnabled() {
      return !bus || bus.isEnabled('runSave');
    }

    function load() {
      if (!isEnabled() || !storage) return null;
      try {
        var raw = storage.getItem(KEY);
        if (!raw) return null;
        var d = JSON.parse(raw);
        if (!d || typeof d !== 'object' || Array.isArray(d)) return null;
        if (typeof d.wave !== 'number' || d.wave < 1) return null;
        return d;
      } catch (_) {
        return null;
      }
    }

    function save(snapshot) {
      if (!isEnabled() || !storage || !snapshot) return false;
      try {
        storage.setItem(KEY, JSON.stringify(snapshot));
        return true;
      } catch (_) {
        return false;
      }
    }

    function clear() {
      try {
        if (!storage) return;
        if (typeof storage.removeItem === 'function') storage.removeItem(KEY);
        else if (typeof storage.setItem === 'function') storage.setItem(KEY, '');
      } catch (_) {}
    }

    function hasSave() {
      return Boolean(load());
    }

    function saveNow() {
      if (!isEnabled()) return false;
      if (bus && (!bus.isEnabled('defense') || !bus.isEnabled('wave'))) return false;
      if (!exportRun) return false;
      var snap = exportRun();
      if (!snap || typeof snap.wave !== 'number' || snap.wave < 1 || snap.gameOver) return false;
      if (snap.running === false) return false;
      return save(snap);
    }

    var nukeWasActive = false;

    if (bus) {
      bus.on('wave:started', function (e) {
        if (!e || !e.payload || !e.payload.resumed) nukeWasActive = false;
        saveNow();
      }, 'runSave');

      ['wave:cleared', 'puzzle:cleared', 'defense:coinsChanged', 'defense:stateChanged', 'defense:enemyDamaged',
        'enemy:killed', 'enemy:leaked', 'wave:heal', 'boss:appeared', 'boss:defeated', 'skill:offered', 'skill:picked']
        .forEach(function (evt) {
          bus.on(evt, saveNow, 'runSave');
        });

      // 웨이브 보상을 주는 다른 조각까지 끝난 뒤 한 번 더 저장한다
      bus.on('skill:offered', function () {
        if (typeof setTimeout === 'function') setTimeout(saveNow, 0);
      }, 'runSave');

      bus.on('module:toggled', function () {
        saveNow();
      });

      bus.on('nuke:warning', function () {
        if (!nukeWasActive) {
          nukeWasActive = true;
          saveNow();
        }
      }, 'runSave');

      bus.on('nuke:impact', function () {
        nukeWasActive = false;
        saveNow();
      }, 'runSave');

      bus.on('game:over', function () {
        nukeWasActive = false;
        clear();
      }, 'runSave');
    }

    return {
      KEY: KEY,
      load: load,
      save: save,
      saveNow: saveNow,
      clear: clear,
      hasSave: hasSave
    };
  }

  function install(o) {
    var opts = o || {};
    var game = opts.game;
    if (!game || !game.runSave || typeof document === 'undefined') return null;
    var bus = game.bus;
    var runSave = game.runSave;

    var btn = document.createElement('button');
    btn.id = 'btn-resume-run';
    btn.type = 'button';
    btn.className = 'primary-btn';
    btn.style.cssText = 'margin-top:6px;background:linear-gradient(#93c5fd,#3b82f6)!important;box-shadow:inset 0 -5px 0 #1d4ed8!important;color:#fff!important;font-size:15px!important;padding:10px 18px 13px!important;display:none';
    opts.startOverlay.insertBefore(btn, opts.startBtn); // 시작 단추 위: 낮은 화면에서도 보이게

    function refreshBtn() {
      var saved = (!bus || bus.isEnabled('runSave')) ? runSave.load() : null;
      if (!saved) {
        btn.style.display = 'none';
        return;
      }
      var diffName = saved.diffId || 'normal';
      if (root.CoordDifficulty) {
        var d = root.CoordDifficulty.byId(diffName);
        if (d) diffName = d.name;
      }
      btn.textContent = '▶ 이어하기 (W' + saved.wave + ' · ' + diffName + ')';
      btn.style.display = '';
    }

    btn.addEventListener('click', function () {
      var saved = runSave.load();
      if (!saved) {
        refreshBtn();
        return;
      }
      if (typeof opts.onResume === 'function') {
        opts.onResume(saved);
      }
    });

    if (bus) {
      bus.on('module:toggled', function (e) {
        if (e.payload.module === 'runSave') refreshBtn();
      });
      bus.on('game:over', function () {
        refreshBtn();
      });
    }

    function saveOnExit() {
      if (typeof runSave.saveNow === 'function') runSave.saveNow();
    }

    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('pagehide', saveOnExit);
    }
    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') saveOnExit();
      });
    }

    refreshBtn();
    return { btn: btn, refreshBtn: refreshBtn };
  }

  var api = {
    KEY: KEY,
    createRunSave: createRunSave,
    install: install
  };

  root.CoordRunSave = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
