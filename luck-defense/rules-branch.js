// 자동 생성 파일 — 직접 수정하지 말고 node 규칙-갈래길-만들기.js 를 실행하세요.
(function (root) {
  'use strict';
  root.LUCK_DEFENSE_RULES_BRANCH = {
  "_note": "시험 전 예시값 — 이 파일의 모든 수치는 시험 전 예시이며 균형 시험 및 플레이 시험 후 조정될 수 있습니다.",
  "rulesVersion": 4,
  "defaultSeed": 20261217,
  "tickMs": 50,
  "totalWaves": 100,
  "startCoins": 150,
  "startHp": 20,
  "maxHp": 20,
  "maxSlots": 16,
  "spawnIntervalTicks": 20,
  "waveWaitTicks": 60,
  "drawCost": 65,
  "pityLimit": 30,
  "mythicPityLimit": 150,
  "drawRates": {
    "common": 0.77,
    "rare": 0.2,
    "legend": 0.027,
    "mythic": 0.003
  },
  "mergeCount": 3,
  "typesPerRun": 6,
  "mergeOrder": [
    "common",
    "rare",
    "legend",
    "mythic"
  ],
  "exchange": {
    "cost": 40
  },
  "upgrade": {
    "cost": 40,
    "maxLevel": 8,
    "successRate": 0.55,
    "keepRate": 0.3,
    "dropRate": 0.15,
    "dropAmount": 1,
    "minLevel": 0,
    "damagePerLevel": 0.34
  },
  "allin": {
    "winRate": 0.5,
    "winMultiplier": 2
  },
  "sell": {
    "enabled": true,
    "refund": 0,
    "perWaveLimit": 2
  },
  "bossReward": {
    "waves": [
      10,
      20,
      30,
      40,
      50,
      60,
      70,
      80,
      90,
      100
    ],
    "bonusCoins": 60,
    "freeDraws": 1
  },
  "abilityWaves": [
    5,
    10,
    15,
    20,
    25,
    30,
    35,
    40,
    45,
    50,
    55,
    60,
    65,
    70,
    75,
    80,
    85,
    90,
    95
  ],
  "abilities": [
    {
      "id": "atk_up_10",
      "nameKo": "전체 공격력 +7.5%",
      "desc": "모든 유닛 공격력 +7.5%",
      "effect": "damageMult",
      "value": 0.075
    },
    {
      "id": "atk_up_15",
      "nameKo": "전체 공격력 +11.2%",
      "desc": "모든 유닛 공격력 +11.2%",
      "effect": "damageMult",
      "value": 0.112
    },
    {
      "id": "speed_up_10",
      "nameKo": "공격 속도 +7.5%",
      "desc": "모든 유닛 공격 간격 -7.5%",
      "effect": "intervalMult",
      "value": -0.075
    },
    {
      "id": "range_up_10",
      "nameKo": "사거리 +7.5%",
      "desc": "모든 유닛 사거리 +7.5%",
      "effect": "rangeMult",
      "value": 0.075
    },
    {
      "id": "coin_gain_20",
      "nameKo": "적 처치 코인 +15%",
      "desc": "적 처치 시 얻는 코인 +15%",
      "effect": "coinGainMult",
      "value": 0.15
    },
    {
      "id": "pity_minus_3",
      "nameKo": "전설 천장 -3회",
      "desc": "전설 천장 기준 3회 감소 (최소 5회)",
      "effect": "pityReduce",
      "value": 3
    },
    {
      "id": "luck_up_1",
      "nameKo": "행운 +1",
      "desc": "현재 행운 수치 +1",
      "effect": "luckAdd",
      "value": 1
    },
    {
      "id": "upgrade_rate_5",
      "nameKo": "강화 성공률 +3.8%p",
      "desc": "강화 성공 확률 +3.8%p",
      "effect": "upgradeSuccessAdd",
      "value": 0.038
    },
    {
      "id": "hp_heal_3",
      "nameKo": "기지 체력 +3",
      "desc": "기지 체력 3 회복 (최대 체력 한도)",
      "effect": "hpHeal",
      "value": 3
    },
    {
      "id": "boss_dmg_20",
      "nameKo": "보스 추가 피해 +15%",
      "desc": "보스 대상 공격력 +15%",
      "effect": "bossDamageMult",
      "value": 0.15
    }
  ],
  "luck": {
    "min": -5,
    "max": 5,
    "initial": 0,
    "drawRarePerLuck": 0.025,
    "drawLegendPerLuck": 0.01,
    "drawMythicPerLuck": 0.001,
    "upgradeSuccessPerLuck": 0.04,
    "events": {
      "drawLegend": 1,
      "drawMythic": 1,
      "pityTriggered": -1,
      "upgradeSuccess": 1,
      "upgradeDrop": -1,
      "allinWin": 1,
      "allinLose": -1
    },
    "allinPerLuck": 0.02
  },
  "grid": {
    "cols": 9,
    "rows": 15,
    "tileSize": 36,
    "width": 324,
    "height": 540
  },
  "pathWaypoints": [
    [
      0,
      1
    ],
    [
      3,
      1
    ],
    [
      3,
      4
    ],
    [
      0,
      4
    ],
    [
      0,
      7
    ],
    [
      3,
      7
    ],
    [
      3,
      10
    ],
    [
      0,
      10
    ],
    [
      0,
      13
    ],
    [
      2,
      13
    ],
    [
      2,
      14
    ]
  ],
  "slots": [
    [
      4,
      1
    ],
    [
      4,
      3
    ],
    [
      4,
      5
    ],
    [
      4,
      7
    ],
    [
      4,
      9
    ],
    [
      4,
      11
    ],
    [
      4,
      13
    ],
    [
      1,
      2
    ],
    [
      2,
      5
    ],
    [
      1,
      8
    ],
    [
      2,
      11
    ],
    [
      7,
      2
    ],
    [
      6,
      5
    ],
    [
      7,
      8
    ],
    [
      6,
      11
    ],
    [
      4,
      14
    ]
  ],
  "rarities": {
    "common": {
      "nameKo": "일반",
      "damageMult": 1,
      "rangeMult": 1,
      "intervalMult": 1
    },
    "rare": {
      "nameKo": "희귀",
      "damageMult": 2.8,
      "rangeMult": 1.1,
      "intervalMult": 0.9
    },
    "legend": {
      "nameKo": "전설",
      "damageMult": 6.5,
      "rangeMult": 1.25,
      "intervalMult": 0.78
    },
    "mythic": {
      "nameKo": "신화",
      "damageMult": 16,
      "rangeMult": 1.4,
      "intervalMult": 0.68
    }
  },
  "unitTypes": [
    {
      "id": "slime_guard",
      "nameKo": "슬라임 파수꾼",
      "damage": 20,
      "range": 105,
      "attackInterval": 16
    },
    {
      "id": "pebble_thrower",
      "nameKo": "조약돌 투척수",
      "damage": 15,
      "range": 115,
      "attackInterval": 12
    },
    {
      "id": "spark_sprite",
      "nameKo": "불꽃 정령",
      "damage": 28,
      "range": 100,
      "attackInterval": 20
    },
    {
      "id": "frost_wisp",
      "nameKo": "서리 도깨비",
      "damage": 18,
      "range": 120,
      "attackInterval": 15
    },
    {
      "id": "iron_golem",
      "nameKo": "무쇠 골렘",
      "damage": 36,
      "range": 95,
      "attackInterval": 24
    },
    {
      "id": "wind_archer",
      "nameKo": "바람 궁수",
      "damage": 21,
      "range": 140,
      "attackInterval": 15
    },
    {
      "id": "thunder_mage",
      "nameKo": "번개 술사",
      "damage": 26,
      "range": 125,
      "attackInterval": 17
    },
    {
      "id": "thorn_sentinel",
      "nameKo": "가시 보초",
      "damage": 24,
      "range": 98,
      "attackInterval": 16
    },
    {
      "id": "shadow_blade",
      "nameKo": "그림자 검객",
      "damage": 19,
      "range": 100,
      "attackInterval": 12
    },
    {
      "id": "sun_cleric",
      "nameKo": "태양 사제",
      "damage": 22,
      "range": 130,
      "attackInterval": 17
    },
    {
      "id": "crystal_cannon",
      "nameKo": "수정 포수",
      "damage": 34,
      "range": 135,
      "attackInterval": 22
    },
    {
      "id": "star_dragon",
      "nameKo": "별빛 용기사",
      "damage": 30,
      "range": 128,
      "attackInterval": 16
    }
  ],
  "enemyTypes": {
    "normal": {
      "nameKo": "일반 적",
      "hp": 45,
      "speed": 2.2,
      "coins": 10,
      "baseDamage": 1,
      "score": 10
    },
    "fast": {
      "nameKo": "빠름 적",
      "hp": 30,
      "speed": 3.2,
      "coins": 12,
      "baseDamage": 1,
      "score": 15
    },
    "tank": {
      "nameKo": "단단함 적",
      "hp": 95,
      "speed": 1.4,
      "coins": 18,
      "baseDamage": 2,
      "score": 25
    },
    "midboss": {
      "nameKo": "중간 보스",
      "hp": 210,
      "speed": 1.5,
      "coins": 40,
      "baseDamage": 3,
      "score": 100
    },
    "boss": {
      "nameKo": "보스",
      "hp": 490,
      "speed": 1.1,
      "coins": 80,
      "baseDamage": 5,
      "score": 200
    }
  },
  "waves": [
    {
      "wave": 1,
      "hpMult": 1.3,
      "speedMult": 1,
      "rewardMult": 0.5,
      "groups": [
        {
          "type": "normal",
          "count": 6
        }
      ]
    },
    {
      "wave": 2,
      "hpMult": 1.56,
      "speedMult": 1,
      "rewardMult": 0.5,
      "groups": [
        {
          "type": "normal",
          "count": 8
        }
      ]
    },
    {
      "wave": 3,
      "hpMult": 1.82,
      "speedMult": 1,
      "rewardMult": 0.53,
      "groups": [
        {
          "type": "normal",
          "count": 6
        },
        {
          "type": "fast",
          "count": 3
        }
      ]
    },
    {
      "wave": 4,
      "hpMult": 2.21,
      "speedMult": 1,
      "rewardMult": 0.53,
      "groups": [
        {
          "type": "normal",
          "count": 7
        },
        {
          "type": "tank",
          "count": 2
        }
      ]
    },
    {
      "wave": 5,
      "hpMult": 2.6,
      "speedMult": 1.02,
      "rewardMult": 0.55,
      "groups": [
        {
          "type": "fast",
          "count": 6
        },
        {
          "type": "tank",
          "count": 3
        },
        {
          "type": "midboss",
          "count": 1
        }
      ]
    },
    {
      "wave": 6,
      "hpMult": 3.12,
      "speedMult": 1.02,
      "rewardMult": 0.55,
      "groups": [
        {
          "type": "normal",
          "count": 8
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 7,
      "hpMult": 3.64,
      "speedMult": 1.04,
      "rewardMult": 0.57,
      "groups": [
        {
          "type": "fast",
          "count": 8
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 8,
      "hpMult": 4.29,
      "speedMult": 1.04,
      "rewardMult": 0.57,
      "groups": [
        {
          "type": "normal",
          "count": 10
        },
        {
          "type": "fast",
          "count": 6
        }
      ]
    },
    {
      "wave": 9,
      "hpMult": 5.07,
      "speedMult": 1.05,
      "rewardMult": 0.6,
      "groups": [
        {
          "type": "tank",
          "count": 8
        },
        {
          "type": "fast",
          "count": 6
        }
      ]
    },
    {
      "wave": 10,
      "hpMult": 5.85,
      "speedMult": 1.05,
      "rewardMult": 0.65,
      "groups": [
        {
          "type": "normal",
          "count": 6
        },
        {
          "type": "boss",
          "count": 1
        }
      ]
    },
    {
      "wave": 11,
      "hpMult": 5.486,
      "speedMult": 1.06,
      "rewardMult": 0.65,
      "groups": [
        {
          "type": "normal",
          "count": 10
        },
        {
          "type": "fast",
          "count": 6
        }
      ]
    },
    {
      "wave": 12,
      "hpMult": 6.279,
      "speedMult": 1.06,
      "rewardMult": 0.68,
      "groups": [
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 5
        }
      ]
    },
    {
      "wave": 13,
      "hpMult": 7.111,
      "speedMult": 1.08,
      "rewardMult": 0.68,
      "groups": [
        {
          "type": "tank",
          "count": 8
        },
        {
          "type": "normal",
          "count": 8
        }
      ]
    },
    {
      "wave": 14,
      "hpMult": 8.073,
      "speedMult": 1.08,
      "rewardMult": 0.7,
      "groups": [
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 15,
      "hpMult": 9.087,
      "speedMult": 1.1,
      "rewardMult": 0.72,
      "groups": [
        {
          "type": "tank",
          "count": 10
        },
        {
          "type": "fast",
          "count": 8
        },
        {
          "type": "midboss",
          "count": 1
        }
      ]
    },
    {
      "wave": 16,
      "hpMult": 10.309,
      "speedMult": 1.1,
      "rewardMult": 0.72,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 17,
      "hpMult": 11.713,
      "speedMult": 1.12,
      "rewardMult": 0.75,
      "groups": [
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 18,
      "hpMult": 13.299,
      "speedMult": 1.12,
      "rewardMult": 0.75,
      "groups": [
        {
          "type": "tank",
          "count": 12
        },
        {
          "type": "fast",
          "count": 10
        }
      ]
    },
    {
      "wave": 19,
      "hpMult": 15.054,
      "speedMult": 1.14,
      "rewardMult": 0.78,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "tank",
          "count": 10
        }
      ]
    },
    {
      "wave": 20,
      "hpMult": 17.069,
      "speedMult": 1.14,
      "rewardMult": 0.85,
      "groups": [
        {
          "type": "tank",
          "count": 8
        },
        {
          "type": "boss",
          "count": 1
        }
      ]
    },
    {
      "wave": 21,
      "hpMult": 18.2,
      "speedMult": 1.15,
      "rewardMult": 0.85,
      "groups": [
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 10
        }
      ]
    },
    {
      "wave": 22,
      "hpMult": 20.41,
      "speedMult": 1.16,
      "rewardMult": 0.88,
      "groups": [
        {
          "type": "tank",
          "count": 14
        },
        {
          "type": "normal",
          "count": 10
        }
      ]
    },
    {
      "wave": 23,
      "hpMult": 22.932,
      "speedMult": 1.16,
      "rewardMult": 0.9,
      "groups": [
        {
          "type": "fast",
          "count": 16
        },
        {
          "type": "tank",
          "count": 12
        }
      ]
    },
    {
      "wave": 24,
      "hpMult": 25.766,
      "speedMult": 1.18,
      "rewardMult": 0.93,
      "groups": [
        {
          "type": "tank",
          "count": 15
        },
        {
          "type": "fast",
          "count": 12
        }
      ]
    },
    {
      "wave": 25,
      "hpMult": 28.834,
      "speedMult": 1.18,
      "rewardMult": 0.95,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "tank",
          "count": 14
        },
        {
          "type": "midboss",
          "count": 1
        }
      ]
    },
    {
      "wave": 26,
      "hpMult": 31.941,
      "speedMult": 1.2,
      "rewardMult": 0.97,
      "groups": [
        {
          "type": "fast",
          "count": 18
        },
        {
          "type": "tank",
          "count": 14
        }
      ]
    },
    {
      "wave": 27,
      "hpMult": 35.295,
      "speedMult": 1.2,
      "rewardMult": 1,
      "groups": [
        {
          "type": "tank",
          "count": 16
        },
        {
          "type": "fast",
          "count": 14
        }
      ]
    },
    {
      "wave": 28,
      "hpMult": 38.87,
      "speedMult": 1.22,
      "rewardMult": 1.05,
      "groups": [
        {
          "type": "tank",
          "count": 18
        },
        {
          "type": "fast",
          "count": 16
        }
      ]
    },
    {
      "wave": 29,
      "hpMult": 42.835,
      "speedMult": 1.22,
      "rewardMult": 1.1,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "tank",
          "count": 16
        }
      ]
    },
    {
      "wave": 30,
      "hpMult": 54.925,
      "speedMult": 1.25,
      "rewardMult": 1.25,
      "groups": [
        {
          "type": "tank",
          "count": 6
        },
        {
          "type": "boss",
          "count": 1
        }
      ],
      "isFinalBoss": true
    },
    {
      "wave": 31,
      "hpMult": 57.671,
      "speedMult": 1.25,
      "rewardMult": 1.27,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 32,
      "hpMult": 60.555,
      "speedMult": 1.26,
      "rewardMult": 1.29,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 33,
      "hpMult": 63.583,
      "speedMult": 1.26,
      "rewardMult": 1.31,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 34,
      "hpMult": 66.762,
      "speedMult": 1.27,
      "rewardMult": 1.33,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 35,
      "hpMult": 70.1,
      "speedMult": 1.27,
      "rewardMult": 1.35,
      "groups": [
        {
          "type": "normal",
          "count": 15
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 5
        },
        {
          "type": "midboss",
          "count": 1
        }
      ]
    },
    {
      "wave": 36,
      "hpMult": 73.605,
      "speedMult": 1.28,
      "rewardMult": 1.37,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 37,
      "hpMult": 77.285,
      "speedMult": 1.28,
      "rewardMult": 1.39,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 38,
      "hpMult": 81.149,
      "speedMult": 1.29,
      "rewardMult": 1.41,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 39,
      "hpMult": 85.206,
      "speedMult": 1.29,
      "rewardMult": 1.43,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 40,
      "hpMult": 89.466,
      "speedMult": 1.3,
      "rewardMult": 1.45,
      "groups": [
        {
          "type": "tank",
          "count": 8
        },
        {
          "type": "boss",
          "count": 1
        }
      ]
    },
    {
      "wave": 41,
      "hpMult": 93.939,
      "speedMult": 1.3,
      "rewardMult": 1.47,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 42,
      "hpMult": 98.636,
      "speedMult": 1.31,
      "rewardMult": 1.49,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 43,
      "hpMult": 103.568,
      "speedMult": 1.31,
      "rewardMult": 1.51,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 44,
      "hpMult": 108.746,
      "speedMult": 1.32,
      "rewardMult": 1.53,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 45,
      "hpMult": 114.183,
      "speedMult": 1.32,
      "rewardMult": 1.55,
      "groups": [
        {
          "type": "normal",
          "count": 15
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 5
        },
        {
          "type": "midboss",
          "count": 1
        }
      ]
    },
    {
      "wave": 46,
      "hpMult": 119.892,
      "speedMult": 1.33,
      "rewardMult": 1.57,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 47,
      "hpMult": 125.887,
      "speedMult": 1.33,
      "rewardMult": 1.59,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 48,
      "hpMult": 132.181,
      "speedMult": 1.34,
      "rewardMult": 1.61,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 49,
      "hpMult": 138.79,
      "speedMult": 1.34,
      "rewardMult": 1.63,
      "groups": [
        {
          "type": "normal",
          "count": 16
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 4
        }
      ]
    },
    {
      "wave": 50,
      "hpMult": 145.73,
      "speedMult": 1.35,
      "rewardMult": 1.65,
      "groups": [
        {
          "type": "tank",
          "count": 8
        },
        {
          "type": "boss",
          "count": 1
        }
      ]
    },
    {
      "wave": 51,
      "hpMult": 153.017,
      "speedMult": 1.35,
      "rewardMult": 1.67,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 52,
      "hpMult": 160.668,
      "speedMult": 1.36,
      "rewardMult": 1.69,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 53,
      "hpMult": 168.701,
      "speedMult": 1.36,
      "rewardMult": 1.71,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 54,
      "hpMult": 177.136,
      "speedMult": 1.37,
      "rewardMult": 1.73,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 55,
      "hpMult": 185.993,
      "speedMult": 1.37,
      "rewardMult": 1.75,
      "groups": [
        {
          "type": "normal",
          "count": 15
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 5
        },
        {
          "type": "midboss",
          "count": 1
        }
      ]
    },
    {
      "wave": 56,
      "hpMult": 195.293,
      "speedMult": 1.38,
      "rewardMult": 1.77,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 57,
      "hpMult": 205.058,
      "speedMult": 1.38,
      "rewardMult": 1.79,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 58,
      "hpMult": 215.311,
      "speedMult": 1.39,
      "rewardMult": 1.81,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 59,
      "hpMult": 226.077,
      "speedMult": 1.39,
      "rewardMult": 1.83,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 60,
      "hpMult": 237.381,
      "speedMult": 1.4,
      "rewardMult": 1.85,
      "groups": [
        {
          "type": "tank",
          "count": 8
        },
        {
          "type": "boss",
          "count": 1
        }
      ]
    },
    {
      "wave": 61,
      "hpMult": 249.25,
      "speedMult": 1.4,
      "rewardMult": 1.87,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 62,
      "hpMult": 261.713,
      "speedMult": 1.41,
      "rewardMult": 1.89,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 63,
      "hpMult": 274.799,
      "speedMult": 1.41,
      "rewardMult": 1.91,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 64,
      "hpMult": 288.539,
      "speedMult": 1.42,
      "rewardMult": 1.93,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 65,
      "hpMult": 302.966,
      "speedMult": 1.42,
      "rewardMult": 1.95,
      "groups": [
        {
          "type": "normal",
          "count": 15
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 5
        },
        {
          "type": "midboss",
          "count": 1
        }
      ]
    },
    {
      "wave": 66,
      "hpMult": 318.114,
      "speedMult": 1.43,
      "rewardMult": 1.97,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 67,
      "hpMult": 334.02,
      "speedMult": 1.43,
      "rewardMult": 1.99,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 68,
      "hpMult": 350.721,
      "speedMult": 1.44,
      "rewardMult": 2.01,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 69,
      "hpMult": 368.257,
      "speedMult": 1.44,
      "rewardMult": 2.03,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 70,
      "hpMult": 386.67,
      "speedMult": 1.45,
      "rewardMult": 2.05,
      "groups": [
        {
          "type": "tank",
          "count": 8
        },
        {
          "type": "boss",
          "count": 1
        }
      ]
    },
    {
      "wave": 71,
      "hpMult": 392.47,
      "speedMult": 1.45,
      "rewardMult": 2.07,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 72,
      "hpMult": 398.357,
      "speedMult": 1.46,
      "rewardMult": 2.09,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 73,
      "hpMult": 404.332,
      "speedMult": 1.46,
      "rewardMult": 2.11,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 74,
      "hpMult": 410.397,
      "speedMult": 1.47,
      "rewardMult": 2.13,
      "groups": [
        {
          "type": "normal",
          "count": 14
        },
        {
          "type": "fast",
          "count": 12
        },
        {
          "type": "tank",
          "count": 6
        }
      ]
    },
    {
      "wave": 75,
      "hpMult": 416.553,
      "speedMult": 1.47,
      "rewardMult": 2.15,
      "groups": [
        {
          "type": "normal",
          "count": 15
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 5
        },
        {
          "type": "midboss",
          "count": 1
        }
      ]
    },
    {
      "wave": 76,
      "hpMult": 422.801,
      "speedMult": 1.48,
      "rewardMult": 2.17,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 77,
      "hpMult": 429.143,
      "speedMult": 1.48,
      "rewardMult": 2.19,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 78,
      "hpMult": 435.58,
      "speedMult": 1.49,
      "rewardMult": 2.21,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 79,
      "hpMult": 442.114,
      "speedMult": 1.49,
      "rewardMult": 2.23,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 80,
      "hpMult": 448.746,
      "speedMult": 1.5,
      "rewardMult": 2.25,
      "groups": [
        {
          "type": "tank",
          "count": 8
        },
        {
          "type": "boss",
          "count": 1
        }
      ]
    },
    {
      "wave": 81,
      "hpMult": 455.477,
      "speedMult": 1.5,
      "rewardMult": 2.27,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 82,
      "hpMult": 462.309,
      "speedMult": 1.51,
      "rewardMult": 2.29,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 83,
      "hpMult": 469.244,
      "speedMult": 1.51,
      "rewardMult": 2.31,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 84,
      "hpMult": 476.283,
      "speedMult": 1.52,
      "rewardMult": 2.33,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 85,
      "hpMult": 483.427,
      "speedMult": 1.52,
      "rewardMult": 2.35,
      "groups": [
        {
          "type": "normal",
          "count": 15
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 5
        },
        {
          "type": "midboss",
          "count": 1
        }
      ]
    },
    {
      "wave": 86,
      "hpMult": 490.678,
      "speedMult": 1.53,
      "rewardMult": 2.37,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 87,
      "hpMult": 498.038,
      "speedMult": 1.53,
      "rewardMult": 2.39,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 88,
      "hpMult": 505.509,
      "speedMult": 1.54,
      "rewardMult": 2.41,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 89,
      "hpMult": 513.092,
      "speedMult": 1.54,
      "rewardMult": 2.43,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 90,
      "hpMult": 520.788,
      "speedMult": 1.55,
      "rewardMult": 2.45,
      "groups": [
        {
          "type": "tank",
          "count": 8
        },
        {
          "type": "boss",
          "count": 1
        }
      ]
    },
    {
      "wave": 91,
      "hpMult": 528.6,
      "speedMult": 1.55,
      "rewardMult": 2.47,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 92,
      "hpMult": 536.529,
      "speedMult": 1.56,
      "rewardMult": 2.49,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 93,
      "hpMult": 544.577,
      "speedMult": 1.56,
      "rewardMult": 2.51,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 94,
      "hpMult": 552.746,
      "speedMult": 1.57,
      "rewardMult": 2.53,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 95,
      "hpMult": 561.037,
      "speedMult": 1.57,
      "rewardMult": 2.55,
      "groups": [
        {
          "type": "normal",
          "count": 15
        },
        {
          "type": "fast",
          "count": 10
        },
        {
          "type": "tank",
          "count": 5
        },
        {
          "type": "midboss",
          "count": 1
        }
      ]
    },
    {
      "wave": 96,
      "hpMult": 569.453,
      "speedMult": 1.58,
      "rewardMult": 2.57,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 97,
      "hpMult": 577.995,
      "speedMult": 1.58,
      "rewardMult": 2.59,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 98,
      "hpMult": 586.665,
      "speedMult": 1.59,
      "rewardMult": 2.61,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 99,
      "hpMult": 595.465,
      "speedMult": 1.59,
      "rewardMult": 2.63,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
          "count": 14
        },
        {
          "type": "tank",
          "count": 8
        }
      ]
    },
    {
      "wave": 100,
      "hpMult": 604.397,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "tank",
          "count": 8
        },
        {
          "type": "boss",
          "count": 1
        }
      ],
      "isFinalBoss": true
    }
  ],
  "midBossReward": {
    "waves": [
      5,
      15,
      25,
      35,
      45,
      55,
      65,
      75,
      85,
      95
    ],
    "bonusCoins": 30
  },
  "costScaling": {
    "everyWaves": 30,
    "pctPerStep": 0.25,
    "maxMult": 4,
    "targets": [
      "draw",
      "upgrade",
      "exchange"
    ]
  },
  "abilityCaps": {
    "damageMult": 1,
    "rangeMult": 0.5,
    "coinGainMult": 0.5,
    "bossDamageMult": 1,
    "intervalMult": -0.5,
    "upgradeSuccessAdd": 0.3
  },
  "coinShop": {
    "baseCost": 150,
    "costMult": 1.5,
    "dmgPerLevel": 0.02,
    "dmgCap": 1.4,
    "maxDmgBonusMult": 1.4,
    "speedPerLevel": 0.015,
    "speedCap": 0.85,
    "minIntervalMult": 0.85
  },
  "modeId": "branch",
  "randomSlots": true,
  "layoutVersion": 1,
  "layoutConfig": {
    "minDistFromPath": 32,
    "maxDistFromPath": 108,
    "minSlotGap": 38,
    "minCoveredPerPath": 6,
    "baseRange": 105
  },
  "paths": [
    [
      [
        0,
        1
      ],
      [
        3,
        1
      ],
      [
        3,
        4
      ],
      [
        0,
        4
      ],
      [
        0,
        7
      ],
      [
        3,
        7
      ],
      [
        3,
        10
      ],
      [
        0,
        10
      ],
      [
        0,
        13
      ],
      [
        2,
        13
      ],
      [
        2,
        14
      ]
    ],
    [
      [
        8,
        1
      ],
      [
        5,
        1
      ],
      [
        5,
        4
      ],
      [
        8,
        4
      ],
      [
        8,
        7
      ],
      [
        5,
        7
      ],
      [
        5,
        10
      ],
      [
        8,
        10
      ],
      [
        8,
        13
      ],
      [
        6,
        13
      ],
      [
        6,
        14
      ]
    ]
  ]
};
}(typeof self !== 'undefined' ? self : this));
