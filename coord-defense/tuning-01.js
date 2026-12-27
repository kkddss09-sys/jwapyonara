/*
 * [레고 조각 1] tuning-01.js — 게임의 모든 조절 수치 보관
 * 입력: 없음 (사람 또는 밸런스 툴이 숫자 수정)
 * 출력: 전역 변수 globalThis.TUNING_DATA (브라우저 window.TUNING_DATA 및 Node module.exports)
 * 켜고 끄기: 파일 교체 또는 기본값 폴백 (항상 활성)
 */
(function (root) {
  'use strict';

  var TUNING_DATA = {
    version: '0.1.0',

    // 기본 자원 및 기지
    startCoins: 80,
    startLives: 10,
    summonCost: 30,
    sellRefund: 15,
    autoCoinPerSec: 1,

    // 퍼즐 설정
    puzzleGridSize: 5,
    puzzleTypes: 4,
    puzzleMinChain: 3,
    puzzleCoinTable: {
      3: 5,
      4: 9,
      5: 14,
      extraPerTile: 5
    },
    puzzleSlowScale: 1.0, // 1.0 = 긋는 중에도 원래 속도 (사용자 요청 2026-12-25)

    // 칼 보석 설정
    swordGem: {
      rate: 0.18,
      targets: { 3: 1, 4: 2, 5: 3, extraPerTile: 1 },
      pct: { 3: 0.65, 4: 1.00, 5: 1.40, extraPerTile: 0.40 },
      bossCapPct: 0.22,
      enemyBaseHp: 46 // 칼이 켜진 판의 1웨이브 적 체력
    },

    // 퍼즐판 몹 설정
    boardMob: {
      rate: 0.08,
      maxOnBoard: 3,
      hpByWave: [
        { fromWave: 11, hp: 4 },
        { fromWave: 6, hp: 3 },
        { fromWave: 1, hp: 2 }
      ],
      maxTurns: 8,
      killCoins: 2
    },

    // 핵 경보 설정
    nukeWaves: [3, 6, 9],
    nukeWarningSec: 6,
    nukeSlowScale: 0.30,
    nukeZoneSize: 2,

    // 웨이브 및 적 설정
    totalWaves: 10,
    waveDurationSec: 20,
    waveBaseCount: 6,
    waveCountGrowth: 1,
    waveBaseHp: 40,
    waveHpGrowth: 1.45,
    enemyBaseSpeed: 0.12,
    enemyKillReward: 0,

    // 디펜스 격자 및 유닛 능력치
    defenseGridCols: 4,
    defenseGridRows: 4,
    maxTier: 3,
    unitStats: {
      1: { name: '파랑포', tier: 1, dps: 18, range: 2.4, fireRate: 1.5, color: '#38bdf8' },
      2: { name: '초록쌍포', tier: 2, dps: 48, range: 2.8, fireRate: 2.0, color: '#4ade80' },
      3: { name: '금빛거포', tier: 3, dps: 125, range: 3.4, fireRate: 2.5, color: '#facc15' }
    },

    // RPG·캐릭터 (2차). 캐릭터별 숫자는 js/hero-data.js, 스킬은 js/skill-pick.js
    heroOdds: { rare: 0.17, legend: 0.03 },  // 나머지는 일반
    heroPity: 7,                              // 이 횟수째에는 희귀 이상 확정
    bossHp: { 5: 9, 10: 9 },                  // 그 웨이브 보통 적 체력의 몇 배
    bossLeak: { 5: 5, 10: 6 },                // 보스가 샐 때 깎이는 성 체력
    job: { shellPct: 0.65, mergeCoins: 2.5, rareEvery: 4, rushRate: 0.7, rushSec: 5, rushCool: 9 },

    // 난이도별 웨이브 체력 증가율 (7단계)
    diff: {
      waveHpGrowth: {
        easy: 1.36,
        normal: 1.45,
        hard: 1.56,
        hell: 1.66,
        nightmare: 1.71,
        calamity: 1.76,
        apocalypse: 1.81
      }
    },

    // 점수 설정
    score: {
      mult: {
        easy: 0.5,
        normal: 1.0,
        hard: 1.2,
        hell: 1.4,
        nightmare: 1.6,
        calamity: 1.8,
        apocalypse: 2.0
      },
      waveWeight: 100
    },

    // 성장 설정 (레벨당 포인트·능력치 3종)
    growth: {
      maxLevel: 20,
      pointsPerLevel: 1,
      atkPerPoint: 0.03,
      atkMax: 10,
      coinPerPoint: 5,
      coinMax: 10,
      hpPerPoint: 1,
      hpMax: 5
    },

    // 허용 범위 (단독 검증용)
    bounds: {
      startCoins: [30, 200],
      startLives: [5, 30],
      summonCost: [10, 100],
      sellRefund: [5, 50],
      autoCoinPerSec: [1, 10],
      puzzleGridSize: [4, 6],
      puzzleSlowScale: [0.0, 1.0],
      nukeSlowScale: [0.0, 1.0],
      nukeWarningSec: [3, 12],
      waveBaseHp: [20, 100],
      waveHpGrowth: [1.1, 1.6]
    }
  };

  root.TUNING_DATA = TUNING_DATA;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TUNING_DATA;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
