/* 운빨 디펜스 클라우드 저장 (좌표 탐험대 cloud-save.js 기반)
 * 구글 로그인(게시판과 같은 Supabase 계정)으로 운빨 디펜스 기록·설정·진행 판을 서버에 보관·복원한다.
 *   최고 기록(best_<mapId>) · 이름(nick) · 마지막 설정(setup_last) · 튜토리얼(tut_v1) · 미전송 순위(pending_rank_v1) → game = 'luck_defense'
 *   진행 중인 판(save_v2)                                                                                                  → game = 'luck_defense_run'
 *   갈래길 진행 중인 판(branch_save_v2)                                                                                     → game = 'luck_defense_run_branch'
 * - 로그인하지 않으면 아무것도 하지 않는다(브라우저에는 지금처럼 자동 저장). 로그인 흔적이 없는 방문자는 Supabase 코드를 불러오지도 않는다.
 * - 표: public.game_saves (user_id, game, data jsonb <= 50KB)
 */
(function () {
  'use strict';
  var PFX = 'luck_defense';
  var USE_HEADER = true;
  var SB_URL = 'https://houqpzuwbdmzhkdruxmo.supabase.co';
  var SB_KEY = 'sb_publishable_9GjdOgkxZZquoKwhePNSUw_LaWdckts'; // 공개용 키(게시판 config.js와 같음)
  var CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
  var TOKEN_KEY = 'sb-houqpzuwbdmzhkdruxmo-auth-token';
  var GAME = PFX, GAME_RUN = PFX + '_run', GAME_RUN_BRANCH = PFX + '_run_branch';
  var MAX_BYTES = 51200;
  var K = {
    bestPrefix: 'zw_luck_defense_best_',
    bestSpring: 'zw_luck_defense_best_spring',
    nick: 'zw_luck_defense_nick',
    setupLast: 'zw_luck_defense_setup_last',
    tut: 'zw_luck_defense_tut_v1',
    pendingRank: 'zw_luck_defense_pending_rank_v1',
    progress: 'zw_luck_defense_progress_v1',
    run: 'zw_luck_defense_save_v2',
    runBranch: 'zw_luck_defense_branch_save_v2'
  };
  var BAK = PFX + '_cloudbak';

  var sb = null, session = null, conflict = null, mainSeen = null, runSeen = null, runPushed = false, runBranchSeen = null, runBranchPushed = false;
  var mainTimer = null, runTimer = null, runBranchTimer = null;
  var elLogin, elSave, elFloat, panel, statusEl, actionsEl, infoEl, toastEl;

  function lsGet(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (_) { return false; } }
  // 서버 값을 적용한 칸은 기억해 두었다가, 새로고침 직전(게임이 현재 판을 다시 저장한 뒤)에 한 번 더 쓴다.
  var pinned = {};
  function pinSet(k, v) { pinned[k] = v; return lsSet(k, v); }
  function installPinGuard() {
    if (installPinGuard.done) return;
    installPinGuard.done = true;
    var fn = function () { Object.keys(pinned).forEach(function (k) { lsSet(k, pinned[k]); }); };
    window.addEventListener('pagehide', fn);
    window.addEventListener('beforeunload', fn);
  }
  function parse(s) { try { return JSON.parse(s); } catch (_) { return null; } }
  function hhmm(d) { d = d || new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function byteLen(str) {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(str).length;
    return unescape(encodeURIComponent(str)).length;
  }

  function normalizeNick(name) {
    var s = String(name == null ? '' : name);
    if (typeof s.normalize === 'function') s = s.normalize('NFC');
    return s.trim();
  }
  function isValidNick(name) {
    return /^[가-힣A-Za-z0-9_]{2,8}$/.test(normalizeNick(name));
  }
  function isPlainObject(v) {
    return !!(v && typeof v === 'object' && !Array.isArray(v));
  }

  /* ---------- 기록 읽기·쓰기 (실제 저장 칸) ---------- */
  function readBestMap() {
    var best = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var key = localStorage.key(i);
        if (!key || key.indexOf(K.bestPrefix) !== 0) continue;
        var mapId = key.slice(K.bestPrefix.length);
        if (!/^[a-zA-Z0-9_-]{1,32}$/.test(mapId) || /_100$/.test(mapId)) continue;
        var n = Number(lsGet(key));
        if (Number.isInteger(n) && n >= 0) best[mapId] = n;
      }
    } catch (_) {
      var sp = Number(lsGet(K.bestSpring));
      if (Number.isInteger(sp) && sp >= 0) best.spring = sp;
    }
    if (best.spring === undefined) {
      var rawSp = lsGet(K.bestSpring);
      if (rawSp !== null) {
        var nSp = Number(rawSp);
        if (Number.isInteger(nSp) && nSp >= 0) best.spring = nSp;
      }
    }
    return best;
  }

  // 직업 오픈 진행 기록: w = 도달한 최고 웨이브(0~30), c = 클리어한 최고 난이도(-1~6). 둘 다 비어 있으면 null
  function normProgress(o) {
    if (!isPlainObject(o)) return null;
    var w = Number(o.w), c = Number(o.c);
    if (!Number.isInteger(w) || w < 0 || w > 30) w = 0;
    if (!Number.isInteger(c) || c < -1 || c > 6) c = -1;
    if (w === 0 && c === -1) return null;
    return { w: w, c: c };
  }

  function readMain() {
    return {
      best: readBestMap(),
      nick: lsGet(K.nick),
      setupLast: (function () {
        var s = parse(lsGet(K.setupLast));
        if (s && s.mode === 'branch') {
          var copy = Object.assign({}, s);
          copy.mode = 'w30';
          return copy;
        }
        return s;
      })(),
      tut: lsGet(K.tut),
      pendingRank: parse(lsGet(K.pendingRank)),
      progress: normProgress(parse(lsGet(K.progress)))
    };
  }

  function mainSig() {
    var sLastSig = lsGet(K.setupLast);
    var pLast = parse(sLastSig);
    if (pLast && pLast.mode === 'branch') {
      var cLast = Object.assign({}, pLast);
      cLast.mode = 'w30';
      sLastSig = JSON.stringify(cLast);
    }
    return [
      JSON.stringify(readBestMap()),
      lsGet(K.nick),
      sLastSig,
      lsGet(K.tut),
      lsGet(K.pendingRank),
      JSON.stringify(normProgress(parse(lsGet(K.progress))))
    ].join('|');
  }

  function backupLocal() {
    var o = {
      at: new Date().toISOString(),
      best: readBestMap(),
      nick: lsGet(K.nick),
      setupLast: lsGet(K.setupLast),
      tut: lsGet(K.tut),
      pendingRank: lsGet(K.pendingRank),
      progress: lsGet(K.progress),
      run: lsGet(K.run),
      runBranch: lsGet(K.runBranch)
    };
    return lsSet(BAK, JSON.stringify(o));
  }

  function applyMain(m) {
    if (!isPlainObject(m)) return false;
    if (!backupLocal()) { toast('이 기기 기록을 백업하지 못해 불러오지 않았어요.'); return false; }
    if (isPlainObject(m.best)) {
      Object.keys(m.best).forEach(function (mapId) {
        if (!/^[a-zA-Z0-9_-]{1,32}$/.test(mapId) || /_100$/.test(mapId)) return;
        var n = Number(m.best[mapId]);
        if (Number.isInteger(n) && n >= 0) {
          var curBest = Number(lsGet(K.bestPrefix + mapId));
          if (Number.isInteger(curBest) && curBest > n) n = curBest;
          pinSet(K.bestPrefix + mapId, String(n));
        }
      });
    }
    if (m.nick != null) {
      var nk = normalizeNick(m.nick);
      if (isValidNick(nk)) pinSet(K.nick, nk);
    }
    if (isPlainObject(m.setupLast)) {
      var curSetup = parse(lsGet(K.setupLast));
      if (curSetup && curSetup.mode === 'branch') {
        var mergedSetup = Object.assign({}, m.setupLast, { mode: 'branch' });
        pinSet(K.setupLast, JSON.stringify(mergedSetup));
      } else {
        pinSet(K.setupLast, JSON.stringify(m.setupLast));
      }
    }
    if (m.tut === '1' || m.tut === 1 || m.tut === true) {
      pinSet(K.tut, '1');
    }
    if (isPlainObject(m.pendingRank) && Number(m.pendingRank.score) > 0 && typeof m.pendingRank.mapId === 'string' && m.pendingRank.mapId) {
      var curPend = parse(lsGet(K.pendingRank));
      if (!curPend || !(Number(curPend.score) >= Number(m.pendingRank.score))) pinSet(K.pendingRank, JSON.stringify(m.pendingRank));
    }
    var sp = normProgress(m.progress);
    if (sp) {
      var curRaw = parse(lsGet(K.progress));
      var cp = normProgress(curRaw) || { w: 0, c: -1 };
      var seen = (isPlainObject(curRaw) && Array.isArray(curRaw.seen)) ? curRaw.seen : [];
      pinSet(K.progress, JSON.stringify({ w: Math.max(cp.w, sp.w), c: Math.max(cp.c, sp.c), seen: seen }));
    }
    return true;
  }

  function canon(o) {
    if (Array.isArray(o)) return o.map(canon);
    if (o && typeof o === 'object') {
      var r = {};
      Object.keys(o).sort().forEach(function (k) { r[k] = canon(o[k]); });
      return r;
    }
    return o;
  }

  function normMainForCmp(m) {
    var best = {};
    if (m && isPlainObject(m.best)) {
      Object.keys(m.best).forEach(function (k) {
        var n = Number(m.best[k]);
        if (Number.isInteger(n) && n >= 0) best[k] = n;
      });
    }
    return {
      best: best,
      nick: (m && m.nick != null && String(m.nick) !== '') ? normalizeNick(m.nick) : null,
      setupLast: (m && isPlainObject(m.setupLast)) ? m.setupLast : null,
      tut: (m && (m.tut === '1' || m.tut === 1 || m.tut === true)) ? '1' : null,
      pendingRank: (m && isPlainObject(m.pendingRank)) ? m.pendingRank : null,
      progress: m ? normProgress(m.progress) : null
    };
  }

  function sameMain(a, b) {
    return JSON.stringify(canon(normMainForCmp(a))) === JSON.stringify(canon(normMainForCmp(b)));
  }

  function bestMax(m) {
    var mx = 0;
    if (!m || !isPlainObject(m.best)) return 0;
    Object.keys(m.best).forEach(function (k) {
      var n = Number(m.best[k]);
      if (Number.isFinite(n) && n > mx) mx = n;
    });
    return mx;
  }

  function isFresh(m) {
    if (!m) return true;
    return bestMax(m) === 0 && !m.nick && !m.setupLast && !m.tut && !m.pendingRank && !normProgress(m.progress);
  }

  function summary(m, savedAt) {
    if (!m || isFresh(m)) return '기록 없음(처음 상태)';
    var t = '최고 ' + bestMax(m).toLocaleString() + '점';
    if (m.nick && isValidNick(m.nick)) t += ' · 이름 ' + normalizeNick(m.nick);
    if (savedAt) {
      var d = new Date(savedAt);
      if (!isNaN(d)) t += ' · ' + (d.getMonth() + 1) + '/' + d.getDate() + ' ' + hhmm(d);
    }
    return t;
  }

  /* ---------- 앱 안 브라우저(카톡·네이버·인스타 등) 감지 → 바깥 브라우저로 보내기 ---------- */
  var UA = (navigator.userAgent || '');
  var IS_KAKAO = /KAKAOTALK/i.test(UA);
  var IS_INAPP = IS_KAKAO || /NAVER\(inapp|Instagram|FBAN|FBAV|FB_IAB|\bLine\/|DaumApps|; wv\)/i.test(UA);
  var IS_ANDROID = /Android/i.test(UA), IS_IOS = /iPhone|iPad|iPod/i.test(UA);
  function go(u) { if (typeof window.__csGo === 'function') window.__csGo(u); else window.location.href = u; }
  function returnUrl() { return location.origin + location.pathname + '?cs_login=1'; }
  function copyText(t, done) {
    function fallback() { try { window.prompt('이 주소를 길게 눌러 복사한 뒤 크롬(또는 사파리)에 붙여 넣으세요', t); } catch (_) {} done(false); }
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(function () { done(true); }, fallback); return; } } catch (_) {}
    fallback();
  }

  /* ---------- 화면 ---------- */
  function build() {
    var st = document.createElement('style');
    st.textContent =
      '.btn-cloud{font-size:12.5px!important;font-weight:800!important;padding:6px 10px!important;min-height:36px!important;min-width:36px!important;border-radius:9px!important;border:2px solid #6fd18a!important;color:#fff!important;background:#1f3d2a!important;cursor:pointer;line-height:1.2}' +
      '.btn-cloud.save{border-color:#ffd54a!important;background:#3f3512!important}' +
      '.btn-cloud.on{background:#2f7d4a!important}.btn-cloud.warn{border-color:#ff9a9a!important;background:#4a1f1f!important}' +
      '#cs-float{position:fixed;left:10px;bottom:10px;z-index:9998;font-size:15px!important;padding:10px 14px!important}' +
      '#cs-panel{max-height:85vh;overflow-y:auto;position:fixed;left:50%;transform:translateX(-50%);z-index:9999;width:min(340px,calc(100vw - 20px));box-sizing:border-box;background:#1c1e2b;color:#eee;border:1px solid rgba(255,255,255,.25);border-radius:12px;padding:14px;font:14px/1.5 system-ui,sans-serif;display:none}' +
      '#cs-panel.open{display:block}#cs-panel small{color:#aab;display:block;margin-top:6px;font-size:12px;white-space:pre-line}' +
      '#cs-panel button{font:700 14px system-ui,sans-serif;margin:8px 6px 0 0;padding:10px 13px;border-radius:8px;border:1px solid rgba(255,255,255,.3);background:#2b2f45;color:#fff;cursor:pointer}' +
      '#cs-panel button.pri{background:#2f7d4a;border-color:#6fd18a}#cs-panel button.warn{background:#6a2b2b;border-color:#e08a8a}' +
      '#cs-panel button#cs-x{position:absolute;top:8px;right:8px;margin:0;padding:4px 10px;min-height:30px;min-width:30px;font-size:12px;background:#3a3f5c}#cs-panel .cs-head{padding-right:74px}' +
      '#cs-toast{position:fixed;left:50%;bottom:70px;transform:translateX(-50%);z-index:10000;background:rgba(20,22,32,.95);color:#fff;border:1px solid #6fd18a;border-radius:999px;padding:10px 18px;font:700 14px system-ui,sans-serif;display:none;max-width:92vw;text-align:center}';
    document.head.appendChild(st);

    var slot = USE_HEADER ? document.getElementById('cloud-slot') : null;
    if (slot) {
      elLogin = document.createElement('button'); elLogin.type = 'button'; elLogin.className = 'btn-cloud'; elLogin.id = 'cs-login';
      elSave = document.createElement('button'); elSave.type = 'button'; elSave.className = 'btn-cloud save'; elSave.id = 'cs-save';
      elSave.textContent = '💾 저장';
      slot.appendChild(elLogin); slot.appendChild(elSave);
      elLogin.addEventListener('click', togglePanel);
      elSave.addEventListener('click', manualSave);
      panel = document.createElement('div'); panel.id = 'cs-panel';
      panel.style.top = '54px';
    } else {
      elFloat = document.createElement('button'); elFloat.type = 'button'; elFloat.className = 'btn-cloud'; elFloat.id = 'cs-float';
      elFloat.addEventListener('click', togglePanel); document.body.appendChild(elFloat);
      elLogin = elFloat; panel = document.createElement('div'); panel.id = 'cs-panel'; panel.style.bottom = '70px';
    }
    statusEl = document.createElement('div'); statusEl.className = 'cs-head'; infoEl = document.createElement('div'); actionsEl = document.createElement('div');
    var xb = document.createElement('button'); xb.type = 'button'; xb.id = 'cs-x'; xb.textContent = '✕ 닫기'; xb.addEventListener('click', closePanel);
    panel.appendChild(xb); panel.appendChild(statusEl); panel.appendChild(infoEl); panel.appendChild(actionsEl); document.body.appendChild(panel);
    document.addEventListener('pointerdown', function (e) {
      if (!panel.classList.contains('open')) return;
      var t = e.target;
      if (panel.contains(t) || (elLogin && elLogin.contains(t)) || (elSave && elSave.contains(t))) return;
      closePanel();
    }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePanel(); });
    toastEl = document.createElement('div'); toastEl.id = 'cs-toast'; document.body.appendChild(toastEl);
    render();
  }

  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.style.display = 'block';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.style.display = 'none'; }, 3000);
  }
  function closePanel() { if (panel) panel.classList.remove('open'); }
  function openPanel() {
    if (USE_HEADER && elSave && typeof elSave.getBoundingClientRect === 'function') {
      var r = elSave.getBoundingClientRect();
      if (r && r.bottom > 0) panel.style.top = Math.round(r.bottom + 8) + 'px';
    }
    panel.classList.add('open');
  }
  function togglePanel() {
    if (conflict) { showConflict(); return; }
    if (panel.classList.contains('open')) panel.classList.remove('open'); else openPanel();
  }
  function mkBtn(label, cls, fn) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    if (cls) b.className = cls;
    b.addEventListener('click', fn);
    actionsEl.appendChild(b);
    return b;
  }
  function say(msg, info) {
    if (statusEl) statusEl.textContent = msg;
    if (infoEl) {
      infoEl.textContent = '';
      if (info) {
        var s = document.createElement('small');
        s.textContent = info;
        infoEl.appendChild(s);
      }
    }
  }
  function setLoginLabel() {
    if (!elLogin) return;
    elLogin.classList.remove('on', 'warn');
    if (!session) elLogin.textContent = USE_HEADER ? '☁ 로그인' : '☁ 로그인하고 기록 보관';
    else if (conflict) { elLogin.textContent = '☁ 기록 선택!'; elLogin.classList.add('warn'); }
    else { elLogin.textContent = USE_HEADER ? '☁ 저장 중' : '☁ 기록 보관 중'; elLogin.classList.add('on'); }
  }

  function render() {
    if (!elLogin) return;
    setLoginLabel();
    actionsEl.textContent = '';
    if (!session) {
      say('로그인하면 최고 기록·설정·진행 중인 판이 서버에 보관돼요.', '로그인하지 않아도 이 브라우저에는 자동으로 저장돼요. 다른 폰이나 다른 브라우저로 이어 하려면 로그인이 필요해요.\n받는 정보: 이메일·이름(구글 계정), 게임 기록. 자세한 내용은 개인정보처리방침에 있어요.');
      mkBtn(IS_INAPP ? '구글로 로그인 (브라우저로 열기)' : '구글로 로그인', 'pri', login);
      var a = document.createElement('a'); a.href = '/privacy/'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = '개인정보처리방침'; a.style.cssText = 'color:#9cf;font-size:12px;margin-left:4px';
      actionsEl.appendChild(a);
      return;
    }
    if (conflict) return;
    say('☁ 로그인됨 — 기록과 판 진행이 서버에 자동으로 보관돼요.', '창을 닫거나 잠시 쉬면 자동으로 저장하고, "💾 저장"을 누르면 바로 저장해요.\n다른 폰에서 같은 계정으로 로그인하면 이어 할 수 있어요.');
    mkBtn('지금 저장', 'pri', function () { closePanel(); manualSave(); });
    mkBtn('서버에서 불러오기', '', function () { pullAsk(); });
    mkBtn('로그아웃', '', logout);
    mkBtn('서버 기록 지우기', 'warn', wipe);
  }

  /* ---------- 로그인 ---------- */
  function ensureSdk(cb) {
    if (sb) return cb(true);
    function make() { try { sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, detectSessionInUrl: true } }); cb(true); } catch (_) { cb(false); } }
    if (window.supabase && window.supabase.createClient) return make();
    var s = document.createElement('script'); s.src = CDN; s.async = true; s.onload = make;
    s.onerror = function () { say('저장 서버에 연결하지 못했어요. 게임은 그대로 할 수 있어요.'); cb(false); };
    document.head.appendChild(s);
  }
  function openOutside() {
    var url = returnUrl();
    if (IS_KAKAO) go('kakaotalk://web/openExternal?url=' + encodeURIComponent(url));
    else if (IS_ANDROID) go('intent://' + url.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;end');
    actionsEl.textContent = '';
    say(IS_IOS && !IS_KAKAO ? '이 앱 안에서는 구글 로그인이 불편해요. 아래 주소를 복사해서 사파리에 붙여 넣어 주세요.' : '크롬(기본 브라우저)으로 여는 중이에요. 열리지 않으면 아래 주소 복사를 눌러 주세요.',
        '그 브라우저에서 구글 계정만 고르면 로그인이 이어져요. 게임 기록은 서버에 보관되니 사라지지 않아요.');
    var b = mkBtn('주소 복사', 'pri', function () { copyText(url, function (ok) { b.textContent = ok ? '복사했어요 ✓' : '주소 복사'; }); });
    mkBtn('닫기', '', function () { render(); });
    openPanel();
  }
  function login() {
    if (IS_INAPP) { openOutside(); return; }
    ensureSdk(function (ok) {
      if (!ok) return;
      sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } })
        .then(function (r) { if (r && r.error) say('로그인을 시작하지 못했어요. 잠시 뒤 다시 눌러 주세요.'); })
        .catch(function () { say('로그인을 시작하지 못했어요. 잠시 뒤 다시 눌러 주세요.'); });
    });
  }
  function logout() { if (!sb) return; sb.auth.signOut().then(function () { session = null; conflict = null; pinned = {}; render(); say('로그아웃했어요. 이 기기의 기록은 그대로 있어요.'); }); }

  /* ---------- 서버 읽기·쓰기 ---------- */
  function validMain(d) {
    return !!(d && d.v === 2 && (d.best || d.nick || d.setupLast || d.tut || d.pendingRank || d.progress));
  }
  function validRun(d) {
    return !!(d && d.v === 2 && typeof d.run === 'string' && d.run.length > 2);
  }
  function fetchRow(game, cb) {
    sb.from('game_saves').select('data,updated_at').eq('game', game).maybeSingle()
      .then(function (r) {
        if (r.error) { cb(false); return; }
        var d = r.data ? r.data.data : null;
        var okFmt = (game === GAME_RUN || game === GAME_RUN_BRANCH) ? validRun(d) : validMain(d);
        cb(true, okFmt ? d : null, okFmt && r.data ? r.data.updated_at : null);
      })
      .catch(function () { cb(false); });
  }
  function upsertRow(game, data, cb) {
    sb.from('game_saves').upsert({ user_id: session.user.id, game: game, data: data, updated_at: new Date().toISOString() }, { onConflict: 'user_id,game' })
      .then(function (r) { cb(!r.error); }).catch(function () { cb(false); });
  }
  // onlyAt: 읽었던 저장 시각 그대로일 때만 지운다(그 사이 다른 기기가 새 판을 올렸으면 남긴다)
  function deleteRow(game, cb, onlyAt) {
    var q = sb.from('game_saves').delete().eq('user_id', session.user.id).eq('game', game);
    if (onlyAt) q = q.eq('updated_at', onlyAt);
    q.then(function (r) { if (cb) cb(!r.error); }).catch(function () { if (cb) cb(false); });
  }
  function pushMain(manual, cb) {
    if (!sb || !session || conflict) { if (cb) cb(false); return; }
    var m = readMain(), sig = mainSig();
    if (isFresh(m)) { if (cb) cb(true, true); return; }
    var data = {
      v: 2,
      best: m.best,
      nick: m.nick,
      setupLast: m.setupLast,
      tut: m.tut,
      pendingRank: m.pendingRank,
      progress: m.progress,
      savedAt: new Date().toISOString()
    };
    if (byteLen(JSON.stringify(data)) > MAX_BYTES) {
      say('기록이 너무 커서(50KB 초과) 서버에 올리지 못했어요.');
      toast('기록이 50KB를 넘어 서버에 올리지 못했어요.');
      if (cb) cb(false);
      return;
    }
    upsertRow(GAME, data, function (ok) { if (ok) mainSeen = sig; if (cb) cb(ok); });
  }
  function pushRun(manual, cb) {
    if (!sb || !session || conflict) { if (cb) cb(false); return; }
    var run = lsGet(K.run), sig = run || '';
    if (!run) {
      if (runPushed) {
        deleteRow(GAME_RUN, function (ok) { if (ok) { runPushed = false; runSeen = ''; } if (cb) cb(ok); });
      } else {
        runSeen = '';
        if (cb) cb(true, true);
      }
      return;
    }
    var runPayload = { v: 2, run: run, savedAt: new Date().toISOString() };
    if (byteLen(JSON.stringify(runPayload)) > MAX_BYTES) {
      say('판 진행 기록이 너무 커서(50KB 초과) 서버에 올리지 못했어요.');
      toast('판 진행 기록이 50KB를 넘어 서버에 올리지 못했어요.');
      if (cb) cb(false);
      return;
    }
    upsertRow(GAME_RUN, runPayload, function (ok) { if (ok) { runSeen = sig; runPushed = true; markPushed(GAME_RUN, run); } if (cb) cb(ok); });
  }
  function pushRunBranch(manual, cb) {
    if (!sb || !session || conflict) { if (cb) cb(false); return; }
    var run = lsGet(K.runBranch), sig = run || '';
    if (!run) {
      if (runBranchPushed) {
        deleteRow(GAME_RUN_BRANCH, function (ok) { if (ok) { runBranchPushed = false; runBranchSeen = ''; } if (cb) cb(ok); });
      } else {
        runBranchSeen = '';
        if (cb) cb(true, true);
      }
      return;
    }
    var runPayload = { v: 2, run: run, savedAt: new Date().toISOString() };
    if (byteLen(JSON.stringify(runPayload)) > MAX_BYTES) {
      say('갈래길 판 진행 기록이 너무 커서(50KB 초과) 서버에 올리지 못했어요.');
      toast('갈래길 판 진행 기록이 50KB를 넘어 서버에 올리지 못했어요.');
      if (cb) cb(false);
      return;
    }
    upsertRow(GAME_RUN_BRANCH, runPayload, function (ok) { if (ok) { runBranchSeen = sig; runBranchPushed = true; markPushed(GAME_RUN_BRANCH, run); } if (cb) cb(ok); });
  }
  function manualSave() {
    if (!session) {
      toast('이 브라우저에는 자동으로 저장되고 있어요. 서버에 보관하려면 로그인해 주세요.');
      render(); openPanel(); return;
    }
    if (conflict) { showConflict(); return; }
    var done = 0, bad = 0, empty = 0;
    function fin(ok, isEmpty) {
      done++;
      if (!ok) bad++;
      if (isEmpty) empty++;
      if (done === 3) {
        if (bad) toast('서버 저장에 실패한 부분이 있어요. 잠시 뒤 다시 눌러 주세요.');
        else if (empty === 3) toast('저장할 기록이 아직 없어요. 한 판 해 보세요.');
        else toast('☁ ' + hhmm() + ' 서버에 저장했어요' + (empty === 2 ? '' : ' (기록 + 판 진행)'));
      }
    }
    pushMain(true, fin);
    pushRun(true, fin);
    pushRunBranch(true, fin);
  }

  /* ---------- 불러오기·충돌 ---------- */
  function reloadSoon(msg) { installPinGuard(); say(msg + ' 화면을 다시 불러옵니다…'); setTimeout(function () { location.reload(); }, 700); }
  function pullAsk() {
    fetchRow(GAME, function (ok, main, at) {
      if (!ok) { toast('서버 기록을 읽지 못했어요.'); return; }
      fetchRow(GAME_RUN, function (ok2, run, at2) {
        if (!ok2) { toast('서버 기록을 읽지 못했어요.'); return; }
        fetchRow(GAME_RUN_BRANCH, function (ok3, runBranch, at3) {
          if (!ok3) { toast('서버 기록을 읽지 못했어요.'); return; }
          if (!main && !run && !runBranch) { toast('서버에 보관된 기록이 아직 없어요.'); return; }
          conflict = { manual: true, main: main, mainAt: at, run: run, runAt: at2, runBranch: runBranch, runBranchAt: at3 }; render(); showConflict();
        });
      });
    });
  }
  function showConflict() {
    if (!conflict) return;
    var c = conflict, local = readMain();
    actionsEl.textContent = ''; openPanel(); setLoginLabel();
    var lines = [];
    if (c.main) lines.push('[기록] 이 기기: ' + summary(local) + '\n서버: ' + summary(c.main, c.mainAt));
    if (c.run) lines.push('[30웨이브 판 진행] 서버에 하던 판이 있어요 (' + (c.runAt ? (function (d) { return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + hhmm(d); })(new Date(c.runAt)) : '시각 모름') + ')' + (lsGet(K.run) ? ' · 이 기기에도 하던 판이 있어요' : ''));
    if (c.runBranch) lines.push('[갈래길 판 진행] 서버에 하던 판이 있어요 (' + (c.runBranchAt ? (function (d) { return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + hhmm(d); })(new Date(c.runBranchAt)) : '시각 모름') + ')' + (lsGet(K.runBranch) ? ' · 이 기기에도 하던 판이 있어요' : ''));
    say(c.manual ? '서버에서 무엇을 불러올까요?' : '이 기기와 서버의 기록이 달라요. 어느 쪽을 쓸까요?', lines.join('\n\n'));
    if (c.main) {
      mkBtn(c.manual ? '서버 기록 불러오기' : '서버 기록 쓰기', 'pri', function () {
        if (!applyMain(c.main)) return;
        if (c.run) {
          if (!backupRunOnce()) { toast('30웨이브 하던 판을 백업하지 못해 진행 판은 불러오지 않았어요.'); }
          else pinSet(K.run, c.run.run);
        }
        if (c.runBranch) {
          if (!backupRunBranchOnce()) { toast('갈래길 하던 판을 백업하지 못해 진행 판은 불러오지 않았어요.'); }
          else pinSet(K.runBranch, c.runBranch.run);
        }
        conflict = null;
        reloadSoon('서버 기록을 불러왔어요.');
      });
    }
    if (!c.main && c.run) {
      mkBtn(c.runBranch ? '30웨이브 서버 판만 이어서 하기' : '서버의 판 이어서 하기', 'pri', function () {
        if (!backupRunOnce()) { toast('30웨이브 하던 판을 백업하지 못해 불러오지 않았어요.'); return; }
        pinSet(K.run, c.run.run);
        conflict = null;
        reloadSoon('30웨이브 서버 판을 불러왔어요. 이어하기 단추로 계속해요.');
      });
    }
    if (!c.main && c.runBranch) {
      mkBtn(c.run ? '갈래길 서버 판만 이어서 하기' : '갈래길 서버 판 이어서 하기', 'pri', function () {
        if (!backupRunBranchOnce()) { toast('갈래길 하던 판을 백업하지 못해 불러오지 않았어요.'); return; }
        pinSet(K.runBranch, c.runBranch.run);
        conflict = null;
        reloadSoon('갈래길 서버 판을 불러왔어요. 이어하기 단추로 계속해요.');
      });
    }
    if (!c.main && c.run && c.runBranch) {
      mkBtn('둘 다 서버 판 불러오기', 'pri', function () {
        if (!backupRunOnce() || !backupRunBranchOnce()) { toast('하던 판을 백업하지 못해 불러오지 않았어요.'); return; }
        pinSet(K.run, c.run.run);
        pinSet(K.runBranch, c.runBranch.run);
        conflict = null;
        reloadSoon('서버의 판들을 불러왔어요. 이어하기 단추로 계속해요.');
      });
    }
    if (c.main && !c.manual) {
      mkBtn('이 기기 기록으로 서버 덮어쓰기', 'warn', function () {
        conflict = null; mainSeen = null; render();
        pushMain(true, function (ok) { toast(ok ? '이 기기 기록을 서버에 저장했어요.' : '서버 저장에 실패했어요.'); });
      });
    }
    if (!c.main && !c.manual && ((c.run && lsGet(K.run)) || (c.runBranch && lsGet(K.runBranch)))) {
      mkBtn('이 기기의 판으로 서버 덮어쓰기', 'warn', function () {
        var keepRun = !!(c.run && lsGet(K.run)), keepBranch = !!(c.runBranch && lsGet(K.runBranch));
        conflict = null; runSeen = null; runBranchSeen = null; render();
        var left = (keepRun ? 1 : 0) + (keepBranch ? 1 : 0), bad = false;
        function fin(ok) { if (!ok) bad = true; if (--left === 0) toast(bad ? '서버 저장에 실패했어요.' : '이 기기의 판을 서버에 저장했어요.'); }
        if (keepRun) pushRun(true, fin);
        if (keepBranch) pushRunBranch(true, fin);
      });
    }
    mkBtn(c.manual ? '취소' : '나중에', '', function () { if (c.manual) conflict = null; render(); panel.classList.remove('open'); });
  }
  function markKey(game) { return 'zw_luck_defense_cloud_pushed_' + game; }
  function markValue(run) { return String(session && session.user && session.user.id) + '\n' + run; }
  function markPushed(game, run) { lsSet(markKey(game), markValue(run)); }
  // 이 기기에는 판이 없는데 서버 판이 '이 기기가 마지막으로 올린 그 판'이면, 여기서 끝난 판이므로 서버에서 지운다.
  function isEndedHere(game, row, localRun) {
    return !!(row && row.run && !localRun && lsGet(markKey(game)) === markValue(row.run));
  }
  function backupRunOnce() {
    var cur = lsGet(K.run);
    if (!cur) return true;
    var bak = parse(lsGet(BAK)) || {};
    bak.run = cur;
    bak.at = bak.at || new Date().toISOString();
    return lsSet(BAK, JSON.stringify(bak));
  }
  function backupRunBranchOnce() {
    var cur = lsGet(K.runBranch);
    if (!cur) return true;
    var bak = parse(lsGet(BAK)) || {};
    bak.runBranch = cur;
    bak.at = bak.at || new Date().toISOString();
    return lsSet(BAK, JSON.stringify(bak));
  }

  function firstSync() {
    var who = session && session.user && session.user.id;
    function same_user() { return !!(session && session.user && session.user.id === who); }
    fetchRow(GAME, function (ok, main, at) {
      if (!same_user()) return; /* 읽는 동안 로그아웃·계정 변경: 응답을 버린다 */
      if (!ok) { toast('서버 기록을 읽지 못했어요. 게임은 그대로 할 수 있어요.'); return; }
      fetchRow(GAME_RUN, function (ok2, run, at2) {
        if (!same_user()) return;
        if (!ok2) { toast('서버 기록을 읽지 못했어요. 게임은 그대로 할 수 있어요.'); return; }
        fetchRow(GAME_RUN_BRANCH, function (ok3, runBranch, at3) {
          if (!same_user()) return;
          if (!ok3) { toast('서버 기록을 읽지 못했어요. 게임은 그대로 할 수 있어요.'); return; }
          var local = readMain(), localRun = lsGet(K.run), localRunBranch = lsGet(K.runBranch);
          var needMain = false, needRun = false, needRunBranch = false;
          if (isEndedHere(GAME_RUN, run, localRun)) { deleteRow(GAME_RUN, null, at2); run = null; }
          if (isEndedHere(GAME_RUN_BRANCH, runBranch, localRunBranch)) { deleteRow(GAME_RUN_BRANCH, null, at3); runBranch = null; }
          if (run && run.run && run.run === localRun) { markPushed(GAME_RUN, localRun); runPushed = true; }
          if (runBranch && runBranch.run && runBranch.run === localRunBranch) { markPushed(GAME_RUN_BRANCH, localRunBranch); runBranchPushed = true; }
          if (main) {
            var same = sameMain(local, main);
            if (isFresh(local)) {
              if (!applyMain(main)) return;
              if (run && !localRun) pinSet(K.run, run.run);
              if (runBranch && !localRunBranch) pinSet(K.runBranch, runBranch.run);
              reloadSoon('서버 기록을 불러왔어요.');
              return;
            }
            if (!same) needMain = true;
          } else if (!isFresh(local)) {
            mainSeen = null;
          }
          if (run && run.run && run.run !== localRun) needRun = true;
          if (runBranch && runBranch.run && runBranch.run !== localRunBranch) needRunBranch = true;
          if (needMain || needRun || needRunBranch) {
            conflict = {
              manual: false,
              main: needMain ? main : null,
              mainAt: at,
              run: needRun ? run : null,
              runAt: at2,
              runBranch: needRunBranch ? runBranch : null,
              runBranchAt: at3
            };
            render(); showConflict(); return;
          }
          mainSeen = null; runSeen = null; runBranchSeen = null; render(); toast('☁ 로그인됐어요. 기록이 자동으로 서버에 보관돼요.');
        });
      });
    });
  }

  function wipe() {
    if (!window.confirm('서버에 보관된 이 게임 기록(판 진행 포함)을 지울까요? (이 기기의 기록은 그대로 남아요)')) return;
    deleteRow(GAME, function (a) {
      deleteRow(GAME_RUN, function (b) {
        deleteRow(GAME_RUN_BRANCH, function (c) {
          runPushed = false; runBranchPushed = false;
          toast(a && b && c ? '서버 기록을 지웠어요.' : '지우지 못한 부분이 있어요.');
        });
      });
    });
  }

  /* ---------- 변화 감시 ---------- */
  function watch() {
    setInterval(function () {
      if (!session || conflict) return;
      var sig = mainSig();
      if (mainSeen === null || sig !== mainSeen) { clearTimeout(mainTimer); mainTimer = setTimeout(function () { pushMain(false); }, 3000); }
      var run = lsGet(K.run) || '';
      if (run !== runSeen) { clearTimeout(runTimer); runTimer = setTimeout(function () { pushRun(false); }, 8000); }
      var runBranch = lsGet(K.runBranch) || '';
      if (runBranch !== runBranchSeen) { clearTimeout(runBranchTimer); runBranchTimer = setTimeout(function () { pushRunBranch(false); }, 8000); }
    }, 4000);
    function flush() {
      if (!session || conflict) return;
      if (mainSig() !== mainSeen) pushMain(false);
      if ((lsGet(K.run) || '') !== runSeen) pushRun(false);
      if ((lsGet(K.runBranch) || '') !== runBranchSeen) pushRunBranch(false);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) flush(); });
    window.addEventListener('pagehide', flush);
  }

  function onSession(s) {
    var was = session; session = s || null;
    if (session && !was) { render(); firstSync(); }
    else if (!session && was) render();
  }

  function start() {
    build(); watch();
    var auto = /[?&]cs_login=1(&|$)/.test(location.search);
    if (auto) { try { history.replaceState(null, '', location.pathname + location.hash); } catch (_) {} }
    var back = /[?&#](code|access_token)=/.test(location.search + location.hash);
    if (auto && !IS_INAPP && !lsGet(TOKEN_KEY)) { setTimeout(login, 300); return; }
    if (!lsGet(TOKEN_KEY) && !back) return;
    ensureSdk(function (ok) {
      if (!ok) return;
      sb.auth.onAuthStateChange(function (_e, s) { onSession(s); });
      sb.auth.getSession().then(function (r) { onSession(r && r.data ? r.data.session : null); });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
