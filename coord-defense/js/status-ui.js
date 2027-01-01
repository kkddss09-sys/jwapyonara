/*
 * [레고 조각] js/status-ui.js — 내 상태 창: 고른 스킬 · 보너스 합계 · 돌격 대기 시간
 * 입력: getStatusSnapshot(game) 또는 install({ game, rootEl })
 * 출력: 현재 직업, 돌격전술가 대기 시간, 보너스 합계(mods), 고른 스킬 목록 및 open(), close()
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('statusUi', false) 시 메뉴에서 빠지고 게임은 그대로 돈다
 */
(function (root) {
  'use strict';

  var MOD_LABELS = {
    dmg: { label: '공격력', pct: true },
    rate: { label: '공격속도', pct: true },
    range: { label: '사거리', pct: false },
    crit: { label: '치명타 확률', pct: true },
    summonCut: { label: '뽑기 할인', suffix: '🪙' },
    puzzleCoin: { label: '퍼즐 코인', pct: true },
    luck: { label: '희귀·전설 운', pct: true },
    bossDmg: { label: '보스 피해', pct: true },
    jobPower: { label: '직업 능력', pct: true },
    ability: { label: '캐릭터 능력', pct: true },
    rareEvery: { label: '확정 희귀 주기', suffix: '번마다' }
  };

  function getStatusSnapshot(game) {
    var g = game || {};
    var cmdStatus = g.commander && typeof g.commander.getStatus === 'function'
      ? g.commander.getStatus()
      : { job: g.commander ? g.commander.getJob() : null, shells: 0, cool: {}, maxCool: 9 };

    var bonuses = [];
    if (g.mods && typeof g.mods.get === 'function') {
      Object.keys(MOD_LABELS).forEach(function (k) {
        var val = g.mods.get(k);
        if (!val) return;
        var meta = MOD_LABELS[k];
        var sign = val > 0 ? '+' : '';
        var text = meta.pct ? (sign + Math.round(val * 100) + '%') : (meta.suffix === '번마다' ? (val + '번마다') : (sign + val + (meta.suffix || '')));
        bonuses.push({ key: k, label: meta.label, text: text, value: val });
      });
    }

    var skills = [];
    if (g.skills && typeof g.skills.getTaken === 'function') {
      var taken = g.skills.getTaken();
      var allSkills = (root.CoordSkillPick && root.CoordSkillPick.SKILLS) || [];
      Object.keys(taken).forEach(function (id) {
        var found = allSkills.filter(function (s) { return s.id === id; })[0];
        skills.push({
          id: id,
          name: found ? (found.icon + ' ' + found.name) : id,
          count: taken[id]
        });
      });
    }

    var cools = [];
    var coolMap = cmdStatus.cool || {};
    Object.keys(coolMap).forEach(function (uid) {
      if (coolMap[uid] > 0) {
        cools.push({ unitId: uid, remaining: Number(coolMap[uid].toFixed(1)) });
      }
    });

    return {
      job: cmdStatus.job,
      shells: cmdStatus.shells || 0,
      cools: cools,
      maxCool: cmdStatus.maxCool || 9,
      bonuses: bonuses,
      skills: skills
    };
  }

  function install(o) {
    var opts = o || {};
    var game = opts.game || {};
    var bus = game.bus;
    var rootEl = opts.rootEl || (typeof document !== 'undefined' ? document.getElementById('game-root') : null);
    if (!rootEl || typeof document === 'undefined') return null;

    var modal = document.createElement('div');
    modal.id = 'status-ui-modal';
    modal.className = 'overlay';
    modal.style.display = 'none';
    modal.style.zIndex = '26';

    var box = document.createElement('div');
    box.className = 'module-box';
    box.style.maxHeight = 'calc(var(--gh, 100dvh) * .84)';
    box.style.overflowY = 'auto';

    var head = document.createElement('div');
    head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px';
    var h2 = document.createElement('h2');
    h2.textContent = '📊 내 상태';
    h2.style.cssText = 'margin:0;font-size:18px;color:#ffd23e';
    var closeX = document.createElement('button');
    closeX.type = 'button';
    closeX.textContent = '✕';
    closeX.className = 'icon-btn';
    head.appendChild(h2);
    head.appendChild(closeX);
    box.appendChild(head);

    var body = document.createElement('div');
    box.appendChild(body);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'primary-btn';
    closeBtn.style.marginTop = '10px';
    closeBtn.textContent = '닫기';
    box.appendChild(closeBtn);

    modal.appendChild(box);
    rootEl.appendChild(modal);

    function render() {
      var snap = getStatusSnapshot(game);
      body.textContent = '';

      function sec(title, items, emptyTxt) {
        var wrap = document.createElement('div');
        wrap.className = 'panel-sec';
        wrap.style.marginBottom = '10px';
        var st = document.createElement('div');
        st.style.cssText = 'font-weight:900;font-size:13px;color:#f97316;margin-bottom:4px';
        st.className = 'panel-title';
        st.textContent = title;
        wrap.appendChild(st);
        if (!items.length) {
          var emp = document.createElement('div');
          emp.style.cssText = 'font-size:12px;opacity:0.75';
          emp.textContent = emptyTxt;
          wrap.appendChild(emp);
        } else {
          items.forEach(function (txt) {
            var p = document.createElement('div');
            p.style.cssText = 'font-size:12px;line-height:1.45';
            p.textContent = txt;
            wrap.appendChild(p);
          });
        }
        body.appendChild(wrap);
      }

      var jobLines = snap.job ? [snap.job.name + ' — ' + snap.job.text] : [];
      if (snap.job && snap.job.id === 'tactician') {
        if (snap.cools.length) {
          jobLines.push('돌격 대기 중: ' + snap.cools.map(function (c) { return '#' + c.unitId + ' ' + c.remaining + '초'; }).join(', '));
        } else {
          jobLines.push('돌격 대기 중: 없음 (끌어 옮기면 바로 발동!)');
        }
      }
      if (snap.job && snap.job.id === 'gunner' && snap.shells > 0) {
        jobLines.push('남은 포탄: ' + snap.shells + '발');
      }
      sec('지휘관 직업', jobLines, '선택된 직업 없음');

      sec('적용 중인 보너스 합계', snap.bonuses.map(function (b) { return '• ' + b.label + ': ' + b.text; }), '아직 적용된 보너스가 없습니다');
      sec('이번 판 고른 스킬', snap.skills.map(function (s) { return '• ' + s.name + ' ×' + s.count; }), '아직 고른 스킬이 없습니다');
    }

    function close() {
      modal.style.display = 'none';
      if (typeof opts.onClose === 'function') opts.onClose();
    }

    function open() {
      if (bus && !bus.isEnabled('statusUi')) return false;
      render();
      modal.style.display = 'flex';
      return true;
    }

    closeX.addEventListener('click', close);
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });

    return {
      getStatusSnapshot: function () { return getStatusSnapshot(game); },
      open: open,
      close: close
    };
  }

  var api = {
    getStatusSnapshot: getStatusSnapshot,
    install: install
  };
  root.CoordStatusUi = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
