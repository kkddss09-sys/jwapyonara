/*
 * [레고 조각] js/unlock-all.js — 난이도·직업·캐릭터·스킬 전부 열기
 * 입력: bus (module 'unlockAll' 켜고 끄기)
 * 출력: globalThis.CoordUnlockAll ({ isEnabled(bus), isDiffUnlocked(id, bus), isUnlocked(kind, id, bus) })
 * 켜고 끄기: 파일을 빼거나 bus.setEnabled('unlockAll', false) 시 기존 레벨·클리어 해금 규칙으로 돌아간다
 */
(function (root) {
  'use strict';

  var KNOWN_DIFFS = ['easy', 'normal', 'hard', 'hell', 'nightmare', 'calamity', 'apocalypse'];

  function isEnabled(bus) {
    return !bus || bus.isEnabled('unlockAll');
  }

  function isKnownDiff(diffId) {
    if (!diffId || typeof diffId !== 'string') return false;
    if (root.CoordDifficulty && typeof root.CoordDifficulty.byId === 'function') {
      return Boolean(root.CoordDifficulty.byId(diffId));
    }
    return KNOWN_DIFFS.indexOf(diffId) !== -1;
  }

  function isDiffUnlocked(diffId, bus) {
    if (!isEnabled(bus)) return null;
    return isKnownDiff(diffId);
  }

  function isUnlocked(kind, id, bus) {
    if (!isEnabled(bus)) return false;
    if (kind === 'diff') return isKnownDiff(id);
    if (kind === 'job' || kind === 'hero' || kind === 'skill') return Boolean(id);
    return false;
  }

  var api = {
    KNOWN_DIFFS: KNOWN_DIFFS,
    isEnabled: isEnabled,
    isDiffUnlocked: isDiffUnlocked,
    isUnlocked: isUnlocked
  };

  root.CoordUnlockAll = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
