// 입력: Desk.api, Desk.genres, 브라우저 저장소와 장르.json. 출력: 사용자 장르 편집·저장·불러오기 화면.
(() => {
  'use strict';
  const KEY = 'novel-desk-genres-v1';
  const POOLS = {idea:'착상', world:'세계', rules:'규칙', ban:'금지', name:'이름', role:'역할', nature:'성격', place:'장소'};
  const own = (x, k) => Object.prototype.hasOwnProperty.call(x, k);
  const plain = x => x !== null && typeof x === 'object' && !Array.isArray(x);
  const lineLimit = (value, max = 100) => Array.isArray(value) && value.length <= max && value.every(x => typeof x === 'string' && x.length <= 200);
  let saved = new Map(), broken = false, loaded = false;
  const id = () => 'my-' + (globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2));
  function clean(raw) {
    const input = plain(raw) ? {desc: '', prompt: '', pools: {}, questions: [], checklist: [], ...raw} : raw;
    if (!plain(input) || typeof input.name !== 'string' || !input.name.trim() || input.name.length > 200 || typeof input.desc !== 'string' || input.desc.length > 200 || typeof input.prompt !== 'string' || input.prompt.length > 2000 || !plain(input.pools) || !Array.isArray(input.questions) || !Array.isArray(input.checklist)) throw Error('장르.json 형식이나 글자 수가 맞지 않아요.');
    const pools = {};
    for (const key of Object.keys(POOLS)) {
      const lines = own(input.pools, key) ? input.pools[key] : [];
      if (!lineLimit(lines)) throw Error('주사위는 목록당 100줄, 줄당 200자까지예요.');
      if (lines.length) pools[key] = lines.slice();
    }
    if (input.questions.length > 100 || !input.questions.every(q => plain(q) && typeof q.label === 'string' && q.label.length <= 200) || !lineLimit(input.checklist)) throw Error('질문·점검표는 100줄, 줄당 200자까지예요.');
    const result = {id: typeof input.id === 'string' && input.id.startsWith('my-') && input.id.length <= 200 ? input.id : id(), name: input.name.trim(), desc: input.desc, pools, questions: input.questions.map((q, i) => ({key: `myQuestion${i}`, label: q.label})), checklist: input.checklist.slice(), prompt: input.prompt};
    return result;
  }
  function read() {
    const raw = localStorage.getItem(KEY);
    if (raw === null) return new Map();
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) throw Error('저장된 장르 목록 형식이 잘못됐어요.');
    const result = new Map();
    for (const item of data) {
      if (!plain(item) || typeof item.id !== 'string' || !item.id.startsWith('my-')) throw Error('저장된 장르 ID가 잘못됐어요.');
      const genre = clean(item);
      if (result.has(genre.id)) throw Error('장르 ID가 겹쳐요.');
      result.set(genre.id, genre);
    }
    return result;
  }
  function sync(map) {
    for (const key of saved.keys()) if (!map.has(key)) Desk.genres.remove(key);
    for (const genre of map.values()) Desk.genres.add(genre);
    saved = map;
    Desk.genres.refresh?.();
  }
  function load(api) {
    try { sync(read()); broken = false; loaded = true; return true; }
    catch (e) { broken = true; loaded = true; api.status('저장된 내 장르 목록을 읽지 못했어요. 원문을 덮어쓰지 않았습니다.', true); return false; }
  }
  function write(api, change) {
    if (!api.canWrite()) { api.status('이 탭에서는 저장할 수 없어요.', true); return false; }
    let latest;
    try { latest = read(); } catch (e) { broken = true; api.status('저장된 내 장르 목록이 깨져 있어 덮어쓰지 않았어요.', true); return false; }
    for (const [key, old] of saved) {
      if (latest.has(key) && JSON.stringify(latest.get(key)) !== JSON.stringify(old)) {
        api.status('다른 탭에서 같은 장르가 바뀌었어요. 새로고침한 뒤 다시 고쳐 주세요.', true);
        return false;
      }
    }
    const removed = [...saved.keys()].filter(key => !latest.has(key));
    change(latest);
    if (removed.some(key => latest.has(key))) { api.status('다른 탭에서 지운 장르예요. 새로고침한 뒤 다시 만들어 주세요.', true); return false; }
    try { localStorage.setItem(KEY, JSON.stringify([...latest.values()])); }
    catch (e) { api.status('내 장르 저장에 실패했어요. 화면의 글을 복사해 두세요.', true); return false; }
    broken = false; sync(latest); return true;
  }
  const lines = value => value.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  function mount(root, api) {
    if (!loaded) load(api);
    const box = document.createElement('details'); box.className = 'card';
    const summary = document.createElement('summary'); summary.textContent = '내 장르 만들기'; box.append(summary);
    root.append(box);
    let editing = '';
    const fields = {}, poolFields = {};
    fields.name = api.field(box, '장르 이름 (필수)', '', () => {}); fields.name.dataset.dice = 'mygenreName'; fields.name.dataset.diceSingle = 'true';
    fields.desc = api.field(box, '한 줄 설명', '', () => {}); fields.desc.dataset.dice = 'mygenreDesc'; fields.desc.dataset.diceSingle = 'true';
    fields.prompt = api.field(box, 'AI에게 덧붙일 지시', '', () => {}, 'textarea'); fields.prompt.dataset.dice = 'mygenrePrompt';
    const more = document.createElement('details');
    const moreTitle = document.createElement('summary'); moreTitle.textContent = '더 자세히 정하기'; more.append(moreTitle); box.append(more);
    for (const [key, label] of Object.entries(POOLS)) { poolFields[key] = api.field(more, `${label} 주사위 (한 줄에 하나, 비우면 기본 주사위)`, '', () => {}, 'textarea'); poolFields[key].dataset.dice = key; }
    fields.questions = api.field(more, '장르 질문 (한 줄에 하나)', '', () => {}, 'textarea'); fields.questions.dataset.dice = 'mygenreList';
    fields.checklist = api.field(more, '1화 점검표 (한 줄에 하나)', '', () => {}, 'textarea'); fields.checklist.dataset.dice = 'mygenreList';
    function fill(g) {
      editing = g?.id?.startsWith('my-') && saved.has(g.id) ? g.id : '';
      fields.name.value = g?.name || ''; fields.desc.value = g?.desc || '';
      for (const key of Object.keys(POOLS)) poolFields[key].value = (g?.pools?.[key] || []).join('\n');
      fields.questions.value = (g?.questions || []).map(q => q.label).join('\n');
      fields.checklist.value = (g?.checklist || []).join('\n'); fields.prompt.value = g?.prompt || '';
      more.open = !!g && (Object.values(g.pools || {}).some(pool => Array.isArray(pool) && pool.length) || (g.questions || []).length > 0 || (g.checklist || []).length > 0);
    }
    function draft() {
      const pools = {};
      for (const key of Object.keys(POOLS)) pools[key] = lines(poolFields[key].value);
      return clean({id: editing || id(), name: fields.name.value, desc: fields.desc.value, pools, questions: lines(fields.questions.value).map(label => ({label})), checklist: lines(fields.checklist.value), prompt: fields.prompt.value});
    }
    const actions = document.createElement('div'); actions.className = 'row'; box.append(actions);
    api.button(actions, '저장', () => { try { const genre = draft(); if (write(api, map => map.set(genre.id, genre))) { editing = genre.id; choices(); api.status('내 장르를 저장했어요.'); } } catch (e) { api.status(e.message, true); } });
    api.button(actions, '새로 쓰기', () => fill(null), 'secondary');
    api.button(actions, '지금 고른 장르를 본떠 시작', () => { const genre = Desk.genres.get(api.work().genre); if (!genre) { api.status('먼저 장르를 골라 주세요.', true); return; } fill(genre); editing = ''; api.status('고른 장르를 복사했어요. 저장하면 새 내 장르가 됩니다.'); }, 'secondary');
    api.button(actions, '내보내기', () => { try { api.download('장르.json', JSON.stringify(draft(), null, 2)); } catch (e) { api.status(e.message, true); } }, 'secondary');
    const file = document.createElement('input'); file.type = 'file'; file.accept = '.json,application/json'; file.className = 'hidden'; box.append(file);
    api.button(actions, '불러오기', () => file.click(), 'secondary');
    file.addEventListener('change', async () => {
      const chosen = file.files?.[0]; file.value = ''; if (!chosen) return;
      if (chosen.size > 1048576) { api.status('장르.json은 1MB 이하만 불러올 수 있어요.', true); return; }
      try {
        const genre = clean(JSON.parse(await chosen.text()));
        const latest = read();
        if (latest.has(genre.id) && !confirm('같은 ID의 내 장르를 바꿀까요?')) return;
        if (!latest.has(genre.id)) genre.id = id();
        if (write(api, map => map.set(genre.id, genre))) { fill(genre); choices(); api.status('내 장르를 불러왔어요.'); }
      } catch (e) { api.status('장르.json을 불러오지 못했어요. ' + e.message, true); }
    });
    api.button(actions, '삭제', () => { if (!editing || !saved.has(editing)) { api.status('내가 만든 장르를 먼저 불러오세요.', true); return; } if (!confirm('이 내 장르를 삭제할까요?')) return; if (write(api, map => map.delete(editing))) { fill(null); choices(); api.status('내 장르를 삭제했어요.'); } }, 'danger');
    const chooser = document.createElement('select'); const label = document.createElement('label'); label.textContent = '고칠 내 장르'; label.append(chooser); box.append(label);
    function choices() { chooser.replaceChildren(); const first = document.createElement('option'); first.value = ''; first.textContent = '새 장르'; chooser.append(first); for (const g of saved.values()) { const o = document.createElement('option'); o.value = g.id; o.textContent = g.name; chooser.append(o); } chooser.value = editing; }
    chooser.addEventListener('change', () => fill(saved.get(chooser.value)));
    choices();
  }
  if (typeof Desk !== 'undefined') {
    Desk.mygenre = {mount, clean, read, load, write};
    if (Desk.genres && Desk.api && typeof localStorage !== 'undefined') load(Desk.api);
  }
  if (typeof module !== 'undefined') module.exports = {clean, read};
})();
