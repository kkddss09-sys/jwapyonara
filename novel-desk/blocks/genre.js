// 입력: 장르 조각과 작품. 출력: 장르 선택, 질문, 점검표와 부탁 글에 붙일 지시.
(() => {
  'use strict';

  const genres = new Map();
  const refreshers = new Set();
  const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const text = value => typeof value === 'string' ? value : '';

  function add(genre) {
    genres.set(genre.id, genre);
  }

  function remove(id) {
    if (typeof id === 'string' && id.startsWith('my-')) genres.delete(id);
  }

  function get(id) {
    return genres.get(id);
  }

  function list() {
    return [...genres.values()];
  }

  function promptLines(work) {
    const genre = get(work.genre);
    if (!genre) return [];
    const answers = record(work.genreAnswers) ? work.genreAnswers : {};
    return [
      '[장르]', genre.name, genre.prompt,
      ...genre.questions.flatMap(({ key, label }) => {
        const answer = text(answers[key]).trim();
        return answer ? [`${label} ${answer}`] : [];
      })
    ];
  }
  function proseReminder(work) {
    return get(work.genre)?.group === '산문' ? ['이 글은 소설이 아닌 산문입니다. 주인공은 글쓴이 자신이고 장면은 글의 문단입니다. 위에 갈등, 사건, 장면표, 다음 행동 직전에서 끝내라는 말이 있어도 그대로 따르지 말고, 글쓴이가 적은 일만으로 문단 흐름을 잡아 자연스럽게 마무리해 주세요. 없는 일은 만들지 말고 빈 곳은 물어봐 주세요.'] : [];
  }

  function mount(root, api, work) {
    const label = document.createElement('label');
    label.textContent = '장르';
    const select = document.createElement('select');
    const details = document.createElement('div');
    const warning = document.createElement('p');

    label.append(select);
    root.append(label, warning, details);
    function refresh() {
      select.replaceChildren();
      const none = document.createElement('option'); none.value = ''; none.textContent = '장르 없음'; select.append(none);
      for (const groupName of ['소설', '산문', '내 장르']) {
        const group = document.createElement('optgroup'); group.label = groupName;
        for (const { id, name, group: kind } of list()) {
          if ((id.startsWith('my-') ? '내 장르' : kind || '소설') !== groupName) continue;
          const option = document.createElement('option'); option.value = id; option.textContent = name; group.append(option);
        }
        select.append(group);
      }
      select.value = get(work.genre)?.id ?? '';
      warning.textContent = typeof work.genre === 'string' && work.genre.startsWith('my-') && !get(work.genre) ? '이 작품의 장르 조각이 이 브라우저에 없어요. 장르.json을 불러오세요' : '';
      draw();
    }
    refreshers.clear();
    refreshers.add(refresh);
    refresh();
    select.addEventListener('change', () => {
      if (!api.canWrite()) { select.value = get(work.genre)?.id ?? ''; return; }
      work.genre = select.value;
      if (record(work.checks)) delete work.checks[1];
      api.save();
      draw();
    });

    function draw() {
      details.replaceChildren();
      const genre = get(work.genre);
      if (!genre) return;
      const answers = record(work.genreAnswers) ? work.genreAnswers : {};
      api.para(details, genre.desc);
      for (const { key, label } of genre.questions) {
        const answerEl = api.field(details, label, text(answers[key]), value => {
          if (!api.canWrite()) return;
          answers[key] = value;
          work.genreAnswers = answers;
          api.save();
        }, 'textarea');
        answerEl.dataset.dice = key;
      }

      api.heading(details, genre.group === '산문' ? '첫 글 점검표' : '1화 점검표', 3);
      api.para(details, '장르를 바꾸면 체크 표시를 새로 시작해요.');
      const picks = document.createElement('div');
      picks.className = 'picks';
      details.append(picks);
      const checks = record(work.checks) ? work.checks : {};
      const old = Array.isArray(checks[1]) ? checks[1] : [];
      const values = genre.checklist.map((_, index) => old[index] === true);
      genre.checklist.forEach((item, index) => {
        const row = document.createElement('label');
        const check = document.createElement('input');
        check.type = 'checkbox';
        check.checked = values[index];
        check.addEventListener('change', () => {
          if (!api.canWrite()) return;
          values[index] = check.checked;
          checks[1] = values;
          work.checks = checks;
          api.save();
        });
        row.append(check, document.createTextNode(' ' + item));
        picks.append(row);
      });
    }

    Desk.mygenre?.mount(root, api);
  }

  const api = { add, remove, get, list, promptLines, proseReminder, mount, refresh: () => { for (const fn of refreshers) fn(); } };
  if (typeof Desk !== 'undefined') Desk.genres = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
