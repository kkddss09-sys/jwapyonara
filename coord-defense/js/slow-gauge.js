/*
 * [레고 조각] js/slow-gauge.js — 퍼즐 선을 누를 때 적 느려짐 시간 한도(최대 4초)
 * 입력: createSlowGauge({ bus, tuning, maxSec(기본 4) }) · tick(dt) · 이벤트 puzzle:dragStart/End/cleared · wave:started · game:over
 * 출력: canSlow() · getState() → { remaining, max, active } · slow:changed
 * 켜고 끄기: bus.setEnabled('slow', false) 또는 파일 삭제 → 시간 제한 없이 지금처럼 느려짐
 */
(function (root) {
  'use strict';

  function createSlowGauge(options) {
    var opts = options || {};
    var bus = opts.bus;
    var tuning = opts.tuning || root.TUNING_DATA || {};
    var maxSec = opts.maxSec || tuning.puzzleSlowMaxSec || 4.0;
    var remaining = maxSec;
    var dragging = false;

    function isActive() {
      return !bus || bus.isEnabled('slow');
    }

    function canSlow() {
      if (!isActive()) return true;
      return remaining > 0;
    }

    function emit() {
      if (!bus) return;
      bus.emit('slow:changed', {
        remaining: remaining,
        max: maxSec,
        active: dragging && canSlow()
      });
    }

    function recharge() {
      remaining = maxSec;
      emit();
    }

    function reset() {
      dragging = false;
      remaining = maxSec;
      emit();
    }

    function setRemaining(val) {
      remaining = Math.max(0, Math.min(maxSec, Number(val) || 0));
      emit();
    }

    function tick(dt) {
      if (!dragging || !isActive() || remaining <= 0) return;
      remaining = Math.max(0, remaining - dt);
      emit();
    }

    function getState() {
      return {
        remaining: remaining,
        max: maxSec,
        active: dragging && canSlow()
      };
    }

    if (bus) {
      bus.on('puzzle:dragStart', function () {
        dragging = true;
        emit();
      }, 'slow');

      bus.on('puzzle:dragEnd', function () {
        dragging = false;
        emit();
      }, 'slow');

      bus.on('puzzle:cleared', recharge, 'slow');
      bus.on('wave:started', function (e) {
        if (!e || !e.payload || !e.payload.resumed) recharge();
      }, 'slow');

      bus.on('game:over', function () {
        dragging = false;
        emit();
      }, 'slow');

      bus.on('module:toggled', function (env) {
        if (env.payload.module === 'slow') emit();
      });
    }

    return {
      canSlow: canSlow,
      tick: tick,
      reset: reset,
      recharge: recharge,
      setRemaining: setRemaining,
      getState: getState
    };
  }

  var api = { createSlowGauge: createSlowGauge };
  root.CoordSlowGauge = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
