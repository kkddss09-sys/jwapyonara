/*
 * [레고 조각] js/perk-flaw.js — 장점·약점 필수 고르기 (시작 단추는 그 아래)
 * 입력: createPerkFlaw({ bus, mods }) · install({ game, rootEl, startOverlay, startBtn })
 * 출력: selectPerk(id) · selectFlaw(id) · isReady() · applyMods() · getModifiers()
 *       보너스 합계표(mods, 출처 'perkFlaw') 및 시작 코인·체력·적 체력/속도 배율 제공
 * 켜고 끄기: bus.setEnabled('perkFlaw', false) 또는 파일 삭제 → 장점·약점 선택 없이 바로 시작 가능
 */
(function (root) {
  'use strict';

  var PERKS = [
    { id: 'rich', name: '금고 시작', desc: '시작 코인 +40', addCoins: 40 },
    { id: 'rapid', name: '빠른 손', desc: '공격속도 +15%', add: { rate: 0.15 } },
    { id: 'sharp', name: '강한 한방', desc: '피해 +18%', add: { dmg: 0.18 } },
    { id: 'lucky', name: '행운의 손', desc: '희귀·전설 확률 +35%', add: { luck: 0.35 } },
    { id: 'hawk', name: '매의 눈', desc: '사거리 +0.3', add: { range: 0.3 } },
    { id: 'bosshunt', name: '보스 사냥', desc: '보스 피해 +40%', add: { bossDmg: 0.4 } },
    { id: 'puzzler', name: '퍼즐 장인', desc: '퍼즐 코인 +30%', add: { puzzleCoin: 0.3 } },
    { id: 'fortress', name: '튼튼한 성', desc: '기지 체력 +3', addLives: 3 }
  ];

  var FLAWS = [
    { id: 'tough', name: '단단한 적', desc: '적 체력 +12%', enemyHpMult: 1.12, xpBonus: 0.15 },
    { id: 'fast', name: '빠른 적', desc: '적 속도 +10%', enemySpeedMult: 1.10, xpBonus: 0.15 },
    { id: 'fragile', name: '좁은 성문', desc: '기지 체력 -2', addLives: -2, xpBonus: 0.15 },
    { id: 'costly', name: '비싼 뽑기', desc: '뽑기 값 +5🪙', add: { summonCut: -5 }, xpBonus: 0.15 },
    { id: 'nearsight', name: '근시', desc: '사거리 -0.2', add: { range: -0.2 }, xpBonus: 0.15 },
    { id: 'slowhand', name: '느린 손', desc: '공격속도 -10%', add: { rate: -0.1 }, xpBonus: 0.15 },
    { id: 'blunt', name: '무딘 날', desc: '피해 -10%', add: { dmg: -0.1 }, xpBonus: 0.15 },
    { id: 'clumsy', name: '서툰 퍼즐', desc: '퍼즐 코인 -20%', add: { puzzleCoin: -0.2 }, xpBonus: 0.15 }
  ];

  function findById(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function createPerkFlaw(options) {
    var opts = options || {};
    var bus = opts.bus || null;
    var mods = opts.mods || null;
    var perkId = null;
    var flawId = null;

    function isEnabled() {
      return !bus || bus.isEnabled('perkFlaw');
    }

    function applyMods() {
      if (mods) mods.clear('perkFlaw');
      if (!isEnabled() || !mods) return;
      var p = findById(PERKS, perkId);
      var f = findById(FLAWS, flawId);
      [p, f].forEach(function (item) {
        if (!item || !item.add) return;
        for (var k in item.add) {
          if (Object.prototype.hasOwnProperty.call(item.add, k)) {
            mods.add('perkFlaw', k, item.add[k]);
          }
        }
      });
    }

    function selectPerk(id) {
      perkId = findById(PERKS, id) ? id : null;
      applyMods();
      if (bus) bus.emit('perkFlaw:changed', { perkId: perkId, flawId: flawId });
      return perkId;
    }

    function selectFlaw(id) {
      flawId = findById(FLAWS, id) ? id : null;
      applyMods();
      if (bus) bus.emit('perkFlaw:changed', { perkId: perkId, flawId: flawId });
      return flawId;
    }

    function isReady() {
      if (!isEnabled()) return true;
      return Boolean(perkId && flawId);
    }

    function getModifiers() {
      if (!isEnabled()) {
        return { addCoins: 0, addLives: 0, enemyHpMult: 1, enemySpeedMult: 1, xpBonus: 0 };
      }
      var p = findById(PERKS, perkId);
      var f = findById(FLAWS, flawId);
      return {
        addCoins: p && p.addCoins ? p.addCoins : 0,
        addLives: (p && p.addLives ? p.addLives : 0) + (f && f.addLives ? f.addLives : 0),
        enemyHpMult: f && f.enemyHpMult ? f.enemyHpMult : 1,
        enemySpeedMult: f && f.enemySpeedMult ? f.enemySpeedMult : 1,
        xpBonus: f && f.xpBonus ? f.xpBonus : 0
      };
    }

    function resetSelection() {
      perkId = null;
      flawId = null;
      if (mods) mods.clear('perkFlaw');
      if (bus) bus.emit('perkFlaw:changed', { perkId: null, flawId: null });
    }

    if (bus) {
      bus.on('module:toggled', function (e) {
        if (e.payload.module === 'perkFlaw') applyMods();
      });
    }

    return {
      PERKS: PERKS,
      FLAWS: FLAWS,
      selectPerk: selectPerk,
      selectFlaw: selectFlaw,
      getSelection: function () { return { perkId: perkId, flawId: flawId }; },
      isReady: isReady,
      getModifiers: getModifiers,
      applyMods: applyMods,
      resetSelection: resetSelection
    };
  }

  var CSS = [
    '.pf-box{width:100%;margin:0 0 8px;padding:6px 8px;border-radius:12px;background:rgba(18,12,46,.65);border:2px solid #2a1a45;text-align:left}',
    '.pf-head{display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:900;color:#ffe9b0;margin-bottom:4px}',
    '.pf-row{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:4px}',
    '.pf-row:last-child{margin-bottom:0}',
    '.pf-chip{flex:1;min-width:0;padding:4px 2px;border-radius:8px;border:1.5px solid #2a1a45;background:#efe3ca;color:#2a1a45;font:inherit;font-size:10.5px;font-weight:800;cursor:pointer;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.pf-chip.perk.on{background:#dcfce7;box-shadow:0 0 0 2px #22c55e;color:#14532d}',
    '.pf-chip.flaw.on{background:#fee2e2;box-shadow:0 0 0 2px #ef4444;color:#7f1d1d}',
    '.pf-desc{font-size:10.5px;font-weight:700;color:#cbd5e1;margin-top:3px;min-height:14px;text-align:center}'
  ].join('\n');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function install(o) {
    var opts = o || {};
    var game = opts.game;
    if (!game || !game.perkFlaw || typeof document === 'undefined') return null;
    var bus = game.bus;
    var pf = game.perkFlaw;

    var st = el('style');
    st.textContent = CSS;
    document.head.appendChild(st);

    var box = el('div', 'pf-box');
    var head = el('div', 'pf-head');
    var title = el('span', '', '⚖ 장점 · 약점 필수 고르기');
    var stateTxt = el('span', '', '각 1개 선택');
    head.appendChild(title);
    head.appendChild(stateTxt);
    box.appendChild(head);

    var perkRow = el('div', 'pf-row');
    var flawRow = el('div', 'pf-row');
    var descEl = el('div', 'pf-desc', '장점 1개 + 약점 1개를 고르세요');
    box.appendChild(perkRow);
    box.appendChild(flawRow);
    box.appendChild(descEl);

    opts.startOverlay.insertBefore(box, opts.startBtn);

    function syncStartBtn() {
      var ready = pf.isReady();
      var on = !bus || bus.isEnabled('perkFlaw');
      box.style.display = on ? '' : 'none';
      // 새 판 창이 있으면 잠금은 그 창의 시작 단추가 맡는다
      if (!on || (opts.hasNewGame && opts.hasNewGame())) {
        opts.startBtn.style.opacity = '1';
        opts.startBtn.setAttribute('aria-disabled', 'false');
        return;
      }
      var sel = pf.getSelection();
      var p = findById(PERKS, sel.perkId);
      var f = findById(FLAWS, sel.flawId);
      if (p && f) {
        stateTxt.textContent = '✅ 준비 완료';
        stateTxt.style.color = '#86efac';
        descEl.textContent = p.desc + ' / ' + f.desc + ' (경험치 +15%)';
        opts.startBtn.style.opacity = '1';
        opts.startBtn.setAttribute('aria-disabled', 'false');
      } else {
        stateTxt.textContent = (p ? '장점✓ ' : '장점? ') + (f ? '약점✓' : '약점?');
        stateTxt.style.color = '#fca5a5';
        descEl.textContent = (p ? p.desc : '장점 1개') + ' · ' + (f ? f.desc : '약점 1개 고르세요');
        opts.startBtn.style.opacity = '0.68';
        opts.startBtn.setAttribute('aria-disabled', 'true');
      }
    }

    function renderRows() {
      var sel = pf.getSelection();
      perkRow.textContent = '';
      flawRow.textContent = '';

      PERKS.forEach(function (p) {
        var b = el('button', 'pf-chip perk' + (sel.perkId === p.id ? ' on' : ''), '+' + p.name);
        b.type = 'button';
        b.title = p.desc;
        b.addEventListener('click', function () {
          pf.selectPerk(sel.perkId === p.id ? null : p.id);
          renderRows();
        });
        perkRow.appendChild(b);
      });

      FLAWS.forEach(function (f) {
        var b = el('button', 'pf-chip flaw' + (sel.flawId === f.id ? ' on' : ''), '-' + f.name);
        b.type = 'button';
        b.title = f.desc;
        b.addEventListener('click', function () {
          pf.selectFlaw(sel.flawId === f.id ? null : f.id);
          renderRows();
        });
        flawRow.appendChild(b);
      });

      syncStartBtn();
    }

    bus.on('module:toggled', function (e) {
      if (e.payload.module === 'perkFlaw') syncStartBtn();
    });

    renderRows();
    return { renderRows: renderRows, syncStartBtn: syncStartBtn };
  }

  var api = {
    PERKS: PERKS,
    FLAWS: FLAWS,
    createPerkFlaw: createPerkFlaw,
    install: install
  };

  root.CoordPerkFlaw = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
