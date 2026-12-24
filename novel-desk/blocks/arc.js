// 입력: 작품의 아크 목록과 회차 번호. 출력: 아크 편집 화면과 해당 회차의 장면 부탁 문구.
(() => {
  'use strict';

  const fields = [
    ['goal', '새 목표'], ['worse', '악화'], ['ready', '반격 준비'],
    ['payoff', '해소'], ['next', '다음 불씨']
  ];
  const text = value => typeof value === 'string' ? value : '';
  const positiveInt = value => Number.isSafeInteger(value) && value > 0;
  const arcs = work => Array.isArray(work.arcs) ? work.arcs : [];
  const isRecord = arc => arc && typeof arc === 'object' && !Array.isArray(arc);

  function promptLines(work, no) {
    return arcs(work).filter(arc =>
      isRecord(arc) && positiveInt(arc.from) && positiveInt(arc.to) && arc.from <= no && arc.to >= no
    ).flatMap(arc => [
      `[아크 · ${arc.from}~${arc.to}화]`,
      ...fields.filter(([key]) => text(arc[key]).trim()).map(([key, label]) => `${label}: ${arc[key]}`)
    ]);
  }

  function mount(root, api, work) {
    api.heading(root, '아크', 3);
    api.para(root, '여러 화에 걸쳐 이어지는 이야기를 시작 화와 끝 화로 묶어 적으세요. 두 칸을 모두 적어야 장면 부탁 글에 붙어요.');
    const list = document.createElement('div');
    root.append(list);
    api.button(root, '아크 추가', () => {
      if (!api.canWrite()) return;
      if (!Array.isArray(work.arcs)) work.arcs = [];
      work.arcs.push({ from: 0, to: 0, goal: '', worse: '', ready: '', payoff: '', next: '' });
      api.save();
      draw();
    }, 'secondary');

    function draw() {
      list.replaceChildren();
      for (const arc of arcs(work).filter(isRecord)) {
        const card = document.createElement('div');
        card.className = 'card grid';
        list.append(card);
        const change = (key, value) => {
          if (!api.canWrite()) return;
          arc[key] = value;
          api.save();
        };
        for (const [key, label] of [['from', '시작 화'], ['to', '끝 화']]) {
          const el = api.field(card, label, positiveInt(arc[key]) ? String(arc[key]) : '', value => {
            const no = Number(value);
            if (positiveInt(no) || value === '') change(key, no);
          });
          el.type = 'number';
          el.min = '1';
        }
        for (const [key, label] of fields) {
          api.field(card, label, text(arc[key]), value => change(key, value), 'textarea').dataset.dice = 'arc' + key[0].toUpperCase() + key.slice(1);
        }
        api.button(card, '아크 삭제', () => {
          if (!api.canWrite() || !confirm('이 아크를 삭제할까요?')) return;
          work.arcs.splice(work.arcs.indexOf(arc), 1);
          api.save();
          draw();
        }, 'danger');
      }
    }

    draw();
  }

  const api = { mount, promptLines };
  if (typeof Desk !== 'undefined') Desk.arc = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
