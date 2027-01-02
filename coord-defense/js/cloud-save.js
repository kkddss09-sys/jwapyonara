/*
 * [레고 조각] js/cloud-save.js — 구글 로그인 클라우드 저장 (운빨 디펜스 cloud-save.js 방식)
 * 입력: localStorage(coord_defense_save_v1, coord_defense_diff_v1, coord_defense_endless_v1, coord_defense_settings_v1, coord_defense_run_v1), window.supabase(로그인 시만 동적 로드)
 * 출력: window.CoordCloudSave ({ openPanel, closePanel, manualSave, pullAsk, logout, wipe, getState, subscribe, bindBus }), #cloud-slot 로그인/저장 단추, #cs-panel
 * 표: public.game_saves (user_id, game, data jsonb <= 50KB)
 *   - game = 'coord_defense'     : 영구 기록(경험치·레벨·난이도 해금·메달·최고 웨이브·무한 최고·설정)
 *   - game = 'coord_defense_run' : 하던 판(run-save)
 * 켜고 끄기: index.html에서 이 줄을 빼거나 bus.setEnabled('cloudSave', false) 시 클라우드 UI/동기화 없이 로컬 저장만으로 돈다
 */
(function (root) {
  'use strict';

  var PFX = 'coord_defense';
  var SB_URL = 'https://houqpzuwbdmzhkdruxmo.supabase.co';
  var SB_KEY = 'sb_publishable_9GjdOgkxZZquoKwhePNSUw_LaWdckts';
  var CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
  var TOKEN_KEY = 'sb-houqpzuwbdmzhkdruxmo-auth-token';
  var GAME = PFX;
  var GAME_NAME_RE = /^[a-z0-9_]{1,30}$/;
  var MAX_BYTES = 51200;

  var K = {
    rpg: 'coord_defense_save_v1',
    diff: 'coord_defense_diff_v1',
    endless: 'coord_defense_endless_v1',
    settings: 'coord_defense_settings_v1',
    score: 'coord_defense_score_v1',
    growth: 'coord_defense_growth_v1',
    run: 'coord_defense_run_v1'
  };

  var RUN_SLOTS = [
    { id: 'run', game: PFX + '_run', lsKey: K.run, bakKey: 'run', label: '진행 판', tooBigMsg: '판 진행 기록', seen: null, pushed: false, timer: null, at: null }
  ];
  var BAK = PFX + '_cloudbak';
  var OWNER_KEY = PFX + '_cloud_owner';
  var WIPE_PAUSED_KEY = PFX + '_cloud_wiped_uid';

  var sb = null, session = null, conflict = null, mainSeen = null, mainAt = null;
  var mainTimer = null;
  var syncReady = false;
  var syncGen = 0;
  var conflictPending = false;
  var enabled = true;
  var listeners = [];
  var elSlot, elLogin, elSave, elFloat, panel, statusEl, actionsEl, infoEl, toastEl;

  function lsGet(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (_) { return false; } }
  function lsRemove(k) { try { localStorage.removeItem(k); return true; } catch (_) { return false; } }
  function getOwner() { return lsGet(OWNER_KEY); }
  function setOwner(uid) { return uid ? lsSet(OWNER_KEY, String(uid)) : lsRemove(OWNER_KEY); }
  function sessionUid(s) { return s && s.user && s.user.id ? String(s.user.id) : null; }
  function isWipePaused() {
    var uid = sessionUid(session);
    return Boolean(uid && lsGet(WIPE_PAUSED_KEY) === uid);
  }
  function setWipePaused(uid) { return uid ? lsSet(WIPE_PAUSED_KEY, String(uid)) : false; }
  function clearWipePaused() { return lsRemove(WIPE_PAUSED_KEY); }
  function hasLocalRunData() { return RUN_SLOTS.some(function (s) { return !!lsGet(s.lsKey); }); }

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
  function isPlainObject(v) { return !!(v && typeof v === 'object' && !Array.isArray(v)); }
  function nonNegInt(v, max) {
    var n = Number(v);
    if (!isFinite(n) || n < 0) return 0;
    n = Math.floor(n);
    return max !== undefined && n > max ? max : n;
  }
  function isValidGameName(g) { return GAME_NAME_RE.test(String(g || '')); }

  function notify() {
    var st = getState();
    listeners.forEach(function (fn) { try { fn(st); } catch (_) {} });
  }

  /* ---------- 기록 읽기·정규화·합치기 (실제 저장 칸) ---------- */
  function normRpg(o) {
    if (!isPlainObject(o)) return null;
    var xp = nonNegInt(o.xp, 1e7);
    var games = nonNegInt(o.games, 1e7);
    var wins = nonNegInt(o.wins, 1e7);
    var best = nonNegInt(o.best, 1e7);
    var job = typeof o.job === 'string' ? o.job.slice(0, 40) : '';
    if (xp === 0 && games === 0 && wins === 0 && best === 0 && !job) return null;
    return { v: 1, xp: xp, games: games, wins: wins, best: best, job: job };
  }

  function normDiff(o) {
    if (!isPlainObject(o)) return null;
    var lastDiff = typeof o.lastDiff === 'string' && o.lastDiff ? o.lastDiff.slice(0, 24) : 'normal';
    var cleared = {};
    if (isPlainObject(o.cleared)) {
      Object.keys(o.cleared).forEach(function (k) {
        if (o.cleared[k] === true) cleared[k] = true;
      });
    }
    var medals = {};
    if (isPlainObject(o.medals)) {
      Object.keys(o.medals).forEach(function (j) {
        if (!isPlainObject(o.medals[j])) return;
        var row = {};
        Object.keys(o.medals[j]).forEach(function (d) {
          if (o.medals[j][d] === true) row[d] = true;
        });
        if (Object.keys(row).length) medals[j] = row;
      });
    }
    var bestWave = {};
    if (isPlainObject(o.bestWave)) {
      Object.keys(o.bestWave).forEach(function (d) {
        var w = nonNegInt(o.bestWave[d], 1e5);
        if (w > 0) bestWave[d] = w;
      });
    }
    if (!Object.keys(cleared).length && !Object.keys(medals).length && !Object.keys(bestWave).length && lastDiff === 'normal') {
      return null;
    }
    return { v: 1, lastDiff: lastDiff, cleared: cleared, medals: medals, bestWave: bestWave };
  }

  function normEndless(o) {
    if (!isPlainObject(o)) return null;
    var bestOverall = nonNegInt(o.bestOverall, 1e5);
    var bestByDiff = {};
    if (isPlainObject(o.bestByDiff)) {
      Object.keys(o.bestByDiff).forEach(function (d) {
        var w = nonNegInt(o.bestByDiff[d], 1e5);
        if (w > 0) bestByDiff[d] = w;
      });
    }
    if (bestOverall === 0 && !Object.keys(bestByDiff).length) return null;
    return { v: 1, bestOverall: bestOverall, bestByDiff: bestByDiff };
  }

  function normSettings(o) {
    if (!isPlainObject(o)) return null;
    var out = {};
    Object.keys(o).forEach(function (k) {
      var v = o[k];
      if (typeof v === 'string' || (typeof v === 'number' && isFinite(v)) || typeof v === 'boolean') {
        out[k] = v;
      }
    });
    return Object.keys(out).length ? out : null;
  }

  function normScore(o) {
    if (!isPlainObject(o)) return null;
    var best = {};
    if (isPlainObject(o.best)) {
      Object.keys(o.best).forEach(function (d) {
        var s = nonNegInt(o.best[d], 1e9);
        if (s > 0) best[String(d).slice(0, 24)] = s;
      });
    }
    if (!Object.keys(best).length) return null;
    var bestWave = {};
    if (isPlainObject(o.bestWave)) {
      Object.keys(o.bestWave).forEach(function (d) {
        var w = nonNegInt(o.bestWave[d], 99999);
        if (w >= 1) bestWave[String(d).slice(0, 24)] = w;
      });
    }
    return Object.keys(bestWave).length ? { v: 1, best: best, bestWave: bestWave } : { v: 1, best: best };
  }

  function normGrowth(o) {
    if (!isPlainObject(o)) return null;
    var atk = nonNegInt(o.atk, 100);
    var coin = nonNegInt(o.coin, 100);
    var hp = nonNegInt(o.hp, 100);
    if (atk === 0 && coin === 0 && hp === 0) return null;
    return { v: 1, atk: atk, coin: coin, hp: hp };
  }

  function readMain() {
    return {
      rpg: normRpg(parse(lsGet(K.rpg))),
      diff: normDiff(parse(lsGet(K.diff))),
      endless: normEndless(parse(lsGet(K.endless))),
      settings: normSettings(parse(lsGet(K.settings))),
      score: normScore(parse(lsGet(K.score))),
      growth: normGrowth(parse(lsGet(K.growth)))
    };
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

  function mainSig() {
    return JSON.stringify(canon(readMain()));
  }

  function normMainForCmp(m) {
    return {
      rpg: m ? normRpg(m.rpg) : null,
      diff: m ? normDiff(m.diff) : null,
      endless: m ? normEndless(m.endless) : null,
      settings: m ? normSettings(m.settings) : null,
      score: m ? normScore(m.score) : null,
      growth: m ? normGrowth(m.growth) : null
    };
  }

  function sameMain(a, b) {
    return JSON.stringify(canon(normMainForCmp(a))) === JSON.stringify(canon(normMainForCmp(b)));
  }

  function isFresh(m) {
    if (!m) return true;
    var n = normMainForCmp(m);
    return !n.rpg && !n.diff && !n.endless && !n.settings && !n.score && !n.growth;
  }

  function countMedals(diff) {
    if (!diff || !isPlainObject(diff.medals)) return 0;
    var cnt = 0;
    Object.keys(diff.medals).forEach(function (j) {
      if (!isPlainObject(diff.medals[j])) return;
      Object.keys(diff.medals[j]).forEach(function (d) {
        if (diff.medals[j][d]) cnt++;
      });
    });
    return cnt;
  }

  function summary(m, savedAt) {
    if (!m || isFresh(m)) return '기록 없음(처음 상태)';
    var n = normMainForCmp(m);
    var parts = [];
    if (n.rpg) parts.push('경험치 ' + n.rpg.xp.toLocaleString() + ' · ' + n.rpg.wins + '승');
    var mc = countMedals(n.diff);
    if (mc > 0) parts.push('메달 ' + mc + '개');
    if (n.endless && n.endless.bestOverall > 10) parts.push('무한 ' + n.endless.bestOverall + 'W');
    if (!parts.length) parts.push('설정 저장됨');
    if (savedAt) {
      var d = new Date(savedAt);
      if (!isNaN(d)) parts.push((d.getMonth() + 1) + '/' + d.getDate() + ' ' + hhmm(d));
    }
    return parts.join(' · ');
  }

  function backupLocal() {
    var o = {
      at: new Date().toISOString(),
      rpg: lsGet(K.rpg),
      diff: lsGet(K.diff),
      endless: lsGet(K.endless),
      settings: lsGet(K.settings),
      score: lsGet(K.score),
      growth: lsGet(K.growth)
    };
    RUN_SLOTS.forEach(function (s) { o[s.bakKey] = lsGet(s.lsKey); });
    return lsSet(BAK, JSON.stringify(o));
  }

  function applyMain(m) {
    if (!isPlainObject(m)) return false;
    if (!backupLocal()) { toast('이 기기 기록을 백업하지 못해 불러오지 않았어요.'); return false; }

    var srvRpg = normRpg(m.rpg);
    if (srvRpg) {
      var curRpg = normRpg(parse(lsGet(K.rpg)));
      var mergedRpg = curRpg ? {
        v: 1,
        xp: Math.max(curRpg.xp, srvRpg.xp),
        games: Math.max(curRpg.games, srvRpg.games),
        wins: Math.max(curRpg.wins, srvRpg.wins),
        best: Math.max(curRpg.best, srvRpg.best),
        job: srvRpg.job || curRpg.job
      } : srvRpg;
      pinSet(K.rpg, JSON.stringify(mergedRpg));
    }

    var srvDiff = normDiff(m.diff);
    if (srvDiff) {
      var curDiff = normDiff(parse(lsGet(K.diff))) || { v: 1, lastDiff: 'normal', cleared: {}, medals: {}, bestWave: {} };
      var mergedCleared = Object.assign({}, curDiff.cleared, srvDiff.cleared);
      var mergedMedals = {};
      [curDiff.medals, srvDiff.medals].forEach(function (src) {
        Object.keys(src).forEach(function (j) {
          if (!mergedMedals[j]) mergedMedals[j] = {};
          Object.keys(src[j]).forEach(function (d) { if (src[j][d]) mergedMedals[j][d] = true; });
        });
      });
      var mergedBest = Object.assign({}, curDiff.bestWave);
      Object.keys(srvDiff.bestWave).forEach(function (d) {
        mergedBest[d] = Math.max(mergedBest[d] || 0, srvDiff.bestWave[d]);
      });
      pinSet(K.diff, JSON.stringify({
        v: 1,
        lastDiff: srvDiff.lastDiff || curDiff.lastDiff,
        cleared: mergedCleared,
        medals: mergedMedals,
        bestWave: mergedBest
      }));
    }

    var srvEnd = normEndless(m.endless);
    if (srvEnd) {
      var curEnd = normEndless(parse(lsGet(K.endless))) || { v: 1, bestOverall: 0, bestByDiff: {} };
      var mergedEndByDiff = Object.assign({}, curEnd.bestByDiff);
      Object.keys(srvEnd.bestByDiff).forEach(function (d) {
        mergedEndByDiff[d] = Math.max(mergedEndByDiff[d] || 0, srvEnd.bestByDiff[d]);
      });
      pinSet(K.endless, JSON.stringify({
        v: 1,
        bestOverall: Math.max(curEnd.bestOverall, srvEnd.bestOverall),
        bestByDiff: mergedEndByDiff
      }));
    }

    var srvSet = normSettings(m.settings);
    if (srvSet) {
      var curSet = normSettings(parse(lsGet(K.settings))) || {};
      pinSet(K.settings, JSON.stringify(Object.assign({}, curSet, srvSet)));
    }

    var srvScore = normScore(m.score);
    if (srvScore) {
      var curScore = normScore(parse(lsGet(K.score))) || { v: 1, best: {} };
      var mergedScoreBest = Object.assign({}, curScore.best);
      var mergedBestWave = Object.assign({}, curScore.bestWave || {});
      Object.keys(srvScore.best).forEach(function (d) {
        var curVal = mergedScoreBest[d] || 0;
        var srvVal = srvScore.best[d];
        var srvW = srvScore.bestWave && srvScore.bestWave[d];
        if (srvVal > curVal) {
          mergedScoreBest[d] = srvVal;
          if (srvW) mergedBestWave[d] = srvW;
          else delete mergedBestWave[d];
        } else if (srvVal === curVal && !mergedBestWave[d] && srvW) {
          mergedBestWave[d] = srvW;
        }
      });
      var outScore = Object.keys(mergedBestWave).length
        ? { v: 1, best: mergedScoreBest, bestWave: mergedBestWave }
        : { v: 1, best: mergedScoreBest };
      pinSet(K.score, JSON.stringify(outScore));
    }

    var srvGrowth = normGrowth(m.growth);
    if (srvGrowth) {
      pinSet(K.growth, JSON.stringify(srvGrowth));
    }
    return true;
  }

  function clearAllLocalRecords() {
    pinned = {};
    lsRemove(K.rpg);
    lsRemove(K.diff);
    lsRemove(K.endless);
    lsRemove(K.settings);
    lsRemove(K.score);
    lsRemove(K.growth);
    RUN_SLOTS.forEach(function (s) {
      lsRemove(s.lsKey);
      lsRemove(markKey(s.game));
    });
  }

  function replaceLocalWithServer(main, runs) {
    if (!backupLocal()) { toast('이 기기 기록을 백업하지 못해 바꾸지 않았어요.'); return false; }
    clearAllLocalRecords();
    if (isPlainObject(main)) {
      var r = normRpg(main.rpg); if (r) pinSet(K.rpg, JSON.stringify(r));
      var d = normDiff(main.diff); if (d) pinSet(K.diff, JSON.stringify(d));
      var e = normEndless(main.endless); if (e) pinSet(K.endless, JSON.stringify(e));
      var st = normSettings(main.settings); if (st) pinSet(K.settings, JSON.stringify(st));
      var sc = normScore(main.score); if (sc) pinSet(K.score, JSON.stringify(sc));
      var gr = normGrowth(main.growth); if (gr) pinSet(K.growth, JSON.stringify(gr));
    }
    if (runs) {
      RUN_SLOTS.forEach(function (s) {
        if (runs[s.id] && runs[s.id].data && runs[s.id].data.run) {
          pinSet(s.lsKey, runs[s.id].data.run);
        }
      });
    }
    return true;
  }

  /* ---------- 앱 안 브라우저(카톡·네이버·인스타 등) 감지 → 바깥 브라우저로 보내기 ---------- */
  var UA = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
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
      '.cloud-slot{display:flex;gap:6px;justify-content:center;align-items:center;flex-wrap:wrap;width:100%;margin:0 0 6px;flex-shrink:0}' +
      '.cloud-slot:empty{display:none}' +
      '.btn-cloud{font-size:12px!important;font-weight:800!important;padding:6px 10px!important;min-height:36px!important;min-width:36px!important;border-radius:10px!important;border:2px solid #6fd18a!important;color:#fff!important;background:#1f3d2a!important;cursor:pointer;line-height:1.2;white-space:nowrap}' +
      '.btn-cloud.save{border-color:#ffd54a!important;background:#3f3512!important}' +
      '.btn-cloud.on{background:#2f7d4a!important}.btn-cloud.warn{border-color:#ff9a9a!important;background:#4a1f1f!important}' +
      '.is-low .cloud-slot{margin-bottom:4px}.is-low .btn-cloud{min-height:34px!important;padding:5px 9px!important;font-size:11.5px!important}' +
      '#cs-float{position:fixed;left:10px;bottom:10px;z-index:9998;font-size:14px!important;padding:8px 12px!important}' +
      '#cs-panel{max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);overflow-y:auto;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:9999;width:min(340px,calc(100vw - 20px));box-sizing:border-box;background:#1c1e2b;color:#eee;border:1.5px solid rgba(255,255,255,.3);border-radius:14px;padding:14px;font:13.5px/1.5 system-ui,sans-serif;display:none;box-shadow:0 12px 32px rgba(0,0,0,.6)}' +
      '#cs-panel.open{display:block}#cs-panel small{color:#cbd5e1;display:block;margin-top:6px;font-size:12px;white-space:pre-line}' +
      '#cs-panel .cs-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;align-items:center}' +
      '#cs-panel button{font:700 13.5px system-ui,sans-serif;margin:0;padding:9px 12px;min-height:40px;border-radius:9px;border:1px solid rgba(255,255,255,.3);background:#2b2f45;color:#fff;cursor:pointer}' +
      '#cs-panel button.pri{background:#2f7d4a;border-color:#6fd18a}#cs-panel button.warn{background:#6a2b2b;border-color:#e08a8a}' +
      '#cs-panel button#cs-x{position:absolute;top:8px;right:8px;margin:0;padding:4px 10px;min-height:30px;min-width:30px;font-size:12px;background:#3a3f5c}#cs-panel .cs-head{padding-right:70px;font-weight:800}' +
      '#cs-toast{position:fixed;left:50%;bottom:64px;transform:translateX(-50%);z-index:10000;background:rgba(20,22,32,.95);color:#fff;border:1px solid #6fd18a;border-radius:999px;padding:9px 16px;font:700 13px system-ui,sans-serif;display:none;max-width:calc(100vw - 24px);text-align:center}';
    document.head.appendChild(st);

    elSlot = document.getElementById('cloud-slot');
    if (elSlot) {
      elLogin = document.createElement('button'); elLogin.type = 'button'; elLogin.className = 'btn-cloud'; elLogin.id = 'cs-login';
      elSave = document.createElement('button'); elSave.type = 'button'; elSave.className = 'btn-cloud save'; elSave.id = 'cs-save';
      elSave.textContent = '💾 저장';
      elSlot.appendChild(elLogin); elSlot.appendChild(elSave);
      elLogin.addEventListener('click', togglePanel);
      elSave.addEventListener('click', manualSave);
    } else {
      elFloat = document.createElement('button'); elFloat.type = 'button'; elFloat.className = 'btn-cloud'; elFloat.id = 'cs-float';
      elFloat.addEventListener('click', togglePanel); document.body.appendChild(elFloat);
      elLogin = elFloat;
    }

    panel = document.createElement('div'); panel.id = 'cs-panel';
    statusEl = document.createElement('div'); statusEl.className = 'cs-head';
    infoEl = document.createElement('div');
    actionsEl = document.createElement('div'); actionsEl.className = 'cs-actions';
    var xb = document.createElement('button'); xb.type = 'button'; xb.id = 'cs-x'; xb.textContent = '✕ 닫기'; xb.addEventListener('click', closePanel);
    panel.appendChild(xb); panel.appendChild(statusEl); panel.appendChild(infoEl); panel.appendChild(actionsEl);
    document.body.appendChild(panel);

    document.addEventListener('pointerdown', function (e) {
      if (!panel.classList.contains('open')) return;
      var t = e.target;
      if (panel.contains(t) || (elLogin && elLogin.contains(t)) || (elSave && elSave.contains(t))) return;
      if (t && t.closest && t.closest('[data-cs-keep-open]')) return;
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
    if (!enabled) return;
    if (conflict) { showConflict(); return; }
    render();
    if (panel) panel.classList.add('open');
  }
  function togglePanel() {
    if (!enabled) return;
    if (conflict) { showConflict(); return; }
    if (panel && panel.classList.contains('open')) panel.classList.remove('open'); else openPanel();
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
    if (!session) elLogin.textContent = elSlot ? '☁ 로그인' : '☁ 로그인하고 기록 보관';
    else if (conflict) { elLogin.textContent = '☁ 기록 선택!'; elLogin.classList.add('warn'); }
    else { elLogin.textContent = elSlot ? '☁ 저장 중' : '☁ 기록 보관 중'; elLogin.classList.add('on'); }
  }

  function render() {
    if (!elLogin) return;
    if (elSlot) elSlot.style.display = enabled ? '' : 'none';
    if (elFloat) elFloat.style.display = enabled ? '' : 'none';
    setLoginLabel();
    notify();
    if (!actionsEl) return;
    actionsEl.textContent = '';
    if (!session) {
      say('로그인하면 경험치·메달·최고 기록·진행 중인 판이 서버에 보관돼요.', '로그인하지 않아도 이 브라우저에는 자동으로 저장돼요. 다른 폰이나 다른 브라우저로 이어 하려면 로그인이 필요해요.\n받는 정보: 이메일·이름(구글 계정), 게임 기록. 자세한 내용은 개인정보처리방침에 있어요.');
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
    mkBtn('닫기', '', function () { render(); closePanel(); });
    if (panel) panel.classList.add('open');
  }

  function login() {
    if (!enabled) return;
    if (IS_INAPP) { openOutside(); return; }
    ensureSdk(function (ok) {
      if (!ok) return;
      sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } })
        .then(function (r) { if (r && r.error) say('로그인을 시작하지 못했어요. 잠시 뒤 다시 눌러 주세요.'); })
        .catch(function () { say('로그인을 시작하지 못했어요. 잠시 뒤 다시 눌러 주세요.'); });
    });
  }

  function resetSyncState() {
    clearTimeout(mainTimer);
    mainTimer = null;
    conflict = null;
    mainSeen = null;
    mainAt = null;
    syncReady = false;
    conflictPending = false;
    pinned = {};
    syncGen += 1;
    RUN_SLOTS.forEach(function (s) {
      clearTimeout(s.timer);
      s.timer = null;
      s.seen = null;
      s.pushed = false;
      s.at = null;
    });
  }

  function logout() {
    if (!sb) return;
    sb.auth.signOut().then(function () {
      clearWipePaused();
      resetSyncState();
      session = null;
      render();
      say('로그아웃했어요. 이 기기의 기록은 그대로 있어요.');
    });
  }

  /* ---------- 서버 읽기·쓰기 ---------- */
  function validMain(d) {
    return !!(d && d.v === 2 && (d.rpg || d.diff || d.endless || d.settings));
  }
  function validRun(d) {
    return !!(d && d.v === 2 && typeof d.run === 'string' && d.run.length > 2);
  }
  function isConflictErr(err) {
    if (!err) return false;
    if (String(err.code || '') === '23505') return true;
    return /duplicate|unique|conflict/i.test(String(err.message || ''));
  }

  function fetchRow(game, cb) {
    if (!isValidGameName(game)) { cb(false); return; }
    sb.from('game_saves').select('data,updated_at').eq('game', game).maybeSingle()
      .then(function (r) {
        if (r.error) { cb(false); return; }
        var d = r.data ? r.data.data : null;
        var isRun = RUN_SLOTS.some(function (s) { return s.game === game; });
        var okFmt = isRun ? validRun(d) : validMain(d);
        cb(true, okFmt ? d : null, okFmt && r.data ? r.data.updated_at : null);
      })
      .catch(function () { cb(false); });
  }

  function saveRow(game, data, expectedAt, cb) {
    if (!isValidGameName(game) || !session) { if (cb) cb('error'); return; }
    var newAt = new Date().toISOString();
    if (expectedAt) {
      sb.from('game_saves')
        .update({ data: data, updated_at: newAt })
        .eq('user_id', session.user.id)
        .eq('game', game)
        .eq('updated_at', expectedAt)
        .select('updated_at')
        .then(function (r) {
          if (r.error) { cb('error'); return; }
          if (!r.data || !r.data.length) { cb('conflict'); return; }
          cb('ok', (r.data[0] && r.data[0].updated_at) || newAt);
        })
        .catch(function () { cb('error'); });
    } else {
      sb.from('game_saves')
        .insert({ user_id: session.user.id, game: game, data: data, updated_at: newAt })
        .select('updated_at')
        .then(function (r) {
          if (r.error) { cb(isConflictErr(r.error) ? 'conflict' : 'error'); return; }
          cb('ok', (r.data && r.data[0] && r.data[0].updated_at) || newAt);
        })
        .catch(function () { cb('error'); });
    }
  }

  // onlyAt: 읽었던 저장 시각 그대로일 때만 지운다(그 사이 다른 기기가 새 판을 올렸으면 남긴다)
  function deleteRow(game, cb, onlyAt) {
    if (!isValidGameName(game)) { if (cb) cb(false); return; }
    var q = sb.from('game_saves').delete().eq('user_id', session.user.id).eq('game', game);
    if (onlyAt) q = q.eq('updated_at', onlyAt);
    q.then(function (r) { if (cb) cb(!r.error); }).catch(function () { if (cb) cb(false); });
  }

  function openConflictFromServer() {
    if (!enabled || !sb || !session || conflict || conflictPending) return;
    conflictPending = true;
    var who = sessionUid(session), gen = syncGen;
    function validCtx() { return gen === syncGen && sessionUid(session) === who; }
    fetchRow(GAME, function (ok, main, at) {
      if (!validCtx()) { conflictPending = false; return; }
      if (!ok) { conflictPending = false; toast('서버 기록을 읽지 못했어요.'); return; }
      fetchAllRunSlots(function (okRuns, runs) {
        conflictPending = false;
        if (!validCtx()) return;
        if (!okRuns) { toast('서버 기록을 읽지 못했어요.'); return; }
        var local = readMain(), needMain = false, needRuns = {};
        if (main && !sameMain(local, main)) needMain = true;
        RUN_SLOTS.forEach(function (s) {
          var r = runs[s.id], localRun = lsGet(s.lsKey);
          if (r && r.data && r.data.run && r.data.run !== localRun) needRuns[s.id] = r;
        });
        if (!needMain && !Object.keys(needRuns).length) {
          mainAt = at || null;
          mainSeen = mainSig();
          RUN_SLOTS.forEach(function (s) {
            var r = runs[s.id];
            s.at = r ? r.at : null;
            s.seen = lsGet(s.lsKey) || '';
            s.pushed = Boolean(r && r.data && r.data.run);
          });
          return;
        }
        conflict = {
          manual: false,
          accountMismatch: false,
          main: needMain ? main : null,
          mainAt: at,
          runs: needRuns
        };
        render();
        showConflict();
      });
    });
  }

  function pushMain(manual, cb) {
    if (!enabled || !sb || !session || conflict || !syncReady) { if (cb) cb(false); return; }
    if (!manual && isWipePaused()) { if (cb) cb(true, true); return; }
    var m = readMain(), sig = mainSig();
    if (isFresh(m)) { if (cb) cb(true, true); return; }
    var data = {
      v: 2,
      rpg: m.rpg,
      diff: m.diff,
      endless: m.endless,
      settings: m.settings,
      score: m.score,
      growth: m.growth,
      savedAt: new Date().toISOString()
    };
    if (byteLen(JSON.stringify(data)) > MAX_BYTES) {
      say('기록이 너무 커서(50KB 초과) 서버에 올리지 못했어요.');
      toast('기록이 50KB를 넘어 서버에 올리지 못했어요.');
      if (cb) cb(false);
      return;
    }
    saveRow(GAME, data, mainAt, function (status, savedAt) {
      if (status === 'ok') {
        mainSeen = sig;
        mainAt = savedAt;
        setOwner(sessionUid(session));
        if (manual) clearWipePaused();
        if (cb) cb(true);
      } else if (status === 'conflict') {
        openConflictFromServer();
        if (cb) cb(false, false, true);
      } else {
        mainSeen = null;
        if (cb) cb(false);
      }
    });
  }

  function pushRunSlot(slot, manual, cb) {
    if (!enabled || !sb || !session || conflict || !syncReady) { if (cb) cb(false); return; }
    if (!manual && isWipePaused()) { if (cb) cb(true, true); return; }
    var run = lsGet(slot.lsKey), sig = run || '';
    if (!run) {
      if (slot.pushed) {
        deleteRow(slot.game, function (ok) {
          if (ok) { slot.pushed = false; slot.seen = ''; slot.at = null; }
          else { slot.seen = null; }
          if (cb) cb(ok);
        }, slot.at);
      } else {
        slot.seen = '';
        if (cb) cb(true, true);
      }
      return;
    }
    var runPayload = { v: 2, run: run, savedAt: new Date().toISOString() };
    if (byteLen(JSON.stringify(runPayload)) > MAX_BYTES) {
      say(slot.tooBigMsg + '이 너무 커서(50KB 초과) 서버에 올리지 못했어요.');
      toast(slot.tooBigMsg + '이 50KB를 넘어 서버에 올리지 못했어요.');
      if (cb) cb(false);
      return;
    }
    saveRow(slot.game, runPayload, slot.at, function (status, savedAt) {
      if (status === 'ok') {
        slot.seen = sig;
        slot.pushed = true;
        slot.at = savedAt;
        markPushed(slot.game, run);
        setOwner(sessionUid(session));
        if (manual) clearWipePaused();
        if (cb) cb(true);
      } else if (status === 'conflict') {
        openConflictFromServer();
        if (cb) cb(false, false, true);
      } else {
        slot.seen = null;
        if (cb) cb(false);
      }
    });
  }

  function manualSave() {
    if (!enabled) return;
    if (!session) {
      toast('이 브라우저에는 자동으로 저장되고 있어요. 서버에 보관하려면 로그인해 주세요.');
      render();
      if (panel) panel.classList.add('open');
      return;
    }
    if (conflict) { showConflict(); return; }
    if (!syncReady) { toast('서버와 맞추는 중이에요. 잠시 뒤 다시 눌러 주세요.'); return; }
    var total = 1 + RUN_SLOTS.length, done = 0, bad = 0, empty = 0, hadConflict = false;
    function fin(ok, isEmpty, isConflict) {
      done++;
      if (isConflict) hadConflict = true;
      else if (!ok) bad++;
      if (isEmpty) empty++;
      if (done === total) {
        if (hadConflict) return;
        if (bad) toast('서버 저장에 실패한 부분이 있어요. 잠시 뒤 다시 눌러 주세요.');
        else if (empty === total) toast('저장할 기록이 아직 없어요. 한 판 해 보세요.');
        else toast('☁ ' + hhmm() + ' 서버에 저장했어요' + (empty === RUN_SLOTS.length ? '' : ' (기록 + 판 진행)'));
      }
    }
    pushMain(true, fin);
    RUN_SLOTS.forEach(function (s) { pushRunSlot(s, true, fin); });
  }

  /* ---------- 불러오기·충돌 ---------- */
  function reloadSoon(msg) { installPinGuard(); say(msg + ' 화면을 다시 불러옵니다…'); setTimeout(function () { location.reload(); }, 700); }

  function fetchAllRunSlots(cb) {
    var runs = {}, idx = 0;
    function next() {
      if (idx >= RUN_SLOTS.length) { cb(true, runs); return; }
      var s = RUN_SLOTS[idx++];
      fetchRow(s.game, function (ok, data, at) {
        if (!ok) { cb(false, runs); return; }
        if (data) runs[s.id] = { data: data, at: at };
        next();
      });
    }
    next();
  }

  function pullAsk() {
    if (!enabled || !sb || !session) return;
    fetchRow(GAME, function (ok, main, at) {
      if (!ok) { toast('서버 기록을 읽지 못했어요.'); return; }
      fetchAllRunSlots(function (okRuns, runs) {
        if (!okRuns) { toast('서버 기록을 읽지 못했어요.'); return; }
        var hasRun = RUN_SLOTS.some(function (s) { return !!runs[s.id]; });
        if (!main && !hasRun) { toast('서버에 보관된 기록이 아직 없어요.'); return; }
        conflict = { manual: true, main: main, mainAt: at, runs: runs };
        render();
        showConflict();
      });
    });
  }

  function showConflict() {
    if (!conflict) return;
    var c = conflict, local = readMain(), runs = c.runs || {};
    var activeRunSlots = RUN_SLOTS.filter(function (s) { return !!runs[s.id]; });
    actionsEl.textContent = '';
    if (panel) panel.classList.add('open');
    setLoginLabel();
    notify();

    var lines = [];
    if (c.accountMismatch) {
      lines.push('[이 기기 (다른 계정)] ' + summary(local) + (hasLocalRunData() ? ' · 하던 판 있음' : ''));
      lines.push('[이 계정 서버] ' + (c.main ? summary(c.main, c.mainAt) : '기록 없음(빈 새 기록)'));
      activeRunSlots.forEach(function (s) {
        var r = runs[s.id];
        lines.push('[' + s.label + '] 이 계정 서버에 하던 판이 있어요 (' + (r.at ? (function (d) { return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + hhmm(d); })(new Date(r.at)) : '시각 모름') + ')');
      });
      say('다른 계정의 기록이 이 기기에 남아 있어요. 이 계정 기록으로 바꿀까요?', lines.join('\n\n'));

      var switchLabel = (c.main || activeRunSlots.length > 0) ? '이 계정 서버 기록 쓰기' : '빈 새 기록으로 시작하기';
      mkBtn(switchLabel, 'pri', function () {
        if (!replaceLocalWithServer(c.main, c.runs)) return;
        clearWipePaused();
        setOwner(sessionUid(session));
        mainAt = c.mainAt || null;
        RUN_SLOTS.forEach(function (s) { s.at = (c.runs && c.runs[s.id]) ? c.runs[s.id].at : null; });
        conflict = null;
        syncReady = true;
        reloadSoon(c.main || activeRunSlots.length > 0 ? '이 계정 서버 기록을 불러왔어요.' : '빈 새 기록으로 시작해요.');
      });
      mkBtn('로그아웃', '', logout);
      mkBtn('나중에', '', function () { render(); closePanel(); });
      return;
    }

    if (c.main) lines.push('[기록] 이 기기: ' + summary(local) + '\n서버: ' + summary(c.main, c.mainAt));
    activeRunSlots.forEach(function (s) {
      var r = runs[s.id];
      lines.push('[' + s.label + '] 서버에 하던 판이 있어요 (' + (r.at ? (function (d) { return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + hhmm(d); })(new Date(r.at)) : '시각 모름') + ')' + (lsGet(s.lsKey) ? ' · 이 기기에도 하던 판이 있어요' : ''));
    });
    say(c.manual ? '서버에서 무엇을 불러올까요?' : '이 기기와 서버의 기록이 달라요. 어느 쪽을 쓸까요?', lines.join('\n\n'));

    if (c.main) {
      mkBtn(c.manual ? '서버 기록 불러오기' : '서버 기록 쓰기', 'pri', function () {
        if (!applyMain(c.main)) return;
        clearWipePaused();
        setOwner(sessionUid(session));
        if (c.mainAt !== undefined) mainAt = c.mainAt;
        activeRunSlots.forEach(function (s) {
          if (!backupRunSlotOnce(s)) { toast(s.label + ' 하던 판을 백업하지 못해 진행 판은 불러오지 않았어요.'); }
          else {
            pinSet(s.lsKey, runs[s.id].data.run);
            s.at = runs[s.id].at;
          }
        });
        conflict = null;
        syncReady = true;
        reloadSoon('서버 기록을 불러왔어요.');
      });
    }
    if (!c.main && activeRunSlots.length > 0) {
      activeRunSlots.forEach(function (s) {
        mkBtn('서버의 판 이어서 하기', 'pri', function () {
          if (!backupRunSlotOnce(s)) { toast(s.label + ' 하던 판을 백업하지 못해 불러오지 않았어요.'); return; }
          pinSet(s.lsKey, runs[s.id].data.run);
          s.at = runs[s.id].at;
          clearWipePaused();
          setOwner(sessionUid(session));
          conflict = null;
          syncReady = true;
          reloadSoon('서버 판을 불러왔어요. 이어하기 단추로 계속해요.');
        });
      });
    }
    if (c.main && !c.manual) {
      mkBtn('이 기기 기록으로 서버 덮어쓰기', 'warn', function () {
        clearWipePaused();
        setOwner(sessionUid(session));
        if (c.mainAt !== undefined) mainAt = c.mainAt;
        conflict = null; mainSeen = null; syncReady = true; render();
        pushMain(true, function (ok) { toast(ok ? '이 기기 기록을 서버에 저장했어요.' : '서버 저장에 실패했어요.'); });
      });
    }
    var localConflictSlots = activeRunSlots.filter(function (s) { return !!lsGet(s.lsKey); });
    if (!c.main && !c.manual && localConflictSlots.length > 0) {
      mkBtn('이 기기의 판으로 서버 덮어쓰기', 'warn', function () {
        clearWipePaused();
        setOwner(sessionUid(session));
        conflict = null;
        syncReady = true;
        localConflictSlots.forEach(function (s) {
          s.seen = null;
          if (runs[s.id]) s.at = runs[s.id].at;
        });
        render();
        var left = localConflictSlots.length, bad = false;
        function fin(ok) { if (!ok) bad = true; if (--left === 0) toast(bad ? '서버 저장에 실패했어요.' : '이 기기의 판을 서버에 저장했어요.'); }
        localConflictSlots.forEach(function (s) { pushRunSlot(s, true, fin); });
      });
    }
    mkBtn(c.manual ? '취소' : '나중에', '', function () {
      if (c.manual) conflict = null;
      render();
      closePanel();
    });
  }

  function markKey(game) { return PFX + '_cloud_pushed_' + game; }
  function markValue(run) { return String(session && session.user && session.user.id) + '\n' + run; }
  function markPushed(game, run) { lsSet(markKey(game), markValue(run)); }

  // 이 기기에는 판이 없는데 서버 판이 '이 기기가 마지막으로 올린 그 판'이면, 여기서 끝난 판이므로 서버에서 지운다.
  function isEndedHere(game, row, localRun) {
    return !!(row && row.run && !localRun && lsGet(markKey(game)) === markValue(row.run));
  }

  function backupRunSlotOnce(slot) {
    var cur = lsGet(slot.lsKey);
    if (!cur) return true;
    var bak = parse(lsGet(BAK)) || {};
    bak[slot.bakKey] = cur;
    bak.at = bak.at || new Date().toISOString();
    return lsSet(BAK, JSON.stringify(bak));
  }

  function firstSync() {
    var who = sessionUid(session);
    var gen = syncGen;
    function same_user() { return gen === syncGen && sessionUid(session) === who; }
    fetchRow(GAME, function (ok, main, at) {
      if (!same_user()) return;
      if (!ok) { toast('서버 기록을 읽지 못했어요. 게임은 그대로 할 수 있어요.'); return; }
      fetchAllRunSlots(function (okRuns, runs) {
        if (!same_user()) return;
        if (!okRuns) { toast('서버 기록을 읽지 못했어요. 게임은 그대로 할 수 있어요.'); return; }
        var local = readMain(), owner = getOwner();
        var hasLocalData = !isFresh(local) || hasLocalRunData();
        if (owner && owner !== who && hasLocalData) {
          backupLocal();
          conflict = {
            manual: false,
            accountMismatch: true,
            prevOwner: owner,
            main: main,
            mainAt: at,
            runs: runs
          };
          render();
          showConflict();
          return;
        }
        mainAt = at || null;
        var needMain = false, needRuns = {};
        RUN_SLOTS.forEach(function (s) {
          var r = runs[s.id], localRun = lsGet(s.lsKey);
          s.at = r ? r.at : null;
          if (r && isEndedHere(s.game, r.data, localRun)) {
            deleteRow(s.game, null, r.at);
            runs[s.id] = null;
            r = null;
            s.at = null;
          }
          if (r && r.data && r.data.run && r.data.run === localRun) { markPushed(s.game, localRun); s.pushed = true; }
        });
        if (main) {
          var same = sameMain(local, main);
          if (isFresh(local)) {
            if (!applyMain(main)) return;
            setOwner(who);
            RUN_SLOTS.forEach(function (s) { if (runs[s.id] && !lsGet(s.lsKey)) pinSet(s.lsKey, runs[s.id].data.run); });
            reloadSoon('서버 기록을 불러왔어요.');
            return;
          }
          if (!same) needMain = true;
        } else if (!isFresh(local)) {
          mainSeen = null;
        }
        RUN_SLOTS.forEach(function (s) {
          var r = runs[s.id], localRun = lsGet(s.lsKey);
          if (r && r.data && r.data.run && r.data.run !== localRun) needRuns[s.id] = r;
        });
        if (needMain || Object.keys(needRuns).length > 0) {
          conflict = {
            manual: false,
            accountMismatch: false,
            main: needMain ? main : null,
            mainAt: at,
            runs: needRuns
          };
          render();
          showConflict();
          return;
        }
        setOwner(who);
        mainSeen = main ? mainSig() : null;
        RUN_SLOTS.forEach(function (s) { s.seen = runs[s.id] ? (lsGet(s.lsKey) || '') : null; });
        syncReady = true;
        render();
        toast('☁ 로그인됐어요. 기록이 자동으로 서버에 보관돼요.');
      });
    });
  }

  function wipe() {
    if (!window.confirm('서버에 보관된 이 게임 기록(판 진행 포함)을 지울까요? (이 기기의 기록은 그대로 남아요)')) return;
    var uid = sessionUid(session);
    var left = 1 + RUN_SLOTS.length, allOk = true;
    function fin(ok) {
      if (!ok) allOk = false;
      if (--left === 0) {
        mainAt = null;
        clearTimeout(mainTimer);
        mainTimer = null;
        mainSeen = mainSig();
        if (allOk && uid) setWipePaused(uid);
        RUN_SLOTS.forEach(function (s) {
          clearTimeout(s.timer);
          s.timer = null;
          s.pushed = false;
          s.at = null;
          s.seen = lsGet(s.lsKey) || '';
        });
        toast(allOk ? '서버 기록을 지웠어요. 지금 저장을 누르기 전에는 자동으로 올리지 않아요.' : '지우지 못한 부분이 있어요.');
      }
    }
    deleteRow(GAME, fin);
    RUN_SLOTS.forEach(function (s) { deleteRow(s.game, fin); });
  }

  /* ---------- 변화 감시 ---------- */
  function watch() {
    setInterval(function () {
      if (!enabled || !session || conflict || !syncReady || isWipePaused()) return;
      var sig = mainSig();
      if (mainSeen === null || sig !== mainSeen) { clearTimeout(mainTimer); mainTimer = setTimeout(function () { pushMain(false); }, 3000); }
      RUN_SLOTS.forEach(function (s) {
        var run = lsGet(s.lsKey) || '';
        if (run !== s.seen) { clearTimeout(s.timer); s.timer = setTimeout(function () { pushRunSlot(s, false); }, 8000); }
      });
    }, 4000);

    function flush() {
      if (!enabled || !session || conflict || !syncReady || isWipePaused()) return;
      if (mainSig() !== mainSeen) pushMain(false);
      RUN_SLOTS.forEach(function (s) {
        if ((lsGet(s.lsKey) || '') !== s.seen) pushRunSlot(s, false);
      });
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) flush(); });
    window.addEventListener('pagehide', flush);
  }

  function onSession(s) {
    var prevUid = sessionUid(session);
    var nextUid = sessionUid(s);
    if (prevUid === nextUid) {
      if (s && session) session = s;
      return;
    }
    resetSyncState();
    session = s || null;
    render();
    if (session) firstSync();
  }

  function getState() {
    return {
      enabled: enabled,
      loggedIn: Boolean(session),
      conflict: Boolean(conflict),
      label: !session ? '☁ 로그인' : (conflict ? '☁ 기록 선택!' : '☁ 저장 중')
    };
  }

  function subscribe(fn) {
    if (typeof fn !== 'function') return function () {};
    listeners.push(fn);
    return function () {
      var idx = listeners.indexOf(fn);
      if (idx !== -1) listeners.splice(idx, 1);
    };
  }

  function bindBus(bus) {
    if (!bus) return;
    enabled = bus.isEnabled('cloudSave');
    render();
    bus.on('module:toggled', function (e) {
      if (e.payload && e.payload.module === 'cloudSave') {
        enabled = Boolean(e.payload.enabled);
        if (!enabled) closePanel();
        render();
      }
    });
  }

  function start() {
    build();
    watch();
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

  var api = {
    GAME: GAME,
    RUN_SLOTS: RUN_SLOTS,
    TOKEN_KEY: TOKEN_KEY,
    MAX_BYTES: MAX_BYTES,
    K: K,
    openPanel: openPanel,
    closePanel: closePanel,
    manualSave: manualSave,
    pullAsk: pullAsk,
    login: login,
    logout: logout,
    wipe: wipe,
    getState: getState,
    subscribe: subscribe,
    bindBus: bindBus
  };
  root.CoordCloudSave = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;

  if (typeof document !== 'undefined' && typeof window !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
