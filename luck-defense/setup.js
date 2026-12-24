(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(
      function getEngine() {
        return require('./engine.js');
      },
      function getDefaultRules() {
        return require('./rules.json');
      },
      function getRules100() {
        return require('./rules-100.json');
      },
      function getRulesInf() {
        return require('./rules-inf.json');
      },
      function getRulesBranch() {
        return require('./rules-branch.json');
      },
      function getRulesReverse() {
        return require('./rules-reverse.json');
      },
      function getRulesInfV3() {
        try {
          require('./rules-inf-v3.js');
          return (typeof globalThis !== 'undefined' ? globalThis : root).LUCK_DEFENSE_RULES_INF_V3 || null;
        } catch (_e) {
          return null;
        }
      },
      function getRulesInfV4() {
        try {
          var mod = require('./rules-inf-v4.js');
          return (mod && mod.LUCK_DEFENSE_RULES_INF_V4) || (typeof globalThis !== 'undefined' ? globalThis : root).LUCK_DEFENSE_RULES_INF_V4 || null;
        } catch (_e) {
          return null;
        }
      },
      function getRulesBranchV4() {
        try {
          var mod = require('./rules-branch-v4.js');
          return (mod && mod.LUCK_DEFENSE_RULES_BRANCH_V4) || (typeof globalThis !== 'undefined' ? globalThis : root).LUCK_DEFENSE_RULES_BRANCH_V4 || null;
        } catch (_e) {
          return null;
        }
      },
      function getRulesBranchV5() {
        try {
          var mod = require('./rules-branch-v5.js');
          return (mod && mod.LUCK_DEFENSE_RULES_BRANCH_V5) || (typeof globalThis !== 'undefined' ? globalThis : root).LUCK_DEFENSE_RULES_BRANCH_V5 || null;
        } catch (_e) {
          return null;
        }
      },
      function getRulesReverseV5() {
        try {
          var mod = require('./rules-reverse-v5.js');
          return (mod && mod.LUCK_DEFENSE_RULES_REVERSE_V5) || (typeof globalThis !== 'undefined' ? globalThis : root).LUCK_DEFENSE_RULES_REVERSE_V5 || null;
        } catch (_e) {
          return null;
        }
      }
    );
  } else {
    var exportsObj = factory(
      function getEngine() {
        return root.LuckDefense || null;
      },
      function getDefaultRules() {
        return root.LUCK_DEFENSE_RULES || root.LUCK_RULES || null;
      },
      function getRules100() {
        return root.LUCK_DEFENSE_RULES_100 || null;
      },
      function getRulesInf() {
        return root.LUCK_DEFENSE_RULES_INF || null;
      },
      function getRulesBranch() {
        return root.LUCK_DEFENSE_RULES_BRANCH || null;
      },
      function getRulesReverse() {
        return root.LUCK_DEFENSE_RULES_REVERSE || null;
      },
      function getRulesInfV3() {
        return root.LUCK_DEFENSE_RULES_INF_V3 || null;
      },
      function getRulesInfV4() {
        return root.LUCK_DEFENSE_RULES_INF_V4 || null;
      },
      function getRulesBranchV4() {
        return root.LUCK_DEFENSE_RULES_BRANCH_V4 || null;
      },
      function getRulesBranchV5() {
        return root.LUCK_DEFENSE_RULES_BRANCH_V5 || null;
      },
      function getRulesReverseV5() {
        return root.LUCK_DEFENSE_RULES_REVERSE_V5 || null;
      }
    );
    root.LuckSetup = exportsObj.LuckSetup;
    root.LuckGame = exportsObj.LuckGame;
  }
}(typeof self !== 'undefined' ? self : this, function (getEngine, getDefaultRules, getRules100, getRulesInf, getRulesBranch, getRulesReverse, getRulesInfV3, getRulesInfV4, getRulesBranchV4, getRulesBranchV5, getRulesReverseV5) {
  'use strict';

  function deepFreeze(obj) {
    if (obj === null || typeof obj !== 'object') {
      return obj;
    }
    var keys = Object.keys(obj);
    for (var i = 0; i < keys.length; i++) {
      deepFreeze(obj[keys[i]]);
    }
    return Object.freeze(obj);
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function roundFixed(num, digits) {
    var factor = Math.pow(10, digits);
    return Math.round((num + Number.EPSILON) * factor) / factor;
  }

  function clamp(val, min, max) {
    if (val < min) return min;
    if (val > max) return max;
    return val;
  }

  function fnv1a32Hex(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return ('00000000' + (h >>> 0).toString(16)).slice(-8);
  }

  function okResult(payload) {
    return { ok: true, payload: payload, error: null };
  }

  function errResult(code, message, detail) {
    return {
      ok: false,
      payload: null,
      error: {
        code: code,
        message: message || code,
        detail: detail || null
      }
    };
  }

  // ===== 난이도 7단 =====
  var DIFFICULTIES = deepFreeze([
    {
      id: 0,
      key: 'easy',
      nameKo: '쉬움',
      descKo: '적 체력 x0.65, 시작 코인 +30 (점수 가중 x0.5)',
      hpMult: 0.65,
      scoreWeight: 0.5,
      ops: [
        { path: 'waves[*].hpMult', op: 'mul', value: 0.65, round: 3 },
        { path: 'startCoins', op: 'add', value: 30, round: 'int' }
      ]
    },
    {
      id: 1,
      key: 'normal',
      nameKo: '보통',
      descKo: '기본 규칙 그대로 (점수 가중 x1.0)',
      hpMult: 1.0,
      scoreWeight: 1.0,
      ops: [
        { path: 'waves[*].hpMult', op: 'mul', value: 1.0, round: 3 },
        { path: 'startCoins', op: 'add', value: 0, round: 'int' }
      ]
    },
    {
      id: 2,
      key: 'hard',
      nameKo: '어려움',
      descKo: '적 체력 x1.18 (점수 가중 x1.2)',
      hpMult: 1.18,
      scoreWeight: 1.2,
      ops: [
        { path: 'waves[*].hpMult', op: 'mul', value: 1.18, round: 3 },
        { path: 'startCoins', op: 'add', value: 0, round: 'int' }
      ]
    },
    {
      id: 3,
      key: 'hell',
      nameKo: '지옥',
      descKo: '적 체력 x1.38, 시작 코인 -10 (점수 가중 x1.4)',
      hpMult: 1.38,
      scoreWeight: 1.4,
      ops: [
        { path: 'waves[*].hpMult', op: 'mul', value: 1.38, round: 3 },
        { path: 'startCoins', op: 'add', value: -10, round: 'int' }
      ]
    },
    {
      id: 4,
      key: 'nightmare',
      nameKo: '악몽',
      descKo: '적 체력 x1.7, 시작 코인 -15 (점수 가중 x1.6)',
      hpMult: 1.7,
      scoreWeight: 1.6,
      ops: [
        { path: 'waves[*].hpMult', op: 'mul', value: 1.7, round: 3 },
        { path: 'startCoins', op: 'add', value: -15, round: 'int' }
      ]
    },
    {
      id: 5,
      key: 'disaster',
      nameKo: '재앙',
      descKo: '적 체력 x2.05, 시작 코인 -25 (점수 가중 x1.8)',
      hpMult: 2.05,
      scoreWeight: 1.8,
      ops: [
        { path: 'waves[*].hpMult', op: 'mul', value: 2.05, round: 3 },
        { path: 'startCoins', op: 'add', value: -25, round: 'int' }
      ]
    },
    {
      id: 6,
      key: 'apocalypse',
      nameKo: '종말',
      descKo: '적 체력 x2.45, 시작 코인 -35, 보스 보상 코인 -20% (점수 가중 x2.0)',
      hpMult: 2.45,
      scoreWeight: 2.0,
      ops: [
        { path: 'waves[*].hpMult', op: 'mul', value: 2.45, round: 3 },
        { path: 'startCoins', op: 'add', value: -35, round: 'int' },
        { path: 'bossReward.bonusCoins', op: 'mul', value: 0.8, round: 'int' }
      ]
    }
  ]);

  // ===== 직업 7종 =====
  var CLASSES = deepFreeze([
    {
      id: 0,
      key: 'guide',
      nameKo: '길잡이',
      descKo: '규칙 변화 없음 (기본 지휘관)',
      ops: []
    },
    {
      id: 1,
      key: 'gambler',
      nameKo: '도박사',
      descKo: '올인 성공 +8%p / 시작 코인 -30',
      ops: [
        { path: 'allin.winRate', op: 'add', value: 0.08 },
        { path: 'startCoins', op: 'add', value: -30, round: 'int' }
      ]
    },
    {
      id: 2,
      key: 'collector',
      nameKo: '수집가',
      descKo: '전설 천장 -4 / 뽑기 비용 +5',
      ops: [
        { path: 'pityLimit', op: 'add', value: -4, round: 'int' },
        { path: 'drawCost', op: 'add', value: 5, round: 'int' }
      ]
    },
    {
      id: 3,
      key: 'smith',
      nameKo: '대장장이',
      descKo: '강화 비용 -10, 성공 +5%p / 강화 하락 +5%p',
      ops: [
        { path: 'upgrade.cost', op: 'add', value: -10, round: 'int' },
        { path: 'upgrade.successRate', op: 'add', value: 0.05 },
        { path: 'upgrade.dropRate', op: 'add', value: 0.05 }
      ]
    },
    {
      id: 4,
      key: 'merchant',
      nameKo: '상인',
      descKo: '판매 환급 +20, 교환 비용 -10 / 보스 보상 코인 -40',
      ops: [
        { path: 'sell.refund', op: 'add', value: 20, round: 'int' },
        { path: 'exchange.cost', op: 'add', value: -10, round: 'int' },
        { path: 'bossReward.bonusCoins', op: 'add', value: -40, round: 'int' }
      ]
    },
    {
      id: 5,
      key: 'guardian',
      nameKo: '수호병',
      descKo: '시작·최대 체력 +5 / 시작 코인 -20',
      ops: [
        { path: 'startHp', op: 'add', value: 5, round: 'int' },
        { path: 'maxHp', op: 'add', value: 5, round: 'int' },
        { path: 'startCoins', op: 'add', value: -20, round: 'int' }
      ]
    },
    {
      id: 6,
      key: 'lucky',
      nameKo: '행운아',
      descKo: '시작 운 +2 / 천장·강화하락·올인실패 운 감소 2배',
      ops: [
        { path: 'luck.initial', op: 'add', value: 2, round: 'int' },
        { path: 'luck.events.pityTriggered', op: 'mul', value: 2, round: 'int' },
        { path: 'luck.events.upgradeDrop', op: 'mul', value: 2, round: 'int' },
        { path: 'luck.events.allinLose', op: 'mul', value: 2, round: 'int' }
      ]
    }
  ]);

  // ===== 장점 9종 =====
  var PERKS = deepFreeze([
    {
      id: 0,
      key: 'rich_pocket',
      nameKo: '두둑한 주머니',
      descKo: '시작 코인 +40',
      ops: [{ path: 'startCoins', op: 'add', value: 40, round: 'int' }]
    },
    {
      id: 1,
      key: 'lucky_hand',
      nameKo: '행운의 손',
      descKo: '전설 뽑기 확률 +1%p',
      ops: [{ path: 'drawRates.legend', op: 'add', value: 0.01 }]
    },
    {
      id: 2,
      key: 'tenacity',
      nameKo: '끈기',
      descKo: '전설 천장 -3',
      ops: [{ path: 'pityLimit', op: 'add', value: -3, round: 'int' }]
    },
    {
      id: 3,
      key: 'guts',
      nameKo: '배짱',
      descKo: '올인 성공률 +5%p',
      ops: [{ path: 'allin.winRate', op: 'add', value: 0.05 }]
    },
    {
      id: 4,
      key: 'tempering',
      nameKo: '단련',
      descKo: '강화 성공률 +5%p',
      ops: [{ path: 'upgrade.successRate', op: 'add', value: 0.05 }]
    },
    {
      id: 5,
      key: 'sturdy_castle',
      nameKo: '튼튼한 성',
      descKo: '시작·최대 체력 +5',
      ops: [
        { path: 'startHp', op: 'add', value: 5, round: 'int' },
        { path: 'maxHp', op: 'add', value: 5, round: 'int' }
      ]
    },
    {
      id: 6,
      key: 'boss_hunter',
      nameKo: '보스 사냥꾼',
      descKo: '보스 무료 뽑기 +1',
      ops: [{ path: 'bossReward.freeDraws', op: 'add', value: 1, round: 'int' }]
    },
    {
      id: 7,
      key: 'market_regular',
      nameKo: '장터 단골',
      descKo: '웨이브당 판매 한도 +2',
      ops: [{ path: 'sell.perWaveLimit', op: 'add', value: 2, round: 'int' }]
    },
    {
      id: 8,
      key: 'lucky_start',
      nameKo: '행운 시작',
      descKo: '시작 운 +1',
      ops: [{ path: 'luck.initial', op: 'add', value: 1, round: 'int' }]
    }
  ]);

  // ===== 약점 9종 (같은 id는 장점과 쌍) =====
  var FLAWS = deepFreeze([
    {
      id: 0,
      key: 'empty_pocket',
      nameKo: '빈 주머니',
      descKo: '시작 코인 -40',
      ops: [{ path: 'startCoins', op: 'add', value: -40, round: 'int' }]
    },
    {
      id: 1,
      key: 'unlucky_hand',
      nameKo: '불운의 손',
      descKo: '전설 뽑기 확률 -0.7%p',
      ops: [{ path: 'drawRates.legend', op: 'add', value: -0.007 }]
    },
    {
      id: 2,
      key: 'slow_pity',
      nameKo: '느린 천장',
      descKo: '전설 천장 +4',
      ops: [{ path: 'pityLimit', op: 'add', value: 4, round: 'int' }]
    },
    {
      id: 3,
      key: 'timid',
      nameKo: '소심',
      descKo: '올인 성공률 -5%p',
      ops: [{ path: 'allin.winRate', op: 'add', value: -0.05 }]
    },
    {
      id: 4,
      key: 'brittle_iron',
      nameKo: '약한 쇠',
      descKo: '강화 하락 확률 +5%p',
      ops: [{ path: 'upgrade.dropRate', op: 'add', value: 0.05 }]
    },
    {
      id: 5,
      key: 'worn_castle',
      nameKo: '낡은 성',
      descKo: '시작·최대 체력 -5',
      ops: [
        { path: 'startHp', op: 'add', value: -5, round: 'int' },
        { path: 'maxHp', op: 'add', value: -5, round: 'int' }
      ]
    },
    {
      id: 6,
      key: 'stingy_reward',
      nameKo: '짠 보상',
      descKo: '보스 보상 코인 -40',
      ops: [{ path: 'bossReward.bonusCoins', op: 'add', value: -40, round: 'int' }]
    },
    {
      id: 7,
      key: 'closed_market',
      nameKo: '닫힌 장터',
      descKo: '웨이브당 판매 한도 -1',
      ops: [{ path: 'sell.perWaveLimit', op: 'add', value: -1, round: 'int' }]
    },
    {
      id: 8,
      key: 'unlucky_start',
      nameKo: '불운 시작',
      descKo: '시작 운 -1',
      ops: [{ path: 'luck.initial', op: 'add', value: -1, round: 'int' }]
    }
  ]);

  var MODES = deepFreeze({
    w30: { key: 'w30', canonicalPrefix: '', setupPrefix: '' },
    w100: { key: 'w100', canonicalPrefix: 'w100|', setupPrefix: 'w100-' },
    inf: { key: 'inf', canonicalPrefix: 'inf|', setupPrefix: 'inf-' },
    branch: { key: 'branch', canonicalPrefix: 'branch|', setupPrefix: 'branch-' },
    reverse: { key: 'reverse', canonicalPrefix: 'reverse|', setupPrefix: 'reverse-' }
  });

  var ALLOWED_SETUP_KEYS = {
    mapId: true,
    diffId: true,
    classId: true,
    perkId: true,
    flawId: true,
    mode: true
  };

  function validateSetup(setup) {
    if (!setup || typeof setup !== 'object' || Array.isArray(setup)) {
      return errResult('INVALID_SETUP', '설정은 객체여야 합니다.');
    }
    var keys = Object.keys(setup);
    for (var i = 0; i < keys.length; i++) {
      if (!Object.prototype.hasOwnProperty.call(ALLOWED_SETUP_KEYS, keys[i])) {
        return errResult('UNKNOWN_SETUP_KEY', '알 수 없는 설정 키: ' + keys[i], { key: keys[i] });
      }
    }
    if (typeof setup.mapId !== 'string' || setup.mapId.trim().length === 0) {
      return errResult('INVALID_MAP_ID', 'mapId는 비어 있지 않은 문자열이어야 합니다.');
    }
    if (!Number.isInteger(setup.diffId) || setup.diffId < 0 || setup.diffId >= DIFFICULTIES.length) {
      return errResult('INVALID_DIFF_ID', 'diffId 범위 오류(0~6)');
    }
    if (!Number.isInteger(setup.classId) || setup.classId < 0 || setup.classId >= CLASSES.length) {
      return errResult('INVALID_CLASS_ID', 'classId 범위 오류(0~6)');
    }
    if (setup.perkId !== null && (!Number.isInteger(setup.perkId) || setup.perkId < 0 || setup.perkId >= PERKS.length)) {
      return errResult('INVALID_PERK_ID', 'perkId는 null 또는 0~8 정수여야 합니다.');
    }
    if (setup.flawId !== null && (!Number.isInteger(setup.flawId) || setup.flawId < 0 || setup.flawId >= FLAWS.length)) {
      return errResult('INVALID_FLAW_ID', 'flawId는 null 또는 0~8 정수여야 합니다.');
    }
    if (setup.perkId !== null && setup.flawId !== null && setup.perkId === setup.flawId) {
      return errResult('CONFLICT_PERK_FLAW', '같은 번호의 장점과 약점은 함께 고를 수 없습니다.');
    }
    if (setup.mode !== undefined && !Object.prototype.hasOwnProperty.call(MODES, setup.mode)) {
      return errResult('INVALID_MODE', 'mode는 w30, w100, inf, branch 또는 reverse여야 합니다.');
    }
    return okResult(true);
  }

  function applyOpToTarget(obj, segments, idx, op) {
    if (!obj || typeof obj !== 'object') {
      return errResult('INVALID_RULE_PATH', '규칙 경로 탐색 실패: ' + op.path);
    }
    var seg = segments[idx];
    if (seg.slice(-3) === '[*]') {
      var arrKey = seg.slice(0, -3);
      if (!Object.prototype.hasOwnProperty.call(obj, arrKey) || !Array.isArray(obj[arrKey]) || obj[arrKey].length === 0) {
        return errResult('INVALID_RULE_PATH', '배열 규칙 경로 없음: ' + op.path);
      }
      if (idx === segments.length - 1) {
        return errResult('INVALID_RULE_PATH', '배열 끝 연산 불가: ' + op.path);
      }
      var arr = obj[arrKey];
      for (var i = 0; i < arr.length; i++) {
        var subRes = applyOpToTarget(arr[i], segments, idx + 1, op);
        if (!subRes.ok) return subRes;
      }
      return okResult(true);
    }

    if (!Object.prototype.hasOwnProperty.call(obj, seg)) {
      return errResult('INVALID_RULE_PATH', '없는 규칙 경로: ' + op.path);
    }

    if (idx === segments.length - 1) {
      var curr = obj[seg];
      if (typeof curr !== 'number' || !Number.isFinite(curr)) {
        return errResult('INVALID_RULE_VALUE', '숫자가 아닌 규칙 값: ' + op.path);
      }
      var nextVal;
      if (op.op === 'add') {
        nextVal = curr + op.value;
      } else if (op.op === 'mul') {
        nextVal = curr * op.value;
      } else if (op.op === 'set') {
        nextVal = op.value;
      } else {
        return errResult('UNKNOWN_OP', '지원하지 않는 연산: ' + op.op);
      }

      if (op.round === 'int') {
        nextVal = Math.round(nextVal);
      } else if (typeof op.round === 'number') {
        nextVal = roundFixed(nextVal, op.round);
      } else {
        nextVal = roundFixed(nextVal, 9);
      }
      obj[seg] = nextVal;
      return okResult(true);
    }

    return applyOpToTarget(obj[seg], segments, idx + 1, op);
  }

  function applyOps(rules, ops) {
    for (var i = 0; i < ops.length; i++) {
      var op = ops[i];
      if (!op || typeof op.path !== 'string' || op.path.length === 0) {
        return errResult('INVALID_OP', '잘못된 op 항목');
      }
      var segments = op.path.split('.');
      var res = applyOpToTarget(rules, segments, 0, op);
      if (!res.ok) return res;
    }
    return okResult(true);
  }

  function normalizeRules(rules) {
    rules.startCoins = Math.max(0, Math.round(rules.startCoins));
    rules.startHp = Math.max(1, Math.round(rules.startHp));
    rules.maxHp = Math.max(rules.startHp, Math.round(rules.maxHp));
    rules.drawCost = Math.max(1, Math.round(rules.drawCost));
    rules.pityLimit = Math.max(5, Math.round(rules.pityLimit));
    rules.bossReward.bonusCoins = Math.max(0, Math.round(rules.bossReward.bonusCoins));
    rules.bossReward.freeDraws = Math.max(0, Math.round(rules.bossReward.freeDraws));
    rules.sell.perWaveLimit = Math.max(0, Math.round(rules.sell.perWaveLimit));
    rules.sell.refund = clamp(Math.round(rules.sell.refund), 0, rules.drawCost - 1);
    rules.exchange.cost = Math.max(0, Math.round(rules.exchange.cost));
    rules.upgrade.cost = Math.max(0, Math.round(rules.upgrade.cost));
    rules.allin.winRate = roundFixed(clamp(rules.allin.winRate, 0.05, 0.95), 9);
    rules.luck.initial = clamp(Math.round(rules.luck.initial), rules.luck.min, rules.luck.max);

    // 뽑기 확률 합 유지 (drawRates.legend 변화분을 common에서 가감)
    var rare = roundFixed(Math.max(0, rules.drawRates.rare), 9);
    var mythic = roundFixed(Math.max(0, rules.drawRates.mythic), 9);
    var legend = roundFixed(Math.max(0, rules.drawRates.legend), 9);
    var maxLegend = roundFixed(Math.max(0, 1 - rare - mythic), 9);
    if (legend > maxLegend) {
      legend = maxLegend;
    }
    var common = roundFixed(1 - rare - legend - mythic, 9);
    if (common < 0) common = 0;
    rules.drawRates.rare = rare;
    rules.drawRates.mythic = mythic;
    rules.drawRates.legend = legend;
    rules.drawRates.common = common;

    // 강화 확률 합 유지 (successRate, dropRate 변경 후 keepRate 재계산, 음수 시 successRate 축소)
    var dropRate = roundFixed(clamp(rules.upgrade.dropRate, 0, 1), 9);
    var successRate = roundFixed(clamp(rules.upgrade.successRate, 0, 1), 9);
    var keepRate = roundFixed(1 - successRate - dropRate, 9);
    if (keepRate < 0) {
      successRate = roundFixed(Math.max(0, 1 - dropRate), 9);
      keepRate = 0;
    }
    rules.upgrade.dropRate = dropRate;
    rules.upgrade.successRate = successRate;
    rules.upgrade.keepRate = keepRate;
  }

  function isFiniteNum(v) {
    return typeof v === 'number' && Number.isFinite(v);
  }

  function isProb(v) {
    return isFiniteNum(v) && v >= 0 && v <= 1;
  }

  function validateRules(rules, stageLabel) {
    var prefix = stageLabel ? stageLabel + ': ' : '';
    if (!rules || typeof rules !== 'object' || Array.isArray(rules)) {
      return errResult('BAD_RULES', prefix + '규칙 객체가 올바르지 않습니다.');
    }

    // 필수 객체 확인
    if (!rules.drawRates || typeof rules.drawRates !== 'object' || Array.isArray(rules.drawRates)) {
      return errResult('BAD_RULES', prefix + 'drawRates가 없습니다.');
    }
    if (!rules.upgrade || typeof rules.upgrade !== 'object' || Array.isArray(rules.upgrade)) {
      return errResult('BAD_RULES', prefix + 'upgrade가 없습니다.');
    }
    if (!rules.allin || typeof rules.allin !== 'object' || Array.isArray(rules.allin)) {
      return errResult('BAD_RULES', prefix + 'allin이 없습니다.');
    }
    if (!rules.exchange || typeof rules.exchange !== 'object' || Array.isArray(rules.exchange)) {
      return errResult('BAD_RULES', prefix + 'exchange가 없습니다.');
    }
    if (!rules.sell || typeof rules.sell !== 'object' || Array.isArray(rules.sell)) {
      return errResult('BAD_RULES', prefix + 'sell이 없습니다.');
    }
    if (!rules.bossReward || typeof rules.bossReward !== 'object' || Array.isArray(rules.bossReward)) {
      return errResult('BAD_RULES', prefix + 'bossReward가 없습니다.');
    }
    if (!rules.luck || typeof rules.luck !== 'object' || Array.isArray(rules.luck)) {
      return errResult('BAD_RULES', prefix + 'luck이 없습니다.');
    }
    if (!Array.isArray(rules.waves) || rules.waves.length === 0) {
      return errResult('BAD_RULES', prefix + 'waves 배열이 비어 있거나 없습니다.');
    }

    // 정수 항목 검증
    var intChecks = [
      ['startCoins', rules.startCoins, 0],
      ['startHp', rules.startHp, 1],
      ['maxHp', rules.maxHp, 1],
      ['drawCost', rules.drawCost, 1],
      ['pityLimit', rules.pityLimit, 1],
      ['exchange.cost', rules.exchange.cost, 0],
      ['upgrade.cost', rules.upgrade.cost, 0],
      ['sell.refund', rules.sell.refund, 0],
      ['sell.perWaveLimit', rules.sell.perWaveLimit, 0],
      ['bossReward.bonusCoins', rules.bossReward.bonusCoins, 0],
      ['bossReward.freeDraws', rules.bossReward.freeDraws, 0]
    ];
    for (var i = 0; i < intChecks.length; i++) {
      var name = intChecks[i][0];
      var val = intChecks[i][1];
      var minVal = intChecks[i][2];
      if (!Number.isInteger(val) || val < minVal) {
        return errResult('BAD_RULES', prefix + name + '는 ' + minVal + ' 이상의 정수여야 합니다.', { field: name, value: val });
      }
    }

    if (rules.maxHp < rules.startHp || rules.startHp < 1) {
      return errResult('BAD_RULES', prefix + 'maxHp >= startHp >= 1 조건 위반', {
        startHp: rules.startHp,
        maxHp: rules.maxHp
      });
    }

    // drawRates 확률 0~1 및 합 = 1
    var dr = rules.drawRates;
    if (!isProb(dr.common) || !isProb(dr.rare) || !isProb(dr.legend) || !isProb(dr.mythic)) {
      return errResult('BAD_RULES', prefix + 'drawRates 항목은 0~1 사이여야 합니다.');
    }
    var drSum = dr.common + dr.rare + dr.legend + dr.mythic;
    if (Math.abs(drSum - 1) > 1e-9) {
      return errResult('BAD_RULES', prefix + 'drawRates 합이 1이 아닙니다: ' + drSum, { sum: drSum });
    }

    // upgrade 확률 0~1 및 합 = 1
    var upg = rules.upgrade;
    if (!isProb(upg.successRate) || !isProb(upg.keepRate) || !isProb(upg.dropRate)) {
      return errResult('BAD_RULES', prefix + 'upgrade 확률 항목은 0~1 사이여야 합니다.');
    }
    var upgSum = upg.successRate + upg.keepRate + upg.dropRate;
    if (Math.abs(upgSum - 1) > 1e-9) {
      return errResult('BAD_RULES', prefix + 'upgrade 확률 합이 1이 아닙니다: ' + upgSum, { sum: upgSum });
    }

    if (!isProb(rules.allin.winRate)) {
      return errResult('BAD_RULES', prefix + 'allin.winRate는 0~1 사이여야 합니다.');
    }

    for (var w = 0; w < rules.waves.length; w++) {
      if (!rules.waves[w] || !isFiniteNum(rules.waves[w].hpMult) || rules.waves[w].hpMult < 0) {
        return errResult('BAD_RULES', prefix + 'waves[' + w + '].hpMult가 올바르지 않습니다.');
      }
    }

    return okResult(true);
  }

  function buildRules(baseRules, setup) {
    var baseCheck = validateRules(baseRules, '기준 규칙');
    if (!baseCheck.ok) {
      return baseCheck;
    }
    var valid = validateSetup(setup);
    if (!valid.ok) {
      return valid;
    }

    var rules = deepClone(baseRules);
    var cls = CLASSES[setup.classId];
    var perk = setup.perkId !== null ? PERKS[setup.perkId] : null;
    var flaw = setup.flawId !== null ? FLAWS[setup.flawId] : null;
    var diff = DIFFICULTIES[setup.diffId];

    // 적용 순서: ① 직업 -> ② 장점 -> ③ 약점 -> ④ 난이도
    var steps = [cls.ops];
    if (perk) steps.push(perk.ops);
    if (flaw) steps.push(flaw.ops);
    steps.push(diff.ops);

    for (var i = 0; i < steps.length; i++) {
      var res = applyOps(rules, steps[i]);
      if (!res.ok) return res;
    }

    normalizeRules(rules);

    var finalCheck = validateRules(rules, '결과 규칙');
    if (!finalCheck.ok) {
      return finalCheck;
    }
    return okResult(rules);
  }

  function canonicalKey(setup) {
    var valid = validateSetup(setup);
    if (!valid.ok) {
      return '';
    }
    var baseKey = [
      setup.mapId.trim(),
      setup.diffId,
      setup.classId,
      setup.perkId === null ? '-' : setup.perkId,
      setup.flawId === null ? '-' : setup.flawId
    ].join('|');
    var modeCfg = MODES[setup.mode] || MODES.w30;
    return modeCfg.canonicalPrefix + baseKey;
  }

  function formatSetupKey(su) {
    if (!su || typeof su !== 'object') {
      return '';
    }
    var base = [su.diffId, su.classId, su.perkId, su.flawId, su.mapId].join('-');
    var modeCfg = MODES[su.mode] || MODES.w30;
    return modeCfg.setupPrefix + base;
  }

  function weightedScore(setup, rawScore) {
    var valid = validateSetup(setup);
    if (!valid.ok || typeof rawScore !== 'number' || !Number.isFinite(rawScore)) {
      return 0;
    }
    var diff = DIFFICULTIES[setup.diffId];
    return Math.round(rawScore * diff.scoreWeight);
  }

  var LuckSetup = {
    MODES: MODES,
    DIFFICULTIES: DIFFICULTIES,
    CLASSES: CLASSES,
    PERKS: PERKS,
    FLAWS: FLAWS,
    validateSetup: validateSetup,
    buildRules: buildRules,
    resolveBaseRules: resolveBaseRules,
    canonicalKey: canonicalKey,
    formatSetupKey: formatSetupKey,
    weightedScore: weightedScore,
    _applyOps: applyOps
  };

  function computeSaveSig(setup, stateStr) {
    var key = canonicalKey(setup);
    if (!key || typeof stateStr !== 'string') {
      return '';
    }
    return fnv1a32Hex(key + '|' + stateStr);
  }

  // ===== LuckGame 포장 =====
  // 보존된 옛 규칙 조각(rules-<모드>-v<버전>.js)을 이름으로 찾는다. 없으면 null(지금 규칙을 쓴다).
  function findArchivedRules(mode, version) {
    if ((mode !== 'branch' && mode !== 'reverse' && mode !== 'inf') || !Number.isInteger(version)) return null;
    var name = 'LUCK_DEFENSE_RULES_' + mode.toUpperCase() + '_V' + version;
    var g = typeof globalThis !== 'undefined' ? globalThis : {};
    if (g[name]) return g[name];
    if (typeof require === 'function') {
      try {
        var mod = require('./rules-' + mode + '-v' + version + '.js');
        return (mod && mod[name]) || g[name] || null;
      } catch (_e) {}
    }
    return null;
  }

  function resolveBaseRules(baseRules, mode) {
    if (baseRules) {
      return baseRules;
    }
    if (mode === 'reverse') {
      return typeof getRulesReverse === 'function' ? getRulesReverse() : null;
    }
    if (mode === 'branch') {
      return typeof getRulesBranch === 'function' ? getRulesBranch() : null;
    }
    if (mode === 'inf') {
      return typeof getRulesInf === 'function' ? getRulesInf() : null;
    }
    if (mode === 'w100') {
      return typeof getRules100 === 'function' ? getRules100() : null;
    }
    return getDefaultRules();
  }

  function makeGameInstance(setup, rules, initialState) {
    var setupCopy = deepClone(setup);
    var game = {
      setup: setupCopy,
      rules: rules,
      state: initialState,
      act: function (action) {
        var eng = getEngine();
        if (!eng) {
          return { ok: false, payload: null, error: 'ENGINE_NOT_LOADED', meta: {} };
        }
        var res = eng.act(game.state, action, game.rules);
        if (res && res.ok) {
          game.state = res.payload;
        }
        return res;
      },
      step: function () {
        var eng = getEngine();
        if (!eng) {
          return { ok: false, payload: null, error: 'ENGINE_NOT_LOADED', meta: {} };
        }
        var res = eng.step(game.state, game.rules);
        if (res && res.ok) {
          game.state = res.payload;
        }
        return res;
      },
      isOver: function () {
        var eng = getEngine();
        if (!eng) return false;
        return eng.isOver(game.state);
      },
      score: function () {
        var eng = getEngine();
        if (!eng) return 0;
        return eng.score(game.state, game.rules);
      },
      weightedScore: function () {
        return weightedScore(game.setup, game.score());
      },
      serialize: function () {
        var eng = getEngine();
        if (!eng) {
          return errResult('ENGINE_NOT_LOADED', '엔진을 불러올 수 없습니다.');
        }
        var res = eng.serialize(game.state);
        if (!res || !res.ok) {
          return errResult(
            (res && res.error) || 'SERIALIZE_FAILED',
            '상태 직렬화 실패',
            res
          );
        }
        // 실수·단순 편집 방지용 서명(FNV-1a 32비트).
        // 악의적 조작은 이 서명으로 못 막는다(코드가 공개돼 있어 다시 계산 가능). 순위 점수 신뢰는 서버 검증 몫.
        var sig = computeSaveSig(game.setup, res.payload);
        return okResult(JSON.stringify({
          v: 2,
          setup: game.setup,
          state: res.payload,
          sig: sig
        }));
      }
    };
    return game;
  }

  var LuckGame = {
    create: function (setup, seed, baseRules) {
      var eng = getEngine();
      if (!eng) {
        return errResult('ENGINE_NOT_LOADED', '엔진을 불러올 수 없습니다.');
      }
      var resolved = resolveBaseRules(baseRules, setup && setup.mode);
      var built = buildRules(resolved, setup);
      if (!built.ok) {
        return built;
      }
      var rules = built.payload;
      var created = eng.createGame({ seed: seed, rules: rules });
      if (!created || !created.ok) {
        return errResult(
          (created && created.error) || 'CREATE_GAME_FAILED',
          '게임 생성 실패',
          created
        );
      }
      return okResult(makeGameInstance(setup, rules, created.payload));
    },

    restore: function (raw, baseRules) {
      var eng = getEngine();
      if (!eng) {
        return errResult('ENGINE_NOT_LOADED', '엔진을 불러올 수 없습니다.');
      }
      var parsed;
      try {
        parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
      } catch (err) {
        return errResult('INVALID_JSON', '저장 문자열 JSON 파싱 실패', { message: String(err) });
      }
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return errResult('INVALID_SAVE_FORMAT', '저장 데이터 형식이 올바르지 않습니다.');
      }
      if (parsed.v === 1) {
        return errResult('OLD_VERSION', '서명이 없는 구버전(v:1) 저장 데이터는 복원할 수 없습니다.', { v: parsed.v });
      }
      if (parsed.v !== 2) {
        return errResult('INVALID_SAVE_VERSION', '지원하지 않는 저장 버전입니다.', { v: parsed.v });
      }
      if (!parsed.setup) {
        return errResult('MISSING_SETUP', '저장 데이터에 setup이 없습니다.');
      }
      if (typeof parsed.state !== 'string') {
        return errResult('INVALID_STATE_STRING', '저장 데이터에 state 문자열이 없습니다.');
      }

      var validSetup = validateSetup(parsed.setup);
      if (!validSetup.ok) {
        return validSetup;
      }

      // 악의적 조작은 이 서명으로 못 막는다(코드가 공개돼 있어 다시 계산 가능). 순위 점수 신뢰는 서버 검증 몫.
      var expectedSig = computeSaveSig(parsed.setup, parsed.state);
      if (typeof parsed.sig !== 'string' || parsed.sig.length === 0 || parsed.sig !== expectedSig) {
        return errResult('SIG_MISMATCH', '저장 서명이 없거나 일치하지 않습니다.');
      }

      var savedRulesVersion = null;
      try {
        var stateObj = JSON.parse(parsed.state);
        if (stateObj && typeof stateObj.rulesVersion === 'number') {
          savedRulesVersion = stateObj.rulesVersion;
        }
      } catch (_err) {}

      var resolved = baseRules;
      if (!resolved) {
        var restoreMode = parsed.setup && parsed.setup.mode;
        if (restoreMode === 'branch' && savedRulesVersion !== null) {
          if (savedRulesVersion <= 4 && typeof getRulesBranchV4 === 'function') {
            resolved = getRulesBranchV4();
          } else if (savedRulesVersion === 5 && typeof getRulesBranchV5 === 'function') {
            resolved = getRulesBranchV5();
          }
        } else if (restoreMode === 'reverse' && savedRulesVersion !== null) {
          if (savedRulesVersion <= 5 && typeof getRulesReverseV5 === 'function') {
            resolved = getRulesReverseV5();
          }
        } else if (restoreMode === 'inf' && savedRulesVersion !== null) {
          if (savedRulesVersion <= 3 && typeof getRulesInfV3 === 'function') {
            resolved = getRulesInfV3();
          } else if (savedRulesVersion === 4 && typeof getRulesInfV4 === 'function') {
            resolved = getRulesInfV4();
          }
        }
        if (!resolved && savedRulesVersion !== null) {
          resolved = findArchivedRules(restoreMode, savedRulesVersion);
        }
        if (!resolved) {
          resolved = resolveBaseRules(baseRules, restoreMode);
        }
      }
      var built = buildRules(resolved, parsed.setup);
      if (!built.ok) {
        return built;
      }
      var rules = built.payload;
      var restored = eng.restore(parsed.state, rules);
      if (!restored || !restored.ok || (restored.meta && (restored.meta.restored === false || restored.meta.fallback))) {
        return errResult(
          'RESTORE_FAILED',
          '게임 상태 복원 거절',
          restored ? (restored.meta || restored.error) : null
        );
      }
      return okResult(makeGameInstance(parsed.setup, rules, restored.payload));
    }
  };

  return {
    LuckSetup: LuckSetup,
    LuckGame: LuckGame
  };
}));
