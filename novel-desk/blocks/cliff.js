// 입력: 작품의 회차 번호와 절단 유형. 출력: 절단 선택, 반복 알림과 장면 부탁 문구.
(() => {
  'use strict';

  const types = new Map([
    ['위기', '위험이 닥쳐 주인공이 바로 움직여야 하는 순간에서 끊어 주세요.'],
    ['반전', '앞의 일을 다르게 보게 만드는 사실이 드러난 순간에서 끊어 주세요.'],
    ['결단', '주인공이 어려운 선택을 하고 바로 행동에 옮기기 직전에 끊어 주세요.'],
    ['보상 직전', '주인공이 바라던 보상을 손에 넣기 바로 전에 끊어 주세요.']
  ]);

  function repeats(chapters, chapter) {
    return types.has(chapter.cliff) && [1, 2].every(offset =>
      chapters.some(other => other?.no === chapter.no - offset && other.cliff === chapter.cliff)
    );
  }

  function promptLines(chapter) {
    const direction = types.get(chapter.cliff);
    return direction ? ['[이번 화를 끊을 곳]', chapter.cliff, direction] : [];
  }

  function mount(root, api, work, chapter) {
    const label = document.createElement('label');
    label.textContent = '이 화를 어디서 끊을까';
    const select = document.createElement('select');
    label.append(select);
    root.append(label);
    for (const type of ['', ...types.keys()]) {
      const option = document.createElement('option');
      option.value = type;
      option.textContent = type || '안 정함';
      select.append(option);
    }
    select.value = types.has(chapter.cliff) ? chapter.cliff : '';
    const warning = api.para(root, '');
    warning.className = 'hint bad';
    warning.setAttribute('aria-live', 'polite');

    function draw() {
      warning.textContent = repeats(work.chapters, chapter)
        ? `‘${chapter.cliff}’로 끝나는 화가 3화 이상 이어져요.`
        : '';
    }
    select.addEventListener('change', () => {
      if (!api.canWrite()) return;
      chapter.cliff = select.value;
      api.save();
      draw();
    });
    draw();
  }

  const api = { repeats, promptLines, mount };
  if (typeof Desk !== 'undefined') Desk.cliff = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
