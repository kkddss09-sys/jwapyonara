/*
 * [레고 조각] js/color-power.js — 퍼즐 색 = 캐릭터 힘 (색 무리 배정 · 3칸↑ 이으면 해당 색 공속 강화)
 * 입력: createColorPower({ bus, tuning }) · tick(dt) · getUnitColor(unit) · getUnitBuff(unit) · getRateBuff(unit)
 *       이벤트 puzzle:cleared ({ length, type }) · game:over · module:toggled
 * 출력: colorPower:activated ({ type, name, symbol, color, sec, rateBonus }) · colorPower:changed ({ active })
 * 켜고 끄기: bus.setEnabled('colorPower', false) 또는 파일 삭제 → 색 힘 없이 기존대로 돈다
 */
(function (root) {
  'use strict';

  var COLORS = [
    { type: 0, name: '파랑', symbol: '●', color: '#38bdf8', glow: '#7fe0ff', border: '#1553c9' },
    { type: 1, name: '주황', symbol: '■', color: '#fb923c', glow: '#ffd36b', border: '#d6480f' },
    { type: 2, name: '초록', symbol: '▲', color: '#4ade80', glow: '#a6ff9a', border: '#0b8a56' },
    { type: 3, name: '보라', symbol: '◆', color: '#c084fc', glow: '#eab0ff', border: '#6a24c4' }
  ];

  // 캐릭터 10종을 4색에 고르게 배분 (모든 색에 일반(tier 1) 캐릭터 최소 1명)
  var HERO_COLOR = {
    bear: 0,     // 눈곰이 (일반) -> 파랑 ●
    whale: 0,    // 혜성고래 (전설) -> 파랑 ●
    squirrel: 1, // 콩다람 (일반) -> 주황 ■
    rabbit: 1,   // 응원토끼 (희귀) -> 주황 ■
    dragon: 1,   // 불꽃용 (전설) -> 주황 ■
    puffer: 2,   // 펑펑복어 (일반) -> 초록 ▲
    owl: 2,      // 저격부엉 (희귀) -> 초록 ▲
    turtle: 2,   // 시간거북 (전설) -> 초록 ▲
    pig: 3,      // 금고돼지 (일반) -> 보라 ◆
    cat: 3       // 번개냥 (희귀) -> 보라 ◆
  };

  function getColorInfo(type) {
    return COLORS[type] || null;
  }

  function getHeroColorType(kind) {
    if (!kind || !Object.prototype.hasOwnProperty.call(HERO_COLOR, kind)) return -1;
    return HERO_COLOR[kind];
  }

  function createColorPower(options) {
    var opts = options || {};
    var bus = opts.bus;
    var tuning = opts.tuning || root.TUNING_DATA || {};
    var rateBonus = tuning.colorPowerRate !== undefined ? tuning.colorPowerRate : 0.35;
    var secTable = tuning.colorPowerSec || { 3: 4, 4: 6, 5: 8 };
    var timers = {}; // type -> remaining sec

    function isActive() {
      return !bus || bus.isEnabled('colorPower');
    }

    function durationFor(length) {
      if (length >= 5) return secTable[5] || 8;
      if (length === 4) return secTable[4] || 6;
      if (length >= 3) return secTable[3] || 4;
      return 0;
    }

    function getActiveBuffs() {
      var out = [];
      if (!isActive()) return out;
      for (var i = 0; i < COLORS.length; i++) {
        var c = COLORS[i];
        var rem = timers[c.type] || 0;
        if (rem > 0) {
          out.push({ type: c.type, remaining: rem, info: c, rateBonus: rateBonus });
        }
      }
      return out;
    }

    function emitChanged() {
      if (!bus) return;
      bus.emit('colorPower:changed', { active: getActiveBuffs() });
    }

    function reset() {
      timers = {};
      emitChanged();
    }

    function activate(type, length) {
      if (!isActive()) return false;
      var info = getColorInfo(type);
      var dur = durationFor(length);
      if (!info || dur <= 0) return false;
      // 같은 색을 다시 이으면 남은 시간 갱신 (무한 누적 금지)
      timers[type] = Math.max(timers[type] || 0, dur);
      if (bus) {
        bus.emit('colorPower:activated', {
          type: type,
          name: info.name,
          symbol: info.symbol,
          color: info.color,
          sec: timers[type],
          rateBonus: rateBonus
        });
      }
      emitChanged();
      return true;
    }

    function tick(dt) {
      if (!isActive()) return;
      var changed = false;
      for (var k in timers) {
        if (!Object.prototype.hasOwnProperty.call(timers, k)) continue;
        timers[k] -= dt;
        if (timers[k] <= 0) {
          delete timers[k];
          changed = true;
        }
      }
      if (changed) emitChanged();
    }

    function getUnitColor(unit) {
      if (!isActive() || !unit || !unit.kind) return null;
      var t = getHeroColorType(unit.kind);
      return t >= 0 ? getColorInfo(t) : null;
    }

    function getUnitBuff(unit) {
      var info = getUnitColor(unit);
      if (!info) return null;
      var rem = timers[info.type] || 0;
      if (rem <= 0) return null;
      return { type: info.type, remaining: rem, info: info, rateBonus: rateBonus };
    }

    function getRateBuff(unit) {
      var buff = getUnitBuff(unit);
      return buff ? buff.rateBonus : 0;
    }

    if (bus) {
      bus.on('puzzle:cleared', function (env) {
        var p = env.payload || {};
        if (typeof p.type === 'number') {
          activate(p.type, p.length || 3);
        }
      }, 'colorPower');

      bus.on('game:over', reset, 'colorPower');
      bus.on('module:toggled', function (env) {
        if (env.payload.module === 'colorPower') {
          if (!env.payload.enabled) timers = {};
          emitChanged();
        }
      });
    }

    return {
      COLORS: COLORS,
      HERO_COLOR: HERO_COLOR,
      getColorInfo: getColorInfo,
      getHeroColorType: getHeroColorType,
      getUnitColor: getUnitColor,
      getUnitBuff: getUnitBuff,
      getRateBuff: getRateBuff,
      getActiveBuffs: getActiveBuffs,
      durationFor: durationFor,
      activate: activate,
      tick: tick,
      reset: reset
    };
  }

  var api = {
    COLORS: COLORS,
    HERO_COLOR: HERO_COLOR,
    getColorInfo: getColorInfo,
    getHeroColorType: getHeroColorType,
    createColorPower: createColorPower
  };

  root.CoordColorPower = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
