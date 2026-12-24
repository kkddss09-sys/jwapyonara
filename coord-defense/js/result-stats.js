/*
 * [레고 조각] js/result-stats.js — 결과 화면에 처치 수 · 보스 수 · 가장 긴 선 표시
 * 입력: createResultStats({ bus }) 또는 install({ game, endOverlay, restartBtn })
 *       이벤트 wave:started (1W 초기화) · enemy:killed · boss:defeated · puzzle:cleared · game:over
 * 출력: getStats() ({ kills, bosses, maxChain }) 및 결과 화면 3칸 요약 줄
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('resultStats', false) 시 결과 요약 줄 없이 돈다
 */
(function (root) {
  'use strict';

  function createResultStats(options) {
    var opts = options || {};
    var bus = opts.bus || null;
    var kills = 0;
    var bosses = 0;
    var maxChain = 0;

    function reset() {
      kills = 0;
      bosses = 0;
      maxChain = 0;
    }

    function getStats() {
      return { kills: kills, bosses: bosses, maxChain: maxChain };
    }

    if (bus) {
      bus.on('wave:started', function (e) {
        if (e.payload && e.payload.wave === 1) reset();
      }, 'resultStats');
      bus.on('enemy:killed', function () {
        kills++;
      }, 'resultStats');
      bus.on('boss:defeated', function () {
        bosses++;
      }, 'resultStats');
      bus.on('puzzle:cleared', function (e) {
        var len = Number(e.payload && e.payload.length) || 0;
        if (len > maxChain) maxChain = len;
      }, 'resultStats');
    }

    return {
      reset: reset,
      getStats: getStats
    };
  }

  function install(o) {
    var opts = o || {};
    var game = opts.game || {};
    var bus = game.bus;
    var core = createResultStats({ bus: bus });
    var endOverlay = opts.endOverlay || (typeof document !== 'undefined' ? document.getElementById('end-overlay') : null);
    var restartBtn = opts.restartBtn || (typeof document !== 'undefined' ? document.getElementById('btn-restart') : null);
    if (!endOverlay || !restartBtn || typeof document === 'undefined') return core;

    var row = document.createElement('div');
    row.id = 'result-stats-row';
    row.style.cssText = 'display:none;width:100%;gap:6px;margin:0 0 6px';
    endOverlay.insertBefore(row, restartBtn);

    function render(s) {
      row.textContent = '';
      var items = [
        { label: '처치 수', val: s.kills + '마리' },
        { label: '보스 처치', val: s.bosses + '마리' },
        { label: '최장 선', val: s.maxChain + '칸' }
      ];
      items.forEach(function (it) {
        var cell = document.createElement('div');
        cell.style.cssText = 'flex:1;background:rgba(255,248,230,0.95);color:#2a1a45;border:2px solid #2a1a45;border-radius:10px;padding:4px 2px;font-size:11px;font-weight:800;line-height:1.25';
        var b = document.createElement('b');
        b.style.cssText = 'display:block;font-size:13px;font-weight:900';
        b.textContent = it.val;
        cell.textContent = it.label;
        cell.appendChild(b);
        row.appendChild(cell);
      });
      row.style.display = 'flex';
    }

    if (bus) {
      bus.on('game:over', function () {
        if (!bus.isEnabled('resultStats')) {
          row.style.display = 'none';
          return;
        }
        render(core.getStats());
      }, 'resultStats');
      bus.on('module:toggled', function (e) {
        if (e.payload.module === 'resultStats' && !e.payload.enabled) {
          row.style.display = 'none';
        }
      });
    }

    return Object.assign({ render: render }, core);
  }

  var api = {
    createResultStats: createResultStats,
    install: install
  };
  root.CoordResultStats = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
