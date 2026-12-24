/*
 * [레고 조각] js/speed.js — 배속 단추 (1 → 2 → 4 → 10배속, 핵 경보·퍼즐 중 자동 1배, 스킬/종료 시 정지)
 * 입력: createSpeed({ bus, storage }) · cycle() · getEffectiveSpeed(상태) · stepTick(dt, tickFn, state)
 * 출력: 현재 배속(1|2|4|10), 안전 규칙이 적용된 실제 스텝 실행
 * 저장 칸: coord_defense_settings_v1 (speed 필드만 읽고 씀)
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('speed', false) 시 항상 1배속으로 돈다
 */
(function (root) {
  'use strict';

  var SPEEDS = [1, 2, 4, 10];
  var SETTINGS_KEY = 'coord_defense_settings_v1';

  function readSpeed(storage) {
    try {
      var raw = storage && storage.getItem(SETTINGS_KEY);
      var d = raw ? JSON.parse(raw) : {};
      var sp = Number(d && d.speed);
      return SPEEDS.indexOf(sp) !== -1 ? sp : 1;
    } catch (_) {
      return 1;
    }
  }

  function writeSpeed(storage, sp) {
    try {
      if (!storage) return false;
      var raw = storage.getItem(SETTINGS_KEY);
      var cur = raw ? JSON.parse(raw) : {};
      if (!cur || typeof cur !== 'object' || Array.isArray(cur)) cur = {};
      cur.speed = sp;
      storage.setItem(SETTINGS_KEY, JSON.stringify(cur));
      return true;
    } catch (_) {
      return false;
    }
  }

  function createSpeed(options) {
    var opts = options || {};
    var bus = opts.bus || null;
    var storage = opts.storage;
    if (storage === undefined) {
      try { storage = root.localStorage; } catch (_) { storage = null; }
    }

    var speed = 1; // 시작은 항상 1배속 (지난번 배속은 불러오지 않는다)
    var puzzleDragging = false;
    var nukeActive = false;

    if (bus) {
      bus.on('puzzle:dragStart', function () { puzzleDragging = true; }, 'speed');
      bus.on('puzzle:dragEnd', function () { puzzleDragging = false; }, 'speed');
      bus.on('nuke:warning', function () { nukeActive = true; }, 'speed');
      bus.on('nuke:impact', function () { nukeActive = false; }, 'speed');
      bus.on('wave:started', function (e) {
        var pl = (e && e.payload) || {};
        if (!pl.resumed) nukeActive = false;
        // 새 판(1웨이브)과 이어하기는 1배속부터
        if ((pl.wave === 1 || pl.resumed) && speed !== 1) {
          speed = 1;
          writeSpeed(storage, speed);
          bus.emit('speed:changed', { speed: speed });
        }
      }, 'speed');
      bus.on('game:over', function () { puzzleDragging = false; nukeActive = false; }, 'speed');
    }

    function getSpeed() {
      if (bus && !bus.isEnabled('speed')) return 1;
      return speed;
    }

    function cycle() {
      if (bus && !bus.isEnabled('speed')) return 1;
      var idx = SPEEDS.indexOf(speed);
      speed = SPEEDS[(idx + 1) % SPEEDS.length];
      writeSpeed(storage, speed);
      if (bus) bus.emit('speed:changed', { speed: speed });
      return speed;
    }

    function getEffectiveSpeed(state) {
      var st = state || {};
      if (st.isHeld || st.gameOver) return 0;
      if (bus && !bus.isEnabled('speed')) return 1;
      var pDrag = st.puzzleDragging !== undefined ? st.puzzleDragging : puzzleDragging;
      var nAct = st.nukeActive !== undefined ? st.nukeActive : nukeActive;
      if (pDrag || nAct) return 1;
      return speed;
    }

    // 큰 dt를 한 번에 건너뛰지 않고, 매 걸음 현재 배속을 다시 읽어 1배속 걸음을 돌린다
    function stepTick(dt, tickFn, getStateFn) {
      if (typeof tickFn !== 'function') return 0;
      var ran = 0;
      while (true) {
        var cur = typeof getStateFn === 'function' ? getStateFn() : (getStateFn || {});
        if (cur && (cur.isHeld || cur.gameOver)) break;
        var curEff = getEffectiveSpeed(cur);
        if (curEff <= 0 || ran >= curEff) break;
        tickFn(dt);
        ran++;
      }
      return ran;
    }

    return {
      SPEEDS: SPEEDS,
      getSpeed: getSpeed,
      cycle: cycle,
      getEffectiveSpeed: getEffectiveSpeed,
      stepTick: stepTick
    };
  }

  var api = {
    SPEEDS: SPEEDS,
    createSpeed: createSpeed
  };
  root.CoordSpeed = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
