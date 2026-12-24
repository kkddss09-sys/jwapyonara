/*
 * [레고 조각] js/slot-pick.js — 빈 칸을 누르고 뽑으면 그 칸에 배치 (안 고르면 무작위)
 * 입력: createSlotPick({ bus, cols, rows }) · toggle(col, row) · consume() · clear()
 * 출력: 선택된 빈 칸 좌표 { col, row } 또는 null, 캔버스 강조 그리기
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('slotPick', false) 시 항상 무작위 빈 칸에 뽑힌다
 */
(function (root) {
  'use strict';

  function createSlotPick(options) {
    var opts = options || {};
    var bus = opts.bus || null;
    var cols = opts.cols || 4;
    var rows = opts.rows || 4;
    var selected = null;

    function isEnabled() {
      return !bus || bus.isEnabled('slotPick');
    }

    function get() {
      if (!isEnabled()) return null;
      return selected ? { col: selected.col, row: selected.row } : null;
    }

    function clear() {
      var had = Boolean(selected);
      selected = null;
      if (had && bus) bus.emit('slotPick:changed', { slot: null });
    }

    function toggle(col, row) {
      if (!isEnabled()) return null;
      if (col < 0 || col >= cols || row < 0 || row >= rows) return null;
      if (selected && selected.col === col && selected.row === row) {
        selected = null;
      } else {
        selected = { col: col, row: row };
      }
      if (bus) bus.emit('slotPick:changed', { slot: get() });
      return get();
    }

    function consume() {
      var cur = get();
      selected = null;
      if (cur && bus) bus.emit('slotPick:changed', { slot: null });
      return cur;
    }

    function drawHighlight(ctx, sx, sy, getSlotCenter) {
      var cur = get();
      if (!cur || !ctx || !getSlotCenter) return;
      var center = getSlotCenter(cur.col, cur.row);
      var cx = center.x * sx;
      var cy = center.y * sy;
      var cellSize = Math.min(sx, sy) * 0.58;
      ctx.save();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 3;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(cx - cellSize / 2, cy - cellSize / 2, cellSize, cellSize, 7);
      } else {
        ctx.rect(cx - cellSize / 2, cy - cellSize / 2, cellSize, cellSize);
      }
      ctx.stroke();
      ctx.restore();
    }

    if (bus) {
      bus.on('module:toggled', function (e) {
        if (e.payload.module === 'slotPick' && !e.payload.enabled) clear();
      });
    }

    return {
      get: get,
      toggle: toggle,
      consume: consume,
      clear: clear,
      drawHighlight: drawHighlight
    };
  }

  var api = {
    createSlotPick: createSlotPick
  };
  root.CoordSlotPick = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
