// 입력: 복선의 크기, 심고 거둘 화, 가장 최근 회차. 출력: 크기 선택, 제안 회차와 알림.
(() => {
  'use strict';

  const offsets = new Map([['작은', 10], ['중간', 30], ['메인', 0]]);

  function suggestedPayNo(item) {
    if (item.payNo !== 0 || item.plantNo <= 0) return item.payNo;
    const offset = offsets.get(item.size);
    if (!offset || !Number.isSafeInteger(item.plantNo + offset)) return 0;
    return item.plantNo + offset;
  }

  function reminders(items, latest) {
    return {
      soon: items.filter(item => !item.done && item.payNo > 0 && item.payNo >= latest && item.payNo - latest <= 3),
      old: items.filter(item => !item.done && item.plantNo > 0 && latest - item.plantNo > 20)
    };
  }

  function mount(root, api, item, payInput, drawWarnings) {
    const label = document.createElement('label');
    label.textContent = '복선 크기';
    const select = document.createElement('select');
    label.append(select);
    root.append(label);
    for (const size of ['', ...offsets.keys()]) {
      const option = document.createElement('option');
      option.value = size;
      option.textContent = size || '안 정함';
      select.append(option);
    }
    select.value = offsets.has(item.size) ? item.size : '';
    const hint = api.para(root, '');
    hint.className = 'hint';
    function draw() {
      hint.textContent = select.value === '메인' ? '결말에서 거둘 화를 직접 적어 주세요.' : '';
    }
    select.addEventListener('change', () => {
      if (!api.canWrite()) return;
      item.size = select.value;
      const proposed = suggestedPayNo(item);
      if (proposed !== item.payNo) {
        item.payNo = proposed;
        payInput.value = String(proposed);
      }
      api.save();
      draw();
      drawWarnings();
    });
    draw();
  }

  function showWarnings(root, api, items, latest) {
    const { soon, old } = reminders(items, latest);
    const names = entries => entries.map(item => item.text || '(내용 없음)').join(', ');
    if (soon.length) api.para(root, `곧 거둘 복선: ${names(soon)}`);
    if (old.length) api.para(root, `다시 한 번 언급해 주세요: ${names(old)}`);
  }

  const api = { suggestedPayNo, reminders, mount, showWarnings };
  if (typeof Desk !== 'undefined') Desk.foreshadow = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
