/*
 * [레고 조각] js/growth-ui.js — 성장 화면 (레벨 포인트 배분 · 초기화)
 * 입력: install({ game, rootEl, onClose }) · growth:changed · rpg:progress
 * 출력: globalThis.CoordGrowthUi ({ install }) · open(), close(), refresh()
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('growth', false) 시 성장 단추·화면 없이 게임은 그대로 돈다
 */
(function (root) {
  'use strict';

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function install(o) {
    var opts = o || {};
    var game = opts.game || {};
    var bus = game.bus;
    var rootEl = opts.rootEl || (typeof document !== 'undefined' ? document.getElementById('game-root') : null);
    if (!rootEl || !game.growth || typeof document === 'undefined') return null;

    var modal = el('div', 'overlay');
    modal.id = 'growth-ui-modal';
    modal.style.display = 'none';
    modal.style.zIndex = '26';

    var box = el('div', 'module-box');
    box.style.maxHeight = 'calc(var(--gh, 100dvh) * .84)';
    box.style.overflowY = 'auto';

    var head = el('div');
    head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px';
    var h2 = el('h2', '', '💪 성장');
    h2.style.cssText = 'margin:0;font-size:18px;color:#ffd23e';
    var closeTop = el('button', 'icon-btn', '✕');
    closeTop.type = 'button';
    closeTop.style.cssText = 'width:34px;height:34px;font-size:14px';
    head.appendChild(h2);
    head.appendChild(closeTop);
    box.appendChild(head);

    var summaryEl = el('div');
    summaryEl.id = 'growth-summary';
    summaryEl.style.cssText = 'background:#0f172a;border:1px solid #334155;border-radius:10px;padding:8px 10px;margin-bottom:10px;font-size:12.5px;font-weight:700;color:#ffe9b0;line-height:1.4';
    box.appendChild(summaryEl);

    var noteEl = el('div', '', '레벨이 오를 때마다 성장 포인트 1P를 얻어요. 능력치는 다음 새 판부터 모두 적용되고, 이어하기에서는 공격력만 유지돼요.');
    noteEl.style.cssText = 'font-size:11.5px;color:#3a2a5c;line-height:1.4;margin-bottom:10px';
    box.appendChild(noteEl);

    var listEl = el('div');
    listEl.id = 'growth-list';
    listEl.style.cssText = 'display:flex;flex-direction:column;gap:8px;margin-bottom:12px';
    box.appendChild(listEl);

    var footer = el('div');
    footer.style.cssText = 'display:flex;gap:8px';
    var resetBtn = el('button', 'icon-btn', '↺ 포인트 초기화');
    resetBtn.id = 'btn-growth-reset';
    resetBtn.type = 'button';
    resetBtn.style.cssText = 'flex:1;height:42px;font-size:13px;font-weight:800;border-radius:10px;background:#334155;color:#f8fafc';
    var closeBtn = el('button', 'primary-btn', '닫기');
    closeBtn.id = 'btn-growth-close';
    closeBtn.type = 'button';
    closeBtn.style.cssText = 'flex:1;padding:10px 14px';
    footer.appendChild(resetBtn);
    footer.appendChild(closeBtn);
    box.appendChild(footer);

    modal.appendChild(box);
    rootEl.appendChild(modal);

    var STATS = [
      {
        key: 'atk',
        label: '⚔️ 공격력',
        unitText: function (st) { return '1P당 +' + Math.round(st.perPoint.atk * 100) + '%'; },
        bonusText: function (st) { return '+' + Math.round(st.modifiers.dmgBonus * 100) + '%'; }
      },
      {
        key: 'coin',
        label: '🪙 시작 코인',
        unitText: function (st) { return '1P당 +' + st.perPoint.coin + '🪙'; },
        bonusText: function (st) { return '+' + st.modifiers.addCoins + '🪙'; }
      },
      {
        key: 'hp',
        label: '❤️ 성 체력',
        unitText: function (st) { return '1P당 +' + st.perPoint.hp; },
        bonusText: function (st) { return '+' + st.modifiers.addLives; }
      }
    ];

    function refresh() {
      var st = game.growth.getState();
      summaryEl.textContent = 'Lv.' + st.level + ' (최고 Lv.' + st.maxLevel + ') · 남은 포인트: ' + st.remainingPoints + 'P · 사용: ' + st.spentPoints + '/' + st.totalPoints + 'P';
      resetBtn.disabled = st.spentPoints <= 0;
      resetBtn.style.opacity = st.spentPoints > 0 ? '1' : '0.5';

      listEl.textContent = '';
      STATS.forEach(function (item) {
        var cur = st[item.key];
        var max = st.max[item.key];
        var row = el('div');
        row.className = 'growth-row';
        row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;background:#0f172a;border:1px solid #334155;border-radius:10px;padding:8px 10px';

        var info = el('div');
        info.style.cssText = 'flex:1;min-width:0;text-align:left';
        var top = el('div', '', item.label + '  ' + cur + ' / ' + max + '  (' + item.bonusText(st) + ')');
        top.style.cssText = 'font-size:13px;font-weight:800;color:#f8fafc';
        var sub = el('div', '', item.unitText(st));
        sub.style.cssText = 'font-size:11px;color:#94a3b8;margin-top:2px';
        info.appendChild(top);
        info.appendChild(sub);

        var btn = el('button', 'primary-btn', cur >= max ? '최대' : '+1');
        btn.id = 'btn-growth-up-' + item.key;
        btn.type = 'button';
        btn.style.cssText = 'width:auto;min-width:58px;padding:8px 12px;font-size:13px;flex:none';
        var canUp = st.enabled && st.remainingPoints > 0 && cur < max;
        btn.disabled = !canUp;
        btn.style.opacity = canUp ? '1' : '0.45';
        btn.addEventListener('click', function () {
          if (game.growth.upgrade(item.key)) refresh();
        });

        row.appendChild(info);
        row.appendChild(btn);
        listEl.appendChild(row);
      });
    }

    function open() {
      refresh();
      modal.style.display = 'flex';
    }

    function close() {
      modal.style.display = 'none';
      if (typeof opts.onClose === 'function') opts.onClose();
    }

    closeTop.addEventListener('click', close);
    closeBtn.addEventListener('click', close);
    resetBtn.addEventListener('click', function () {
      if (game.growth.reset()) refresh();
    });

    if (bus) {
      bus.on('growth:changed', function () {
        if (modal.style.display === 'flex') refresh();
      });
      bus.on('rpg:progress', function () {
        if (modal.style.display === 'flex') refresh();
      });
      bus.on('module:toggled', function (e) {
        if (e.payload && e.payload.module === 'growth') {
          if (!e.payload.enabled) modal.style.display = 'none';
          else if (modal.style.display === 'flex') refresh();
        }
      });
    }

    return {
      modal: modal,
      open: open,
      close: close,
      refresh: refresh
    };
  }

  var api = { install: install };
  root.CoordGrowthUi = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
