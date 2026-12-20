(function (global) {
  'use strict';

  var SFX_KEY = 'zw_luck_defense_sfx';
  var listeners = Object.create(null);

  function on(type, fn) {
    if (!type || typeof fn !== 'function') return function () {};
    if (!listeners[type]) listeners[type] = [];
    listeners[type].push(fn);
    return function () {
      off(type, fn);
    };
  }

  function off(type, fn) {
    var list = listeners[type];
    if (!list || !list.length) return;
    if (!fn) {
      listeners[type] = [];
      return;
    }
    listeners[type] = list.filter(function (item) {
      return item !== fn && item._orig !== fn;
    });
  }

  function once(type, fn) {
    if (!type || typeof fn !== 'function') return function () {};
    function wrapper(payload) {
      off(type, wrapper);
      fn(payload);
    }
    wrapper._orig = fn;
    return on(type, wrapper);
  }

  function emit(type, payload) {
    var list = listeners[type];
    if (!list || !list.length) return;
    var snapshot = list.slice();
    for (var i = 0; i < snapshot.length; i++) {
      try {
        snapshot[i](payload);
      } catch (err) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[LD.emit] subscriber error for', type, err);
        }
      }
    }
  }

  function sfxEnabled() {
    try {
      var val = global.localStorage && global.localStorage.getItem(SFX_KEY);
      if (val === '0' || val === 'false') return false;
    } catch (_) {}
    return true;
  }

  function setSfx(enabled) {
    var onVal = !!enabled;
    try {
      if (global.localStorage) {
        global.localStorage.setItem(SFX_KEY, onVal ? '1' : '0');
      }
    } catch (_) {}
    emit('sfxChange', { enabled: onVal });
    return onVal;
  }

  var api = {
    on: on,
    off: off,
    once: once,
    emit: emit,
    sfxEnabled: sfxEnabled,
    setSfx: setSfx
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (global) {
    global.LD = api;
  }
}(typeof window !== 'undefined' ? window : globalThis));
