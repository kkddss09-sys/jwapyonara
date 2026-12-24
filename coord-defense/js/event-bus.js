/*
 * [레고 조각 2] js/event-bus.js — 조각 간 소식 전달 우체통
 * 입력: 이벤트 이름(event), 데이터(payload), 선택 메타(meta)
 * 출력: 등록된 활성 조각들에게 봉투({ event, payload, meta }) 전달
 * 켜고 끄기: bus.setEnabled(조각이름, false) 호출 시 해당 조각의 수신 차단
 */
(function (root) {
  'use strict';

  function createEventBus() {
    var listeners = {};
    var moduleStates = {
      puzzle: true,
      defense: true,
      nuke: true,
      wave: true,
      audio: true,
      ui: true
    };
    var currentWave = 0;

    function isEnabled(moduleName) {
      if (!moduleName) return true;
      if (!Object.prototype.hasOwnProperty.call(moduleStates, moduleName)) {
        return true;
      }
      return moduleStates[moduleName] !== false;
    }

    function setEnabled(moduleName, enabled) {
      if (!moduleName) return;
      var next = Boolean(enabled);
      var prev = isEnabled(moduleName);
      moduleStates[moduleName] = next;
      if (prev !== next) {
        emit('module:toggled', { module: moduleName, enabled: next }, { source: 'event-bus' });
      }
    }

    function getModuleStates() {
      var copy = {};
      var keys = Object.keys(moduleStates);
      for (var i = 0; i < keys.length; i++) {
        copy[keys[i]] = moduleStates[keys[i]];
      }
      return copy;
    }

    function setWave(wave) {
      currentWave = Number(wave) || 0;
    }

    function on(eventName, handler, moduleName) {
      if (typeof handler !== 'function') {
        throw new Error('Event handler must be a function');
      }
      if (!listeners[eventName]) {
        listeners[eventName] = [];
      }
      var entry = { handler: handler, moduleName: moduleName || null };
      listeners[eventName].push(entry);

      return function unsubscribe() {
        off(eventName, handler);
      };
    }

    function off(eventName, handler) {
      var list = listeners[eventName];
      if (!list) return;
      listeners[eventName] = list.filter(function (entry) {
        return entry.handler !== handler;
      });
    }

    function emit(eventName, payload, meta) {
      var envelope = {
        event: eventName,
        payload: payload || {},
        meta: Object.assign(
          {
            wave: currentWave,
            timestamp: Date.now()
          },
          meta || {}
        )
      };

      var list = listeners[eventName];
      if (!list || list.length === 0) {
        return envelope;
      }

      var snapshot = list.slice();
      for (var i = 0; i < snapshot.length; i++) {
        var entry = snapshot[i];
        if (!isEnabled(entry.moduleName)) {
          continue;
        }
        entry.handler(envelope);
      }
      return envelope;
    }

    function clear() {
      listeners = {};
      currentWave = 0;
      var keys = Object.keys(moduleStates);
      for (var i = 0; i < keys.length; i++) {
        moduleStates[keys[i]] = true;
      }
    }

    return {
      on: on,
      off: off,
      emit: emit,
      setEnabled: setEnabled,
      isEnabled: isEnabled,
      getModuleStates: getModuleStates,
      setWave: setWave,
      clear: clear
    };
  }

  var api = {
    createEventBus: createEventBus
  };

  root.CoordEventBus = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
