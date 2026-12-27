/*
 * [레고 조각] js/share-text.js — 결과 한 줄 복사 (난이도·직업·웨이브·메달·주소)
 * 입력: buildShareText(결과), copyText(문자열, fallbackFn) 또는 install({ game, endOverlay, restartBtn })
 * 출력: 한 줄 요약 문자열 및 결과 화면 복사 단추 + 수동 복사 칸
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('shareText', false) 시 복사 단추 없이 돈다
 */
(function (root) {
  'use strict';

  var SHARE_URL = 'https://jwapyonara.com/coord-defense/';

  function buildShareText(info) {
    var r = info || {};
    var diff = String(r.diffName || '보통').trim();
    var job = String(r.jobName || '지휘관').trim();
    var wave = Math.max(0, Math.floor(Number(r.wave) || 0));
    var total = Math.max(1, Math.floor(Number(r.totalWaves) || 10));
    var wavePart = r.endless
      ? ('무한 ' + wave + '웨이브 도전' + (wave > total ? ' (10W 돌파!)' : ''))
      : (r.victory ? (total + '웨이브 방어 성공!') : (wave + '/' + total + '웨이브 도전'));
    var totalMedals = r.totalMedals || 21;
    var medalPart = r.medalCount ? (' · 🏅메달 ' + r.medalCount + '/' + totalMedals) : '';
    return '🛡 좌표 방어선 | ' + diff + '·' + job + ' | ' + wavePart + medalPart + '\n' + SHARE_URL;
  }

  function legacyCopy(text) {
    if (typeof document === 'undefined') return false;
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(ta);
    ta.select();
    if (ta.setSelectionRange) ta.setSelectionRange(0, text.length);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text, onFallback) {
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).then(function () {
        return { ok: true, method: 'clipboard' };
      }).catch(function () {
        if (legacyCopy(text)) return { ok: true, method: 'execCommand' };
        if (typeof onFallback === 'function') onFallback(text);
        return { ok: false, method: 'manual' };
      });
    }
    if (legacyCopy(text)) return Promise.resolve({ ok: true, method: 'execCommand' });
    if (typeof onFallback === 'function') onFallback(text);
    return Promise.resolve({ ok: false, method: 'manual' });
  }

  function install(o) {
    var opts = o || {};
    var game = opts.game || {};
    var bus = game.bus;
    var endOverlay = opts.endOverlay || (typeof document !== 'undefined' ? document.getElementById('end-overlay') : null);
    var restartBtn = opts.restartBtn || (typeof document !== 'undefined' ? document.getElementById('btn-restart') : null);
    if (!endOverlay || !restartBtn || typeof document === 'undefined') return null;

    var lastInfo = null;
    var shareBtn = document.createElement('button');
    shareBtn.id = 'btn-share-result';
    shareBtn.type = 'button';
    shareBtn.className = 'primary-btn';
    shareBtn.style.cssText = 'margin-bottom:6px;background:linear-gradient(#e0f2fe,#7dd3fc);box-shadow:inset 0 -5px 0 #0284c7;color:#0c4a6e;font-size:14px;padding:8px 14px 12px';
    shareBtn.textContent = '📋 결과 한 줄 복사';
    endOverlay.insertBefore(shareBtn, restartBtn);

    var manualBox = document.createElement('div');
    manualBox.style.cssText = 'display:none;width:100%;margin-bottom:6px';
    var manualTa = document.createElement('textarea');
    manualTa.readOnly = true;
    manualTa.rows = 2;
    manualTa.style.cssText = 'width:100%;border-radius:8px;border:2px solid #2a1a45;padding:6px;font-size:11.5px;resize:none;background:#fff8e6;color:#2a1a45';
    manualBox.appendChild(manualTa);
    endOverlay.insertBefore(manualBox, restartBtn);

    if (bus) {
      bus.on('game:over', function (e) {
        var p = e.payload || {};
        var diffObj = game.difficulty ? game.difficulty.get() : null;
        var jobObj = game.commander ? game.commander.getJob() : null;
        var medalCnt = game.records && game.records.getMedalCount ? game.records.getMedalCount() : 0;
        var jobCount = (root.CoordCommander && root.CoordCommander.JOBS) ? root.CoordCommander.JOBS.length : 3;
        var diffCount = (root.CoordDifficulty && root.CoordDifficulty.DIFFS) ? root.CoordDifficulty.DIFFS.length : 7;
        lastInfo = {
          diffName: diffObj ? diffObj.name : '보통',
          jobName: jobObj ? jobObj.name : '지휘관',
          wave: p.wave,
          totalWaves: (game.tuning && game.tuning.totalWaves) || 10,
          victory: Boolean(p.victory),
          endless: Boolean(p.endless),
          medalCount: medalCnt,
          totalMedals: jobCount * diffCount
        };
        manualBox.style.display = 'none';
        shareBtn.textContent = '📋 결과 한 줄 복사';
        shareBtn.style.display = bus.isEnabled('shareText') ? '' : 'none';
      }, 'shareText');
    }

    shareBtn.addEventListener('click', function () {
      var text = buildShareText(lastInfo);
      copyText(text, function (fallbackTxt) {
        manualTa.value = fallbackTxt;
        manualBox.style.display = 'block';
        manualTa.focus();
        manualTa.select();
      }).then(function (res) {
        if (res && res.ok) {
          shareBtn.textContent = '✅ 복사 완료!';
        }
      });
    });

    return {
      SHARE_URL: SHARE_URL,
      buildShareText: buildShareText,
      copyText: copyText
    };
  }

  var api = {
    SHARE_URL: SHARE_URL,
    buildShareText: buildShareText,
    copyText: copyText,
    install: install
  };
  root.CoordShareText = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
