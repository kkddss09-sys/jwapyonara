/*
 * [레고 조각] js/menu-ui.js — ⏸ 메뉴 통합 창 (계속·처음·도움말·도감·내 상태·패치·소리·다른 게임·카페·카톡)
 * 입력: install({ game, rootEl, pauseBtn, startOverlay, isStarted(), setMenuPaused(bool), toStart(), subMenus })
 * 출력: open(), close(), refreshBadges(). 창을 닫을 때 게임 멈춤 상태를 반드시 해제한다
 * 켜고 끄기: 파일을 빼면 기존 ⏸ 버튼(단순 일시정지)으로만 동작한다
 */
(function (root) {
  'use strict';

  var LINKS = {
    otherGames: 'https://jwapyonara.com/games/',
    cafe: 'https://cafe.naver.com/whdrpzja',
    kakao: 'https://open.kakao.com/o/g12bW70b'
  };

  function install(o) {
    var opts = o || {};
    var game = opts.game || {};
    var bus = game.bus;
    var rootEl = opts.rootEl || (typeof document !== 'undefined' ? document.getElementById('game-root') : null);
    var pauseBtn = opts.pauseBtn || (typeof document !== 'undefined' ? document.getElementById('btn-pause') : null);
    var startOverlay = opts.startOverlay || (typeof document !== 'undefined' ? document.getElementById('start-overlay') : null);
    if (!rootEl || typeof document === 'undefined') return null;

    var sub = opts.subMenus || {};
    var setMenuPaused = typeof opts.setMenuPaused === 'function' ? opts.setMenuPaused : function () {};
    var isStarted = typeof opts.isStarted === 'function' ? opts.isStarted : function () { return false; };
    var toStart = typeof opts.toStart === 'function' ? opts.toStart : function () {};

    // 시작 화면 우측 상단 작은 메뉴 단추 (360x640 시작 화면 레이아웃 줄 수를 늘리지 않음)
    var startMenuBtn = null;
    if (startOverlay) {
      startMenuBtn = document.createElement('button');
      startMenuBtn.id = 'btn-start-menu';
      startMenuBtn.type = 'button';
      startMenuBtn.textContent = '☰ 메뉴';
      startMenuBtn.style.cssText = 'position:absolute;top:10px;right:10px;z-index:5;padding:5px 10px;border-radius:10px;border:2px solid #2a1a45;background:#fff8e6;color:#2a1a45;font:inherit;font-size:12px;font-weight:900;cursor:pointer';
      startOverlay.appendChild(startMenuBtn);
    }

    // 위쪽 단추가 손가락 크기가 되도록 ⚙는 이 메뉴 안으로 옮긴다(메뉴를 끄거나 빼면 위쪽에 다시 보임)
    var modulesBtn = document.getElementById('btn-modules');
    function syncModulesBtn() { if (modulesBtn) modulesBtn.style.display = !bus || bus.isEnabled('menu') ? 'none' : ''; }
    syncModulesBtn();
    if (bus) bus.on('module:toggled', syncModulesBtn);

    var modal = document.createElement('div');
    modal.className = 'overlay';
    modal.id = 'menu-ui-modal';
    modal.className = 'overlay';
    modal.style.display = 'none';
    modal.style.zIndex = '24';

    var box = document.createElement('div');
    box.className = 'module-box';
    box.style.maxHeight = 'calc(var(--gh, 100dvh) * .84)';
    box.style.overflowY = 'auto';

    var head = document.createElement('div');
    head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:10px';
    var h2 = document.createElement('h2');
    h2.textContent = '⏸ 메뉴';
    h2.style.cssText = 'margin:0;font-size:18px;color:#ffd23e';
    var closeX = document.createElement('button');
    closeX.type = 'button';
    closeX.textContent = '✕';
    closeX.className = 'icon-btn';
    head.appendChild(h2);
    head.appendChild(closeX);
    box.appendChild(head);

    var btnList = document.createElement('div');
    btnList.style.cssText = 'display:flex;flex-direction:column;gap:7px';
    box.appendChild(btnList);
    modal.appendChild(box);
    rootEl.appendChild(modal);

    // '🏠 처음 화면으로' → 그림 칸 + 글자. 그림 조각(art-panel)이 있으면 그림 칸만 새 그림으로 바뀐다
    function labelOf(label) {
      var at = label.indexOf(' '), sp = document.createElement('span'), ic = document.createElement('span');
      ic.className = 'menu-ico';
      ic.setAttribute('data-i', label.slice(0, at));
      ic.textContent = label.slice(0, at);
      sp.appendChild(ic);
      sp.appendChild(document.createTextNode(' ' + label.slice(at + 1)));
      return sp;
    }

    function makeItemBtn(label, onClick, badgeText) {
      var b = document.createElement('button');
      b.type = 'button';
      b.style.cssText = 'width:100%;text-align:left;padding:9px 12px;border-radius:10px;border:1.5px solid #475569;background:#334155;color:#f8fafc;font:inherit;font-size:13px;font-weight:800;cursor:pointer;display:flex;justify-content:space-between;align-items:center';
      b.className = 'menu-item';
      b.appendChild(labelOf(label));
      if (badgeText) {
        var bg = document.createElement('span');
        bg.textContent = badgeText;
        bg.style.cssText = 'background:#ef4444;color:#fff;font-size:10px;font-weight:900;padding:2px 6px;border-radius:999px';
        b.appendChild(bg);
      }
      b.addEventListener('click', onClick);
      return b;
    }

    function makeLinkBtn(label, href) {
      var a = document.createElement('a');
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.style.cssText = 'display:block;width:100%;text-align:left;padding:9px 12px;border-radius:10px;border:1.5px solid #475569;background:#1e293b;color:#93c5fd;font:inherit;font-size:12.5px;font-weight:800;text-decoration:none';
      a.className = 'menu-item link';
      a.appendChild(labelOf(label));
      return a;
    }

    function close() {
      modal.style.display = 'none';
      setMenuPaused(false);
    }

    function openSub(fn) {
      modal.style.display = 'none';
      // 하위 창이 닫힐 때 게임이 멈춘 채 남지 않도록 onClose가 close()를 부르거나 직접 해제
      fn();
    }

    function buildButtons() {
      btnList.textContent = '';
      var started = isStarted();

      btnList.appendChild(makeItemBtn(started ? '▶ 계속하기' : '✕ 닫기', close));

      if (root.CoordCloudSave && (!bus || bus.isEnabled('cloudSave'))) {
        var cloudRow = document.createElement('div');
        cloudRow.className = 'menu-cloud-row';
        cloudRow.style.cssText = 'display:flex;gap:6px;width:100%';
        var cs = root.CoordCloudSave;
        var st = cs.getState ? cs.getState() : { label: '☁ 로그인', conflict: false };
        var cLogin = document.createElement('button');
        cLogin.type = 'button';
        cLogin.id = 'menu-cloud-login';
        cLogin.setAttribute('data-cs-keep-open', '1');
        cLogin.style.cssText = 'flex:1;min-width:0;padding:8px 10px;border-radius:10px;border:2px solid ' + (st.conflict ? '#ff9a9a' : '#6fd18a') + ';background:' + (st.loggedIn ? '#2f7d4a' : '#1f3d2a') + ';color:#fff;font:inherit;font-size:12.5px;font-weight:800;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
        cLogin.textContent = st.label || '☁ 로그인';
        cLogin.addEventListener('click', function () { cs.openPanel(); });

        var cSave = document.createElement('button');
        cSave.type = 'button';
        cSave.id = 'menu-cloud-save';
        cSave.setAttribute('data-cs-keep-open', '1');
        cSave.style.cssText = 'padding:8px 10px;border-radius:10px;border:2px solid #ffd54a;background:#3f3512;color:#fff;font:inherit;font-size:12.5px;font-weight:800;cursor:pointer;white-space:nowrap';
        cSave.textContent = '💾 서버 저장';
        cSave.addEventListener('click', function () { cs.manualSave(); });

        cloudRow.appendChild(cLogin);
        cloudRow.appendChild(cSave);
        btnList.appendChild(cloudRow);
      }

      if (started && game.runSave && (!bus || bus.isEnabled('runSave'))) {
        var saveBtn = makeItemBtn('💾 저장하기 (자동 저장도 돼요)', function () {
          var ok = game.runSave.saveNow();
          saveBtn.textContent = ok ? '✅ 저장했어요. 첫 화면의 [이어하기]로 다시 해요' : '⚠ 지금은 저장할 수 없어요';
        });
        btnList.appendChild(saveBtn);
      }

      if (started) {
        btnList.appendChild(makeItemBtn('🏠 처음 화면으로', function () {
          close();
          toStart();
        }));
      }

      if (sub.help && (!bus || bus.isEnabled('help'))) {
        btnList.appendChild(makeItemBtn('📖 도움말', function () {
          openSub(function () { sub.help.open(); });
        }));
      }
      if (sub.codex && (!bus || bus.isEnabled('codex'))) {
        btnList.appendChild(makeItemBtn('📚 도감 (캐릭터·보스·메달)', function () {
          openSub(function () { sub.codex.open(); });
        }));
      }
      if (sub.status && started && (!bus || bus.isEnabled('statusUi'))) {
        btnList.appendChild(makeItemBtn('📊 내 상태 (스킬·보너스)', function () {
          openSub(function () { sub.status.open(); });
        }));
      }
      if (sub.patch && (!bus || bus.isEnabled('patchNotes'))) {
        var unread = sub.patch.hasUnread && sub.patch.hasUnread();
        btnList.appendChild(makeItemBtn('📢 패치 소식', function () {
          openSub(function () { sub.patch.open(); });
          refreshBadges();
    if (root.CoordCloudSave && root.CoordCloudSave.subscribe) {
      root.CoordCloudSave.subscribe(function (st) {
        var btn = document.getElementById('menu-cloud-login');
        if (!btn) return;
        btn.textContent = st.label || '☁ 로그인';
        btn.style.borderColor = st.conflict ? '#ff9a9a' : '#6fd18a';
        btn.style.background = st.loggedIn ? '#2f7d4a' : '#1f3d2a';
      });
    }
        }, unread ? 'NEW' : ''));
      }
      if (sub.sound) {
        btnList.appendChild(makeItemBtn('🔊 소리 설정', function () {
          openSub(function () { sub.sound.open(); });
        }));
      }

      if (modulesBtn) {
        btnList.appendChild(makeItemBtn('🧩 조각 켜고 끄기', function () {
          close(); // 먼저 메뉴 멈춤을 풀고, 조각 창이 스스로 다시 멈추게 한다
          modulesBtn.click();
        }));
      }

      btnList.appendChild(makeLinkBtn('🎮 다른 게임 보기 (좌표나라)', LINKS.otherGames));

      var socialRow = document.createElement('div');
      socialRow.style.cssText = 'display:flex;gap:6px';
      var cafeLink = makeLinkBtn('☕ 네이버 카페', LINKS.cafe);
      cafeLink.style.textAlign = 'center';
      var kakaoLink = makeLinkBtn('💬 휴대폰 카톡방', LINKS.kakao);
      kakaoLink.style.textAlign = 'center';
      socialRow.appendChild(cafeLink);
      socialRow.appendChild(kakaoLink);
      btnList.appendChild(socialRow);
    }

    function open() {
      if (bus && !bus.isEnabled('menu')) return false;
      buildButtons();
      if (isStarted()) setMenuPaused(true);
      modal.style.display = 'flex';
      return true;
    }

    function refreshBadges() {
      var unread = Boolean(sub.patch && sub.patch.hasUnread && sub.patch.hasUnread());
      if (startMenuBtn) startMenuBtn.textContent = unread ? '☰ 메뉴 ●' : '☰ 메뉴';
      if (pauseBtn) pauseBtn.title = unread ? '메뉴 (새 패치 소식)' : '메뉴 / 일시정지';
    }

    closeX.addEventListener('click', close);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });

    if (pauseBtn) {
      pauseBtn.addEventListener('click', function (e) {
        if (bus && !bus.isEnabled('menu')) return;
        e.stopImmediatePropagation();
        open();
      }, true);
    }

    if (startMenuBtn) {
      startMenuBtn.addEventListener('click', function () {
        open();
      });
    }

    refreshBadges();
    if (root.CoordCloudSave && root.CoordCloudSave.subscribe) {
      root.CoordCloudSave.subscribe(function (st) {
        var btn = document.getElementById('menu-cloud-login');
        if (!btn) return;
        btn.textContent = st.label || '☁ 로그인';
        btn.style.borderColor = st.conflict ? '#ff9a9a' : '#6fd18a';
        btn.style.background = st.loggedIn ? '#2f7d4a' : '#1f3d2a';
      });
    }

    return {
      LINKS: LINKS,
      open: open,
      close: close,
      refreshBadges: refreshBadges
    };
  }

  var api = {
    LINKS: LINKS,
    install: install
  };
  root.CoordMenuUi = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
