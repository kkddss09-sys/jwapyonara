/*
 * [레고 조각] js/sound-setting.js — 소리 크기 조절 · 들어 보기 · 음소거 기억
 * 입력: createSoundSetting({ bus, audio, storage }) 또는 install({ game, rootEl, muteBtn })
 * 출력: getState() ({ muted, volume }), setMuted(bool), setVolume(0..100), open(), close()
 * 저장 칸: coord_defense_settings_v1 (muted, volume 필드만 읽고 씀)
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('soundSetting', false) 시 기본 음소거/볼륨으로 돈다
 */
(function (root) {
  'use strict';

  var SETTINGS_KEY = 'coord_defense_settings_v1';

  function readSettings(storage) {
    try {
      var raw = storage && storage.getItem(SETTINGS_KEY);
      var d = raw ? JSON.parse(raw) : {};
      return d && typeof d === 'object' && !Array.isArray(d) ? d : {};
    } catch (_) {
      return {};
    }
  }

  function writeSettings(storage, patch) {
    try {
      if (!storage) return false;
      var cur = readSettings(storage);
      for (var k in patch) {
        if (Object.prototype.hasOwnProperty.call(patch, k)) cur[k] = patch[k];
      }
      storage.setItem(SETTINGS_KEY, JSON.stringify(cur));
      return true;
    } catch (_) {
      return false;
    }
  }

  function clampVol(v) {
    var n = Number(v);
    if (!isFinite(n)) return 80;
    return Math.max(0, Math.min(100, Math.round(n)));
  }

  function createSoundSetting(options) {
    var opts = options || {};
    var bus = opts.bus || null;
    var audio = opts.audio || null;
    var storage = opts.storage;
    if (storage === undefined) {
      try { storage = root.localStorage; } catch (_) { storage = null; }
    }

    var saved = readSettings(storage);
    var muted = Boolean(saved.muted);
    var volume = saved.volume !== undefined ? clampVol(saved.volume) : 80;

    function apply() {
      if (bus) bus.setEnabled('audio', !muted);
      if (audio && typeof audio.setVolume === 'function') {
        audio.setVolume(volume / 100);
      }
    }

    function setMuted(next) {
      muted = Boolean(next);
      writeSettings(storage, { muted: muted });
      apply();
      if (bus) bus.emit('sound:changed', { muted: muted, volume: volume });
      return muted;
    }

    function setVolume(v) {
      volume = clampVol(v);
      writeSettings(storage, { volume: volume });
      apply();
      if (bus) bus.emit('sound:changed', { muted: muted, volume: volume });
      return volume;
    }

    function preview() {
      if (muted) setMuted(false);
      if (audio && typeof audio.playTone === 'function') {
        audio.playTone(587.33, 0.09, 'triangle', 0.09, 0);
        audio.playTone(880, 0.14, 'triangle', 0.09, 0.07);
      }
    }

    apply();

    return {
      getState: function () { return { muted: muted, volume: volume }; },
      setMuted: setMuted,
      setVolume: setVolume,
      preview: preview,
      apply: apply
    };
  }

  function install(o) {
    var opts = o || {};
    var game = opts.game || {};
    var bus = game.bus;
    var rootEl = opts.rootEl || (typeof document !== 'undefined' ? document.getElementById('game-root') : null);
    var muteBtn = opts.muteBtn || (typeof document !== 'undefined' ? document.getElementById('btn-mute') : null);
    var core = createSoundSetting({ bus: bus, audio: game.audio, storage: opts.storage });

    function syncMuteBtn() {
      if (!muteBtn) return;
      var on = bus ? bus.isEnabled('audio') : !core.getState().muted;
      muteBtn.textContent = on ? '🔊' : '🔇';
    }
    syncMuteBtn();

    if (bus) {
      bus.on('module:toggled', function (e) {
        if (e.payload.module === 'audio') {
          var nextMuted = !e.payload.enabled;
          if (core.getState().muted !== nextMuted) core.setMuted(nextMuted);
          syncMuteBtn();
        }
      });
    }

    if (!rootEl || typeof document === 'undefined') {
      return Object.assign({ open: function () {}, close: function () {} }, core);
    }

    var modal = document.createElement('div');
    modal.id = 'sound-setting-modal';
    modal.className = 'overlay';
    modal.style.display = 'none';
    modal.style.zIndex = '26';

    var box = document.createElement('div');
    box.className = 'module-box';

    var head = document.createElement('div');
    head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:12px';
    var h2 = document.createElement('h2');
    h2.textContent = '🔊 소리 설정';
    h2.style.cssText = 'margin:0;font-size:18px;color:#ffd23e';
    var closeX = document.createElement('button');
    closeX.type = 'button';
    closeX.textContent = '✕';
    closeX.className = 'icon-btn';
    head.appendChild(h2);
    head.appendChild(closeX);
    box.appendChild(head);

    var muteRow = document.createElement('label');
    muteRow.className = 'module-row';
    var muteTxt = document.createElement('span');
    muteTxt.textContent = '효과음 켜기';
    var muteChk = document.createElement('input');
    muteChk.type = 'checkbox';
    muteRow.appendChild(muteTxt);
    muteRow.appendChild(muteChk);
    box.appendChild(muteRow);

    var volRow = document.createElement('div');
    volRow.style.cssText = 'padding:10px 0;display:flex;flex-direction:column;gap:6px';
    var volLabel = document.createElement('div');
    volLabel.style.cssText = 'display:flex;justify-content:space-between;font-weight:800';
    var volVal = document.createElement('span');
    volLabel.innerHTML = '<span>소리 크기</span>';
    volLabel.appendChild(volVal);
    var slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '0';
    slider.max = '100';
    slider.step = '5';
    slider.style.width = '100%';
    volRow.appendChild(volLabel);
    volRow.appendChild(slider);
    box.appendChild(volRow);

    var testBtn = document.createElement('button');
    testBtn.type = 'button';
    testBtn.className = 'primary-btn';
    testBtn.style.cssText = 'margin-top:6px;margin-bottom:8px;padding:9px 14px;font-size:14px';
    testBtn.textContent = '🎵 들어 보기';
    box.appendChild(testBtn);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'primary-btn';
    closeBtn.style.cssText = 'padding:9px 14px;font-size:14px';
    closeBtn.textContent = '닫기';
    box.appendChild(closeBtn);

    modal.appendChild(box);
    rootEl.appendChild(modal);

    function syncUi() {
      var st = core.getState();
      muteChk.checked = !st.muted;
      slider.value = String(st.volume);
      volVal.textContent = st.volume + '%';
      syncMuteBtn();
    }

    muteChk.addEventListener('change', function () {
      core.setMuted(!muteChk.checked);
      syncUi();
    });
    slider.addEventListener('input', function () {
      core.setVolume(slider.value);
      volVal.textContent = core.getState().volume + '%';
    });
    testBtn.addEventListener('click', function () {
      core.preview();
      syncUi();
    });

    function close() {
      modal.style.display = 'none';
      if (typeof opts.onClose === 'function') opts.onClose();
    }

    function open() {
      syncUi();
      modal.style.display = 'flex';
      return true;
    }

    closeX.addEventListener('click', close);
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });

    return {
      getState: core.getState,
      setMuted: core.setMuted,
      setVolume: core.setVolume,
      preview: core.preview,
      open: open,
      close: close
    };
  }

  var api = {
    createSoundSetting: createSoundSetting,
    install: install
  };
  root.CoordSoundSetting = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
