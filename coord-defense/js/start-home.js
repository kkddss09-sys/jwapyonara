/*
 * [레고 조각] js/start-home.js — 첫 화면(홈) 배치: 제목·캐릭터 3명·두루마리 안내·최고 기록·새 판 시작·이어하기·작은 단추 줄
 * 입력: install({ game, rootEl, startOverlay, startBtn, subMenus, seasonMap })
 * 출력: globalThis.CoordStartHome ({ install, formatBestText })
 *       단추: 새 판 시작 / 이어하기 / 도감 / 도움말 / 패치 소식 / 음향 / 맵 바꾸기 / 순위(연결 시) / 다른 게임 보기 / 좌표나라 홈
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('startHome', false) 시 기존 시작 화면 배치로 돌아간다
 */
(function (root) {
  'use strict';

  var CSS = [
    '#start-overlay.home-v4{justify-content:flex-start;padding:0 calc(12px + var(--sar)) calc(12px + var(--sab)) calc(12px + var(--sal));gap:0;overflow-y:auto;-webkit-overflow-scrolling:touch}',
    '#game-root.art-on #start-overlay.home-v4 .art-hero{flex:1 0 auto;width:calc(100% + 24px);margin:0 -12px;height:clamp(160px,28dvh,240px);min-height:155px;max-height:245px}',
    '#game-root.art-on.is-low #start-overlay.home-v4 .art-hero,#game-root.art-on.is-short #start-overlay.home-v4 .art-hero{flex:0 0 auto;height:clamp(124px,23dvh,168px);min-height:122px}',
    '#game-root.art-on #start-overlay.home-v4 h1{font-size:clamp(30px,8.5vw,40px);margin:-24px 0 6px;flex:0 0 auto}',
    '#start-overlay.home-v4.has-ng .rpg-level,#start-overlay.home-v4.has-ng .rpg-jobs,#start-overlay.home-v4.has-ng .rpg-desc,#start-overlay.home-v4.has-ng .diff-row,#start-overlay.home-v4.has-ng .pf-box,#start-overlay.home-v4 #endless-best-start,#start-overlay.home-v4 #btn-season{display:none!important}',
    '.home-scroll-card{position:relative;width:100%;flex:0 0 auto;margin:4px 0 8px;padding:12px 11px 11px;border-radius:10px;background:linear-gradient(180deg,#fffaf0 0%,#f5e6c4 100%);border:2.5px solid #2a1a45;color:#2a1a45;box-shadow:inset 0 0 0 2px rgba(255,255,255,.65),inset 0 -5px 0 #e2cb9f,0 8px 20px rgba(10,5,35,.45);display:flex;flex-direction:column;gap:6px}',
    '.home-scroll-card::before,.home-scroll-card::after{content:"";position:absolute;left:-6px;right:-6px;height:9px;border-radius:5px;background:linear-gradient(180deg,#b58046 0%,#7c4d24 55%,#4a2a10 100%);border:2px solid #2a1a45;box-shadow:0 2px 3px rgba(0,0,0,.35);pointer-events:none}',
    '.home-scroll-card::before{top:-6px}',
    '.home-scroll-card::after{bottom:-6px}',
    '.home-scroll-card.off{background:none;border:0;box-shadow:none;padding:0;margin:0}',
    '.home-scroll-card.off::before,.home-scroll-card.off::after{display:none}',
    '#game-root.art-on #start-overlay.home-v4 .howto-list{display:block!important;flex:0 0 auto}',
    '#start-overlay.home-v4 .howto-list{background:rgba(120,82,36,.09);border:1.5px solid rgba(107,74,34,.35);border-radius:10px;box-shadow:none;color:#3b2814;padding:6px 10px;margin:0;font-size:11.5px;line-height:1.32}',
    '#start-overlay.home-v4 .howto-list p{padding:2.5px 0}',
    '#start-overlay.home-v4 .howto-list p+p{border-top:1.5px dotted rgba(107,74,34,.28)}',
    '#start-overlay.home-v4 .home-best{width:100%;margin:0;font-size:12.5px;font-weight:900;color:#3b2814;text-align:center;line-height:1.3}',
    '#start-overlay.home-v4 .home-best-diffs{width:100%;margin:-2px 0 0;font-size:10.5px;font-weight:800;color:#6b4a22;text-align:center;line-height:1.25}',
    '#game-root.art-on #start-overlay.home-v4 #btn-start{position:static;bottom:auto;min-height:46px;padding:9px 16px 13px;font-size:17px;margin:2px 0 0}',
    '#start-overlay.home-v4 #btn-resume-run{margin-top:0!important;padding:8px 14px 11px!important;font-size:14px!important}',
    '.home-sub-wrap{width:100%;display:flex;flex-direction:column;gap:5px;margin-top:2px}',
    '.home-sub-row{display:grid;gap:5px;width:100%}',
    '.home-sub-row.cols-3{grid-template-columns:repeat(3,1fr)}',
    '.home-sub-row.cols-2{grid-template-columns:repeat(2,1fr)}',
    '.home-sub-btn{position:relative;min-height:34px;padding:4px 4px;border-radius:10px;border:2px solid #2a1a45;background:#fffdf6;color:#2a1a45;font:inherit;font-size:11.5px;font-weight:900;cursor:pointer;box-shadow:inset 0 -3px 0 #e2cb9f;display:inline-flex;align-items:center;justify-content:center;gap:3px;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.home-sub-btn:active{transform:translateY(1px)}',
    '.home-sub-btn.link{background:#e0f2fe;box-shadow:inset 0 -3px 0 #bae6fd;color:#0c4a6e}',
    '.home-patch-dot{display:inline-block;background:#ef4444;color:#fff;font-size:9px;font-weight:900;padding:1px 4px;border-radius:999px;line-height:1.1}',
    '@media (max-height:700px){#game-root.art-on #start-overlay.home-v4 .art-hero{flex:0 0 auto;height:clamp(124px,23dvh,168px);min-height:122px}#game-root.art-on #start-overlay.home-v4 h1{margin:-20px 0 4px}}',
    '@media (max-width:340px){.home-sub-btn{font-size:10.5px;min-height:32px;padding:3px 2px}#start-overlay.home-v4 .howto-list{font-size:11px}}'
  ].join('\n');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function formatBestText(game) {
    var bestWave = game && game.endless && game.endless.getBestOverall ? game.endless.getBestOverall() : 0;
    var scoreOn = !game || !game.bus || game.bus.isEnabled('score');
    var bestScore = scoreOn && game && game.score && game.score.getBestOverall ? game.score.getBestOverall() : 0;
    if (bestScore > 0 && bestWave > 0) {
      return '🏆 최고 기록: ' + bestScore.toLocaleString() + '점 · ' + bestWave + '웨이브';
    }
    if (bestScore > 0) {
      return '🏆 최고 기록: ' + bestScore.toLocaleString() + '점';
    }
    if (bestWave > 0) {
      return '🏆 최고 기록: ' + bestWave + '웨이브';
    }
    return '🏆 최고 기록: 아직 없음 · 첫 도전을 시작해 보세요!';
  }

  function formatBestByDiffText(game) {
    if (!game || !game.score || !game.score.getBestByDiff) return '';
    if (game.bus && !game.bus.isEnabled('score')) return '';
    if (root.CoordScore && root.CoordScore.formatDiffBestList) {
      return root.CoordScore.formatDiffBestList(game);
    }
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
    var game = opts.game || {};
    var bus = game.bus;
    var startOverlay = opts.startOverlay || (typeof document !== 'undefined' ? document.getElementById('start-overlay') : null);
    var startBtn = opts.startBtn || (typeof document !== 'undefined' ? document.getElementById('btn-start') : null);
    if (!startOverlay || !startBtn || typeof document === 'undefined') return null;

    var st = el('style');
    st.id = 'start-home-style';
    st.textContent = CSS;
    document.head.appendChild(st);

    startOverlay.classList.add('home-v4');
    if (root.CoordNewGame) startOverlay.classList.add('has-ng');

    // 크림색 두루마리 틀 하나 안에 안내·최고 기록·단추들을 모은다
    var card = el('div', 'home-scroll-card');
    card.id = 'home-scroll-card';
    startOverlay.insertBefore(card, startBtn);

    // 두루마리 안내 3줄 (처음 오셨나요?)
    var howto = startOverlay.querySelector('.howto-list');
    if (howto) {
      howto.innerHTML = [
        '<p><b>처음 오셨나요?</b></p>',
        '<p>가입 없이 바로 시작 · 이 폰에 자동 저장(☁ 로그인 시 이어하기)</p>',
        '<p>퍼즐로 코인을 벌어 캐릭터를 뽑고, 핵 경보를 피해 방어하세요</p>',
        '<p>새 판에서 난이도·직업·장점·약점을 골라 도전해 보세요</p>'
      ].join('');
      card.appendChild(howto);
    }

    // 최고 기록 한 줄 + 난이도별 최고 점수
    var bestEl = el('div', 'home-best', formatBestText(game));
    bestEl.id = 'home-best-line';
    card.appendChild(bestEl);

    var bestDiffsEl = el('div', 'home-best-diffs', '');
    bestDiffsEl.id = 'home-best-diffs';
    function syncBestDiffs() {
      var txt = formatBestByDiffText(game);
      bestDiffsEl.textContent = txt ? ('난이도별 최고: ' + txt) : '';
      bestDiffsEl.style.display = txt ? '' : 'none';
    }
    syncBestDiffs();
    card.appendChild(bestDiffsEl);

    // 새 판 시작 단추 이름 고정 및 두루마리 안 배치
    startBtn.textContent = '새 판 시작';
    card.appendChild(startBtn);

    // 이어하기 단추가 있으면 새 판 시작 바로 아래로 배치
    var resumeBtn = document.getElementById('btn-resume-run');
    if (resumeBtn && resumeBtn.parentNode === startOverlay) {
      card.appendChild(resumeBtn);
    }

    // 작은 단추 줄
    var subMenus = opts.subMenus || {};
    var wrap = el('div', 'home-sub-wrap');
    wrap.id = 'home-sub-wrap';

    var row1 = el('div', 'home-sub-row cols-3');
    var codexBtn = el('button', 'home-sub-btn', '📚 도감');
    codexBtn.id = 'btn-home-codex';
    codexBtn.type = 'button';
    codexBtn.addEventListener('click', function () {
      if (subMenus.codex && subMenus.codex.open) subMenus.codex.open();
    });
    if (!subMenus.codex) codexBtn.style.display = 'none';

    var helpBtn = el('button', 'home-sub-btn', '📖 도움말');
    helpBtn.id = 'btn-home-help';
    helpBtn.type = 'button';
    helpBtn.addEventListener('click', function () {
      if (subMenus.help && subMenus.help.open) subMenus.help.open();
    });
    if (!subMenus.help) helpBtn.style.display = 'none';

    var patchBtn = el('button', 'home-sub-btn');
    patchBtn.id = 'btn-home-patch';
    patchBtn.type = 'button';
    var patchDot = el('span', 'home-patch-dot', 'N');
    patchBtn.appendChild(document.createTextNode('🆕 패치 소식'));
    patchBtn.appendChild(patchDot);
    if (!subMenus.patch) patchBtn.style.display = 'none';

    function syncPatchBadge() {
      var unread = Boolean(subMenus.patch && subMenus.patch.hasUnread && subMenus.patch.hasUnread());
      patchDot.style.display = unread ? 'inline-block' : 'none';
    }
    patchBtn.addEventListener('click', function () {
      if (subMenus.patch && subMenus.patch.open) {
        subMenus.patch.open();
        syncPatchBadge();
      }
    });
    syncPatchBadge();

    row1.appendChild(codexBtn);
    row1.appendChild(helpBtn);
    row1.appendChild(patchBtn);

    var row2 = el('div', 'home-sub-row cols-3');
    var growthBtn = el('button', 'home-sub-btn', '💪 성장');
    growthBtn.id = 'btn-home-growth';
    growthBtn.type = 'button';
    function syncGrowthBtn() {
      var show = Boolean(subMenus.growth) && (!bus || bus.isEnabled('growth'));
      growthBtn.style.display = show ? '' : 'none';
      if (show && game.growth && game.growth.getRemainingPoints) {
        var rem = game.growth.getRemainingPoints();
        growthBtn.textContent = rem > 0 ? ('💪 성장 (' + rem + ')') : '💪 성장';
      } else {
        growthBtn.textContent = '💪 성장';
      }
      row2.className = 'home-sub-row ' + (show ? 'cols-3' : 'cols-2');
    }
    growthBtn.addEventListener('click', function () {
      if (subMenus.growth && subMenus.growth.open) subMenus.growth.open();
    });
    syncGrowthBtn();

    var soundBtn = el('button', 'home-sub-btn', '🔊 음향');
    soundBtn.id = 'btn-home-sound';
    soundBtn.type = 'button';
    function syncSoundBtn() {
      var on = !bus || bus.isEnabled('audio');
      soundBtn.textContent = on ? '🔊 음향' : '🔇 음소거';
    }
    soundBtn.addEventListener('click', function () {
      if (subMenus.sound && subMenus.sound.open) {
        subMenus.sound.open();
      } else if (bus) {
        bus.setEnabled('audio', !bus.isEnabled('audio'));
      }
      syncSoundBtn();
    });
    syncSoundBtn();

    var mapBtn = el('button', 'home-sub-btn', '🌸 맵 바꾸기');
    mapBtn.id = 'btn-home-map';
    mapBtn.type = 'button';
    var seasonMap = opts.seasonMap || game.seasonMap || null;
    function syncMapBtn() {
      if (!seasonMap || (bus && !bus.isEnabled('season'))) {
        mapBtn.style.display = 'none';
        return;
      }
      mapBtn.style.display = '';
      var s = seasonMap.getSeason();
      mapBtn.textContent = s.icon + ' 맵 바꾸기 (' + s.name + ')';
      var oldCorner = document.getElementById('btn-season');
      if (oldCorner) oldCorner.textContent = s.icon + ' ' + s.name + ' 맵';
    }
    mapBtn.addEventListener('click', function () {
      if (seasonMap && seasonMap.cycle) seasonMap.cycle();
      syncMapBtn();
    });
    syncMapBtn();

    row2.appendChild(growthBtn);
    row2.appendChild(soundBtn);
    row2.appendChild(mapBtn);

    var row3 = el('div', 'home-sub-row ' + (subMenus.rank ? 'cols-3' : 'cols-2'));
    if (subMenus.rank) {
      var rankBtn = el('button', 'home-sub-btn', '🏆 순위');
      rankBtn.id = 'btn-home-rank';
      rankBtn.type = 'button';
      rankBtn.addEventListener('click', function () {
        if (subMenus.rank && subMenus.rank.open) subMenus.rank.open();
      });
      row3.appendChild(rankBtn);
    }
    var otherLink = el('a', 'home-sub-btn link', '🎮 다른 게임 보기');
    otherLink.id = 'btn-home-other-games';
    otherLink.href = 'https://jwapyonara.com/games/';
    otherLink.target = '_blank';
    otherLink.rel = 'noopener noreferrer';

    var homeLink = el('a', 'home-sub-btn link', '🏠 좌표나라 홈');
    homeLink.id = 'btn-home-portal';
    homeLink.href = 'https://jwapyonara.com/';
    homeLink.target = '_blank';
    homeLink.rel = 'noopener noreferrer';

    row3.appendChild(otherLink);
    row3.appendChild(homeLink);

    wrap.appendChild(row1);
    wrap.appendChild(row2);
    wrap.appendChild(row3);

    card.appendChild(wrap);

    function refresh() {
      bestEl.textContent = formatBestText(game);
      syncBestDiffs();
      syncPatchBadge();
      syncGrowthBtn();
      syncSoundBtn();
      syncMapBtn();
    }

    if (bus) {
      bus.on('endless:updated', refresh);
      bus.on('score:updated', refresh);
      bus.on('game:over', refresh);
      bus.on('growth:changed', syncGrowthBtn);
      bus.on('rpg:progress', syncGrowthBtn);
      bus.on('season:changed', syncMapBtn);
      bus.on('module:toggled', function (e) {
        if (e.payload && e.payload.module === 'audio') syncSoundBtn();
        if (e.payload && e.payload.module === 'growth') syncGrowthBtn();
        if (e.payload && e.payload.module === 'season') syncMapBtn();
        if (e.payload && e.payload.module === 'score') refresh();
        if (e.payload && e.payload.module === 'startHome') {
          var on = e.payload.enabled;
          startOverlay.classList.toggle('home-v4', on);
          card.classList.toggle('off', !on);
          wrap.style.display = on ? '' : 'none';
          bestEl.style.display = on ? '' : 'none';
          bestDiffsEl.style.display = (on && bestDiffsEl.textContent) ? '' : 'none';
        }
      });
    }

    return {
      refresh: refresh,
      bestEl: bestEl,
      bestDiffsEl: bestDiffsEl,
      wrap: wrap
    };
  }

  var api = {
    install: install,
    formatBestText: formatBestText,
    formatBestByDiffText: formatBestByDiffText
  };

  root.CoordStartHome = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
