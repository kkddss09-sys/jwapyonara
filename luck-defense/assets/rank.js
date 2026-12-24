(function (global) {
  'use strict';

  var DEFAULT_API = 'https://jwapyonara-rank.kkddss09.workers.dev';
  var DEFAULT_MAP_ID = 'spring';
  var SENT_KEY = 'zw_luck_defense_rank_sent';
  var NAME_RE = /^[가-힣A-Za-z0-9_]{2,8}$/;
  var TIMEOUT_MS = 10000;
  var customApiBase = '';

  var MODE_GAME_IDS = {
    w100: 'luck-defense-100',
    inf: 'luck-defense-inf',
    branch: 'luck-defense-branch',
    reverse: 'luck-defense-reverse'
  };

  function rankGameId(mapId, mode) {
    if (mode && Object.prototype.hasOwnProperty.call(MODE_GAME_IDS, mode)) {
      return MODE_GAME_IDS[mode];
    }
    var m = String(mapId || DEFAULT_MAP_ID).trim() || DEFAULT_MAP_ID;
    return 'luck-defense-' + m;
  }

  function rankGameIdForRules(mode, rulesVersion, mapId) {
    var rv = Number(rulesVersion);
    if (mode === 'branch') {
      return (rv >= 5) ? 'luck-defense-branch-v5' : 'luck-defense-branch';
    }
    if (mode === 'inf') {
      return (rv >= 4) ? 'luck-defense-inf-v4' : 'luck-defense-inf';
    }
    return rankGameId(mapId, mode);
  }

  function getGameId(mapId, mode) {
    return rankGameId(mapId, mode);
  }

  function resolveApiBase(override) {
    if (override) return String(override).replace(/\/$/, '');
    if (customApiBase) return String(customApiBase).replace(/\/$/, '');
    var base = DEFAULT_API;
    try {
      if (typeof location !== 'undefined' && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
        var stored = global.localStorage && global.localStorage.getItem('zw_rank_api');
        if (stored) base = stored;
      }
    } catch (_) {}
    return String(base).replace(/\/$/, '');
  }

  function setApiBase(url) {
    customApiBase = url ? String(url).replace(/\/$/, '') : '';
  }

  function normalizeName(name) {
    var s = String(name || '');
    if (typeof s.normalize === 'function') s = s.normalize('NFC');
    return s.trim();
  }

  function isValidName(name) {
    return NAME_RE.test(normalizeName(name));
  }

  function fetchWithTimeout(url, options, timeoutMs) {
    var ms = timeoutMs || TIMEOUT_MS;
    if (typeof AbortController === 'undefined') {
      return fetch(url, options);
    }
    var ac = new AbortController();
    var timer = setTimeout(function () { ac.abort(); }, ms);
    var opts = Object.assign({}, options, { signal: ac.signal });
    return fetch(url, opts).then(function (res) {
      clearTimeout(timer);
      return res;
    }, function (err) {
      clearTimeout(timer);
      throw err;
    });
  }

  function classifyNetworkError(err) {
    if (err && err.name === 'AbortError') {
      return { ok: false, status: 0, kind: 'timeout', error: '서버 응답이 늦어지고 있어요. 잠시 뒤 다시 시도해 주세요.' };
    }
    return { ok: false, status: 0, kind: 'network', error: '네트워크 연결을 확인해 주세요.' };
  }

  function fetchTop(period, opts) {
    var o = opts || {};
    var game = o.game || ((o.rulesVersion !== undefined && o.rulesVersion !== null)
      ? rankGameIdForRules(o.mode, o.rulesVersion, o.mapId)
      : rankGameId(o.mapId, o.mode));
    var base = resolveApiBase(o.apiBase);
    var url = base + '/api/rank?game=' + encodeURIComponent(game);
    if (period === 'today' || period === 'yesterday') {
      url += '&day=' + encodeURIComponent(period);
    }
    return fetchWithTimeout(url, { method: 'GET' }, o.timeoutMs)
      .then(function (r) {
        return r.json().catch(function () { return null; }).then(function (j) {
          if (!r.ok) {
            var kind = r.status === 429 ? 'rate_limit' : (r.status === 400 ? 'bad_request' : 'other');
            return {
              ok: false,
              status: r.status,
              kind: kind,
              json: j,
              top: [],
              error: (j && j.error) ? j.error : '순위를 불러오지 못했어요.'
            };
          }
          var list = (j && Array.isArray(j.top)) ? j.top : [];
          return {
            ok: true,
            status: r.status,
            game: (j && j.game) || game,
            better: (j && j.better) || 'high',
            day: (j && j.day) || null,
            top: list.map(function (row) {
              return {
                name: String((row && row.name) || ''),
                score: Number((row && row.score) || 0),
                turns: (row && row.turns !== undefined && row.turns !== null) ? Number(row.turns) : null,
                kills: (row && row.kills !== undefined && row.kills !== null) ? Number(row.kills) : null
              };
            }),
            error: null
          };
        });
      }, function (err) {
        var net = classifyNetworkError(err);
        net.top = [];
        return net;
      });
  }

  function submit(params) {
    var p = params || {};
    var game = p.game || ((p.rulesVersion !== undefined && p.rulesVersion !== null)
      ? rankGameIdForRules(p.mode, p.rulesVersion, p.mapId)
      : rankGameId(p.mapId, p.mode));
    var base = resolveApiBase(p.apiBase);
    var name = normalizeName(p.name);
    var score = Math.floor(Number(p.score) || 0);
    var body = {
      game: game,
      name: name,
      score: score
    };
    if (p.turns !== undefined && p.turns !== null) {
      body.turns = Math.max(0, Math.floor(Number(p.turns) || 0));
    }
    if (p.kills !== undefined && p.kills !== null) {
      body.kills = Math.max(0, Math.floor(Number(p.kills) || 0));
    }

    return fetchWithTimeout(base + '/api/rank', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }, p.timeoutMs).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (j) {
        if (!r.ok) {
          var kind = 'other';
          var errMsg = (j && j.error) ? j.error : '순위 등록에 실패했어요.';
          if (r.status === 429) {
            kind = 'rate_limit';
            errMsg = (j && j.error) ? j.error : '너무 자주 올렸어요. 잠시 뒤에 다시 해 주세요.';
          } else if (r.status === 400) {
            kind = 'bad_request';
          }
          return {
            ok: false,
            status: r.status,
            kind: kind,
            json: j,
            error: errMsg,
            rank: null,
            dayRank: null,
            score: null
          };
        }
        return {
          ok: true,
          status: r.status,
          kind: 'ok',
          json: j,
          error: null,
          rank: (j && typeof j.rank === 'number') ? j.rank : null,
          dayRank: (j && typeof j.dayRank === 'number') ? j.dayRank : null,
          score: (j && typeof j.score === 'number') ? j.score : score
        };
      });
    }, function (err) {
      var net = classifyNetworkError(err);
      net.json = null;
      net.rank = null;
      net.dayRank = null;
      net.score = null;
      return net;
    });
  }

  function makeDedupKey(seed, setupKey, weightedScore) {
    return String(seed || 0) + '|' + String(setupKey || '') + '|' + String(Math.floor(Number(weightedScore) || 0));
  }

  function readSentMap() {
    try {
      var raw = global.localStorage && global.localStorage.getItem(SENT_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function getSentInfo(dedupKey) {
    if (!dedupKey) return null;
    var map = readSentMap();
    return map[dedupKey] || null;
  }

  function markSent(dedupKey, info) {
    if (!dedupKey) return;
    try {
      var map = readSentMap();
      var keys = Object.keys(map);
      if (keys.length > 30) {
        delete map[keys[0]];
      }
      map[dedupKey] = {
        rank: info && info.rank ? info.rank : null,
        dayRank: info && info.dayRank ? info.dayRank : null,
        score: info && info.score ? info.score : null,
        ts: Date.now()
      };
      if (global.localStorage) {
        global.localStorage.setItem(SENT_KEY, JSON.stringify(map));
      }
    } catch (_) {}
  }

  var api = {
    DEFAULT_API: DEFAULT_API,
    DEFAULT_GAME_ID: getGameId(DEFAULT_MAP_ID),
    NAME_RE: NAME_RE,
    rankGameId: rankGameId,
    rankGameIdForRules: rankGameIdForRules,
    getGameId: getGameId,
    resolveApiBase: resolveApiBase,
    setApiBase: setApiBase,
    normalizeName: normalizeName,
    isValidName: isValidName,
    fetchTop: fetchTop,
    submit: submit,
    makeDedupKey: makeDedupKey,
    getSentInfo: getSentInfo,
    markSent: markSent
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (global) {
    global.LDRank = api;
  }
}(typeof window !== 'undefined' ? window : globalThis));
