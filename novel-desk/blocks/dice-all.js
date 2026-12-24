// 입력: #content 안의 data-dice 입력칸. 출력: 빠진 칸에만 주사위와 되돌리기 단추.
(() => {'use strict';
  if (typeof document === 'undefined' || typeof Desk === 'undefined') return;
  const root = document.getElementById('content');
  if (!root || !Desk.dice?.attach || typeof root.querySelectorAll !== 'function' || typeof MutationObserver === 'undefined') return;
  function scan() {
    for (const el of root.querySelectorAll('[data-dice]')) {
      if (!el.matches('input:not([type="number"]):not([type="file"]), textarea') || el.readOnly || el.disabled) continue;
      const box = el.parentElement;
      if (!box || box.querySelector(':scope > button.dice')) continue;
      Desk.dice.attach(el, el.dataset.dice, {single:el.dataset.diceSingle === 'true'});
    }
  }
  scan();
  const observer = new MutationObserver(scan);
  observer.observe(root, {childList:true, subtree:true});
  if (typeof module !== 'undefined') module.exports = {scan};
})();
