/*
 * [레고 조각] js/score.js — 원점수 쌓기·끝 배수·난이도별 최고 점수 및 최고 웨이브 저장·결과 표시
 * 입력: createScore({ bus, storage, tuning, getDiffId, isTainted }) · install({ game, endOverlay, restartBtn })
 *       이벤트 wave:started · enemy:killed · boss:defeated · wave:cleared · game:over
 * 출력: getRawScore() · restore(rawScore) · getBest(diffId) · getBestByDiff() · getBestOverall() · getBestWave(diffId) · getBestWaveByDiff() · score:final · score:updated
 * 저장 칸: coord_defense_score_v1 ({ v: 1, best: { diffId: score }, bestWave: { diffId: wave } })
 * 켜고 끄기: bus.setEnabled('score', false) 또는 파일 삭제 → 점수 저장/표시 없이 돈다
 */
(function (root) {
  'use strict';

  var KEY = 'coord_defense_score_v1';
  var DEFAULT_MULT = {
    easy: 0.5,
    normal: 1.0,
    hard: 1.2,
    hell: 1.4,
    nightmare: 1.6,
    calamity: 1.8,
    apocalypse: 2.0
  };
  var DEFAULT_WAVE_WEIGHT = 100;

  function createScore(options) {
    var opts = options || {};
    var bus = opts.bus || null;
    var tuning = opts.tuning || root.TUNING_DATA || {};
    var getDiffId = typeof opts.getDiffId === 'function' ? opts.getDiffId : null;
    var isTaintedFn = typeof opts.isTainted === 'function' ? opts.isTainted : null;
    var storage = opts.storage;
    if (storage === undefined) {
      try { storage = root.localStorage; } catch (_) { storage = null; }
    }

    var rawScore = 0;
    var data = load();

    function isEnabled() {
      return !bus || bus.isEnabled('score');
    }

    function load() {
      var d = null;
      try { d = JSON.parse(storage && storage.getItem(KEY)); } catch (_) {}
      if (!d || typeof d !== 'object' || Array.isArray(d)) d = {};
      var best = (d.best && typeof d.best === 'object' && !Array.isArray(d.best)) ? d.best : {};
      var clean = {};
      for (var k in best) {
        if (typeof best[k] === 'number' && isFinite(best[k]) && best[k] > 0) {
          clean[k] = Math.floor(best[k]);
        }
      }
      var bestWaveRaw = (d.bestWave && typeof d.bestWave === 'object' && !Array.isArray(d.bestWave)) ? d.bestWave : {};
      var cleanWave = {};
      for (var wk in bestWaveRaw) {
        var wv = Number(bestWaveRaw[wk]);
        if (typeof wv === 'number' && isFinite(wv) && wv >= 1 && wv <= 99999) {
          cleanWave[wk] = Math.floor(wv);
        }
      }
      return { v: 1, best: clean, bestWave: cleanWave };
    }

    function store() {
      try {
        if (!storage) return false;
        storage.setItem(KEY, JSON.stringify(data));
        return true;
      } catch (_) {
        return false;
      }
    }

    function getWaveWeight() {
      var w = tuning && tuning.score && tuning.score.waveWeight;
      return typeof w === 'number' && isFinite(w) && w >= 0 ? w : DEFAULT_WAVE_WEIGHT;
    }

    function getMult(diffId) {
      var id = diffId || 'normal';
      var map = tuning && tuning.score && tuning.score.mult;
      if (map && typeof map[id] === 'number' && isFinite(map[id])) return map[id];
      return typeof DEFAULT_MULT[id] === 'number' ? DEFAULT_MULT[id] : 1.0;
    }

    function reset() {
      rawScore = 0;
    }

    function restore(val) {
      if (typeof val === 'number' && isFinite(val) && val >= 0) {
        rawScore = Math.floor(val);
      } else {
        rawScore = 0;
      }
    }

    function getRawScore() {
      return rawScore;
    }

    function getBest(diffId) {
      var id = diffId || 'normal';
      var v = data.best[id];
      return typeof v === 'number' && isFinite(v) && v > 0 ? Math.floor(v) : 0;
    }

    function getBestByDiff() {
      return Object.assign({}, data.best);
    }

    function getBestOverall() {
      var max = 0;
      for (var k in data.best) {
        if (data.best[k] > max) max = data.best[k];
      }
      return max;
    }

    function getBestWave(diffId) {
      var id = diffId || 'normal';
      var w = data.bestWave && data.bestWave[id];
      return typeof w === 'number' && isFinite(w) && w >= 1 ? Math.floor(w) : 0;
    }

    function getBestWaveByDiff() {
      return Object.assign({}, data.bestWave);
    }

    if (bus) {
      bus.on('wave:started', function (e) {
        if (e.payload && e.payload.wave === 1 && !e.payload.resumed) {
          reset();
        }
      }, 'score');

      bus.on('enemy:killed', function () {
        if (!isEnabled()) return;
        rawScore += 1;
      }, 'score');

      bus.on('boss:defeated', function () {
        if (!isEnabled()) return;
        rawScore += 1;
      }, 'score');

      bus.on('wave:cleared', function () {
        if (!isEnabled()) return;
        rawScore += getWaveWeight();
      }, 'score');

      bus.on('game:over', function (e) {
        if (!isEnabled()) return;
        var p = (e && e.payload) || {};
        var diffId = p.diffId || (getDiffId ? getDiffId() : 'normal');
        var mult = getMult(diffId);
        var finalScore = Math.round(rawScore * mult);
        var excluded = Boolean(p.practiceMode) || Boolean(isTaintedFn && isTaintedFn()) || Boolean(p.tainted);
        var waveNum = Number(p.wave);
        var wave = (p.wave !== undefined && p.wave !== null && isFinite(waveNum) && waveNum >= 0) ? Math.floor(waveNum) : null;
        var prevBest = getBest(diffId);
        var isNewBest = false;

        if (!excluded && finalScore > prevBest) {
          data.best[diffId] = finalScore;
          if (!data.bestWave || typeof data.bestWave !== 'object') data.bestWave = {};
          if (wave !== null && wave >= 1 && wave <= 99999) {
            data.bestWave[diffId] = wave;
          } else {
            delete data.bestWave[diffId];
          }
          isNewBest = true;
          store();
        }

        bus.emit('score:final', {
          rawScore: rawScore,
          mult: mult,
          finalScore: finalScore,
          diffId: diffId,
          wave: wave,
          bestScore: getBest(diffId),
          bestWave: getBestWave(diffId) || null,
          bestOverall: getBestOverall(),
          isNewBest: isNewBest,
          excluded: excluded
        });

        if (isNewBest) {
          bus.emit('score:updated', {
            diffId: diffId,
            bestScore: getBest(diffId),
            bestWave: getBestWave(diffId) || null,
            bestOverall: getBestOverall(),
            bestByDiff: getBestByDiff(),
            bestWaveByDiff: getBestWaveByDiff()
          });
        }
      }, 'score');
    }

    return {
      KEY: KEY,
      reset: reset,
      restore: restore,
      getRawScore: getRawScore,
      getMult: getMult,
      getWaveWeight: getWaveWeight,
      getBest: getBest,
      getBestByDiff: getBestByDiff,
      getBestOverall: getBestOverall,
      getBestWave: getBestWave,
      getBestWaveByDiff: getBestWaveByDiff
    };
  }

  function formatDiffBestList(game) {
    if (!game || !game.score || !game.score.getBestByDiff) return '';
    var bestMap = game.score.getBestByDiff();
    var diffs = (game.difficulty && game.difficulty.DIFFS) || (root.CoordDifficulty && root.CoordDifficulty.DIFFS) || [];
    var parts = [];
    if (diffs.length) {
      diffs.forEach(function (d) {
        if (bestMap[d.id] > 0) parts.push(d.name + ' ' + bestMap[d.id].toLocaleString());
      });
    } else {
      for (var k in bestMap) {
        if (bestMap[k] > 0) parts.push(k + ' ' + bestMap[k].toLocaleString());
      }
    }
    return parts.join(' · ');
  }

  function install(o) {
    var opts = o || {};
    var game = opts.game;
    if (!game || !game.score || typeof document === 'undefined') return null;
    var bus = game.bus;
    var endOverlay = opts.endOverlay || document.getElementById('end-overlay');
    var restartBtn = opts.restartBtn || document.getElementById('btn-restart');
    if (!endOverlay || !restartBtn) return null;

    var box = document.createElement('div');
    box.id = 'score-result-box';
    box.className = 'diff-end-box';
    box.style.display = 'none';
    endOverlay.insertBefore(box, restartBtn);

    function render(p) {
      if (bus && !bus.isEnabled('score')) {
        box.style.display = 'none';
        return;
      }
      box.textContent = '';
      var line1 = document.createElement('div');
      var txt = '🏆 점수: ' + p.finalScore.toLocaleString() + '점 (원점수 ' + p.rawScore.toLocaleString() + ' × ' + p.mult + '배)';
      if (p.isNewBest) txt += ' 🎉 신기록!';
      else if (p.excluded) txt += ' (최고 기록 제외)';
      line1.textContent = txt;
      box.appendChild(line1);

      var diffText = formatDiffBestList(game);
      if (diffText) {
        var line2 = document.createElement('div');
        line2.style.cssText = 'margin-top:3px;font-size:11px;color:#475569';
        line2.textContent = '난이도별 최고: ' + diffText;
        box.appendChild(line2);
      }
      box.style.display = '';
    }

    if (bus) {
      bus.on('score:final', function (e) {
        render(e.payload);
      });
      bus.on('game:over', function () {
        if (!bus.isEnabled('score')) box.style.display = 'none';
      });
      bus.on('module:toggled', function (e) {
        if (e.payload && e.payload.module === 'score' && !e.payload.enabled) {
          box.style.display = 'none';
        }
      });
    }

    return { box: box, render: render };
  }

  var api = {
    KEY: KEY,
    createScore: createScore,
    install: install,
    formatDiffBestList: formatDiffBestList
  };

  root.CoordScore = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
