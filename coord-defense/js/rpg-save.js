/*
 * [레고 조각] js/rpg-save.js — 지휘관 경험치·레벨·해금 저장
 * 입력: createRpgSave({ bus, storage(없으면 localStorage), unlocks:[{level,type,name}] }) · game:over · boss:defeated · setJob(id)
 * 출력: getLevel() · getProgress() → { level, max, into, need, … } · rpg:progress { gained, before, level, unlocked }
 * 저장 칸: coord_defense_save_v1 (깨졌거나 못 쓰면 레벨 1로 새로 시작, 게임은 멈추지 않는다)
 * 켜고 끄기: bus.setEnabled('rpg', false) → 경험치가 안 쌓임. 파일 삭제 → 저장 없이 모두 열린 채로 돈다
 */
(function (root) {
  'use strict';

  var KEY = 'coord_defense_save_v1';
  var MAX_LEVEL = 20;
  var STEP = 80; // 레벨 L → L+1 에 필요한 경험치 = 80 × L
  var MAX_RUN_XP = 240; // 한 판에서 끝없이 쌓아 레벨이 한 번에 다 오르지 않게 상한

  function levelOf(xp) {
    var lv = 1;
    while (lv < MAX_LEVEL && xp >= STEP * lv) { xp -= STEP * lv; lv++; }
    return { level: lv, into: lv >= MAX_LEVEL ? 0 : xp, need: STEP * lv };
  }

  function xpFor(result) {
    if (result.practiceMode) return 0;
    var passed10 = Boolean(result.victory) || (Boolean(result.endless) && (result.wave || 0) > 10);
    var cleared = result.victory ? result.wave : Math.max(0, result.wave - 1);
    var base = 10 + cleared * 10 + (result.bosses || 0) * 25 + (passed10 ? 40 : 0);
    var raw = Math.round(base * (typeof result.xpMult === 'number' ? result.xpMult : 1));
    return Math.min(MAX_RUN_XP, raw);
  }

  function num(v) { return typeof v === 'number' && isFinite(v) && v >= 0 ? Math.min(Math.floor(v), 1e7) : 0; }

  function createRpgSave(options) {
    var bus = options.bus;
    var unlocks = options.unlocks || [];
    var storage = options.storage;
    if (storage === undefined) { try { storage = root.localStorage; } catch (_) { storage = null; } }
    var data = load();
    var bosses = 0;

    function load() {
      var d = null;
      try { d = JSON.parse(storage.getItem(KEY)); } catch (_) {}
      if (!d || typeof d !== 'object') d = {};
      return { v: 1, xp: num(d.xp), games: num(d.games), wins: num(d.wins), best: num(d.best), job: typeof d.job === 'string' ? d.job : '' };
    }
    function store() { try { storage.setItem(KEY, JSON.stringify(data)); return true; } catch (_) { return false; } }

    bus.on('wave:started', function (e) { if (e.payload.wave === 1) bosses = 0; }, 'rpg');
    bus.on('boss:defeated', function () { bosses++; }, 'rpg');
    bus.on('game:over', function (e) {
      var p = e.payload, before = levelOf(data.xp).level;
      var gained = xpFor({ practiceMode: p.practiceMode, victory: p.victory, endless: p.endless, wave: p.wave, bosses: bosses, xpMult: p.xpMult });
      bosses = 0;
      if (gained) {
        data.xp += gained; data.games++;
        if (p.victory || (p.endless && p.wave > 10)) data.wins++;
        data.best = Math.max(data.best, p.wave);
        store();
      }
      var now = levelOf(data.xp).level;
      bus.emit('rpg:progress', {
        gained: gained, before: before, level: now,
        unlocked: unlocks.filter(function (u) { return u.level > before && u.level <= now; })
      });
    }, 'rpg');

    return {
      getLevel: function () { return levelOf(data.xp).level; },
      getProgress: function () {
        var l = levelOf(data.xp);
        return {
          level: l.level, max: l.level >= MAX_LEVEL, into: l.into, need: l.need, games: data.games, wins: data.wins, best: data.best,
          next: unlocks.filter(function (u) { return u.level > l.level; }).sort(function (a, b) { return a.level - b.level; })[0] || null
        };
      },
      getJob: function () { return data.job; },
      setJob: function (id) { data.job = String(id); store(); }
    };
  }

  var api = { createRpgSave: createRpgSave, levelOf: levelOf, xpFor: xpFor, KEY: KEY, MAX_LEVEL: MAX_LEVEL, MAX_RUN_XP: MAX_RUN_XP };
  root.CoordRpgSave = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
