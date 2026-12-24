/*
 * [레고 조각] js/season-map.js — 계절 맵 4종 (봄·여름·가을·겨울, 그림만)
 * 입력: createSeasonMap({ bus, storage }) · install({ game, startOverlay })
 * 출력: getSeason() · setSeason(id) · cycle() · season:changed · CoordArt('season') 땅 색·날씨 그림(A.season 값으로 art-map에 전달)
 * 저장 칸: coord_defense_settings_v1 (season 필드만 읽고 씀)
 * 켜고 끄기: bus.setEnabled('season', false) 또는 파일 삭제 → 기본 초원 맵으로 돈다 (규칙 영향 없음)
 */
(function (root) {
  'use strict';

  var SETTINGS_KEY = 'coord_defense_settings_v1';

  var SEASONS = [
    { id: 'spring', name: '봄', icon: '🌸', tint: 'rgba(255, 192, 220, 0.16)', particle: '#ffb7d5', accent: '#ff85b3', count: 16 },
    { id: 'summer', name: '여름', icon: '☀️', tint: 'rgba(56, 189, 248, 0.11)', particle: '#fef08a', accent: '#38bdf8', count: 12 },
    { id: 'autumn', name: '가을', icon: '🍂', tint: 'rgba(234, 88, 12, 0.18)', particle: '#f97316', accent: '#ea580c', count: 16 },
    { id: 'winter', name: '겨울', icon: '❄️', tint: 'rgba(224, 242, 254, 0.24)', particle: '#ffffff', accent: '#93c5fd', count: 22 }
  ];

  function byId(id) {
    for (var i = 0; i < SEASONS.length; i++) {
      if (SEASONS[i].id === id) return SEASONS[i];
    }
    return SEASONS[0];
  }

  function readSeason(storage) {
    try {
      var raw = storage && storage.getItem(SETTINGS_KEY);
      var d = raw ? JSON.parse(raw) : null;
      return d && typeof d.season === 'string' ? byId(d.season).id : 'spring';
    } catch (_) {
      return 'spring';
    }
  }

  function writeSeason(storage, id) {
    try {
      if (!storage) return false;
      var raw = storage.getItem(SETTINGS_KEY);
      var d = raw ? JSON.parse(raw) : {};
      if (!d || typeof d !== 'object' || Array.isArray(d)) d = {};
      d.season = id;
      storage.setItem(SETTINGS_KEY, JSON.stringify(d));
      return true;
    } catch (_) {
      return false;
    }
  }

  var activeSeasonId = 'spring';
  var activeBus = null;

  function createSeasonMap(options) {
    var opts = options || {};
    var bus = opts.bus || null;
    var storage = opts.storage;
    if (storage === undefined) {
      try { storage = root.localStorage; } catch (_) { storage = null; }
    }
    var current = readSeason(storage);
    activeSeasonId = current;
    activeBus = bus;

    function getSeason() {
      return byId(current);
    }

    function setSeason(id) {
      current = byId(id).id;
      activeSeasonId = current;
      writeSeason(storage, current);
      if (bus) bus.emit('season:changed', { season: byId(current) });
      return byId(current);
    }

    function cycle() {
      var idx = 0;
      for (var i = 0; i < SEASONS.length; i++) {
        if (SEASONS[i].id === current) { idx = i; break; }
      }
      return setSeason(SEASONS[(idx + 1) % SEASONS.length].id);
    }

    return {
      SEASONS: SEASONS,
      getSeason: getSeason,
      setSeason: setSeason,
      cycle: cycle
    };
  }

  // 그림 조각 등록 (그림만 바꾸며 규칙·수치는 건드리지 않음)
  if (root.CoordArt) {
    root.CoordArt.add('season', function (A) {
      var bits = [];
      for (var i = 0; i < 24; i++) bits.push({ x: (i * 73) % 344, y: (i * 97) % 331, sp: 14 + (i % 5) * 6, sz: 0.75 + (i % 4) * 0.2, ph: i * 0.9 });

      function enabled() { return !activeBus || activeBus.isEnabled('season'); }

      // 떨어지는 것 한 조각 (한 번만 굽는다)
      function flake(id) {
        return A.sprite('flake' + id, 14, 14, function (g) {
          g.translate(7, 7);
          if (id === 'spring') A.shape(g, 'M0 5 C-6 1 -4 -5.500 0 -3 C4 -5.500 6 1 0 5 Z', A.lin(g, 0, -5, 0, 5, ['#fff', '#ff8fbd']), 0.8, 'rgba(190,60,110,.6)');
          else if (id === 'autumn') A.shape(g, 'M0 -6 L1.800 -2.200 L6 -2.400 L3 0.800 L4 5.200 L0 3.200 L-4 5.200 L-3 0.800 L-6 -2.400 L-1.800 -2.200 Z', A.lin(g, 0, -6, 0, 6, ['#ffc23a', '#e2401f']), 0.9, 'rgba(90,25,15,.75)');
          else if (id === 'winter') { A.ell(g, 0, 0, 4, 4, 'rgba(120,160,220,.55)'); A.ell(g, 0, 0, 3.200, 3.200, '#fff'); }
          else { A.star(g, 0, 0, 6, 0.22, 4); g.fillStyle = '#fffbd0'; g.fill(); }
        });
      }

      return {
        before: {
          // 땅 그림(art-map)이 이 값을 보고 계절별 땅·길·나무를 고른다
          map: function () {
            A.season = enabled() ? activeSeasonId : null;
            if (A.opts.rootEl.dataset && A.opts.rootEl.dataset.season !== (A.season || '')) A.opts.rootEl.dataset.season = A.season || '';
          },
          notice: function (g) {
            if (!enabled() || A.reduced) return;
            var id = activeSeasonId, t = (A.now || 0) / 1000, spr = flake(id), n = A.lite ? 8 : byId(id).count;
            for (var i = 0; i < n; i++) {
              var p = bits[i], d = 14 * p.sz;
              if (id === 'summer') { // 여름은 떨어지지 않고 햇살처럼 반짝인다
                var tw = Math.sin(t * 2.2 + p.ph * 3);
                if (tw <= 0) continue;
                g.globalAlpha = tw * 0.9; d *= 0.6 + tw * 0.5;
                g.drawImage(spr, p.x - d / 2, p.y % A.H - d / 2, d, d);
                continue;
              }
              var x = (p.x + Math.sin(t * 1.4 + p.ph) * 12 + t * (id === 'autumn' ? 16 : 6)) % A.W, y = (p.y + t * p.sp) % (A.H + 14) - 7;
              g.globalAlpha = 0.9;
              if (id === 'winter') { g.drawImage(spr, x - d / 2, y - d / 2, d, d); continue; }
              g.save(); g.translate(x, y); g.rotate(t * 1.3 + p.ph); g.drawImage(spr, -d / 2, -d / 2, d, d); g.restore();
            }
            g.globalAlpha = 1;
          }
        }
      };
    });
  }

  function install(o) {
    var opts = o || {};
    var game = opts.game || {};
    var bus = game.bus || null;
    var startOverlay = opts.startOverlay || (typeof document !== 'undefined' ? document.getElementById('start-overlay') : null);
    var seasonMap = game.seasonMap || createSeasonMap({ bus: bus, storage: opts.storage });
    activeBus = bus;

    if (startOverlay && typeof document !== 'undefined') {
      var btn = document.createElement('button');
      btn.id = 'btn-season';
      btn.type = 'button';
      btn.style.cssText = 'position:absolute;top:10px;left:10px;z-index:5;padding:5px 10px;border-radius:10px;border:2px solid #2a1a45;background:#fff8e6;color:#2a1a45;font:inherit;font-size:12px;font-weight:900;cursor:pointer';
      function syncBtn() {
        var on = !bus || bus.isEnabled('season');
        btn.style.display = on ? '' : 'none';
        var s = seasonMap.getSeason();
        btn.textContent = s.icon + ' ' + s.name + ' 맵';
      }
      btn.addEventListener('click', function () {
        seasonMap.cycle();
        syncBtn();
      });
      if (bus) {
        bus.on('module:toggled', function (e) {
          if (e.payload.module === 'season') syncBtn();
        });
      }
      syncBtn();
      startOverlay.appendChild(btn);
    }

    return seasonMap;
  }

  var api = {
    SEASONS: SEASONS,
    byId: byId,
    createSeasonMap: createSeasonMap,
    install: install
  };

  root.CoordSeasonMap = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
