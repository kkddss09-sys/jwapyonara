/*
 * [레고 조각] js/rpg-ui.js — RPG 화면: 직업 고르기 · 스킬 3택1 창 · 캐릭터 설명 카드 · 경험치 결과
 * 입력: install({ game(game-kit), art(없어도 됨), rootEl, canvasEl, startOverlay, startBtn, endOverlay, restartBtn, toStart() })
 *       이벤트 skill:offered/picked/closed · defense:unitTapped · rpg:progress · module:toggled
 * 출력: getJob() → 고른 직업 id. 화면 요소만 만들고 규칙 값은 바꾸지 않는다(스킬 선택은 game.skills.pick 호출)
 * 켜고 끄기: 파일을 빼면 직업·스킬 창 없이 첫 직업으로 돈다(ui-shell이 스킬 조각도 함께 끈다)
 */
(function (root) {
  'use strict';

  var CSS = [
    '.rpg-level{width:100%;display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:12px;font-weight:800;color:#ffe9b0;text-align:left}',
    '.rpg-level b{flex:none;background:#ffd23e;color:#2a1a45;border:2px solid #2a1a45;border-radius:10px;padding:2px 8px;font-size:13px}',
    '.rpg-bar{flex:1;height:10px;border-radius:6px;background:#120c2e;border:2px solid #2a1a45;overflow:hidden;min-width:40px}',
    '.rpg-bar i{display:block;height:100%;width:0;background:linear-gradient(#b8ffb0,#3fbf5a);transition:width .8s ease-out}',
    '.rpg-level span{flex:none;max-width:62%;white-space:nowrap}',
    '.rpg-jobs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100%;margin:0 0 6px}',
    '.rpg-job{flex:1;min-width:0;border:2.5px solid #2a1a45;border-radius:14px;background:#efe3ca;color:#2a1a45;padding:4px 2px 6px;font:inherit;font-size:12.5px;font-weight:900;cursor:pointer;position:relative;line-height:1.2}',
    '.rpg-job canvas{display:block;width:62px;height:62px;margin:0 auto 1px}',
    '.rpg-job em{display:inline-block;font-style:normal;font-size:10px;color:#fff;border-radius:7px;padding:1px 6px;margin-top:2px}',
    '.rpg-job.on{background:#fffdf2;box-shadow:0 0 0 3px #ffd23e;transform:translateY(-2px)}',
    '.rpg-job.lock{background:#a79fc4;color:#4a3d6e}.rpg-job.lock canvas{filter:brightness(.25) opacity(.55)}',
    '.rpg-desc{width:100%;min-height:36px;margin:0 0 8px;font-size:12.5px;font-weight:700;line-height:1.4;color:#fff;word-break:keep-all;display:flex;align-items:center;justify-content:center}',
    '#rpg-skill{z-index:16}',
    '.rpg-skills{width:100%;display:flex;flex-direction:column;gap:10px}',
    '.rpg-skill{display:flex;align-items:center;gap:12px;text-align:left;width:100%;border:2.5px solid #2a1a45;border-radius:16px;background:#fff8e6;box-shadow:inset 0 -5px 0 #ecd6ad;color:#2a1a45;font:inherit;padding:11px 12px 15px;cursor:pointer}',
    '.rpg-skill:active{transform:translateY(2px)}',
    '.rpg-skill i{flex:none;width:44px;height:44px;border-radius:12px;background:#5a4bc0;border:2px solid #2a1a45;font-style:normal;font-size:24px;line-height:40px;text-align:center}',
    '.rpg-skill b{display:block;font-size:16px;font-weight:900}.rpg-skill span{font-size:13px;font-weight:600;color:#5a4a78}',
    '.rpg-skill u{text-decoration:none;font-size:11px;font-weight:800;color:#b04a08;margin-left:6px}',
    '.rpg-sub{margin:0 0 14px;font-size:13px;color:#d9d0ff;font-weight:700}',
    '.rpg-card{position:absolute;z-index:12;left:16px;right:16px;display:flex;align-items:center;gap:9px;background:#fff8e6;color:#2a1a45;border:2.5px solid #2a1a45;border-radius:14px;padding:6px 10px;font-size:12.5px;font-weight:700;line-height:1.35;pointer-events:none;box-shadow:0 3px 0 rgba(18,12,46,.5);word-break:keep-all}',
    '.rpg-card canvas{flex:none;width:44px;height:44px}',
    '.rpg-card b{font-size:14px;font-weight:900}.rpg-card em{font-style:normal;font-size:10.5px;color:#fff;border-radius:7px;padding:1px 6px;margin:0 5px 0 0}',
    '.rpg-card small{color:#7a6a98;font-size:11px;margin-left:5px}',
    '.rpg-new{width:100%;margin:0 0 6px;padding:5px 8px;border-radius:12px;background:#ffe14d;color:#2a1a45;border:2.5px solid #2a1a45;font-size:12px;font-weight:900;line-height:1.35;word-break:keep-all}',
    '.rpg-job-btn{margin-top:6px;background:#fff8e6!important;box-shadow:inset 0 -5px 0 #ecd6ad!important;font-size:14px!important;padding:7px 18px 11px!important}',
    '@media (prefers-reduced-motion:reduce){.rpg-bar i{transition:none}}'
  ].join('\n');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function install(o) {
    var game = o.game, bus = game.bus;
    var jobId = game.save ? game.save.getJob() : '';
    var cardTimer = 0;

    var st = el('style');
    st.textContent = CSS;
    document.head.appendChild(st);

    // 그림 조각에서 얼굴을 빌려 온다. 없으면 칸을 숨긴다
    function picture(kind, id, size) {
      var c = el('canvas'), d = 2;
      c.width = c.height = size * d;
      var g = c.getContext('2d'), k = (size * d) / 130;
      g.scale(k, k);
      g.translate(14, kind === 'hero' ? 24 : 17);
      var ok = false;
      try { ok = Boolean(o.art && o.art.draw && o.art.draw[kind](g, id)); } catch (_) {}
      if (!ok) c.style.display = 'none';
      return c;
    }

    // ---------- 처음 화면: 레벨 + 직업 ----------
    var levelRow = el('div', 'rpg-level'), jobsRow = el('div', 'rpg-jobs'), desc = el('div', 'rpg-desc');
    [levelRow, jobsRow, desc].forEach(function (e) { o.startOverlay.insertBefore(e, o.startBtn); });

    // 전부 해금이 켜져 있으면 '해금' 안내를 하지 않는다
    function allOpen() { return Boolean(root.CoordUnlockAll && root.CoordUnlockAll.isEnabled(bus)); }

    function fillLevel(row, p) {
      row.textContent = '';
      row.appendChild(el('b', '', 'Lv ' + p.level));
      var bar = el('div', 'rpg-bar'), fill = el('i');
      bar.appendChild(fill);
      row.appendChild(bar);
      row.appendChild(el('span', '', p.next && !allOpen() ? 'Lv' + p.next.level + ' 해금: ' + p.next.name : '모두 열었어요!'));
      var w = p.max ? 100 : Math.round((p.into / p.need) * 100);
      root.setTimeout(function () { fill.style.width = w + '%'; }, 60);
    }

    function refreshStart() {
      var on = Boolean(game.save) && bus.isEnabled('rpg');
      levelRow.style.display = on ? '' : 'none';
      if (on) fillLevel(levelRow, game.save.getProgress());
      var jobs = game.jobs();
      jobsRow.style.display = desc.style.display = jobs.length ? '' : 'none';
      jobsRow.textContent = '';
      var open = jobs.filter(function (j) { return j.open; });
      if (!open.some(function (j) { return j.id === jobId; })) jobId = open.length ? open[0].id : null;
      jobs.forEach(function (j) {
        var b = el('button', 'rpg-job' + (j.id === jobId ? ' on' : '') + (j.open ? '' : ' lock'));
        b.type = 'button';
        b.appendChild(picture('job', j.id, 62));
        b.appendChild(el('div', '', j.name));
        var tag = el('em', '', j.open ? j.verb + ' 특기' : 'Lv' + j.unlock + '에 열림');
        tag.style.background = j.open ? j.color : '#5a4b80';
        b.appendChild(tag);
        b.setAttribute('aria-pressed', String(j.id === jobId));
        b.addEventListener('click', function () {
          if (!j.open) { desc.textContent = 'Lv' + j.unlock + '에 열려요 — ' + j.text; return; }
          jobId = j.id;
          refreshStart();
        });
        jobsRow.appendChild(b);
        if (j.id === jobId) desc.textContent = j.text;
      });
    }

    // ---------- 스킬 3택1 ----------
    var skill = el('div', 'overlay'), skillList = el('div', 'rpg-skills'), openedAt = 0;
    skill.id = 'rpg-skill';
    skill.style.display = 'none';
    var skillTitle = el('h2', '', '스킬을 하나 골라요');
    skill.appendChild(skillTitle);
    skill.appendChild(el('p', 'rpg-sub', '이번 판 동안 계속 적용돼요 · 고르는 동안 시간 멈춤'));
    skill.appendChild(skillList);
    o.rootEl.appendChild(skill);
    function closeSkill() { skill.style.display = 'none'; }

    bus.on('skill:offered', function (e) {
      hideCard();
      var taken = game.skills.getTaken();
      skillList.textContent = '';
      e.payload.choices.forEach(function (s) {
        var b = el('button', 'rpg-skill');
        b.type = 'button';
        b.setAttribute('data-skill', s.id);
        b.appendChild(el('i', '', s.icon));
        var box = el('div'), name = el('b', '', s.name);
        if (taken[s.id]) name.appendChild(el('u', '', taken[s.id] + '번 고름'));
        box.appendChild(name);
        box.appendChild(el('span', '', s.text));
        b.appendChild(box);
        b.addEventListener('click', function () {
          // 퍼즐을 누르던 손가락이 바로 눌러 버리지 않게 잠깐 기다린다
          if (performance.now() - openedAt < 400) return;
          game.skills.pick(s.id);
        });
        skillList.appendChild(b);
      });
      openedAt = performance.now();
      skill.style.display = 'flex';
    });
    bus.on('skill:picked', closeSkill);
    bus.on('skill:closed', closeSkill);

    // ---------- 캐릭터 설명 카드 (누르기는 통과시켜 조작을 막지 않는다) ----------
    var card = el('div', 'rpg-card');
    card.style.display = 'none';
    o.rootEl.appendChild(card);
    function hideCard() { card.style.display = 'none'; root.clearTimeout(cardTimer); }

    bus.on('defense:unitTapped', function (e) {
      var p = e.payload, rarity = game.heroes && p.unit.kind ? game.heroes.rarity[p.unit.tier] : null;
      card.textContent = '';
      if (p.unit.kind) card.appendChild(picture('hero', p.unit.kind, 44));
      var box = el('div');
      if (rarity) { var tag = el('em', '', rarity.name); tag.style.background = rarity.color; box.appendChild(tag); }
      box.appendChild(el('b', '', p.name));
      box.appendChild(el('small', '', '초당 피해 ' + p.dps));
      box.appendChild(el('div', '', p.text));
      card.appendChild(box);
      card.style.display = 'flex';
      // 누른 캐릭터를 가리지 않게 반대쪽 절반에 띄운다
      var top = o.canvasEl.offsetTop, h = o.canvasEl.offsetHeight;
      card.style.top = (p.unit.row < 2 ? top + h - card.offsetHeight - 6 : top + 6) + 'px';
      root.clearTimeout(cardTimer);
      cardTimer = root.setTimeout(hideCard, 3500);
    });
    o.canvasEl.addEventListener('pointerdown', hideCard);
    bus.on('nuke:warning', hideCard);

    // ---------- 결과 화면 ----------
    var endRow = el('div', 'rpg-level'), news = el('div', 'rpg-new'), jobBtn = el('button', 'primary-btn rpg-job-btn', '직업 바꾸기');
    o.endOverlay.insertBefore(endRow, o.restartBtn);
    o.endOverlay.insertBefore(news, o.restartBtn);
    o.restartBtn.parentNode.insertBefore(jobBtn, o.restartBtn.nextSibling);
    endRow.style.display = news.style.display = 'none';
    jobBtn.addEventListener('click', function () { refreshStart(); o.toStart(); });

    bus.on('game:over', function () { hideCard(); closeSkill(); });
    bus.on('rpg:progress', function (e) {
      var p = e.payload;
      endRow.style.display = '';
      fillLevel(endRow, game.save.getProgress());
      endRow.querySelector('b').textContent = 'Lv ' + p.level + (p.gained ? '  +' + p.gained + ' 경험치' : '');
      var up = p.level > p.before;
      news.style.display = up ? '' : 'none';
      if (up) news.textContent = allOpen() ? '레벨 업!' : '레벨 업! ' + p.unlocked.map(function (u) { return '새 ' + u.type + ' ' + u.name; }).join(' · ');
    });
    bus.on('module:toggled', function (e) {
      refreshStart();
      if (e.payload.module === 'rpg' && !e.payload.enabled) endRow.style.display = news.style.display = 'none';
      if (e.payload.module === 'commander') jobBtn.style.display = e.payload.enabled ? '' : 'none';
    });
    if (!game.commander) jobBtn.style.display = 'none';

    refreshStart();
    return { getJob: function () { return jobId; }, refreshStart: refreshStart };
  }

  root.CoordRpgUi = { install: install };
})(typeof globalThis !== 'undefined' ? globalThis : window);
