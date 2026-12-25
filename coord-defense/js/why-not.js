/*
 * [레고 조각] js/why-not.js — 안 되는 단추(코인 부족·합칠 것 없음·잠긴 난이도) 누를 때 이유 표시
 * 입력: show(메시지, { rootEl, durationMs }) 또는 getReason(상태)
 * 출력: 화면 위 겹침 토스트 안내 (시작 화면·게임 중 모두 보임)
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('whyNot', false) 시 토스트를 띄우지 않는다
 */
(function (root) {
  'use strict';

  var timer = 0;
  var toastEl = null;

  function getReason(kind, info) {
    var d = info || {};
    if (kind === 'summon') {
      if (d.coins < d.cost) return '코인이 부족해요 (' + d.cost + '🪙 필요)';
      if (d.boardFull) return d.canMerge ? '빈 자리가 없어요! 3합성을 하세요' : '최고 등급으로 꽉 찼어요!';
    }
    if (kind === 'merge') {
      return '같은 등급 유닛 3개가 필요해요';
    }
    if (kind === 'diff') {
      return (d.req === 'normal' ? '보통' : '어려움') + ' 난이도를 클리어하면 열려요!';
    }
    if (kind === 'perkFlaw') {
      return '장점 1개와 약점 1개를 모두 골라야 시작할 수 있어요!';
    }
    if (kind === 'puzzleMobNeedSword') {
      return '칼을 1개 이상 함께 이어야 몹을 잡을 수 있어요!';
    }
    if (kind === 'puzzleMobMix') {
      return '판 몹은 칼과만 이을 수 있어요 (보석 불가)';
    }
    return '';
  }

  function show(msg, options) {
    if (!msg) return false;
    if (typeof document === 'undefined') return true;
    var opts = options || {};
    var rootEl = opts.rootEl || document.getElementById('game-root');
    if (!rootEl) return false;

    if (!toastEl || !rootEl.contains(toastEl)) {
      toastEl = document.createElement('div');
      toastEl.id = 'why-not-toast';
      toastEl.style.cssText = 'position:absolute;left:16px;right:16px;bottom:68px;z-index:35;background:rgba(15,23,42,0.94);color:#fde047;border:2px solid #f59e0b;border-radius:12px;padding:8px 12px;font-size:12.5px;font-weight:800;text-align:center;pointer-events:none;box-shadow:0 4px 12px rgba(0,0,0,0.45);display:none';
      rootEl.appendChild(toastEl);
    }

    toastEl.textContent = msg;
    toastEl.style.display = 'block';
    if (timer) root.clearTimeout(timer);
    timer = root.setTimeout(function () {
      if (toastEl) toastEl.style.display = 'none';
    }, opts.durationMs || 1800);
    return true;
  }

  var api = {
    getReason: getReason,
    show: show
  };
  root.CoordWhyNot = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
