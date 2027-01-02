/*
 * [레고 조각] js/patch-notes.js — 패치 소식과 새 글 표시
 * 입력: createPatchNotes({ storage }) 또는 install({ rootEl, bus })
 * 출력: PATCHES 목록, hasUnread(), markRead(), open(), close()
 * 저장 칸: coord_defense_settings_v1 (patchSeen 필드만 읽고 씀)
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('patchNotes', false) 시 메뉴에서 빠지고 게임은 그대로 돈다
 */
(function (root) {
  'use strict';

  var SETTINGS_KEY = 'coord_defense_settings_v1';
  var t = root.TUNING_DATA || {};
  var sc = t.score || {};
  var scMult = sc.mult || { easy: 0.5, apocalypse: 2.0 };
  var gr = t.growth || {};
  var waveWeight = typeof sc.waveWeight === 'number' ? sc.waveWeight : 100;
  var maxLevel = typeof gr.maxLevel === 'number' ? gr.maxLevel : 20;
  var ptsPerLv = typeof gr.pointsPerLevel === 'number' ? gr.pointsPerLevel : 1;
  var atkPct = Math.round((typeof gr.atkPerPoint === 'number' ? gr.atkPerPoint : 0.03) * 100);
  var atkMax = typeof gr.atkMax === 'number' ? gr.atkMax : 10;
  var coinPerPt = typeof gr.coinPerPoint === 'number' ? gr.coinPerPoint : 5;
  var coinMax = typeof gr.coinMax === 'number' ? gr.coinMax : 10;
  var hpPerPt = typeof gr.hpPerPoint === 'number' ? gr.hpPerPoint : 1;
  var hpMax = typeof gr.hpMax === 'number' ? gr.hpMax : 5;

  var PATCHES = [
    {
      id: '2027-01-02-v4',
      date: '2027-01-02',
      title: '🏆 7난이도 통합 순위·전체/오늘/어제',
      items: [
        '난이도 7개 순위를 한 표로 합쳐 순위·닉네임·난이도·점수·웨이브를 한눈에 볼 수 있습니다',
        '전체·오늘·어제(매일 오후 3시 전환) 탭으로 기간별 순위를 나누어 볼 수 있습니다'
      ]
    },
    {
      id: '2027-01-02-v3',
      date: '2027-01-02',
      title: '🎖️ 새 직업 3종·직업 승급·장단점·전용 스킬',
      items: [
        '새 직업 3종 추가: 성벽기술자(웨이브마다 성 체력 +1), 저격지휘관(4초마다 가장 튼튼한 적 저격), 보물상인(적 5마리마다 코인 +4)',
        '직업 승급: 5웨이브·10웨이브를 넘기면 모든 직업의 능력이 25%씩 강해집니다',
        '직업마다 전용 스킬 2종(총 12종)과 장단점이 함께 있는 공용 스킬 4종을 추가했습니다',
        '새 판 고르기에 장점 4개와 약점 4개를 더 넣어 8개씩 고를 수 있습니다'
      ]
    },
    {
      id: '2027-01-02-v2',
      date: '2027-01-02',
      title: '🛠️ 이어하기·순위·안내 다듬기',
      items: [
        '웨이브 뒤 스킬 고르는 중에 껐다 켜서 이어하기를 눌러도 같은 스킬 3택1 창이 다시 뜨도록 고쳤습니다',
        '점수를 올린 직후 순위표에 옛날 목록이 잠깐 보이지 않게 바로 새로 불러오도록 바꿨습니다',
        '새 판 창 난이도 아래에 처음 추천 안내를 넣고, 도움말에 캐릭터 조합 4종 설명을 추가했습니다'
      ]
    },
    {
      id: '2027-01-02-v1',
      date: '2027-01-02',
      title: '🙌 처음 하기 쉽게',
      items: [
        '앱 안 브라우저 안내 띠를 화면 위쪽으로 옮기고 게임 단추를 누르면 바로 사라지게 했습니다',
        '새 판 창을 열 때 장점은 금고 시작, 약점은 좁은 성문이 미리 골라져 바로 시작할 수 있습니다',
        '1웨이브까지는 직업 팁 대신 "3칸 이상 이어 코인 → 🎲 뽑기!" 안내를 보여 줍니다'
      ]
    },
    {
      id: '2026-12-30-v1',
      date: '2026-12-30',
      title: '🏆 난이도별 순위판',
      items: [
        '첫 화면 [🏆 순위]에서 난이도 7단계별 1~10등을 보고 내 최고 점수를 올릴 수 있습니다',
        '게임이 끝난 화면에서도 닉네임(2~8자)을 넣고 점수를 바로 올릴 수 있습니다',
        '전부 해금인데 결과 화면에 남아 있던 해금 안내 문구를 없앴습니다'
      ]
    },
    {
      id: '2026-12-28-v1',
      date: '2026-12-28',
      title: '✨ 화면 효과 추가',
      items: [
        '캐릭터 발밑 그림자와 잔디·눈 바닥 무늬를 넣었습니다',
        '뽑기·합성·처치 때 반짝이 효과가 더 화려해지고 은은한 빛줄기가 생겼습니다'
      ]
    },
    {
      id: '2026-12-27-v1',
      date: '2026-12-27',
      title: '🆕 4차 개편 — 7난이도·전부 해금·점수·성장·새 판 창',
      items: [
        '새 판 창: [새 판 시작]에서 난이도 7단계(쉬움~종말)·직업 3종·장점·약점을 한 곳에서 고르고 시작합니다',
        '전부 해금: 7난이도와 직업 3종·캐릭터 10종·스킬 13종을 처음부터 모두 열었습니다',
        '점수 시스템: 웨이브(×' + waveWeight + ')·처치·보스 원점수에 난이도 배수(×' + (scMult.easy || 0.5) + '~×' + (scMult.apocalypse || 2.0) + ')를 곱해 난이도별 최고 점수를 기록합니다',
        '지휘관 성장: 최대 Lv' + maxLevel + '까지 레벨당 ' + ptsPerLv + '포인트로 공격력(+' + atkPct + '%×' + atkMax + ')·시작 코인(+' + coinPerPt + '×' + coinMax + ')·성 체력(+' + hpPerPt + '×' + hpMax + ')을 강화합니다',
        '첫 화면 두루마리 정돈 및 구글 클라우드 저장에 점수·성장이 포함됩니다'
      ]
    },
    {
      id: '2026-12-26-v1',
      date: '2026-12-26',
      title: '🎨 캐릭터·몹 새 그림 · 영웅 크기 조정',
      items: [
        '캐릭터와 몹에 새 그림을 적용했습니다',
        '전투 화면의 영웅 크기를 18% 줄여 길이 더 잘 보이도록 다듬었습니다'
      ]
    },
    {
      id: '2026-12-25-v10',
      date: '2026-12-25',
      title: '⚖️ 10웨이브 벽 완화 · 보스·판 몹 균형 조정',
      items: [
        '10웨이브 보스(유령 기사단장)가 새도 성 체력이 10 대신 6만 깎이며 체력 배수도 14→9로 낮췄습니다',
        '퍼즐판 몹 압박 횟수를 6→8번으로 늘리고 등장 비율도 12%→8%로 완화했습니다'
      ]
    },
    {
      id: '2026-12-25-v9',
      date: '2026-12-25',
      title: '👾 퍼즐판 몹 추가 · 칼과 이어서 처치',
      items: [
        '퍼즐판에도 몹이 내려와 칼과 함께 이어(전체 3칸↑, 칼 1개↑) 잡을 수 있습니다 (처치당 +2🪙, 8번 완성 안에 못 잡으면 성 체력 -1)'
      ]
    },
    {
      id: '2026-12-25-v8',
      date: '2026-12-25',
      title: '⚔ 칼 보석 추가 · 돈을 벌까, 벨까',
      items: [
        '퍼즐판에 ⚔ 칼 보석이 섞여 나옵니다 (3개↑ 이으면 맨 앞 적부터 베기, 길게 이을수록 다수·강타, 보스 상한)',
        '칼 줄은 코인과 색 힘·포격대장 포격을 주지 않아 돈과 공격 중 선택할 수 있어요',
        '이어하기 저장에 퍼즐판도 함께 저장되도록 개선했습니다'
      ]
    },
    {
      id: '2026-12-25-v7',
      date: '2026-12-25',
      title: '항상 무한 모드 · 버는 돈 50% 조정',
      items: [
        '처음부터 질 때까지 계속되는 무한 모드 적용 (10웨이브 돌파 시 메달·다음 난이도 즉시 지급, 퍼즐·자동·캐릭터·스킬 코인 50% 조정)'
      ]
    },
    {
      id: '2026-12-25-v6',
      date: '2026-12-25',
      title: '구글 로그인 클라우드 저장',
      items: [
        '구글 로그인으로 경험치·메달·최고 기록·하던 판을 다른 폰과 이어 할 수 있어요'
      ]
    },
    {
      id: '2026-12-25-v5',
      date: '2026-12-25',
      title: '화면 꽉 차게 · 그래픽 새 단장',
      items: [
        '휴대폰 화면을 빈 띠 없이 꽉 채우고 지도·퍼즐·단추를 크게',
        '계절마다 땅·길·나무·물·날씨가 모두 다르게',
        '캐릭터의 퍼즐 색 표시를 보석 모양으로 크게',
        '메뉴·도감·도움말·결과 화면을 같은 그림체로, 도감에 얼굴 그림 추가'
      ]
    },
    {
      id: '2026-12-25-v4',
      date: '2026-12-25',
      title: '3차 패치 2차 — 계절 맵·조합·장점/약점·무한·이어하기',
      items: [
        '계절 맵 4종(봄·여름·가을·겨울) 그림 추가',
        '캐릭터 조합 4종 시너지 및 장점·약점 필수 고르기 추가',
        '10웨이브 클리어 후 무한 모드(11W~) 계속하기 및 이 폰 최고 기록 저장',
        '웨이브 시작 시 자동 저장되어 하던 판 이어하기 지원'
      ]
    },
    {
      id: '2026-12-25-v3',
      date: '2026-12-25',
      title: '3차 패치 — 메뉴·조작·편의 대폭 개선',
      items: [
        '⏸ 메뉴 통합(도움말·도감·내 상태·패치 소식·소리 설정·다른 게임)',
        '빠른 퍼즐 쓸기 보간 및 빈 칸 눌러 뽑기 위치 지정',
        '안 되는 단추 누를 때 이유 표시, 배속(1·2·4·10배) 추가',
        '큰 화면 비율 확대, 결과 한 줄 복사, 소리 크기·음소거 기억'
      ]
    },
    {
      id: '2026-12-25-v2b',
      date: '2026-12-25',
      title: '퍼즐 색 = 캐릭터 힘 · 360×640 결과 화면 정리',
      items: [
        '퍼즐 색과 같은 뱃지 캐릭터의 공격 속도가 35% 빨라집니다',
        '결과 화면이 작은 폰에서도 잘리지 않도록 정리했습니다'
      ]
    },
    {
      id: '2026-12-25-v5',
      date: '2026-12-25',
      title: '긋는 중 느려짐 없음 · 저장 단추',
      items: [
        '퍼즐을 긋는 동안에도 적이 원래 속도로 움직입니다 (핵 경보 느려짐은 그대로)',
        '⏸ 메뉴에 💾 저장하기가 생겼습니다 (자동 저장도 계속 됩니다)'
      ]
    },
    {
      id: '2026-12-25-v2',
      date: '2026-12-25',
      title: '난이도 4단계 · 슬로우 4초 한도 · 메달 12개',
      items: [
        '쉬움·보통·어려움·지옥 난이도와 직업별 메달 12개 추가',
        '퍼즐을 긋는 동안 적 느려짐이 최대 4초 한도로 제한됩니다'
      ]
    },
    {
      id: '2026-12-24-v1',
      date: '2026-12-24',
      title: '좌표 방어선 첫 공개 (RPG·캐릭터·보스)',
      items: [
        '10종의 캐릭터, 지휘관 직업 3종, 웨이브 스킬 3택1, 5·10웨이브 보스 추가'
      ]
    }
  ];

  function readSettings(storage) {
    try {
      var raw = storage && storage.getItem(SETTINGS_KEY);
      var d = raw ? JSON.parse(raw) : {};
      return d && typeof d === 'object' && !Array.isArray(d) ? d : {};
    } catch (_) {
      return {};
    }
  }

  function writeSettings(storage, patch) {
    try {
      if (!storage) return false;
      var cur = readSettings(storage);
      for (var k in patch) {
        if (Object.prototype.hasOwnProperty.call(patch, k)) cur[k] = patch[k];
      }
      storage.setItem(SETTINGS_KEY, JSON.stringify(cur));
      return true;
    } catch (_) {
      return false;
    }
  }

  function createPatchNotes(options) {
    var opts = options || {};
    var storage = opts.storage;
    if (storage === undefined) {
      try { storage = root.localStorage; } catch (_) { storage = null; }
    }
    var bus = opts.bus || null;

    function latestId() {
      return PATCHES.length ? PATCHES[0].id : '';
    }

    function hasUnread() {
      if (bus && !bus.isEnabled('patchNotes')) return false;
      var s = readSettings(storage);
      return s.patchSeen !== latestId();
    }

    function markRead() {
      writeSettings(storage, { patchSeen: latestId() });
      if (bus) bus.emit('patchNotes:read', { id: latestId() });
    }

    return {
      PATCHES: PATCHES,
      latestId: latestId,
      hasUnread: hasUnread,
      markRead: markRead
    };
  }

  function install(o) {
    var opts = o || {};
    var bus = opts.game ? opts.game.bus : opts.bus;
    var rootEl = opts.rootEl || (typeof document !== 'undefined' ? document.getElementById('game-root') : null);
    if (!rootEl || typeof document === 'undefined') return null;

    var core = createPatchNotes({ bus: bus, storage: opts.storage });
    var modal = document.createElement('div');
    modal.id = 'patch-notes-modal';
    modal.className = 'overlay';
    modal.style.display = 'none';
    modal.style.zIndex = '26';

    var box = document.createElement('div');
    box.className = 'module-box';
    box.style.maxHeight = 'calc(var(--gh, 100dvh) * .82)';
    box.style.overflowY = 'auto';

    var head = document.createElement('div');
    head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:10px';
    var h2 = document.createElement('h2');
    h2.textContent = '📢 패치 소식';
    h2.style.cssText = 'margin:0;font-size:18px;color:#ffd23e';
    var closeX = document.createElement('button');
    closeX.type = 'button';
    closeX.textContent = '✕';
    closeX.className = 'icon-btn';
    head.appendChild(h2);
    head.appendChild(closeX);
    box.appendChild(head);

    var listEl = document.createElement('div');
    PATCHES.forEach(function (p) {
      var card = document.createElement('div');
      card.className = 'panel-sec';
      card.style.cssText = 'padding:8px 0;border-bottom:1px solid rgba(148,163,184,0.28)';
      var title = document.createElement('div');
      title.className = 'panel-title';
      title.style.cssText = 'font-weight:900;font-size:13px;margin-bottom:4px';
      title.textContent = '[' + p.date + '] ' + p.title;
      card.appendChild(title);
      p.items.forEach(function (line) {
        var li = document.createElement('div');
        li.style.cssText = 'font-size:12px;line-height:1.45;opacity:0.92;padding-left:6px';
        li.textContent = '• ' + line;
        card.appendChild(li);
      });
      listEl.appendChild(card);
    });
    box.appendChild(listEl);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'primary-btn';
    closeBtn.style.marginTop = '12px';
    closeBtn.textContent = '닫기';
    box.appendChild(closeBtn);
    modal.appendChild(box);
    rootEl.appendChild(modal);

    function close() {
      modal.style.display = 'none';
      if (typeof opts.onClose === 'function') opts.onClose();
    }

    function open() {
      if (bus && !bus.isEnabled('patchNotes')) return false;
      core.markRead();
      modal.style.display = 'flex';
      return true;
    }

    closeX.addEventListener('click', close);
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });

    return {
      PATCHES: PATCHES,
      hasUnread: core.hasUnread,
      markRead: core.markRead,
      open: open,
      close: close
    };
  }

  var api = {
    PATCHES: PATCHES,
    createPatchNotes: createPatchNotes,
    install: install
  };
  root.CoordPatchNotes = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
