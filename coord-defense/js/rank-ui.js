/*
 * [레고 조각] js/rank-ui.js — 통합(7난이도 합치기·전체/오늘/어제 3탭·5칸) 온라인 순위 창 및 결과창 순위 올리기
 * 입력: install({ game, rootEl, endOverlay, restartBtn, onlineRank, onClose })
 *       이벤트 score:final · wave:started · game:over · module:toggled
 * 출력: globalThis.CoordRankUi ({ install }) -> { open, close, selectTab, getActivePeriod, getActiveDiffId, refreshEndBox }
 * 켜고 끄기: 파일을 빼거나 online-rank.js가 없거나 bus.setEnabled('rankUi', false) 시 순위 UI만 빠지고 게임은 돈다
 */
(function (root) {
  'use strict';

  var FALLBACK_DIFFS = [
    { id: 'easy', name: '쉬움' },
    { id: 'normal', name: '보통' },
    { id: 'hard', name: '어려움' },
    { id: 'hell', name: '지옥' },
    { id: 'nightmare', name: '악몽' },
    { id: 'calamity', name: '재앙' },
    { id: 'apocalypse', name: '종말' }
  ];

  var PERIOD_TABS = [
    { id: 'all', name: '전체' },
    { id: 'today', name: '오늘' },
    { id: 'yesterday', name: '어제' }
  ];

  var NOTICE_TEXT = '오늘·어제는 매일 오후 3시에 바뀌어요. 오늘 순위에는 게임이 끝난 뒤 올린 점수만 올라가요.';

  var CSS = [
    '#rank-ui-modal{position:absolute;inset:0;z-index:28;background:rgba(2,6,23,.86);display:none;align-items:center;justify-content:center;padding:calc(10px + var(--sat,0px)) 10px calc(10px + var(--sab,0px));overflow:hidden}',
    '.art-on #rank-ui-modal{background:rgba(18,12,46,.82)}',
    '.rank-card{width:100%;max-width:440px;max-height:100%;display:flex;flex-direction:column;overflow:hidden;border-radius:14px;border:2px solid #334155;background:#0f172a;color:#f8fafc;box-shadow:0 12px 32px rgba(0,0,0,.55)}',
    '.art-on .rank-card{background:#fff8e6;color:#2a1a45;border:2.5px solid #2a1a45;box-shadow:inset 0 -5px 0 #ecd6ad,0 12px 32px rgba(10,5,35,.6)}',
    '.rank-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px 8px;flex-shrink:0;border-bottom:1px solid rgba(148,163,184,.25)}',
    '.art-on .rank-head{border-bottom:2px dotted #e2cb9f}',
    '.rank-title{margin:0;font-size:17px;font-weight:900}',
    '.rank-close-btn{min-width:54px;min-height:32px;padding:4px 10px;border-radius:9px;border:1.5px solid #475569;background:#1e293b;color:#f8fafc;font:inherit;font-size:12px;font-weight:800;cursor:pointer}',
    '.art-on .rank-close-btn{background:#fffdf6;color:#2a1a45;border:2px solid #2a1a45;box-shadow:inset 0 -2px 0 #e2cb9f}',
    '.rank-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:8px 12px 4px;flex-shrink:0}',
    '.rank-tab{min-width:0;padding:6px 6px;border-radius:8px;border:1.5px solid #334155;background:#1e293b;color:#cbd5e1;font:inherit;font-size:12px;font-weight:800;cursor:pointer;text-align:center;white-space:nowrap}',
    '.rank-tab.active{background:#38bdf8;color:#0f172a;border-color:#38bdf8}',
    '.art-on .rank-tab{background:#fffdf6;color:#5b4630;border:2px solid #2a1a45;box-shadow:inset 0 -2px 0 #e2cb9f}',
    '.art-on .rank-tab.active{background:linear-gradient(#fff3a8,#ffd23e);color:#2a1a45;box-shadow:inset 0 -2px 0 #d9820c}',
    '.rank-notice{padding:4px 12px 4px;font-size:11px;line-height:1.35;color:#94a3b8;text-align:center;flex-shrink:0}',
    '.art-on .rank-notice{color:#6b4a22}',
    '.rank-body{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:6px 10px 12px;display:flex;flex-direction:column;gap:6px}',
    '.rank-status{padding:18px 8px;text-align:center;font-size:13px;font-weight:700;color:#94a3b8}',
    '.art-on .rank-status{color:#6b4a22}',
    '.rank-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}',
    '.rank-row{display:grid;grid-template-columns:28px minmax(0,1fr) 36px 84px 38px;align-items:center;gap:4px;padding:6px 8px;border-radius:9px;background:#1e293b;font-size:12px;font-weight:700}',
    '.rank-row.rank-list-head{background:transparent;border:none;color:#94a3b8;font-size:11px;font-weight:800;padding:2px 8px}',
    '.art-on .rank-row{background:#fffdf6;border:1.5px solid rgba(42,26,69,.22)}',
    '.art-on .rank-row.rank-list-head{background:transparent;border:none;color:#6b4a22}',
    '.rank-row.top1{background:#172554;border:1px solid #38bdf8}',
    '.art-on .rank-row.top1{background:#fef3c7;border:2px solid #d9820c}',
    '.rank-pos{text-align:center;font-weight:900;white-space:nowrap}',
    '.rank-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}',
    '.rank-diff{text-align:center;white-space:nowrap;font-size:11px;color:#93c5fd}',
    '.art-on .rank-diff{color:#7c2d12}',
    '.rank-row.rank-list-head .rank-diff{color:inherit}',
    '.rank-score{text-align:right;font-variant-numeric:tabular-nums;font-weight:900;white-space:nowrap}',
    '.rank-wave{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;color:#cbd5e1}',
    '.art-on .rank-wave{color:#5b4630}',
    '.rank-row.rank-list-head .rank-wave{color:inherit}',
    '.rank-submit-box{padding:8px;border-radius:10px;background:#1e293b;border:1px solid #334155;display:flex;flex-direction:column;gap:6px}',
    '.art-on .rank-submit-box{background:rgba(120,82,36,.08);border:1.5px solid rgba(107,74,34,.35)}',
    '.rank-input-row{display:flex;gap:6px;width:100%;align-items:center}',
    '.rank-nick-input{flex:1 1 0;min-width:0;height:34px;padding:0 8px;border-radius:8px;border:1.5px solid #475569;background:#0f172a;color:#f8fafc;font:inherit;font-size:13px;font-weight:700}',
    '.art-on .rank-nick-input{background:#fff;color:#2a1a45;border:2px solid #2a1a45}',
    '.rank-send-btn{flex-shrink:0;min-height:34px;padding:6px 10px;border-radius:9px;border:none;background:#38bdf8;color:#0f172a;font:inherit;font-size:12px;font-weight:900;cursor:pointer;white-space:nowrap}',
    '.rank-send-btn:disabled{opacity:.6;cursor:default}',
    '#rank-best-box .rank-input-row{flex-wrap:wrap}#rank-best-box .rank-nick-input{flex:1 1 130px}#rank-best-box .rank-send-btn{flex:1 0 auto}',
    '.art-on .rank-send-btn{border:2px solid #2a1a45;background:linear-gradient(#fff3a8,#ffd23e);color:#2a1a45;box-shadow:inset 0 -3px 0 #d9820c}',
    '.rank-msg{font-size:12px;font-weight:800;text-align:center;min-height:16px}',
    '.rank-end-box{width:100%;margin:0 0 6px;padding:8px;border-radius:10px;background:#1e293b;border:1px solid #334155;display:none;flex-direction:column;gap:6px}',
    '.art-on .rank-end-box{background:#fff8e6;color:#2a1a45;border:2.5px solid #2a1a45;box-shadow:inset 0 -4px 0 #ecd6ad}',
    '@media (max-width:360px){.rank-body{padding:6px 8px 10px}.rank-row{grid-template-columns:24px minmax(0,1fr) 30px 68px 32px;gap:3px;padding:5px 6px;font-size:11px}.rank-row.rank-list-head{padding:2px 6px;font-size:10px}.rank-diff{font-size:10.5px}.rank-tab{font-size:11px;padding:5px 4px}.rank-send-btn{font-size:11px;padding:5px 8px}}'
  ].join('\n');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function blockKeyShortcuts(inputEl) {
    if (!inputEl || typeof inputEl.addEventListener !== 'function') return;
    function stop(e) {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    }
    inputEl.addEventListener('keydown', stop);
    inputEl.addEventListener('keyup', stop);
    inputEl.addEventListener('keypress', stop);
  }

  function getDiffList(game) {
    var list = (game && game.difficulty && game.difficulty.DIFFS) ||
      (root.CoordDifficulty && root.CoordDifficulty.DIFFS) ||
      FALLBACK_DIFFS;
    return list.map(function (d) {
      return { id: d.id, name: d.name };
    });
  }

  function getDiffName(diffs, diffId) {
    for (var i = 0; i < diffs.length; i++) {
      if (diffs[i].id === diffId) return diffs[i].name;
    }
    return String(diffId || '');
  }

  function isPeriodId(id) {
    return id === 'all' || id === 'today' || id === 'yesterday';
  }

  function formatRankResultMsg(res, diffName) {
    if (!res || !res.ok) return (res && res.error) || '점수를 올리지 못했어요.';
    if (res.rank != null) {
      return diffName
        ? ('올렸어요! ' + diffName + ' 난이도 ' + res.rank + '등')
        : ('올렸어요! ' + res.rank + '등');
    }
    return '올렸어요!';
  }

  function install(o) {
    var opts = o || {};
    var game = opts.game || {};
    var bus = game.bus || null;
    var onlineRank = opts.onlineRank || (root.CoordOnlineRank && root.CoordOnlineRank.createOnlineRank ? root.CoordOnlineRank.createOnlineRank() : null);
    if (!onlineRank || typeof document === 'undefined') return null;

    var rootEl = opts.rootEl || document.getElementById('game-root');
    var endOverlay = opts.endOverlay || document.getElementById('end-overlay');
    var restartBtn = opts.restartBtn || document.getElementById('btn-restart');
    if (!rootEl) return null;

    if (!document.getElementById('rank-ui-style') && document.head) {
      var st = el('style');
      st.id = 'rank-ui-style';
      st.textContent = CSS;
      document.head.appendChild(st);
    }

    var diffs = getDiffList(game);
    var activeDiffId = (game.difficulty && game.difficulty.get && game.difficulty.get().id) || 'normal';
    var activePeriod = 'all';
    var requestSeq = 0;
    var modalSubmitGen = 0;
    var modalSubmitting = false;
    var modalSent = {}; // 성공한 'daily(0|1)|난이도|점수|이름': 같은 것은 다시 안 올림

    // ---------- 순위 창 DOM ----------
    var modal = el('div');
    modal.id = 'rank-ui-modal';
    modal.style.display = 'none';

    var card = el('div', 'rank-card');
    var head = el('div', 'rank-head');
    var title = el('h2', 'rank-title', '🏆 온라인 순위');
    var closeBtn = el('button', 'rank-close-btn', '닫기');
    closeBtn.id = 'btn-rank-close';
    closeBtn.type = 'button';
    head.appendChild(title);
    head.appendChild(closeBtn);
    card.appendChild(head);

    var tabBar = el('div', 'rank-tabs');
    tabBar.id = 'rank-tabs';
    var tabBtns = {};
    PERIOD_TABS.forEach(function (t) {
      var btn = el('button', 'rank-tab', t.name);
      btn.type = 'button';
      btn.setAttribute('data-period', t.id);
      btn.addEventListener('click', function () {
        selectTab(t.id);
      });
      tabBtns[t.id] = btn;
      tabBar.appendChild(btn);
    });
    card.appendChild(tabBar);

    var noticeEl = el('div', 'rank-notice', NOTICE_TEXT);
    noticeEl.id = 'rank-notice';
    card.appendChild(noticeEl);

    var body = el('div', 'rank-body');
    var statusEl = el('div', 'rank-status', '불러오는 중...');
    statusEl.id = 'rank-list-status';

    var headRow = el('div', 'rank-row rank-list-head');
    headRow.id = 'rank-list-head';
    headRow.style.display = 'none';
    headRow.appendChild(el('span', 'rank-pos', '순위'));
    headRow.appendChild(el('span', 'rank-name', '닉네임'));
    headRow.appendChild(el('span', 'rank-diff', '난이도'));
    headRow.appendChild(el('span', 'rank-score', '점수'));
    headRow.appendChild(el('span', 'rank-wave', '웨이브'));

    var listEl = el('ul', 'rank-list');
    listEl.id = 'rank-list';

    var bestBox = el('div', 'rank-submit-box');
    bestBox.id = 'rank-best-box';
    bestBox.style.display = 'none';
    var bestRow = el('div', 'rank-input-row');
    var modalNickInput = el('input', 'rank-nick-input');
    modalNickInput.id = 'rank-modal-nick';
    modalNickInput.type = 'text';
    modalNickInput.maxLength = 8;
    modalNickInput.placeholder = '닉네임 2~8자';
    modalNickInput.value = onlineRank.getSavedNick();
    blockKeyShortcuts(modalNickInput);

    var modalSubmitBtn = el('button', 'rank-send-btn', '내 최고 점수 올리기');
    modalSubmitBtn.id = 'btn-rank-modal-submit';
    modalSubmitBtn.type = 'button';
    bestRow.appendChild(modalNickInput);
    bestRow.appendChild(modalSubmitBtn);

    var modalMsg = el('div', 'rank-msg', '');
    modalMsg.id = 'rank-modal-msg';
    bestBox.appendChild(bestRow);
    bestBox.appendChild(modalMsg);

    body.appendChild(statusEl);
    body.appendChild(headRow);
    body.appendChild(listEl);
    body.appendChild(bestBox);
    card.appendChild(body);
    modal.appendChild(card);
    rootEl.appendChild(modal);

    function getOverallBestInfo() {
      if (bus && !bus.isEnabled('score')) return { score: 0, diffId: 'normal', wave: 0 };
      if (!game.score) return { score: 0, diffId: 'normal', wave: 0 };

      var bestByDiff = typeof game.score.getBestByDiff === 'function' ? game.score.getBestByDiff() : null;
      var bestScore = 0;
      var bestDiffId = 'normal';

      if (bestByDiff) {
        diffs.forEach(function (d) {
          var s = Math.floor(Number(bestByDiff[d.id]) || 0);
          if (s > bestScore) {
            bestScore = s;
            bestDiffId = d.id;
          }
        });
      } else if (typeof game.score.getBest === 'function') {
        diffs.forEach(function (d) {
          var s = Math.floor(Number(game.score.getBest(d.id)) || 0);
          if (s > bestScore) {
            bestScore = s;
            bestDiffId = d.id;
          }
        });
      }

      var bestWave = typeof game.score.getBestWave === 'function'
        ? Math.floor(Number(game.score.getBestWave(bestDiffId)) || 0)
        : 0;
      return { score: bestScore, diffId: bestDiffId, wave: bestWave };
    }

    function syncBestBox() {
      var info = getOverallBestInfo();
      if (info.score > 0) {
        bestBox.style.display = 'flex';
        var diffName = getDiffName(diffs, info.diffId);
        modalSubmitBtn.textContent = '내 최고 점수 ' + info.score.toLocaleString() + '점(' + diffName + ') 올리기';
      } else {
        bestBox.style.display = 'none';
      }
    }

    function syncTabs() {
      PERIOD_TABS.forEach(function (t) {
        var btn = tabBtns[t.id];
        if (!btn) return;
        if (t.id === activePeriod) btn.classList.add('active');
        else btn.classList.remove('active');
      });
    }

    function renderRows(top, isPending) {
      listEl.textContent = '';
      if (isPending) {
        headRow.style.display = 'none';
        statusEl.textContent = '오늘·어제 순위는 준비 중이에요';
        statusEl.style.display = '';
        listEl.style.display = 'none';
        return;
      }
      if (!top || top.length === 0) {
        headRow.style.display = 'none';
        statusEl.textContent = '아직 등록된 기록이 없어요.';
        statusEl.style.display = '';
        listEl.style.display = 'none';
        return;
      }
      statusEl.style.display = 'none';
      headRow.style.display = '';
      listEl.style.display = 'flex';
      top.slice(0, 10).forEach(function (entry, idx) {
        var li = el('li', 'rank-row' + (idx === 0 ? ' top1' : ''));
        var pos = el('span', 'rank-pos', (idx + 1) + '등');
        var name = el('span', 'rank-name', entry && entry.name != null ? String(entry.name) : '');
        var diff = el('span', 'rank-diff', getDiffName(diffs, entry && entry.diffId));
        var score = el('span', 'rank-score', (Math.floor(Number(entry && entry.score) || 0)).toLocaleString());
        var waveTxt = (entry && entry.wave != null && Number(entry.wave) >= 1)
          ? (Math.floor(Number(entry.wave)) + 'W')
          : '-';
        var wave = el('span', 'rank-wave', waveTxt);
        li.appendChild(pos);
        li.appendChild(name);
        li.appendChild(diff);
        li.appendChild(score);
        li.appendChild(wave);
        listEl.appendChild(li);
      });
    }

    function selectTab(tabOrDiff, tabOpts) {
      var keepMsg = tabOpts && tabOpts.keepMsg;
      if (isPeriodId(tabOrDiff)) {
        activePeriod = tabOrDiff;
      } else if (tabOrDiff) {
        activeDiffId = tabOrDiff;
        activePeriod = 'all';
      } else {
        activePeriod = 'all';
      }
      syncTabs();
      syncBestBox();
      if (!keepMsg) {
        modalMsg.textContent = '';
        modalSubmitGen++;
      }
      headRow.style.display = 'none';
      listEl.textContent = '';
      listEl.style.display = 'none';
      statusEl.textContent = '불러오는 중...';
      statusEl.style.display = '';

      var mySeq = ++requestSeq;
      var targetPeriod = activePeriod;
      var fetchPromise = typeof onlineRank.fetchMerged === 'function'
        ? onlineRank.fetchMerged(targetPeriod)
        : onlineRank.fetchRank(activeDiffId);

      return fetchPromise.then(function (res) {
        if (mySeq !== requestSeq || activePeriod !== targetPeriod) return null;
        if (!res || !res.ok) {
          headRow.style.display = 'none';
          listEl.style.display = 'none';
          statusEl.textContent = (res && res.error) || '순위를 불러오지 못했어요.';
          statusEl.style.display = '';
          return res;
        }
        renderRows(res.top, Boolean(res.pending));
        return res;
      });
    }

    modalNickInput.addEventListener('input', function () {
      modalMsg.textContent = '';
    });
    modalNickInput.addEventListener('keydown', function (e) {
      if (e && e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        modalSubmitBtn.click();
      }
    });

    modalSubmitBtn.addEventListener('click', function () {
      if (modalSubmitting) return;
      var info = getOverallBestInfo();
      if (info.score <= 0) return;
      var sentKey = '0|' + info.diffId + '|' + info.score + '|' + modalNickInput.value.trim();
      if (modalSent[sentKey]) {
        modalMsg.textContent = '이미 올린 점수예요.';
        return;
      }
      modalSubmitting = true;
      modalSubmitBtn.disabled = true;
      modalMsg.textContent = '올리는 중...';
      var targetPeriod = activePeriod;
      var targetDiff = info.diffId;
      var mySubmitGen = ++modalSubmitGen;
      var payload = {
        diffId: targetDiff,
        name: modalNickInput.value,
        score: info.score
      };
      if (info.wave > 0) payload.wave = info.wave;

      onlineRank.submitScore(payload).then(function (res) {
        modalSubmitting = false;
        modalSubmitBtn.disabled = false;
        if (res && res.ok) modalSent[sentKey] = true;
        if (mySubmitGen !== modalSubmitGen || activePeriod !== targetPeriod || modal.style.display === 'none') {
          return;
        }
        modalMsg.textContent = formatRankResultMsg(res, getDiffName(diffs, targetDiff));
        if (res && res.ok) {
          if (endNickInput) endNickInput.value = onlineRank.getSavedNick();
          selectTab(targetPeriod, { keepMsg: true });
        }
      });
    });

    function open(diffOrPeriod) {
      if (bus && !bus.isEnabled('rankUi')) return;
      var targetTab = 'all';
      if (isPeriodId(diffOrPeriod)) {
        targetTab = diffOrPeriod;
      } else if (diffOrPeriod) {
        activeDiffId = diffOrPeriod;
      } else if (game.difficulty && game.difficulty.get) {
        activeDiffId = game.difficulty.get().id || 'normal';
      }
      modalNickInput.value = onlineRank.getSavedNick();
      modalMsg.textContent = '';
      modalSubmitGen++;
      modal.style.display = 'flex';
      return selectTab(targetTab);
    }

    function close() {
      modal.style.display = 'none';
      modalMsg.textContent = '';
      modalSubmitGen++;
      if (typeof opts.onClose === 'function') opts.onClose();
    }

    closeBtn.addEventListener('click', close);

    // ---------- 결과창 올리기 DOM ----------
    var endBox = null;
    var endNickInput = null;
    var endSubmitBtn = null;
    var endStatus = null;
    var lastFinal = null;
    var endSubmitting = false;
    var endSubmitted = false;
    var endGen = 0;

    function resetEndState() {
      endGen++;
      lastFinal = null;
      endSubmitting = false;
      endSubmitted = false;
      if (endStatus) endStatus.textContent = '';
      if (endSubmitBtn) {
        endSubmitBtn.disabled = false;
        endSubmitBtn.textContent = '🏆 순위 올리기';
      }
      if (endBox) endBox.style.display = 'none';
    }

    if (endOverlay && restartBtn) {
      endBox = el('div', 'rank-end-box');
      endBox.id = 'rank-end-box';

      var endRow = el('div', 'rank-input-row');
      endNickInput = el('input', 'rank-nick-input');
      endNickInput.id = 'rank-end-nick';
      endNickInput.type = 'text';
      endNickInput.maxLength = 8;
      endNickInput.placeholder = '닉네임 2~8자';
      endNickInput.value = onlineRank.getSavedNick();
      blockKeyShortcuts(endNickInput);

      endSubmitBtn = el('button', 'rank-send-btn', '🏆 순위 올리기');
      endSubmitBtn.id = 'btn-rank-end-submit';
      endSubmitBtn.type = 'button';

      endRow.appendChild(endNickInput);
      endRow.appendChild(endSubmitBtn);

      endStatus = el('div', 'rank-msg', '');
      endStatus.id = 'rank-end-msg';

      endBox.appendChild(endRow);
      endBox.appendChild(endStatus);
      endOverlay.insertBefore(endBox, restartBtn);

      endNickInput.addEventListener('input', function () {
        if (!endSubmitted && endStatus) endStatus.textContent = '';
      });
      endNickInput.addEventListener('keydown', function (e) {
        if (e && e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) {
          if (typeof e.preventDefault === 'function') e.preventDefault();
          endSubmitBtn.click();
        }
      });

      endSubmitBtn.addEventListener('click', function () {
        if (endSubmitting || endSubmitted || !lastFinal) return;
        var dayKey = new Date(Date.now() - 6 * 3600 * 1000).toISOString().slice(0, 10);   // 순위 날짜는 한국 시간 오후 3시(UTC 06:00)에 바뀐다
        var endKey = '1|' + dayKey + '|' + lastFinal.diffId + '|' + lastFinal.finalScore + '|' + endNickInput.value.trim();
        if (modalSent[endKey]) {
          endStatus.textContent = '이미 올린 점수예요.';
          return;
        }
        endSubmitting = true;
        endSubmitBtn.disabled = true;
        endStatus.textContent = '올리는 중...';
        var myGen = endGen;
        var submitDiff = lastFinal.diffId;
        var payload = {
          diffId: submitDiff,
          name: endNickInput.value,
          score: lastFinal.finalScore,
          daily: true
        };
        if (lastFinal.wave !== null && lastFinal.wave >= 1) {
          payload.wave = lastFinal.wave;
        }
        onlineRank.submitScore(payload).then(function (res) {
          if (res && res.ok) modalSent[endKey] = true;
          if (myGen !== endGen) return;
          endSubmitting = false;
          var diffName = getDiffName(diffs, submitDiff);
          if (res && res.ok) {
            endSubmitted = true;
            endStatus.textContent = formatRankResultMsg(res, diffName);
            modalNickInput.value = onlineRank.getSavedNick();
          } else {
            endSubmitBtn.disabled = false;
            endStatus.textContent = formatRankResultMsg(res, diffName);
          }
        });
      });
    }

    function refreshEndBox(payload) {
      if (!endBox) return;
      var p = payload || {};
      var scoreOn = !bus || bus.isEnabled('score');
      var rankOn = !bus || bus.isEnabled('rankUi');
      if (!scoreOn || !rankOn || p.excluded || !(Number(p.finalScore) > 0)) {
        resetEndState();
        return;
      }
      endGen++;
      endSubmitting = false;
      endSubmitted = false;
      var wNum = Number(p.wave);
      lastFinal = {
        diffId: p.diffId || 'normal',
        finalScore: Math.floor(Number(p.finalScore)),
        wave: (p.wave !== undefined && p.wave !== null && isFinite(wNum) && wNum >= 1) ? Math.floor(wNum) : null
      };
      if (endNickInput) endNickInput.value = onlineRank.getSavedNick();
      if (endSubmitBtn) {
        endSubmitBtn.disabled = false;
        endSubmitBtn.textContent = '🏆 순위 올리기';
      }
      if (endStatus) endStatus.textContent = '';
      endBox.style.display = 'flex';
    }

    if (bus) {
      bus.on('wave:started', function (e) {
        if (e && e.payload && e.payload.wave === 1 && !e.payload.resumed) {
          resetEndState();
        }
      }, 'rankUi');

      bus.on('game:over', function (e) {
        var p = (e && e.payload) || {};
        if (p.practiceMode || (bus && !bus.isEnabled('score'))) {
          resetEndState();
        }
      }, 'rankUi');

      bus.on('score:final', function (e) {
        refreshEndBox(e && e.payload);
      }, 'rankUi');

      bus.on('module:toggled', function (e) {
        var m = e && e.payload && e.payload.module;
        var enabled = e && e.payload && e.payload.enabled;
        if ((m === 'rankUi' || m === 'score') && !enabled) {
          resetEndState();
          if (m === 'rankUi') close();
        }
      }, 'rankUi');
    }

    return {
      open: open,
      close: close,
      selectTab: selectTab,
      getActivePeriod: function () { return activePeriod; },
      getActiveDiffId: function () { return activeDiffId; },
      refreshEndBox: refreshEndBox,
      modal: modal,
      endBox: endBox
    };
  }

  var api = { install: install };
  root.CoordRankUi = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
