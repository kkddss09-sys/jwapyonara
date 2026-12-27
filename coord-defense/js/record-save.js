/*
 * [레고 조각] js/record-save.js — 난이도별 메달(21개)·최고 웨이브·해금 저장 및 정식 판정
 * 입력: createRecordSave({ bus, storage, rpgSave }) · 이벤트 wave:started · module:toggled · game:over
 * 출력: isUnlocked(diffId) · hasMedal(jobId, diffId) · getBestWave(diffId) · record:updated
 * 저장 칸: coord_defense_diff_v1 (기존 coord_defense_save_v1 과 분리. 깨져도 보통으로 계속 돈다)
 * 켜고 끄기: bus.setEnabled('records', false) 또는 파일 삭제 → 메달·해금 기록 없이 돈다
 */
(function (root) {
  'use strict';

  var KEY = 'coord_defense_diff_v1';
  var RULE_MODS = [
    'puzzle', 'defense', 'nuke', 'wave',
    'hero', 'status', 'commander', 'skill', 'boss', 'rpg', 'growth',
    'difficulty', 'slow',
    'colorPower', 'heroCombo', 'perkFlaw', 'endless', 'slotPick'
  ];

  function createRecordSave(options) {
    var opts = options || {};
    var bus = opts.bus;
    var rpgSave = opts.rpgSave || null;
    var getDiffId = typeof opts.getDiffId === 'function' ? opts.getDiffId : null;
    var getJobId = typeof opts.getJobId === 'function' ? opts.getJobId : null;
    var storage = opts.storage;
    if (storage === undefined) {
      try { storage = root.localStorage; } catch (_) { storage = null; }
    }

    var tainted = false;
    var milestoneAwarded = false;
    var hadSave = false;
    try { hadSave = storage.getItem(KEY) !== null; } catch (_) {}
    var data = load();
    // 난이도가 생기기 전의 승리는 처음 한 번만 옮긴다. 뒤에 쌓이는 승리 수(제외된 판 포함)는 해금에 쓰지 않는다
    if (!hadSave) {
      if (rpgSave && rpgSave.getProgress().wins >= 1) data.cleared.normal = true;
      store();
    }

    function load() {
      var d = null;
      try { d = JSON.parse(storage.getItem(KEY)); } catch (_) {}
      if (!d || typeof d !== 'object' || Array.isArray(d)) d = {};
      var cleared = (d.cleared && typeof d.cleared === 'object' && !Array.isArray(d.cleared)) ? d.cleared : {};
      var medals = (d.medals && typeof d.medals === 'object' && !Array.isArray(d.medals)) ? d.medals : {};
      var bestWave = (d.bestWave && typeof d.bestWave === 'object' && !Array.isArray(d.bestWave)) ? d.bestWave : {};
      var lastDiff = typeof d.lastDiff === 'string' ? d.lastDiff : 'normal';
      return { v: 1, lastDiff: lastDiff, cleared: cleared, medals: medals, bestWave: bestWave };
    }

    function store() {
      try {
        storage.setItem(KEY, JSON.stringify(data));
        return true;
      } catch (_) {
        return false;
      }
    }

    function checkRuleModules() {
      if (!bus) return false;
      var states = bus.getModuleStates();
      for (var i = 0; i < RULE_MODS.length; i++) {
        if (states[RULE_MODS[i]] === false) return true;
      }
      return false;
    }

    function resetRun() {
      tainted = checkRuleModules();
      milestoneAwarded = false;
    }

    function grantClearAndMedal(diffId, jobId) {
      var order = ['hard', 'hell', 'nightmare', 'calamity', 'apocalypse'];
      var wasOpen = {};
      order.forEach(function (id) { wasOpen[id] = isUnlocked(id); });
      data.cleared[diffId] = true;
      var newMedal = false;
      if (jobId) {
        if (!data.medals[jobId] || typeof data.medals[jobId] !== 'object') {
          data.medals[jobId] = {};
        }
        if (!data.medals[jobId][diffId]) {
          data.medals[jobId][diffId] = true;
          newMedal = true;
        }
      }
      var newlyUnlocked = null;
      for (var i = 0; i < order.length; i++) {
        if (!wasOpen[order[i]] && isUnlocked(order[i])) {
          newlyUnlocked = order[i];
          break;
        }
      }
      return { newMedal: newMedal, newlyUnlocked: newlyUnlocked };
    }

    function isCleared(diffId) {
      return Boolean(data.cleared[diffId]);
    }

    function isUnlocked(diffId) {
      if (root.CoordUnlockAll && root.CoordUnlockAll.isEnabled(bus)) {
        return root.CoordUnlockAll.isDiffUnlocked(diffId, bus);
      }
      if (diffId === 'easy' || diffId === 'normal') return true;
      if (diffId === 'hard') return isCleared('normal');
      if (diffId === 'hell') return isCleared('hard');
      if (diffId === 'nightmare') return isCleared('hell');
      if (diffId === 'calamity') return isCleared('nightmare');
      if (diffId === 'apocalypse') return isCleared('calamity');
      return false;
    }

    function hasMedal(jobId, diffId) {
      if (!jobId || !diffId) return false;
      return Boolean(data.medals[jobId] && data.medals[jobId][diffId]);
    }

    function getBestWave(diffId) {
      var w = data.bestWave[diffId];
      return typeof w === 'number' && isFinite(w) && w >= 0 ? Math.floor(w) : 0;
    }

    function getLastDiff() {
      return isUnlocked(data.lastDiff) ? data.lastDiff : 'normal';
    }

    function setLastDiff(diffId) {
      data.lastDiff = String(diffId || 'normal');
      store();
    }

    function getMedalCount() {
      var count = 0;
      for (var j in data.medals) {
        if (data.medals[j] && typeof data.medals[j] === 'object') {
          for (var d in data.medals[j]) {
            if (data.medals[j][d]) count++;
          }
        }
      }
      return count;
    }

    if (bus) {
      bus.on('wave:started', function (e) {
        if (e.payload.wave === 1 && !e.payload.resumed) resetRun();
      }, 'records');

      bus.on('module:toggled', function (e) {
        if (RULE_MODS.indexOf(e.payload.module) !== -1) {
          tainted = true;
        }
      });

      bus.on('wave:cleared', function (e) {
        if (!bus.isEnabled('records')) return;
        var p = e.payload || {};
        var practice = !bus.isEnabled('defense') || !bus.isEnabled('wave');
        if (p.wave >= 10 && !milestoneAwarded && !tainted && !practice) {
          milestoneAwarded = true;
          var diffId = getDiffId ? getDiffId() : getLastDiff();
          var jobId = getJobId ? getJobId() : (rpgSave ? rpgSave.getJob() : '');
          var prevBest = getBestWave(diffId);
          data.bestWave[diffId] = Math.max(prevBest, p.wave);
          var res = grantClearAndMedal(diffId, jobId);
          store();
          bus.emit('record:updated', {
            diffId: diffId,
            jobId: jobId,
            victory: true,
            milestone: true,
            wave: p.wave,
            tainted: false,
            reason: '',
            newMedal: res.newMedal,
            newlyUnlocked: res.newlyUnlocked,
            bestWave: getBestWave(diffId)
          });
        }
      }, 'records');

      bus.on('game:over', function (e) {
        if (!bus.isEnabled('records')) return;
        var p = e.payload;
        var diffId = p.diffId || 'normal';
        var jobId = p.jobId || '';
        var invalid = tainted || Boolean(p.practiceMode);
        var passed10 = Boolean(p.victory) || (Boolean(p.endless) && (p.wave || 0) > 10);
        var newMedal = false;
        var newlyUnlocked = null;

        if (!invalid) {
          var prevBest = getBestWave(diffId);
          data.bestWave[diffId] = Math.max(prevBest, p.wave || 0);

          if (passed10 && !milestoneAwarded) {
            milestoneAwarded = true;
            var res = grantClearAndMedal(diffId, jobId);
            newMedal = res.newMedal;
            newlyUnlocked = res.newlyUnlocked;
          }
          store();
        }

        bus.emit('record:updated', {
          diffId: diffId,
          jobId: jobId,
          victory: Boolean(p.victory),
          milestone: false,
          wave: p.wave || 0,
          tainted: invalid,
          reason: invalid ? '규칙 조각을 꺼서 메달·해금 기록에서 제외됐어요' : '',
          newMedal: newMedal,
          newlyUnlocked: newlyUnlocked,
          bestWave: getBestWave(diffId)
        });
      }, 'records');
    }

    return {
      isUnlocked: isUnlocked,
      isCleared: isCleared,
      hasMedal: hasMedal,
      getBestWave: getBestWave,
      getLastDiff: getLastDiff,
      setLastDiff: setLastDiff,
      getMedalCount: getMedalCount,
      isTainted: function () { return tainted; },
      setTainted: function (v) { tainted = Boolean(v); },
      resetRun: resetRun
    };
  }

  var api = {
    createRecordSave: createRecordSave,
    KEY: KEY,
    RULE_MODS: RULE_MODS
  };

  root.CoordRecordSave = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
