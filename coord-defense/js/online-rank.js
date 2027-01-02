/*
 * [레고 조각] js/online-rank.js — 통합(7난이도 합치기·전체/오늘/어제) 온라인 순위 통신·닉네임·점수·웨이브 검사
 * 입력: createOnlineRank({ apiBase, fetch, storage, location, timeoutMs })
 *       fetchRank(diffId, period) · fetchMerged(period) · submitScore({ diffId, name, score, wave, daily }) · getSavedNick() · saveNick(name)
 * 출력: globalThis.CoordOnlineRank ({ createOnlineRank, isValidNick, normalizeNick, isValidDiffId, getGameKey, mapError, DEFAULT_API_BASE, DIFF_IDS, PERIOD_IDS, NICK_RE })
 * 저장 칸: localStorage 'zw_coord_defense_nick' (닉네임), 'zw_rank_api' (localhost 전용 API 덮어쓰기)
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('onlineRank', false) 시 순위 기능만 빠지고 게임은 그대로 돈다
 */
(function (root) {
  'use strict';

  var DEFAULT_API_BASE = 'https://jwapyonara-rank.kkddss09.workers.dev';
  var DIFF_IDS = ['easy', 'normal', 'hard', 'hell', 'nightmare', 'calamity', 'apocalypse'];
  var PERIOD_IDS = ['all', 'today', 'yesterday'];
  var NICK_RE = /^[가-힣A-Za-z0-9_]{2,8}$/;
  var NICK_KEY = 'zw_coord_defense_nick';
  var API_OVERRIDE_KEY = 'zw_rank_api';
  var TIMEOUT_MS = 8000;
  var MAX_SCORE = 99999999;
  var MAX_WAVE = 99999;

  function normalizeNick(name) {
    return String(name == null ? '' : name).trim();
  }

  function isValidNick(name) {
    return NICK_RE.test(normalizeNick(name));
  }

  function isValidDiffId(diffId) {
    return DIFF_IDS.indexOf(String(diffId || '')) !== -1;
  }

  function getGameKey(diffId) {
    var id = isValidDiffId(diffId) ? String(diffId) : 'normal';
    return 'coord-defense-' + id;
  }

  function mapError(errMsg, fallback) {
    var s = String(errMsg == null ? '' : errMsg).trim();
    if (s === '없는 게임이에요.') return '순위판을 준비하고 있어요.';
    if (s) return s;
    return fallback || '요청을 처리하지 못했어요.';
  }

  function safeGetStorage(opts) {
    if (opts && opts.storage !== undefined) return opts.storage;
    try {
      return root.localStorage || null;
    } catch (_) {
      return null;
    }
  }

  function resolveApiBase(opts, storage) {
    if (opts && typeof opts.apiBase === 'string' && opts.apiBase.trim()) {
      return opts.apiBase.trim().replace(/\/+$/, '');
    }
    var loc = opts && opts.location !== undefined
      ? opts.location
      : (typeof root.location !== 'undefined' ? root.location : null);
    var host = loc && loc.hostname ? String(loc.hostname) : '';
    if (host === 'localhost' || host === '127.0.0.1') {
      try {
        var custom = storage && storage.getItem ? storage.getItem(API_OVERRIDE_KEY) : '';
        if (typeof custom === 'string' && custom.trim()) {
          return custom.trim().replace(/\/+$/, '');
        }
      } catch (_) {}
    }
    return DEFAULT_API_BASE;
  }

  function fetchJsonWithTimeout(fetchFn, url, init, timeoutMs) {
    var ms = typeof timeoutMs === 'number' && timeoutMs > 0 ? timeoutMs : TIMEOUT_MS;
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var reqInit = Object.assign({}, init || {});
    if (controller && !reqInit.signal) {
      reqInit.signal = controller.signal;
    }

    return new Promise(function (resolve, reject) {
      var settled = false;
      var timer = setTimeout(function () {
        if (settled) return;
        settled = true;
        if (controller) {
          try { controller.abort(); } catch (_) {}
        }
        var err = new Error('timeout');
        err.isTimeout = true;
        reject(err);
      }, ms);

      Promise.resolve()
        .then(function () { return fetchFn(url, reqInit); })
        .then(function (res) {
          return parseJsonSafe(res).then(function (data) {
            return { res: res, data: data };
          });
        })
        .then(function (out) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          resolve(out);
        })
        .catch(function (err) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          reject(err);
        });
    });
  }

  function parseJsonSafe(res) {
    if (!res || typeof res.json !== 'function') return Promise.resolve(null);
    return res.json().catch(function () { return null; });
  }

  function createOnlineRank(options) {
    var opts = options || {};
    var storage = safeGetStorage(opts);
    var apiBase = resolveApiBase(opts, storage);
    var fetchFn = opts.fetch !== undefined
      ? opts.fetch
      : (typeof root.fetch === 'function' ? root.fetch.bind(root) : null);
    var timeoutMs = typeof opts.timeoutMs === 'number' && opts.timeoutMs > 0 ? opts.timeoutMs : TIMEOUT_MS;

    function getSavedNick() {
      try {
        var v = storage && storage.getItem ? storage.getItem(NICK_KEY) : '';
        return typeof v === 'string' ? v : '';
      } catch (_) {
        return '';
      }
    }

    function saveNick(name) {
      var clean = normalizeNick(name);
      if (!isValidNick(clean)) return false;
      try {
        if (!storage || typeof storage.setItem !== 'function') return false;
        storage.setItem(NICK_KEY, clean);
        return true;
      } catch (_) {
        return false;
      }
    }

    function parseWave(v) {
      if (v === undefined || v === null || v === '') return null;
      var n = Number(v);
      return Number.isInteger(n) && n >= 1 && n <= MAX_WAVE ? n : null;
    }

    function fetchRank(diffId, period) {
      if (!isValidDiffId(diffId)) {
        return Promise.resolve({ ok: false, error: '알 수 없는 난이도예요.' });
      }
      if (typeof fetchFn !== 'function') {
        return Promise.resolve({ ok: false, error: '네트워크를 사용할 수 없어요.' });
      }
      var isDaily = period === 'today' || period === 'yesterday';
      var gameKey = getGameKey(diffId);
      var url = apiBase + '/api/rank?game=' + encodeURIComponent(gameKey) +
        (isDaily ? '&day=' + encodeURIComponent(period) : '') +
        '&t=' + Date.now();

      return fetchJsonWithTimeout(fetchFn, url, { method: 'GET', cache: 'no-store' }, timeoutMs)
        .then(function (out) {
          var res = out.res;
          var data = out.data;
          if (!res || !res.ok || !data || data.error) {
            return {
              ok: false,
              error: mapError(data && data.error, '순위를 불러오지 못했어요.')
            };
          }
          // 옛 서버는 일별 순위 미지원 게임에 { day: null, top: [] }를 돌려준다
          if (isDaily && data.day === null) {
            return {
              ok: true,
              diffId: String(diffId),
              game: gameKey,
              pending: true,
              top: []
            };
          }
          var rawTop = Array.isArray(data.top) ? data.top.slice(0, 10) : [];
          var top = rawTop.map(function (item) {
            return {
              name: String(item && item.name != null ? item.name : ''),
              score: Math.max(0, Math.floor(Number(item && item.score) || 0)),
              wave: parseWave(item && item.turns)
            };
          });
          return {
            ok: true,
            diffId: String(diffId),
            game: gameKey,
            pending: false,
            top: top
          };
        })
        .catch(function (err) {
          if (err && (err.isTimeout || err.name === 'AbortError')) {
            return { ok: false, error: '서버 응답이 너무 늦어요. 잠시 후 다시 시도해 주세요.' };
          }
          return { ok: false, error: '순위를 불러오지 못했어요.' };
        });
    }

    function fetchMerged(period) {
      var p = (period === undefined || period === null || period === '') ? 'all' : String(period);
      if (PERIOD_IDS.indexOf(p) === -1) {
        return Promise.resolve({ ok: false, error: '알 수 없는 기간이에요.' });
      }
      if (typeof fetchFn !== 'function') {
        return Promise.resolve({ ok: false, error: '네트워크를 사용할 수 없어요.' });
      }

      return Promise.all(DIFF_IDS.map(function (diffId) {
        return fetchRank(diffId, p);
      })).then(function (results) {
        // 7개 난이도 중 하나라도 실패하면 반쪽 순위를 보여주지 않고 전체 실패 처리
        for (var i = 0; i < results.length; i++) {
          if (!results[i] || !results[i].ok) {
            return {
              ok: false,
              error: (results[i] && results[i].error) || '순위를 불러오지 못했어요.'
            };
          }
        }
        if (p === 'today' || p === 'yesterday') {
          for (var j = 0; j < results.length; j++) {
            if (results[j].pending) {
              return { ok: true, period: p, pending: true, top: [] };
            }
          }
        }

        // 닉네임마다 가장 높은 점수 하나만 남긴다
        var bestByNick = Object.create(null);   // "toString" 같은 닉네임도 빠지지 않게
        results.forEach(function (res) {
          (res.top || []).forEach(function (item) {
            if (!item || !item.name) return;
            var prev = bestByNick[item.name];
            var entry = {
              name: item.name,
              score: item.score,
              diffId: res.diffId,
              wave: item.wave != null ? item.wave : null
            };
            if (!prev || entry.score > prev.score) {
              bestByNick[item.name] = entry;
            }
          });
        });

        var merged = Object.keys(bestByNick).map(function (nick) {
          return bestByNick[nick];
        });
        merged.sort(function (a, b) {
          return b.score - a.score;
        });

        return {
          ok: true,
          period: p,
          pending: false,
          top: merged.slice(0, 10)
        };
      });
    }

    function submitScore(payload) {
      var p = payload || {};
      var diffId = p.diffId;
      if (!isValidDiffId(diffId)) {
        return Promise.resolve({ ok: false, error: '알 수 없는 난이도예요.' });
      }
      var nick = normalizeNick(p.name);
      if (!isValidNick(nick)) {
        return Promise.resolve({ ok: false, error: '닉네임은 2~8자(한글·영문·숫자·_)만 돼요.' });
      }
      var numScore = Number(p.score);
      var cleanScore = Math.floor(numScore);
      if (!isFinite(numScore) || cleanScore < 1 || cleanScore > MAX_SCORE) {
        return Promise.resolve({ ok: false, error: '올릴 수 있는 점수가 없어요.' });
      }
      if (typeof fetchFn !== 'function') {
        return Promise.resolve({ ok: false, error: '네트워크를 사용할 수 없어요.' });
      }

      saveNick(nick);
      var gameKey = getGameKey(diffId);
      var url = apiBase + '/api/rank';
      var reqObj = {
        game: gameKey,
        name: nick,
        score: cleanScore
      };
      var cleanWave = parseWave(p.wave);
      if (cleanWave !== null) {
        reqObj.turns = cleanWave;
      }
      if (p.daily === true) {
        reqObj.daily = true;
      }
      var body = JSON.stringify(reqObj);

      return fetchJsonWithTimeout(fetchFn, url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: body
      }, timeoutMs)
        .then(function (out) {
          var res = out.res;
          var data = out.data;
          if (!res || !res.ok || !data || data.ok === false || data.error) {
            return {
              ok: false,
              error: mapError(data && data.error, '점수를 올리지 못했어요.')
            };
          }
          var rankNum = data.rank != null && isFinite(Number(data.rank)) ? Number(data.rank) : null;
          var dayRankNum = data.dayRank != null && isFinite(Number(data.dayRank)) ? Number(data.dayRank) : null;
          var resScore = data.score != null && isFinite(Number(data.score)) ? Number(data.score) : cleanScore;
          return {
            ok: true,
            diffId: String(diffId),
            game: gameKey,
            rank: rankNum,
            dayRank: dayRankNum,
            score: resScore
          };
        })
        .catch(function (err) {
          if (err && (err.isTimeout || err.name === 'AbortError')) {
            return { ok: false, error: '서버 응답이 너무 늦어요. 잠시 후 다시 시도해 주세요.' };
          }
          return { ok: false, error: '점수를 올리지 못했어요.' };
        });
    }

    return {
      apiBase: apiBase,
      NICK_KEY: NICK_KEY,
      TIMEOUT_MS: timeoutMs,
      getSavedNick: getSavedNick,
      saveNick: saveNick,
      fetchRank: fetchRank,
      fetchMerged: fetchMerged,
      submitScore: submitScore
    };
  }

  var api = {
    DEFAULT_API_BASE: DEFAULT_API_BASE,
    DIFF_IDS: DIFF_IDS,
    PERIOD_IDS: PERIOD_IDS,
    NICK_RE: NICK_RE,
    NICK_KEY: NICK_KEY,
    TIMEOUT_MS: TIMEOUT_MS,
    normalizeNick: normalizeNick,
    isValidNick: isValidNick,
    isValidDiffId: isValidDiffId,
    getGameKey: getGameKey,
    mapError: mapError,
    createOnlineRank: createOnlineRank
  };

  root.CoordOnlineRank = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
