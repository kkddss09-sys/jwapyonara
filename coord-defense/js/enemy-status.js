/*
 * [레고 조각] js/enemy-status.js — 적에게 걸린 상태(느려짐·멈춤·화상)
 * 입력: enemy:effect { enemyId, kind:'slow'|'stun'|'burn', amount, sec, boss } · tick(dt)
 * 출력: speed(적id) → 이동 배율(0~1), flags(적id) → { slow, stun, burn }, 화상 피해는 defense:enemyDamaged(via:'burn')
 * 켜고 끄기: bus.setEnabled('status', false) 또는 파일 삭제 → 적은 늘 제 속도. 보스는 멈춤·느려짐을 절반만 받는다.
 */
(function (root) {
  'use strict';

  var EMPTY = {};

  function createEnemyStatus(options) {
    var bus = options.bus;
    var table = {};

    bus.on('enemy:effect', function (env) {
      var p = env.payload, row = table[p.enemyId] || (table[p.enemyId] = {});
      var half = p.boss ? 0.5 : 1;
      if (p.kind === 'slow') {
        var amt = p.amount * half;
        if (!row.slow || amt >= row.slow.amount) row.slow = { amount: amt, sec: p.sec };
      } else if (p.kind === 'stun') {
        row.stun = { sec: Math.max(row.stun ? row.stun.sec : 0, p.sec * half) };
      } else if (p.kind === 'burn') {
        var old = row.burn;
        row.burn = { amount: Math.max(old ? old.amount : 0, p.amount), sec: p.sec, acc: old ? old.acc : 0 };
      }
    }, 'status');

    function on() { return bus.isEnabled('status'); }

    return {
      speed: function (id) {
        var row = table[id];
        if (!row || !on()) return 1;
        if (row.stun) return 0;
        return row.slow ? 1 - row.slow.amount : 1;
      },
      flags: function (id) {
        var row = table[id];
        return row && on() ? { slow: Boolean(row.slow), stun: Boolean(row.stun), burn: Boolean(row.burn) } : EMPTY;
      },
      tick: function (dt) {
        if (!on()) return;
        Object.keys(table).forEach(function (id) {
          var row = table[id];
          if (row.burn) {
            row.burn.acc += Math.min(dt, row.burn.sec);
            if (row.burn.acc >= 0.5) {
              row.burn.acc -= 0.5;
              bus.emit('defense:enemyDamaged', { enemyId: Number(id), damage: Math.max(1, Math.round(row.burn.amount * 0.5)), via: 'burn' });
            }
          }
          ['slow', 'stun', 'burn'].forEach(function (k) {
            if (row[k] && (row[k].sec -= dt) <= 0) delete row[k];
          });
          if (!row.slow && !row.stun && !row.burn) delete table[id];
        });
      },
      remove: function (id) { delete table[id]; },
      reset: function () { table = {}; }
    };
  }

  var api = { createEnemyStatus: createEnemyStatus };
  root.CoordEnemyStatus = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
