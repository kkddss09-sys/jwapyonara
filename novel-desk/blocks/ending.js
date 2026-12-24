// 입력: 작품의 결말 장면과 거꾸로 적은 사건. 출력: 편집 칸과 줄거리 부탁 글의 결말 부분.
(() => {
  'use strict';

  const fields = [['ending', '결말 장면'], ['backward', '결말에서 거꾸로 적는 사건']];
  const text = value => typeof value === 'string' ? value : '';

  function promptLines(work) {
    return fields.flatMap(([key, label]) =>
      text(work[key]).trim() ? [`[${label}]`, work[key]] : []
    );
  }

  function mount(root, api, work) {
    api.heading(root, '결말 먼저', 3);
    for (const [key, label] of fields) {
      const el = api.field(root, label, text(work[key]), value => {
        if (!api.canWrite()) return;
        work[key] = value;
        api.save();
      }, 'textarea');
      el.dataset.dice = key;
    }
  }

  const api = { mount, promptLines };
  if (typeof Desk !== 'undefined') Desk.ending = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
