/*
 * [레고 조각] js/diff-ui.js — 난이도 고르기 줄 · 메달 표시 · 결과 화면 난이도/최고 기록/다음 난이도 단추
 * 입력: install({ game, rootEl, startOverlay, startBtn, endOverlay, restartBtn, startNewGame })
 *       이벤트 record:updated · difficulty:changed · module:toggled
 * 출력: getDiff() → 고른 난이도 id. 시작 화면 난이도 1줄, 결과 화면 정보 칸·다음 난이도 단추
 * 켜고 끄기: 파일을 빼면 난이도 UI 없이 보통으로 돈다
 */
(function (root) {
  'use strict';

  var CSS = [
    '.art-on #start-overlay .art-hero{min-height:110px}',
    '.diff-row{display:flex;flex-wrap:wrap;gap:6px;width:100%;margin:0 0 8px}',
    '.diff-btn{flex:1 1 22%;min-width:0;border:2px solid #2a1a45;border-radius:11px;background:#efe3ca;color:#2a1a45;padding:6px 2px;font:inherit;font-size:12px;font-weight:900;cursor:pointer;line-height:1.2;white-space:nowrap}',
    '.diff-btn.on{background:#fffdf2;box-shadow:0 0 0 2.5px #ffd23e;transform:translateY(-1px)}',
    '.diff-btn.lock{background:#a79fc4;color:#4a3d6e;opacity:.85}',
    '.diff-end-box{width:100%;margin:0 0 6px;padding:6px 8px;border-radius:12px;background:#fff8e6;color:#2a1a45;border:2.5px solid #2a1a45;font-size:12px;font-weight:800;line-height:1.35;word-break:keep-all}',
    '.diff-end-box .diff-warn{margin-top:4px;color:#b91c1c;font-size:11.5px}',
    '.diff-end-box .diff-medal{margin-top:4px;color:#b45309;font-size:12px}',
    '.diff-next-btn{margin-bottom:6px;background:linear-gradient(#b8ffb0,#3fbf5a)!important;box-shadow:inset 0 -5px 0 #26823b!important;color:#0f2a15!important}'
  ].join('\n');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function install(o) {
    var game = o.game;
    var bus = game.bus;
    if (!game.difficulty) return null;

    var st = el('style');
    st.textContent = CSS;
    document.head.appendChild(st);

    var diffId = game.records ? game.records.getLastDiff() : 'normal';
    var diffRow = el('div', 'diff-row');
    o.startOverlay.insertBefore(diffRow, o.startBtn);

    var endBox = el('div', 'diff-end-box');
    endBox.style.display = 'none';
    o.endOverlay.insertBefore(endBox, o.restartBtn);

    var nextBtn = el('button', 'primary-btn diff-next-btn', '다음 난이도 도전');
    nextBtn.type = 'button';
    nextBtn.style.display = 'none';
    o.endOverlay.insertBefore(nextBtn, o.restartBtn);

    var nextTargetId = null;
    var runMedal = false;
    var runUnlocked = null;
    var runCleared = false;
    var toastTimer = null;

    var toastEl = el('div', 'diff-end-box');
    toastEl.id = 'diff-milestone-toast';
    toastEl.style.cssText = 'display:none;position:absolute;top:52px;left:12px;right:12px;z-index:18;background:#fef08a;color:#2a1a45;border:2.5px solid #2a1a45;text-align:center;box-shadow:0 4px 12px rgba(0,0,0,.45)';
    if (o.rootEl) o.rootEl.appendChild(toastEl);

    function currentJobId() {
      if (o.getJob) return o.getJob();
      var j = game.commander && game.commander.getJob();
      return j ? j.id : '';
    }

    function isOpen(id) {
      return game.records ? game.records.isUnlocked(id) : (id === 'easy' || id === 'normal');
    }

    function refreshStart() {
      var enabled = bus.isEnabled('difficulty');
      diffRow.style.display = enabled ? 'flex' : 'none';
      if (!enabled) return;

      if (!isOpen(diffId)) diffId = 'normal';
      var jobId = currentJobId();
      var list = game.difficulty.getList(isOpen);
      diffRow.textContent = '';

      list.forEach(function (d) {
        var medal = game.records && jobId && game.records.hasMedal(jobId, d.id);
        var label = d.name + (d.open ? (medal ? ' 🏅' : '') : ' 🔒');
        var btn = el('button', 'diff-btn' + (d.id === diffId ? ' on' : '') + (d.open ? '' : ' lock'), label);
        btn.type = 'button';
        btn.setAttribute('aria-pressed', String(d.id === diffId));
        if (!d.open) {
          btn.title = (d.req === 'normal' ? '보통' : '어려움') + ' 클리어 시 열림';
        }
        btn.addEventListener('click', function () {
          if (!d.open) {
            if (root.CoordWhyNot && (!bus || bus.isEnabled('whyNot'))) {
              root.CoordWhyNot.show(root.CoordWhyNot.getReason('diff', d), { rootEl: o.rootEl });
            }
            return;
          }
          diffId = d.id;
          game.difficulty.select(diffId);
          if (game.records) game.records.setLastDiff(diffId);
          refreshStart();
        });
        diffRow.appendChild(btn);
      });
    }

    // 직업 단추를 눌러 바뀌었을 때 메달 표시를 즉시 갱신
    o.startOverlay.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('.rpg-job')) {
        root.setTimeout(refreshStart, 0);
      }
    });

    function nextDiffOf(id) {
      var list = game.difficulty && game.difficulty.DIFFS ? game.difficulty.DIFFS : [];
      var order = list.length ? list.map(function (d) { return d.id; }) : ['easy', 'normal', 'hard', 'hell', 'nightmare', 'calamity', 'apocalypse'];
      var idx = order.indexOf(id);
      if (idx === -1 || idx >= order.length - 1) return null;
      return order[idx + 1];
    }

    bus.on('wave:started', function (e) {
      if (e.payload && e.payload.wave === 1 && !e.payload.resumed) {
        runMedal = false;
        runUnlocked = null;
        runCleared = false;
      }
    });

    bus.on('record:updated', function (e) {
      var p = e.payload;
      var list = game.difficulty.DIFFS;
      var diffObj = list.filter(function (d) { return d.id === p.diffId; })[0] || list[1];
      if (p.newMedal) runMedal = true;
      if (p.newlyUnlocked) runUnlocked = p.newlyUnlocked;
      if (p.victory) runCleared = true;

      if (p.milestone) {
        var msgParts = ['🎉 10웨이브 돌파! (' + diffObj.name + ')'];
        if (p.newMedal) msgParts.push('🏅 메달 획득');
        if (p.newlyUnlocked) {
          var uObj = list.filter(function (d) { return d.id === p.newlyUnlocked; })[0];
          msgParts.push('🔓 ' + (uObj ? uObj.name : p.newlyUnlocked) + ' 해금');
        }
        toastEl.textContent = msgParts.join(' · ');
        toastEl.style.display = '';
        if (toastTimer) root.clearTimeout(toastTimer);
        toastTimer = root.setTimeout(function () { toastEl.style.display = 'none'; }, 4000);
        refreshStart();
        return;
      }

      endBox.textContent = '';
      endBox.style.display = '';

      var bestText = p.bestWave ? '최고 ' + p.bestWave + '웨이브' : '기록 없음';
      endBox.appendChild(el('div', '', '난이도: ' + diffObj.name + ' · ' + bestText));

      if (p.newMedal || runMedal) {
        endBox.appendChild(el('div', 'diff-medal', '🏅 새 메달 획득! (' + diffObj.name + ')'));
      }
      var unlockedId = p.newlyUnlocked || runUnlocked;
      if (unlockedId) {
        var unObj = list.filter(function (d) { return d.id === unlockedId; })[0];
        if (unObj) {
          endBox.appendChild(el('div', 'diff-medal', '🔓 새 난이도 열림: ' + unObj.name + '!'));
        }
      }
      if (p.tainted && p.reason) {
        endBox.appendChild(el('div', 'diff-warn', '⚠ ' + p.reason));
      }

      var cand = nextDiffOf(p.diffId);
      if ((p.victory || runCleared) && !p.tainted && cand && isOpen(cand)) {
        var cObj = list.filter(function (d) { return d.id === cand; })[0];
        nextTargetId = cand;
        nextBtn.textContent = (cObj ? cObj.name : cand) + ' 난이도 도전';
        nextBtn.style.display = '';
      } else {
        nextTargetId = null;
        nextBtn.style.display = 'none';
      }
      refreshStart();
    });

    nextBtn.addEventListener('click', function () {
      if (!nextTargetId) return;
      diffId = nextTargetId;
      game.difficulty.select(diffId);
      if (game.records) game.records.setLastDiff(diffId);
      o.startNewGame(diffId);
    });

    bus.on('module:toggled', function (e) {
      if (e.payload.module === 'difficulty' || e.payload.module === 'records') {
        refreshStart();
      }
    });

    refreshStart();
    return {
      getDiff: function () { return diffId; },
      refreshStart: refreshStart
    };
  }

  root.CoordDiffUi = { install: install };
})(typeof globalThis !== 'undefined' ? globalThis : window);
