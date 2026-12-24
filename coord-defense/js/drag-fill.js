/*
 * [레고 조각] js/drag-fill.js — 빠르게 쓸어도 지나간 퍼즐 칸을 차례로 이음
 * 입력: traceSteps(r1, c1, r2, c2, gridSize)
 * 출력: (r1, c1) 다음 칸부터 (r2, c2)까지 인접한 중간 칸 목록 [{ r, c }, ...]
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('dragFill', false) 시 기본 1칸씩만 입력된다
 */
(function (root) {
  'use strict';

  function traceSteps(r1, c1, r2, c2, size) {
    var steps = [];
    var r = r1;
    var c = c1;
    var maxSteps = (size || 5) * 2;
    var count = 0;

    while ((r !== r2 || c !== c2) && count < maxSteps) {
      var dr = r2 - r;
      var dc = c2 - c;
      var stepR = dr === 0 ? 0 : (dr > 0 ? 1 : -1);
      var stepC = dc === 0 ? 0 : (dc > 0 ? 1 : -1);
      r += stepR;
      c += stepC;
      if (size && (r < 0 || r >= size || c < 0 || c >= size)) break;
      steps.push({ r: r, c: c });
      count++;
    }
    return steps;
  }

  var api = {
    traceSteps: traceSteps
  };
  root.CoordDragFill = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
