/*
 * [레고 조각] js/new-game.js — "새 판" 창: 난이도 → 직업 → 장점·약점 고르고 시작
 * 입력: install({ game, art, rootEl, onConfirm, getDiff, getJob })
 * 출력: globalThis.CoordNewGame ({ install, open, close, getSelection, buildDiffDesc })
 *       스크롤 영역(.ng-scroll) + 바깥 고정 시작 단추(#btn-ng-confirm)
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('newGame', false) 시 첫 화면의 시작 단추로 바로 시작한다
 */
(function (root) {
  'use strict';

  var CSS = [
    '#new-game-modal{z-index:25;padding:10px 12px}',
    '.ng-box{width:100%;max-height:calc(var(--gh,100dvh) - 24px);display:flex;flex-direction:column;background:linear-gradient(#4c3db0,#2c2074);border:2.5px solid #2a1a45;border-radius:18px;padding:10px 12px 12px;color:#fff;text-align:left;box-shadow:0 8px 24px rgba(0,0,0,.55)}',
    '.ng-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex:0 0 auto}',
    '.ng-head h2{margin:0;font-size:20px;font-weight:900;color:#ffd23e}',
    '.ng-scroll{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding-right:2px}',
    '.ng-sec{margin-bottom:10px}',
    '.ng-label{font-size:12px;font-weight:900;color:#ffe9b0;margin-bottom:5px;display:flex;justify-content:space-between;align-items:center}',
    '.ng-label small{font-size:10.5px;font-weight:700;color:#cbd5e1}',
    '.ng-diff-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}',
    '.ng-job-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}',
    '.ng-chip-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}',
    '.ng-card{min-height:36px;padding:5px 3px;border-radius:10px;border:2px solid #2a1a45;background:#efe3ca;color:#2a1a45;font:inherit;font-size:11.5px;font-weight:900;cursor:pointer;line-height:1.2;text-align:center;word-break:keep-all}',
    '.ng-card.on{background:#fffdf2;box-shadow:0 0 0 2.5px #ffd23e;transform:translateY(-1px)}',
    '.ng-card.lock{background:#a79fc4;color:#4a3d6e;opacity:.85}',
    '.ng-job-card{display:flex;flex-direction:column;align-items:center;padding:5px 3px 6px}',
    '.ng-job-card canvas{width:46px;height:46px;display:block;margin-bottom:2px}',
    '.ng-job-card em{display:inline-block;font-style:normal;font-size:9.5px;color:#fff;border-radius:6px;padding:1px 5px;margin-top:2px}',
    '.ng-card.perk.on{background:#dcfce7;box-shadow:0 0 0 2px #22c55e;color:#14532d}',
    '.ng-card.flaw.on{background:#fee2e2;box-shadow:0 0 0 2px #ef4444;color:#7f1d1d}',
    '.ng-info{margin-top:5px;padding:5px 8px;border-radius:8px;background:rgba(18,12,46,.55);font-size:11px;font-weight:700;color:#e2e8f0;line-height:1.35;word-break:keep-all}',
    '.ng-summary{padding:6px 8px;border-radius:10px;background:#fff8e6;color:#2a1a45;border:2px solid #2a1a45;font-size:11.5px;font-weight:800;text-align:center;margin-bottom:4px;word-break:keep-all}',
    '.ng-error{margin-top:4px;padding:5px 8px;border-radius:8px;background:#7f1d1d;color:#fecaca;font-size:11.5px;font-weight:800;text-align:center}',
    '.ng-footer{flex:0 0 auto;display:grid;grid-template-columns:1fr 2fr;gap:8px;padding-top:8px;border-top:1.5px solid rgba(255,255,255,.16);margin-top:4px}',
    '.ng-back-btn{border:2px solid #2a1a45;border-radius:14px;background:#e2e8f0;color:#1e293b;font:inherit;font-size:14px;font-weight:900;padding:10px 8px;cursor:pointer;box-shadow:inset 0 -4px 0 #94a3b8}',
    '#btn-ng-confirm{padding:10px 14px 14px;font-size:16px}',
    '@media (max-width:340px){.ng-diff-grid{grid-template-columns:repeat(3,1fr)}.ng-card{font-size:10.5px}.ng-chip-grid .ng-card{font-size:9.5px;padding:4px 2px}}'
  ].join('\n');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function buildDiffDesc(diff) {
    if (!diff) return '';
    var waves = Array.isArray(diff.nukeWaves) ? diff.nukeWaves.join('·') : '3·6·9';
    return '웨이브당 적 체력 ×' + diff.waveHpGrowth + ' (누적) · 핵 경보 ' + waves + 'W · 경험치 ×' + diff.xpMult;
  }

  function install(o) {
    var opts = o || {};
    var game = opts.game;
    var rootEl = opts.rootEl || (typeof document !== 'undefined' ? document.getElementById('game-root') : null);
    if (!game || !rootEl || typeof document === 'undefined') return null;

    var bus = game.bus;
    var st = el('style');
    st.id = 'new-game-style';
    st.textContent = CSS;
    document.head.appendChild(st);

    var diffId = game.records ? game.records.getLastDiff() : 'normal';
    var jobId = game.save ? game.save.getJob() : 'gunner';

    var modal = el('div', 'overlay');
    modal.id = 'new-game-modal';
    modal.style.display = 'none';

    var box = el('div', 'ng-box');
    var head = el('div', 'ng-head');
    head.appendChild(el('h2', '', '새 판'));
    var closeX = el('button', 'icon-btn', '✕');
    closeX.type = 'button';
    head.appendChild(closeX);
    box.appendChild(head);

    var scroll = el('div', 'ng-scroll');

    // 1. 난이도
    var diffSec = el('div', 'ng-sec');
    var diffLabel = el('div', 'ng-label');
    diffLabel.appendChild(el('span', '', '난이도'));
    diffLabel.appendChild(el('small', '', '7단계'));
    var diffGrid = el('div', 'ng-diff-grid');
    diffGrid.id = 'ng-diff-grid';
    var diffInfo = el('div', 'ng-info');
    diffInfo.id = 'ng-diff-info';
    var diffTip = el('div', 'ng-info', "처음이면 '보통'부터 해 보세요");
    diffSec.appendChild(diffLabel);
    diffSec.appendChild(diffGrid);
    diffSec.appendChild(diffInfo);
    diffSec.appendChild(diffTip);
    scroll.appendChild(diffSec);

    // 2. 직업
    var jobSec = el('div', 'ng-sec');
    var jobLabel = el('div', 'ng-label');
    jobLabel.appendChild(el('span', '', '직업'));
    var jobGrid = el('div', 'ng-job-grid');
    jobGrid.id = 'ng-job-grid';
    var jobInfo = el('div', 'ng-info');
    jobInfo.id = 'ng-job-info';
    jobSec.appendChild(jobLabel);
    jobSec.appendChild(jobGrid);
    jobSec.appendChild(jobInfo);
    scroll.appendChild(jobSec);

    // 3. 장점 · 약점
    var perkSec = el('div', 'ng-sec');
    var perkLabel = el('div', 'ng-label');
    perkLabel.appendChild(el('span', '', '장점'));
    perkLabel.appendChild(el('small', '', '1개 필수'));
    var perkGrid = el('div', 'ng-chip-grid');
    perkGrid.id = 'ng-perk-grid';
    var perkInfo = el('div', 'ng-info');
    perkInfo.id = 'ng-perk-info';
    perkSec.appendChild(perkLabel);
    perkSec.appendChild(perkGrid);
    perkSec.appendChild(perkInfo);
    scroll.appendChild(perkSec);

    var flawSec = el('div', 'ng-sec');
    var flawLabel = el('div', 'ng-label');
    flawLabel.appendChild(el('span', '', '약점'));
    flawLabel.appendChild(el('small', '', '1개 필수 · 경험치 +15%'));
    var flawGrid = el('div', 'ng-chip-grid');
    flawGrid.id = 'ng-flaw-grid';
    var flawInfo = el('div', 'ng-info');
    flawInfo.id = 'ng-flaw-info';
    flawSec.appendChild(flawLabel);
    flawSec.appendChild(flawGrid);
    flawSec.appendChild(flawInfo);
    scroll.appendChild(flawSec);

    var summaryEl = el('div', 'ng-summary');
    summaryEl.id = 'ng-summary';
    scroll.appendChild(summaryEl);

    box.appendChild(scroll);

    var errEl = el('div', 'ng-error');
    errEl.id = 'ng-error';
    errEl.style.display = 'none';
    box.appendChild(errEl);

    // 고정 시작 단추 줄 (스크롤 영역 바깥)
    var footer = el('div', 'ng-footer');
    var backBtn = el('button', 'ng-back-btn', '뒤로가기');
    backBtn.id = 'btn-ng-back';
    backBtn.type = 'button';
    var confirmBtn = el('button', 'primary-btn', '시작');
    confirmBtn.id = 'btn-ng-confirm';
    confirmBtn.type = 'button';
    footer.appendChild(backBtn);
    footer.appendChild(confirmBtn);
    box.appendChild(footer);

    modal.appendChild(box);
    rootEl.appendChild(modal);

    function jobPicture(id) {
      var c = el('canvas');
      c.width = 92;
      c.height = 92;
      var g = c.getContext('2d');
      g.scale(92 / 130, 92 / 130);
      g.translate(14, 17);
      var ok = false;
      try { ok = Boolean(opts.art && opts.art.draw && opts.art.draw.job && opts.art.draw.job(g, id)); } catch (_) {}
      if (!ok) c.style.display = 'none';
      return c;
    }

    function isDiffOpen(id) {
      return game.records ? game.records.isUnlocked(id) : true;
    }

    function render() {
      // 난이도
      var diffOn = Boolean(game.difficulty) && (!bus || bus.isEnabled('difficulty'));
      diffSec.style.display = diffOn ? '' : 'none';
      var diffObj = null;
      if (diffOn) {
        if (!isDiffOpen(diffId)) diffId = 'normal';
        var dList = game.difficulty.getList(isDiffOpen);
        diffGrid.textContent = '';
        dList.forEach(function (d) {
          var medal = game.records && jobId && game.records.hasMedal(jobId, d.id);
          var label = d.name + (d.open ? (medal ? ' 🏅' : '') : ' 🔒');
          var b = el('button', 'ng-card' + (d.id === diffId ? ' on' : '') + (d.open ? '' : ' lock'), label);
          b.type = 'button';
          b.setAttribute('data-diff', d.id);
          b.addEventListener('click', function () {
            if (!d.open) {
              if (root.CoordWhyNot && (!bus || bus.isEnabled('whyNot'))) {
                root.CoordWhyNot.show(root.CoordWhyNot.getReason('diff', d), { rootEl: rootEl });
              }
              return;
            }
            diffId = d.id;
            game.difficulty.select(diffId);
            if (game.records) game.records.setLastDiff(diffId);
            render();
          });
          diffGrid.appendChild(b);
          if (d.id === diffId) diffObj = d;
        });
        diffInfo.textContent = buildDiffDesc(diffObj);
      }

      // 직업
      var jobs = game.jobs ? game.jobs() : [];
      jobSec.style.display = jobs.length ? '' : 'none';
      var jobObj = null;
      if (jobs.length) {
        var openJobs = jobs.filter(function (j) { return j.open; });
        if (!openJobs.some(function (j) { return j.id === jobId; })) {
          jobId = openJobs.length ? openJobs[0].id : jobs[0].id;
        }
        jobGrid.textContent = '';
        jobs.forEach(function (j) {
          var b = el('button', 'ng-card ng-job-card' + (j.id === jobId ? ' on' : '') + (j.open ? '' : ' lock'));
          b.type = 'button';
          b.setAttribute('data-job', j.id);
          b.appendChild(jobPicture(j.id));
          b.appendChild(el('div', '', j.name));
          var tag = el('em', '', j.open ? j.verb + ' 특기' : 'Lv' + j.unlock);
          tag.style.background = j.open ? j.color : '#5a4b80';
          b.appendChild(tag);
          b.addEventListener('click', function () {
            if (!j.open) {
              jobInfo.textContent = 'Lv' + j.unlock + '에 열려요 — ' + j.text;
              return;
            }
            jobId = j.id;
            if (game.save) game.save.setJob(jobId);
            render();
          });
          jobGrid.appendChild(b);
          if (j.id === jobId) jobObj = j;
        });
        jobInfo.textContent = jobObj ? jobObj.text : '';
      }

      // 장점·약점
      var pfOn = Boolean(game.perkFlaw) && (!bus || bus.isEnabled('perkFlaw'));
      perkSec.style.display = flawSec.style.display = pfOn ? '' : 'none';
      var perkObj = null, flawObj = null;
      if (pfOn) {
        var sel = game.perkFlaw.getSelection();
        perkGrid.textContent = '';
        game.perkFlaw.PERKS.forEach(function (p) {
          var on = sel.perkId === p.id;
          var b = el('button', 'ng-card perk' + (on ? ' on' : ''), '+' + p.name);
          b.type = 'button';
          b.setAttribute('data-perk', p.id);
          b.addEventListener('click', function () {
            game.perkFlaw.selectPerk(on ? null : p.id);
            errEl.style.display = 'none';
            render();
          });
          perkGrid.appendChild(b);
          if (on) perkObj = p;
        });
        perkInfo.textContent = perkObj ? (perkObj.name + ': ' + perkObj.desc) : '장점 1개를 고르세요';

        flawGrid.textContent = '';
        game.perkFlaw.FLAWS.forEach(function (f) {
          var on = sel.flawId === f.id;
          var b = el('button', 'ng-card flaw' + (on ? ' on' : ''), '-' + f.name);
          b.type = 'button';
          b.setAttribute('data-flaw', f.id);
          b.addEventListener('click', function () {
            game.perkFlaw.selectFlaw(on ? null : f.id);
            errEl.style.display = 'none';
            render();
          });
          flawGrid.appendChild(b);
          if (on) flawObj = f;
        });
        flawInfo.textContent = flawObj ? (flawObj.name + ': ' + flawObj.desc) : '약점 1개를 고르세요';
      }

      // 요약
      var parts = [];
      if (diffObj) parts.push(diffObj.name);
      if (jobObj) parts.push(jobObj.name);
      if (pfOn) {
        parts.push(perkObj ? ('+' + perkObj.name) : '장점 미선택');
        parts.push(flawObj ? ('-' + flawObj.name) : '약점 미선택');
      }
      summaryEl.textContent = parts.join(' · ') || '기본 설정';
    }

    function open() {
      if (bus && !bus.isEnabled('newGame')) return false;
      errEl.style.display = 'none';
      if (opts.getDiff) diffId = opts.getDiff() || diffId;
      if (opts.getJob) jobId = opts.getJob() || jobId;
      if (game.perkFlaw && (!bus || bus.isEnabled('perkFlaw'))) {
        var pfSel = game.perkFlaw.getSelection();
        if (!pfSel.perkId) game.perkFlaw.selectPerk('rich');
        if (!pfSel.flawId) game.perkFlaw.selectFlaw('fragile');
      }
      render();
      modal.style.display = 'flex';
      return true;
    }

    function close() {
      modal.style.display = 'none';
    }

    closeX.addEventListener('click', close);
    backBtn.addEventListener('click', close);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });

    confirmBtn.addEventListener('click', function () {
      if (game.perkFlaw && !game.perkFlaw.isReady()) {
        var msg = (root.CoordWhyNot && root.CoordWhyNot.getReason('perkFlaw')) || '장점 1개와 약점 1개를 모두 골라야 시작할 수 있어요!';
        errEl.textContent = msg;
        errEl.style.display = 'block';
        if (root.CoordWhyNot && (!bus || bus.isEnabled('whyNot'))) {
          root.CoordWhyNot.show(msg, { rootEl: rootEl });
        }
        return;
      }
      close();
      if (typeof opts.onConfirm === 'function') {
        var pfSel = game.perkFlaw ? game.perkFlaw.getSelection() : { perkId: null, flawId: null };
        opts.onConfirm({
          diffId: diffId,
          jobId: jobId,
          perkId: pfSel.perkId,
          flawId: pfSel.flawId
        });
      }
    });

    return {
      open: open,
      close: close,
      render: render,
      getSelection: function () {
        var pfSel = game.perkFlaw ? game.perkFlaw.getSelection() : { perkId: null, flawId: null };
        return { diffId: diffId, jobId: jobId, perkId: pfSel.perkId, flawId: pfSel.flawId };
      }
    };
  }

  var api = {
    install: install,
    buildDiffDesc: buildDiffDesc
  };

  root.CoordNewGame = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
