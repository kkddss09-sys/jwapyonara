(function (global) {
  'use strict';

  var SHARE_URL = 'https://jwapyonara.com/luck-defense/';

  function buildShareText(result) {
    var r = result || {};
    var diff = String(r.difficulty || r.diffName || '보통').trim();
    var cls = String(r.className || r.clsName || '길잡이').trim();
    var victory = !!r.victory;
    var wave = Math.max(1, Math.floor(Number(r.wave) || 1));
    var rawScore = r.score !== undefined ? r.score : r.weightedScore;
    var score = Math.max(0, Math.floor(Number(rawScore) || 0));
    var rankNum = Number(r.todayRank);

    var isInf = r.mode === 'inf' || r.mode === 'branch' || r.mode === 'reverse';
    var clearWaves = Number(r.totalWaves) || (isInf ? 500 : (r.mode === 'w100' ? 100 : (wave > 30 ? wave : 30)));
    var milestoneEvery = Math.max(50, Math.floor(Number(r.milestoneEvery) || 100));
    var reachedMilestone = Math.floor(wave / milestoneEvery) * milestoneEvery;
    var milestonePart = (isInf && reachedMilestone >= milestoneEvery)
      ? (' · 🏅 ' + reachedMilestone + 'W 돌파')
      : '';
    var wavePart = isInf
      ? (wave + '웨이브 도전' + milestonePart)
      : (victory ? (clearWaves + '웨이브 클리어') : (wave + '웨이브 도전'));
    var rankPart = (Number.isInteger(rankNum) && rankNum > 0)
      ? (' (오늘 ' + rankNum + '위)')
      : '';

    return '🎲 운빨 디펜스 | ' + diff + '·' + cls + ' | ' + wavePart + ' | ' +
      score.toLocaleString('ko-KR') + '점' + rankPart + '\n' +
      '나도 도전 ▶ ' + SHARE_URL;
  }

  function legacyCopy(text) {
    if (typeof document === 'undefined') return false;
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function copyShareText(text, onFallback) {
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).then(function () {
        return { ok: true, method: 'clipboard' };
      }).catch(function () {
        if (legacyCopy(text)) return { ok: true, method: 'execCommand' };
        if (typeof onFallback === 'function') onFallback(text);
        return { ok: false, method: 'manual' };
      });
    }
    if (legacyCopy(text)) {
      return Promise.resolve({ ok: true, method: 'execCommand' });
    }
    if (typeof onFallback === 'function') onFallback(text);
    return Promise.resolve({ ok: false, method: 'manual' });
  }

  var api = {
    SHARE_URL: SHARE_URL,
    buildShareText: buildShareText,
    copyShareText: copyShareText
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (global) {
    global.LDShare = api;
  }
}(typeof window !== 'undefined' ? window : globalThis));
