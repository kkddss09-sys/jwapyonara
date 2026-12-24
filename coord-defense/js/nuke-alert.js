/*
 * [레고 조각 5] js/nuke-alert.js — 주기적 핵 경보 구역 지정·카운트다운·폭발
 * 입력: wave:started, defense:stateChanged (유닛 위치 목록, 빈 배열 [] 허용), 시간(dt)
 * 출력: nuke:warning ({ zone, remainingSec, totalSec }), nuke:impact ({ zone, affectedUnitIds })
 * 켜고 끄기: bus.setEnabled('nuke', false) 시 핵 경보 없이 진행
 */
(function (root) {
  'use strict';

  function createNukeAlert(options) {
    var opts = options || {};
    var bus = opts.bus;
    var tuning = opts.tuning || root.TUNING_DATA || {};
    var rng = typeof opts.rng === 'function' ? opts.rng : Math.random;

    var cols = tuning.defenseGridCols || 4;
    var rows = tuning.defenseGridRows || 4;
    var zoneSize = tuning.nukeZoneSize || 2;
    var nukeWaves = tuning.nukeWaves || [3, 6, 9];
    var warningSec = tuning.nukeWarningSec || 6;
    var difficulty = opts.difficulty || null;

    var latestUnits = [];
    var activeNuke = null; // { zone: { col, row, size }, remainingSec, totalSec }

    function isUnitInZone(unit, zone) {
      return (
        unit.col >= zone.col &&
        unit.col < zone.col + zone.size &&
        unit.row >= zone.row &&
        unit.row < zone.row + zone.size
      );
    }

    function pickZone() {
      var maxCol = Math.max(0, cols - zoneSize);
      var maxRow = Math.max(0, rows - zoneSize);

      // 유닛이 있다면 유닛이 포함된 2x2 구역 우선 선택 (긴장감 확보)
      if (latestUnits.length > 0) {
        var candidates = [];
        for (var r = 0; r <= maxRow; r++) {
          for (var c = 0; c <= maxCol; c++) {
            var z = { col: c, row: r, size: zoneSize };
            var hits = 0;
            for (var i = 0; i < latestUnits.length; i++) {
              if (isUnitInZone(latestUnits[i], z)) hits++;
            }
            if (hits > 0) candidates.push(z);
          }
        }
        if (candidates.length > 0) {
          return candidates[Math.floor(rng() * candidates.length)];
        }
      }

      return {
        col: Math.floor(rng() * (maxCol + 1)),
        row: Math.floor(rng() * (maxRow + 1)),
        size: zoneSize
      };
    }

    function triggerWarning() {
      if (bus && !bus.isEnabled('nuke')) return null;
      var zone = pickZone();
      activeNuke = {
        zone: zone,
        remainingSec: warningSec,
        totalSec: warningSec
      };
      function restoreState(nukeState) {
      if (!nukeState || !nukeState.active || !nukeState.zone || !(nukeState.remainingSec > 0)) {
        activeNuke = null;
        return;
      }
      if (bus && !bus.isEnabled('nuke')) {
        activeNuke = null;
        return;
      }
      activeNuke = {
        zone: {
          col: Number(nukeState.zone.col) || 0,
          row: Number(nukeState.zone.row) || 0,
          size: Number(nukeState.zone.size) || zoneSize
        },
        remainingSec: Number(nukeState.remainingSec),
        totalSec: Number(nukeState.totalSec) || warningSec
      };
      if (bus) {
        bus.emit('nuke:warning', {
          zone: activeNuke.zone,
          remainingSec: activeNuke.remainingSec,
          totalSec: activeNuke.totalSec
        });
      }
    }

    if (bus) {
        bus.emit('nuke:warning', {
          zone: zone,
          remainingSec: activeNuke.remainingSec,
          totalSec: activeNuke.totalSec
        });
      }
      return activeNuke;
    }

    function tick(dt) {
      if (!activeNuke) return;
      if (bus && !bus.isEnabled('nuke')) {
        activeNuke = null;
        return;
      }

      activeNuke.remainingSec -= dt;
      if (activeNuke.remainingSec > 0) {
        function restoreState(nukeState) {
      if (!nukeState || !nukeState.active || !nukeState.zone || !(nukeState.remainingSec > 0)) {
        activeNuke = null;
        return;
      }
      if (bus && !bus.isEnabled('nuke')) {
        activeNuke = null;
        return;
      }
      activeNuke = {
        zone: {
          col: Number(nukeState.zone.col) || 0,
          row: Number(nukeState.zone.row) || 0,
          size: Number(nukeState.zone.size) || zoneSize
        },
        remainingSec: Number(nukeState.remainingSec),
        totalSec: Number(nukeState.totalSec) || warningSec
      };
      if (bus) {
        bus.emit('nuke:warning', {
          zone: activeNuke.zone,
          remainingSec: activeNuke.remainingSec,
          totalSec: activeNuke.totalSec
        });
      }
    }

    if (bus) {
          bus.emit('nuke:warning', {
            zone: activeNuke.zone,
            remainingSec: activeNuke.remainingSec,
            totalSec: activeNuke.totalSec
          });
        }
        return;
      }

      // 폭발 판정: 빈 목록이면 affectedUnitIds: []
      var zone = activeNuke.zone;
      activeNuke = null;
      var affectedUnitIds = [];
      for (var i = 0; i < latestUnits.length; i++) {
        if (isUnitInZone(latestUnits[i], zone)) {
          affectedUnitIds.push(latestUnits[i].id);
        }
      }

      function restoreState(nukeState) {
      if (!nukeState || !nukeState.active || !nukeState.zone || !(nukeState.remainingSec > 0)) {
        activeNuke = null;
        return;
      }
      if (bus && !bus.isEnabled('nuke')) {
        activeNuke = null;
        return;
      }
      activeNuke = {
        zone: {
          col: Number(nukeState.zone.col) || 0,
          row: Number(nukeState.zone.row) || 0,
          size: Number(nukeState.zone.size) || zoneSize
        },
        remainingSec: Number(nukeState.remainingSec),
        totalSec: Number(nukeState.totalSec) || warningSec
      };
      if (bus) {
        bus.emit('nuke:warning', {
          zone: activeNuke.zone,
          remainingSec: activeNuke.remainingSec,
          totalSec: activeNuke.totalSec
        });
      }
    }

    if (bus) {
        bus.emit('nuke:impact', {
          zone: zone,
          affectedUnitIds: affectedUnitIds
        });
      }
    }

    function reset() {
      activeNuke = null;
      latestUnits = [];
    }

    function getState() {
      return activeNuke ? {
        active: true,
        zone: activeNuke.zone,
        remainingSec: activeNuke.remainingSec,
        totalSec: activeNuke.totalSec
      } : { active: false };
    }

    function restoreState(nukeState) {
      if (!nukeState || !nukeState.active || !nukeState.zone || !(nukeState.remainingSec > 0)) {
        activeNuke = null;
        return;
      }
      if (bus && !bus.isEnabled('nuke')) {
        activeNuke = null;
        return;
      }
      activeNuke = {
        zone: {
          col: Number(nukeState.zone.col) || 0,
          row: Number(nukeState.zone.row) || 0,
          size: Number(nukeState.zone.size) || zoneSize
        },
        remainingSec: Number(nukeState.remainingSec),
        totalSec: Number(nukeState.totalSec) || warningSec
      };
      if (bus) {
        bus.emit('nuke:warning', {
          zone: activeNuke.zone,
          remainingSec: activeNuke.remainingSec,
          totalSec: activeNuke.totalSec
        });
      }
    }

    if (bus) {
      bus.on('defense:stateChanged', function (env) {
        latestUnits = Array.isArray(env.payload.units) ? env.payload.units.slice() : [];
      }, 'nuke');

      bus.on('wave:started', function (env) {
        if (env && env.payload && env.payload.resumed) return;
        var wave = env.payload.wave;
        var diffObj = difficulty ? difficulty.get() : null;
        var waves = (diffObj ? diffObj.nukeWaves : null) || nukeWaves;
        var endlessHit = wave > 10 && ((diffObj && (diffObj.id === 'hard' || diffObj.id === 'hell')) ? wave % 2 === 0 : wave % 3 === 0);
        if (waves.indexOf(wave) !== -1 || endlessHit) {
          triggerWarning();
        }
      }, 'nuke');

      bus.on('game:over', function () {
        activeNuke = null;
      }, 'nuke');

      bus.on('module:toggled', function (env) {
        if (env.payload.module === 'nuke' && !env.payload.enabled && activeNuke) {
          activeNuke = null;
          bus.emit('nuke:impact', { zone: null, affectedUnitIds: [] });
        }
      });
    }

    return {
      triggerWarning: triggerWarning,
      tick: tick,
      reset: reset,
      restoreState: restoreState,
      getState: getState,
      isUnitInZone: isUnitInZone
    };
  }

  var api = {
    createNukeAlert: createNukeAlert
  };

  root.CoordNukeAlert = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
