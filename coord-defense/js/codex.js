/*
 * [레고 조각] js/codex.js — 도감: 캐릭터 10종 · 보스 잡는 법 · 스킬 · 뽑기 확률 · 메달 21개·최고 웨이브
 * 입력: buildCodexData({ tuning, records }) 또는 install({ game, rootEl })
 * 출력: 표(hero-data, boss, skill-pick, difficulty, commander, color-power)에서 직접 읽어 온 도감 데이터 및 open(), close()
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('codex', false) 시 메뉴에서 빠지고 게임은 그대로 돈다
 */
(function (root) {
  'use strict';

  function buildCodexData(deps) {
    var d = deps || {};
    var t = d.tuning || root.TUNING_DATA || {};
    var hd = d.heroes || root.CoordHeroData || null;
    var bossMod = d.boss || root.CoordBoss || null;
    var skillMod = d.skills || root.CoordSkillPick || null;
    var colorMod = d.colorPower || root.CoordColorPower || null;
    var cmdMod = d.commander || root.CoordCommander || null;
    var diffMod = d.difficulty || root.CoordDifficulty || null;
    var records = d.records || null;

    var heroes = (hd && hd.HEROES ? hd.HEROES : []).map(function (h) {
      var r = (hd.RARITY && hd.RARITY[h.tier]) || { name: h.tier + '단계', color: '#38bdf8' };
      var cType = colorMod && colorMod.getHeroColorType ? colorMod.getHeroColorType(h.id) : -1;
      var cInfo = cType >= 0 && colorMod.getColorInfo ? colorMod.getColorInfo(cType) : null;
      return {
        id: h.id,
        name: h.name,
        rarityName: r.name,
        rarityColor: r.color,
        unlock: h.unlock || 1,
        colorType: cType,
        colorTag: cInfo ? (cInfo.name + cInfo.symbol) : '',
        text: h.text
      };
    });

    var bosses = [];
    if (bossMod && bossMod.BOSSES) {
      Object.keys(bossMod.BOSSES).forEach(function (w) {
        var b = bossMod.BOSSES[w];
        bosses.push({
          wave: Number(w),
          id: b.id,
          name: b.name,
          text: b.text,
          tip: b.tip || b.text
        });
      });
    }

    var skills = (skillMod && skillMod.SKILLS ? skillMod.SKILLS : []).map(function (s) {
      return {
        id: s.id,
        icon: s.icon,
        name: s.name,
        max: s.max,
        unlock: s.unlock || 1,
        text: s.text
      };
    });

    var odds = t.heroOdds || { rare: 0.17, legend: 0.03 };
    var commonPct = Math.round((1 - (odds.rare || 0.17) - (odds.legend || 0.03)) * 100);
    var rarePct = Math.round((odds.rare || 0.17) * 100);
    var legendPct = Math.round((odds.legend || 0.03) * 100);
    var pity = t.heroPity || 7;

    var jobs = (cmdMod && cmdMod.JOBS) || [];
    var diffs = (diffMod && diffMod.DIFFS) || [];
    var medals = [];
    jobs.forEach(function (j) {
      diffs.forEach(function (df) {
        medals.push({
          jobId: j.id,
          jobName: j.name,
          diffId: df.id,
          diffName: df.name,
          earned: Boolean(records && records.hasMedal && records.hasMedal(j.id, df.id))
        });
      });
    });

    var bestWaves = diffs.map(function (df) {
      return {
        diffId: df.id,
        diffName: df.name,
        bestWave: records && records.getBestWave ? records.getBestWave(df.id) : 0
      };
    });

    var minChain = t.puzzleMinChain || 3;
    var sg = t.swordGem || {};
    var sgTargets = sg.targets || {};
    var sgPct = sg.pct || {};
    var sgRatePct = Math.round((typeof sg.rate === 'number' ? sg.rate : 0.18) * 100);
    var sgBossCapPct = Math.round((typeof sg.bossCapPct === 'number' ? sg.bossCapPct : 0.22) * 100);
    var bm = t.boardMob || {};
    var bmRatePct = Math.round((typeof bm.rate === 'number' ? bm.rate : 0.08) * 100);
    var bmMaxOnBoard = typeof bm.maxOnBoard === 'number' ? bm.maxOnBoard : 3;
    var bmMaxTurns = typeof bm.maxTurns === 'number' ? bm.maxTurns : 8;
    var bmKillCoins = typeof bm.killCoins === 'number' ? bm.killCoins : 2;
    var bmHpList = Array.isArray(bm.hpByWave) && bm.hpByWave.length
      ? bm.hpByWave.slice().sort(function (a, b) { return (a.fromWave || 1) - (b.fromWave || 1); })
      : [{ fromWave: 1, hp: 2 }, { fromWave: 6, hp: 3 }, { fromWave: 11, hp: 4 }];
    var bmHpText = bmHpList.map(function (x) { return (x.fromWave || 1) + 'W~ ' + x.hp; }).join(' / ');

    var puzzleRules = [
      {
        id: 'swordGem',
        icon: '⚔',
        name: '칼 보석',
        text: '퍼즐판에 ' + sgRatePct + '% 확률로 섞여 나옵니다. 칼을 ' + minChain + '개↑ 이으면(몹과 섞어 이을 때도 칼 개수만 셉니다) 맨 앞 적부터 ' +
          (sgTargets[3] || 1) + '/' + (sgTargets[4] || 2) + '/' + (sgTargets[5] || 3) + '마리(칼 1개 추가당 +' + (sgTargets.extraPerTile || 1) + '마리)를 웨이브 체력의 ' +
          Math.round((sgPct[3] || 0.65) * 100) + '%/' + Math.round((sgPct[4] || 1.0) * 100) + '%/' + Math.round((sgPct[5] || 1.4) * 100) + '%(추가 +' + Math.round((sgPct.extraPerTile || 0.4) * 100) + '%) 피해로 벱니다. ' +
          '보스 피해 상한은 보스 최대 체력의 ' + sgBossCapPct + '%이며, 칼 줄은 코인·색 힘·포격대장 포격을 주지 않습니다.'
      },
      {
        id: 'boardMob',
        icon: '👾',
        name: '퍼즐판 몹',
        text: '퍼즐판 리필 시 ' + bmRatePct + '% 확률로 내려오고, 새 웨이브 때 판에 몹이 없으면 1마리가 생깁니다. 판에 최대 ' + bmMaxOnBoard + '마리까지 나타납니다(체력 ' + bmHpText + '). ' +
          '칼 보석과 함께(전체 ' + minChain + '칸↑, 칼 1개↑) 이어서 치면 칼 1개당 1 피해를 주고, 잡으면 마리당 +' + bmKillCoins + '코인! ' +
          bmMaxTurns + '번 퍼즐 완성 안에 못 잡으면 사라진 마리 수만큼 성 체력이 깎입니다.'
      }
    ];

    return {
      heroes: heroes,
      bosses: bosses,
      skills: skills,
      odds: { commonPct: commonPct, rarePct: rarePct, legendPct: legendPct, pity: pity },
      medals: medals,
      bestWaves: bestWaves,
      puzzleRules: puzzleRules
    };
  }

  function install(o) {
    var opts = o || {};
    var game = opts.game || {};
    var bus = game.bus;
    var rootEl = opts.rootEl || (typeof document !== 'undefined' ? document.getElementById('game-root') : null);
    if (!rootEl || typeof document === 'undefined') return null;

    var activeTab = 'heroes';
    // 그림 조각에서 얼굴을 빌려 온다(없으면 글자만 나온다)
    function picture(kind, id) {
      var c = document.createElement('canvas'), draw = opts.art && opts.art.draw && opts.art.draw[kind];
      c.className = 'codex-pic ' + kind;
      c.width = c.height = 128;
      var g = c.getContext('2d');
      if (kind === 'boss') { g.scale(0.92, 0.92); g.translate(9, 24); } else if (kind === 'gem') g.scale(1.28, 1.28); else { g.scale(1.04, 1.04); g.translate(11, 24); }
      var ok = false;
      try { ok = Boolean(draw && draw(g, id)); } catch (_) {}
      return ok ? c : null;
    }
    function withPicture(row, pics) {
      row.className = 'panel-row has-pic';
      var text = document.createElement('div'), box = document.createElement('div');
      text.className = 'panel-text'; box.className = 'panel-pics';
      while (row.firstChild) text.appendChild(row.firstChild);
      pics.forEach(function (p) { if (p) box.appendChild(p); });
      if (box.firstChild) row.appendChild(box);
      row.appendChild(text);
    }
    var modal = document.createElement('div');
    modal.id = 'codex-modal';
    modal.className = 'overlay';
    modal.style.display = 'none';
    modal.style.zIndex = '26';

    var box = document.createElement('div');
    box.className = 'module-box';
    box.style.maxHeight = 'calc(var(--gh, 100dvh) * .84)';
    box.style.display = 'flex';
    box.style.flexDirection = 'column';

    var head = document.createElement('div');
    head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-shrink:0';
    var h2 = document.createElement('h2');
    h2.textContent = '📚 도감';
    h2.style.cssText = 'margin:0;font-size:18px;color:#ffd23e';
    var closeX = document.createElement('button');
    closeX.type = 'button';
    closeX.textContent = '✕';
    closeX.className = 'icon-btn';
    head.appendChild(h2);
    head.appendChild(closeX);
    box.appendChild(head);

    var tabsRow = document.createElement('div');
    tabsRow.style.cssText = 'display:flex;gap:4px;margin-bottom:8px;flex-shrink:0';
    var TABS = [
      { id: 'heroes', label: '캐릭터' },
      { id: 'bosses', label: '보스' },
      { id: 'skills', label: '스킬' },
      { id: 'puzzle', label: '보석·몹' },
      { id: 'records', label: '확률·메달' }
    ];
    var tabBtns = {};
    TABS.forEach(function (tb) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = tb.label;
      b.style.cssText = 'flex:1;padding:6px 2px;border-radius:8px;border:1.5px solid #475569;background:#334155;color:#f8fafc;font:inherit;font-size:11.5px;font-weight:800;cursor:pointer';
      b.addEventListener('click', function () {
        activeTab = tb.id;
        renderBody();
      });
      b.className = 'panel-tab';
      tabBtns[tb.id] = b;
      tabsRow.appendChild(b);
    });
    box.appendChild(tabsRow);

    var body = document.createElement('div');
    body.style.cssText = 'overflow-y:auto;flex:1;min-height:0;padding-right:2px';
    box.appendChild(body);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'primary-btn';
    closeBtn.style.cssText = 'margin-top:10px;flex-shrink:0';
    closeBtn.textContent = '닫기';
    box.appendChild(closeBtn);

    modal.appendChild(box);
    rootEl.appendChild(modal);

    function renderBody() {
      Object.keys(tabBtns).forEach(function (id) {
        var on = id === activeTab;
        tabBtns[id].classList.toggle('on', on);
        tabBtns[id].style.background = on ? '#ffd23e' : '#334155';
        tabBtns[id].style.color = on ? '#1e293b' : '#f8fafc';
      });

      var data = buildCodexData({ tuning: game.tuning, records: game.records });
      body.textContent = '';

      if (activeTab === 'heroes') {
        data.heroes.forEach(function (h) {
          var row = document.createElement('div');
          row.style.cssText = 'padding:6px 0;border-bottom:1px solid rgba(148,163,184,0.25);font-size:12px;line-height:1.4';
          var top = document.createElement('div');
          top.style.fontWeight = '900';
          top.textContent = '[' + h.rarityName + '] ' + h.name + (h.colorTag ? ' · ' + h.colorTag : '') + (h.unlock > 1 ? ' (Lv' + h.unlock + ')' : '');
          var sub = document.createElement('div');
          sub.style.opacity = '0.88';
          sub.textContent = h.text;
          row.appendChild(top);
          row.appendChild(sub);
          top.dataset.rarity = h.rarityName;
          withPicture(row, [picture('hero', h.id), h.colorType >= 0 ? picture('gem', h.colorType) : null]);
          body.appendChild(row);
        });
      } else if (activeTab === 'bosses') {
        data.bosses.forEach(function (b) {
          var row = document.createElement('div');
          row.style.cssText = 'padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.25);font-size:12px;line-height:1.45';
          var top = document.createElement('div');
          top.style.fontWeight = '900';
          top.textContent = b.wave + '웨이브 보스 · ' + b.name;
          var sub = document.createElement('div');
          sub.textContent = '특징: ' + b.text;
          var tip = document.createElement('div');
          tip.style.cssText = 'color:#f97316;font-weight:800;margin-top:2px';
          tip.textContent = '잡는 법: ' + b.tip;
          row.appendChild(top);
          row.appendChild(sub);
          row.appendChild(tip);
          withPicture(row, [picture('boss', b.id)]);
          body.appendChild(row);
        });
      } else if (activeTab === 'skills') {
        data.skills.forEach(function (s) {
          var row = document.createElement('div');
          row.style.cssText = 'padding:6px 0;border-bottom:1px solid rgba(148,163,184,0.25);font-size:12px;line-height:1.4';
          var top = document.createElement('div');
          top.style.fontWeight = '900';
          top.textContent = s.icon + ' ' + s.name + ' (최대 ' + s.max + '회' + (s.unlock > 1 ? ', Lv' + s.unlock : '') + ')';
          var sub = document.createElement('div');
          sub.style.opacity = '0.88';
          sub.textContent = s.text;
          row.appendChild(top);
          row.appendChild(sub);
          row.className = 'panel-row';
          body.appendChild(row);
        });
      } else if (activeTab === 'puzzle') {
        (data.puzzleRules || []).forEach(function (pr) {
          var row = document.createElement('div');
          row.style.cssText = 'padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.25);font-size:12px;line-height:1.45';
          var top = document.createElement('div');
          top.style.fontWeight = '900';
          top.textContent = pr.icon + ' ' + pr.name;
          var sub = document.createElement('div');
          sub.style.opacity = '0.9';
          sub.style.marginTop = '2px';
          sub.textContent = pr.text;
          row.appendChild(top);
          row.appendChild(sub);
          if (pr.id === 'swordGem') {
            withPicture(row, [picture('gem', 4)]);
          } else {
            row.className = 'panel-row';
          }
          body.appendChild(row);
        });
      } else {
        var oBox = document.createElement('div');
        oBox.style.cssText = 'padding:6px 0 10px;border-bottom:1px solid rgba(148,163,184,0.25);font-size:12px;line-height:1.5';
        oBox.innerHTML = '<b>뽑기 확률</b>: 일반 ' + data.odds.commonPct + '% · 희귀 ' + data.odds.rarePct + '% · 전설 ' + data.odds.legendPct + '%<br><b>확정 천장</b>: ' + data.odds.pity + '번째 뽑기마다 희귀 이상 확정 (행운 소환사는 4번째마다)';
        body.appendChild(oBox);

        var wBox = document.createElement('div');
        wBox.style.cssText = 'padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.25);font-size:12px;line-height:1.5';
        var wt = document.createElement('div');
        wt.style.fontWeight = '900';
        wt.textContent = '난이도별 최고 웨이브';
        wBox.appendChild(wt);
        data.bestWaves.forEach(function (bw) {
          var l = document.createElement('div');
          l.textContent = '• ' + bw.diffName + ': ' + (bw.bestWave ? bw.bestWave + '웨이브' : '기록 없음');
          wBox.appendChild(l);
        });
        body.appendChild(wBox);

        var mBox = document.createElement('div');
        mBox.style.cssText = 'padding:8px 0;font-size:12px;line-height:1.5';
        var earnedCount = data.medals.filter(function (m) { return m.earned; }).length;
        var mt = document.createElement('div');
        mt.style.fontWeight = '900';
        var totalMedals = data.medals.length || 21;
        mt.textContent = '메달 ' + totalMedals + '개 (' + earnedCount + '/' + totalMedals + ')';
        mBox.appendChild(mt);
        data.medals.forEach(function (m) {
          var l = document.createElement('div');
          l.textContent = (m.earned ? '🏅 ' : '⬜ ') + m.jobName + ' · ' + m.diffName;
          mBox.appendChild(l);
        });
        body.appendChild(mBox);
      }
    }

    function close() {
      modal.style.display = 'none';
      if (typeof opts.onClose === 'function') opts.onClose();
    }

    function open(tabId) {
      if (bus && !bus.isEnabled('codex')) return false;
      if (tabId) activeTab = tabId;
      renderBody();
      modal.style.display = 'flex';
      return true;
    }

    closeX.addEventListener('click', close);
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });

    return {
      buildCodexData: buildCodexData,
      open: open,
      close: close
    };
  }

  var api = {
    buildCodexData: buildCodexData,
    install: install
  };
  root.CoordCodexUi = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
