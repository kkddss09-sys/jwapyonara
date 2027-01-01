/*
 * [레고 조각] js/help-ui.js — 도움말: 놀이 방법 · 난이도 설명 · 해금 표
 * 입력: buildHelpData({ tuning, difficulty, heroes, commander, skills }) 또는 install({ game, rootEl })
 * 출력: 규칙·수치 표에서 직접 읽어 온 도움말 데이터 및 모달 open(), close()
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('help', false) 시 메뉴에서 빠지고 게임은 그대로 돈다
 */
(function (root) {
  'use strict';

  function buildHelpData(deps) {
    var d = deps || {};
    var t = d.tuning || root.TUNING_DATA || {};
    var diffMod = d.difficulty || root.CoordDifficulty || null;
    var heroMod = d.heroes || root.CoordHeroData || null;
    var cmdMod = d.commander || root.CoordCommander || null;
    var skillMod = d.skills || root.CoordSkillPick || null;
    var comboMod = d.heroCombo || root.CoordHeroCombo || null;

    var coinTable = t.puzzleCoinTable || { 3: 5, 4: 9, 5: 14 };
    var summonCost = t.summonCost || 30;
    var nukeSec = t.nukeWarningSec || 6;
    var mobTurns = (t.boardMob && t.boardMob.maxTurns) || 8;
    var mobCoins = (t.boardMob && t.boardMob.killCoins) || 2;
    var sc = t.score || {};
    var scMult = sc.mult || { easy: 0.5, normal: 1.0, hard: 1.2, hell: 1.4, nightmare: 1.6, calamity: 1.8, apocalypse: 2.0 };
    var waveWeight = typeof sc.waveWeight === 'number' ? sc.waveWeight : 100;
    var gr = t.growth || {};
    var maxLevel = typeof gr.maxLevel === 'number' ? gr.maxLevel : 20;
    var ptsPerLv = typeof gr.pointsPerLevel === 'number' ? gr.pointsPerLevel : 1;
    var atkPct = Math.round((typeof gr.atkPerPoint === 'number' ? gr.atkPerPoint : 0.03) * 100);
    var atkMax = typeof gr.atkMax === 'number' ? gr.atkMax : 10;
    var coinPerPt = typeof gr.coinPerPoint === 'number' ? gr.coinPerPoint : 5;
    var coinMax = typeof gr.coinMax === 'number' ? gr.coinMax : 10;
    var hpPerPt = typeof gr.hpPerPoint === 'number' ? gr.hpPerPoint : 1;
    var hpMax = typeof gr.hpMax === 'number' ? gr.hpMax : 5;
    var allOpen = Boolean(root.CoordUnlockAll && root.CoordUnlockAll.isEnabled(d.bus));

    var howto = [
      '퍼즐판에서 같은 모양 3개 이상을 이어 코인을 얻습니다 (3칸 +' + (coinTable[3] || 5) + ', 4칸 +' + (coinTable[4] || 9) + ', 5칸 +' + (coinTable[5] || 14) + '🪙).',
      '새 판 창: 첫 화면의 [새 판 시작]에서 난이도 7단계·직업 6종·장점·약점을 고른 뒤 시작합니다. 5·10웨이브를 넘기면 직업 승급을 합니다(직업 능력이 강해지고, 행운소환사는 3번째 뽑기마다 희귀 이상).',
      allOpen
        ? '전부 해금: 난이도 7단계·직업 6종·캐릭터 10종·스킬 29종이 처음부터 모두 열려 있습니다.'
        : '레벨을 올리고 난이도를 돌파해 새 직업·캐릭터·스킬·난이도를 열 수 있습니다.',
      '퍼즐판에 섞여 나오는 ⚔ 칼 보석을 3개 이상 이으면 맨 앞 적부터 벱니다. 길게 이을수록 더 많은 적을 더 세게 베며, 대신 코인과 색 힘·포격대장 포격은 주지 않습니다.',
      '퍼즐판에 내려오는 판 몹은 칼과 함께 이어(전체 3칸↑, 칼 1개↑) 잡으며 1마리당 +' + mobCoins + '🪙을 얻습니다. 퍼즐 줄을 ' + mobTurns + '번 완성할 때까지 못 잡으면 성 체력 -1 하고 사라집니다.',
      '퍼즐을 긋는 동안에도 위쪽 적은 원래 속도로 움직입니다.',
      '이은 퍼즐 색과 같은 뱃지의 캐릭터는 잠깐 공격 속도가 35% 빨라집니다.',
      summonCost + '🪙으로 캐릭터를 뽑고, 받침 색(희귀도)이 같은 3명을 3합성해 상위 희귀도를 만듭니다. 빈 칸을 먼저 눌러 뽑을 자리를 고를 수 있습니다.',
      '핵 경보가 뜨면 ' + nukeSec + '초 안에 빨간 2×2 위험 칸의 캐릭터를 끌어 피해야 파괴되지 않습니다.',
      '질 때까지 계속되는 무한 모드입니다. 5웨이브마다 보스가 등장하고, 10웨이브를 넘기면 메달이 열립니다.',
      '점수: 판 중에는 처치·보스·웨이브(×' + waveWeight + ') 원점수를 쌓고, 끝날 때 난이도 배수(×' + (scMult.easy || 0.5) + '~×' + (scMult.apocalypse || 2.0) + ')를 한 번 곱해 난이도별 최고 점수를 기록합니다(조각 끈 판·연습 판 제외).',
      '성장: 최대 Lv' + maxLevel + '까지 레벨당 ' + ptsPerLv + '포인트로 공격력(+' + atkPct + '%×' + atkMax + ')·시작 코인(+' + coinPerPt + '×' + coinMax + ')·성 체력(+' + hpPerPt + '×' + hpMax + ')을 강화합니다.'
    ];
    if (comboMod && Array.isArray(comboMod.COMBOS) && comboMod.COMBOS.length) {
      howto.push('캐릭터 조합(' + comboMod.COMBOS.length + '종): ' + comboMod.COMBOS.map(function (c) { return c.name + '(' + c.desc + ')'; }).join(' / '));
    }

    var reqNames = { normal: '보통', hard: '어려움', hell: '지옥', nightmare: '악몽', calamity: '재앙' };
    var diffs = (diffMod && diffMod.DIFFS ? diffMod.DIFFS : []).map(function (df) {
      var reqTxt = (!allOpen && df.req) ? ((reqNames[df.req] || df.req) + ' 클리어 시 해금') : '처음부터 열림';
      var rec = df.id === 'normal' ? ' (처음이면 추천!)' : '';
      var sm = scMult[df.id] !== undefined ? scMult[df.id] : 1.0;
      return {
        id: df.id,
        name: df.name + rec,
        detail: '웨이브당 적 체력 ×' + df.waveHpGrowth + ' · 핵 경보 ' + df.nukeWaves.join('·') + 'W · 경험치 ×' + df.xpMult + ' · 점수 ×' + sm + ' · ' + reqTxt
      };
    });

    var unlocks = [];
    if (cmdMod && cmdMod.JOBS) {
      cmdMod.JOBS.forEach(function (j) {
        if ((j.unlock || 1) > 1) unlocks.push({ level: j.unlock, type: '직업', name: j.name });
      });
    }
    if (heroMod && heroMod.HEROES) {
      heroMod.HEROES.forEach(function (h) {
        if ((h.unlock || 1) > 1) unlocks.push({ level: h.unlock, type: '캐릭터', name: h.name });
      });
    }
    if (skillMod && skillMod.SKILLS) {
      skillMod.SKILLS.forEach(function (s) {
        if ((s.unlock || 1) > 1) unlocks.push({ level: s.unlock, type: '스킬', name: s.name });
      });
    }
    unlocks.sort(function (a, b) { return a.level - b.level; });

    return { howto: howto, diffs: diffs, unlocks: unlocks };
  }

  function install(o) {
    var opts = o || {};
    var game = opts.game || {};
    var bus = game.bus;
    var rootEl = opts.rootEl || (typeof document !== 'undefined' ? document.getElementById('game-root') : null);
    if (!rootEl || typeof document === 'undefined') return null;

    var modal = document.createElement('div');
    modal.id = 'help-ui-modal';
    modal.className = 'overlay';
    modal.style.display = 'none';
    modal.style.zIndex = '26';

    var box = document.createElement('div');
    box.className = 'module-box';
    box.style.maxHeight = 'calc(var(--gh, 100dvh) * .84)';
    box.style.overflowY = 'auto';

    var head = document.createElement('div');
    head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px';
    var h2 = document.createElement('h2');
    h2.textContent = '📖 도움말';
    h2.style.cssText = 'margin:0;font-size:18px;color:#ffd23e';
    var closeX = document.createElement('button');
    closeX.type = 'button';
    closeX.textContent = '✕';
    closeX.className = 'icon-btn';
    head.appendChild(h2);
    head.appendChild(closeX);
    box.appendChild(head);

    var body = document.createElement('div');
    box.appendChild(body);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'primary-btn';
    closeBtn.style.marginTop = '10px';
    closeBtn.textContent = '닫기';
    box.appendChild(closeBtn);

    modal.appendChild(box);
    rootEl.appendChild(modal);

    function renderContent() {
      var data = buildHelpData({ tuning: game.tuning, bus: bus });
      body.textContent = '';

      function sec(title, rows) {
        var wrap = document.createElement('div');
        wrap.className = 'panel-sec';
        wrap.style.marginBottom = '10px';
        var st = document.createElement('div');
        st.style.cssText = 'font-weight:900;font-size:13px;color:#f97316;margin-bottom:4px';
        st.className = 'panel-title';
        st.textContent = title;
        wrap.appendChild(st);
        rows.forEach(function (r) {
          var p = document.createElement('div');
          p.style.cssText = 'font-size:12px;line-height:1.45;margin-bottom:3px;word-break:keep-all';
          p.textContent = r;
          wrap.appendChild(p);
        });
        body.appendChild(wrap);
      }

      sec('놀이 방법', data.howto.map(function (s, i) { return (i + 1) + '. ' + s; }));
      if (data.diffs.length) {
        sec('난이도 안내', data.diffs.map(function (d) { return '• ' + d.name + ': ' + d.detail; }));
      }
      if (data.unlocks.length) {
        sec('레벨별 해금 표', data.unlocks.map(function (u) { return '• Lv' + u.level + ' [' + u.type + '] ' + u.name; }));
      }
    }

    function close() {
      modal.style.display = 'none';
      if (typeof opts.onClose === 'function') opts.onClose();
    }

    function open() {
      if (bus && !bus.isEnabled('help')) return false;
      renderContent();
      modal.style.display = 'flex';
      return true;
    }

    closeX.addEventListener('click', close);
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });

    return {
      buildHelpData: buildHelpData,
      open: open,
      close: close
    };
  }

  var api = {
    buildHelpData: buildHelpData,
    install: install
  };
  root.CoordHelpUi = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
