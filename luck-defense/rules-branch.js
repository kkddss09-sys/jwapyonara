// 자동 생성 파일 — 직접 수정하지 말고 node 규칙-갈래길-만들기.js 를 실행하세요.
(function (root) {
  'use strict';
  root.LUCK_DEFENSE_RULES_BRANCH = {
  "_note": "시험 전 예시값 — 이 파일의 모든 수치는 시험 전 예시이며 균형 시험 및 플레이 시험 후 조정될 수 있습니다.",
  "rulesVersion": 6,
  "defaultSeed": 20261217,
  "tickMs": 50,
  "totalWaves": 500,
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
    "mythic",
    "transcend"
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
      100,
      110,
      120,
      130,
      140,
      150,
      160,
      170,
      180,
      190,
      200,
      210,
      220,
      230,
      240,
      250,
      260,
      270,
      280,
      290,
      300,
      310,
      320,
      330,
      340,
      350,
      360,
      370,
      380,
      390,
      400,
      410,
      420,
      430,
      440,
      450,
      460,
      470,
      480,
      490,
      500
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
    95,
    100,
    105,
    110,
    115,
    120,
    125,
    130,
    135,
    140,
    145,
    150,
    155,
    160,
    165,
    170,
    175,
    180,
    185,
    190,
    195,
    200,
    205,
    210,
    215,
    220,
    225,
    230,
    235,
    240,
    245,
    250,
    255,
    260,
    265,
    270,
    275,
    280,
    285,
    290,
    295,
    300,
    305,
    310,
    315,
    320,
    325,
    330,
    335,
    340,
    345,
    350,
    355,
    360,
    365,
    370,
    375,
    380,
    385,
    390,
    395,
    400,
    405,
    410,
    415,
    420,
    425,
    430,
    435,
    440,
    445,
    450,
    455,
    460,
    465,
    470,
    475,
    480,
    485,
    490,
    495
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
    },
    "transcend": {
      "nameKo": "초월",
      "damageMult": 40,
      "rangeMult": 1.55,
      "intervalMult": 0.58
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
      "hpMult": 5.883,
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
      "hpMult": 5.549,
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
      "hpMult": 6.387,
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
      "hpMult": 7.274,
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
      "hpMult": 8.304,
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
      "hpMult": 9.399,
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
      "hpMult": 10.721,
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
      "hpMult": 12.248,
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
      "hpMult": 13.983,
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
      "hpMult": 15.914,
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
      "hpMult": 18.142,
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
      "hpMult": 19.448,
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
      "hpMult": 21.926,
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
      "hpMult": 24.767,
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
      "hpMult": 27.975,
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
      "hpMult": 31.47,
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
      "hpMult": 35.044,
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
      "hpMult": 38.925,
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
      "hpMult": 43.09,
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
      "hpMult": 47.73,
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
      "hpMult": 61.516,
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
      "hpMult": 65.453,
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
      "hpMult": 69.642,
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
      "hpMult": 74.099,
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
      "hpMult": 78.841,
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
      "hpMult": 83.887,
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
      "hpMult": 89.256,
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
      "hpMult": 94.968,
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
      "hpMult": 101.046,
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
      "hpMult": 107.513,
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
      "hpMult": 114.394,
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
      "hpMult": 121.715,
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
      "hpMult": 129.505,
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
      "hpMult": 137.793,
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
      "hpMult": 146.612,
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
      "hpMult": 155.995,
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
      "hpMult": 165.979,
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
      "hpMult": 176.602,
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
      "hpMult": 187.905,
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
      "hpMult": 199.931,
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
      "hpMult": 212.727,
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
      "hpMult": 226.342,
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
      "hpMult": 240.828,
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
      "hpMult": 256.241,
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
      "hpMult": 272.64,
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
      "hpMult": 290.089,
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
      "hpMult": 308.655,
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
      "hpMult": 328.409,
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
      "hpMult": 349.427,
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
      "hpMult": 371.79,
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
      "hpMult": 395.585,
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
      "hpMult": 420.902,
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
      "hpMult": 447.84,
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
      "hpMult": 476.502,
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
      "hpMult": 506.998,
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
      "hpMult": 539.446,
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
      "hpMult": 573.971,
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
      "hpMult": 610.705,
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
      "hpMult": 649.79,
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
      "hpMult": 691.377,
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
      "hpMult": 735.625,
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
      "hpMult": 757.694,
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
      "hpMult": 780.425,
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
      "hpMult": 803.838,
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
      "hpMult": 827.953,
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
      "hpMult": 852.792,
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
      "hpMult": 878.376,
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
      "hpMult": 904.727,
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
      "hpMult": 931.869,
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
      "hpMult": 959.825,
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
      "hpMult": 988.62,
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
      "hpMult": 1018.279,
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
      "hpMult": 1048.827,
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
      "hpMult": 1080.292,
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
      "hpMult": 1112.701,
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
      "hpMult": 1146.082,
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
      "hpMult": 1180.464,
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
      "hpMult": 1215.878,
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
      "hpMult": 1252.354,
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
      "hpMult": 1289.925,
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
      "hpMult": 1328.623,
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
      "hpMult": 1368.482,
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
      "hpMult": 1409.536,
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
      "hpMult": 1451.822,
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
      "hpMult": 1495.377,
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
      "hpMult": 1540.238,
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
      "hpMult": 1586.445,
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
      "hpMult": 1634.038,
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
      "hpMult": 1683.059,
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
      "hpMult": 1733.551,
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
      "hpMult": 1785.558,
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
      ]
    },
    {
      "wave": 101,
      "hpMult": 1821.269,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 102,
      "hpMult": 1857.694,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 103,
      "hpMult": 1894.848,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 104,
      "hpMult": 1932.745,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 105,
      "hpMult": 1971.4,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 106,
      "hpMult": 2010.828,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 107,
      "hpMult": 2051.045,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 108,
      "hpMult": 2092.066,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 109,
      "hpMult": 2133.907,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 110,
      "hpMult": 2176.585,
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
      ]
    },
    {
      "wave": 111,
      "hpMult": 2220.117,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 112,
      "hpMult": 2264.519,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 113,
      "hpMult": 2309.809,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 114,
      "hpMult": 2356.005,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 115,
      "hpMult": 2403.125,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 116,
      "hpMult": 2451.188,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 117,
      "hpMult": 2500.212,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 118,
      "hpMult": 2550.216,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 119,
      "hpMult": 2601.22,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 120,
      "hpMult": 2653.244,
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
      ]
    },
    {
      "wave": 121,
      "hpMult": 2706.309,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 122,
      "hpMult": 2760.435,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 123,
      "hpMult": 2815.644,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 124,
      "hpMult": 2871.957,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 125,
      "hpMult": 2929.396,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 126,
      "hpMult": 2987.984,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 127,
      "hpMult": 3047.744,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 128,
      "hpMult": 3108.699,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 129,
      "hpMult": 3170.873,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 130,
      "hpMult": 3234.29,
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
      ]
    },
    {
      "wave": 131,
      "hpMult": 3298.976,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 132,
      "hpMult": 3364.956,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 133,
      "hpMult": 3432.255,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 134,
      "hpMult": 3500.9,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 135,
      "hpMult": 3570.918,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 136,
      "hpMult": 3642.336,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 137,
      "hpMult": 3715.183,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 138,
      "hpMult": 3789.487,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 139,
      "hpMult": 3865.277,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 140,
      "hpMult": 3942.583,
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
      ]
    },
    {
      "wave": 141,
      "hpMult": 4021.435,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 142,
      "hpMult": 4101.864,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 143,
      "hpMult": 4183.901,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 144,
      "hpMult": 4267.579,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 145,
      "hpMult": 4352.931,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 146,
      "hpMult": 4439.99,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 147,
      "hpMult": 4528.79,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 148,
      "hpMult": 4619.366,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 149,
      "hpMult": 4711.753,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 150,
      "hpMult": 4805.988,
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
      ]
    },
    {
      "wave": 151,
      "hpMult": 4902.108,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 152,
      "hpMult": 5000.15,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 153,
      "hpMult": 5100.153,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 154,
      "hpMult": 5202.156,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 155,
      "hpMult": 5306.199,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 156,
      "hpMult": 5412.323,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 157,
      "hpMult": 5520.569,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 158,
      "hpMult": 5630.98,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 159,
      "hpMult": 5743.6,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 160,
      "hpMult": 5858.472,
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
      ]
    },
    {
      "wave": 161,
      "hpMult": 5975.641,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 162,
      "hpMult": 6095.154,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 163,
      "hpMult": 6217.057,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 164,
      "hpMult": 6341.398,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 165,
      "hpMult": 6468.226,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 166,
      "hpMult": 6597.591,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 167,
      "hpMult": 6729.543,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 168,
      "hpMult": 6864.134,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 169,
      "hpMult": 7001.417,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 170,
      "hpMult": 7141.445,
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
      ]
    },
    {
      "wave": 171,
      "hpMult": 7284.274,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 172,
      "hpMult": 7429.959,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 173,
      "hpMult": 7578.558,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 174,
      "hpMult": 7730.129,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 175,
      "hpMult": 7884.732,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 176,
      "hpMult": 8042.427,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 177,
      "hpMult": 8203.276,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 178,
      "hpMult": 8367.342,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 179,
      "hpMult": 8534.689,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 180,
      "hpMult": 8705.383,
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
      ]
    },
    {
      "wave": 181,
      "hpMult": 8879.491,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 182,
      "hpMult": 9057.081,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 183,
      "hpMult": 9238.223,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 184,
      "hpMult": 9422.987,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 185,
      "hpMult": 9611.447,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 186,
      "hpMult": 9803.676,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 187,
      "hpMult": 9999.75,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 188,
      "hpMult": 10199.745,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 189,
      "hpMult": 10403.74,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 190,
      "hpMult": 10611.815,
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
      ]
    },
    {
      "wave": 191,
      "hpMult": 10824.051,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 192,
      "hpMult": 11040.532,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 193,
      "hpMult": 11261.343,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 194,
      "hpMult": 11486.57,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 195,
      "hpMult": 11716.301,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 196,
      "hpMult": 11950.627,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 197,
      "hpMult": 12189.64,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 198,
      "hpMult": 12433.433,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 199,
      "hpMult": 12682.102,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 200,
      "hpMult": 12935.744,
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
      ]
    },
    {
      "wave": 201,
      "hpMult": 13194.459,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 202,
      "hpMult": 13458.348,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 203,
      "hpMult": 13727.515,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 204,
      "hpMult": 14002.065,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 205,
      "hpMult": 14282.106,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 206,
      "hpMult": 14567.748,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 207,
      "hpMult": 14859.103,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 208,
      "hpMult": 15156.285,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 209,
      "hpMult": 15459.411,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 210,
      "hpMult": 15768.599,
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
      ]
    },
    {
      "wave": 211,
      "hpMult": 16083.971,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 212,
      "hpMult": 16405.65,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 213,
      "hpMult": 16733.763,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 214,
      "hpMult": 17068.438,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 215,
      "hpMult": 17409.807,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 216,
      "hpMult": 17758.003,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 217,
      "hpMult": 18113.163,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 218,
      "hpMult": 18475.426,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 219,
      "hpMult": 18844.935,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 220,
      "hpMult": 19221.834,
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
      ]
    },
    {
      "wave": 221,
      "hpMult": 19606.271,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 222,
      "hpMult": 19998.396,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 223,
      "hpMult": 20398.364,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 224,
      "hpMult": 20806.331,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 225,
      "hpMult": 21222.458,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 226,
      "hpMult": 21646.907,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 227,
      "hpMult": 22079.845,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 228,
      "hpMult": 22521.442,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 229,
      "hpMult": 22971.871,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 230,
      "hpMult": 23431.308,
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
      ]
    },
    {
      "wave": 231,
      "hpMult": 23899.934,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 232,
      "hpMult": 24377.933,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 233,
      "hpMult": 24865.492,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 234,
      "hpMult": 25362.802,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 235,
      "hpMult": 25870.058,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 236,
      "hpMult": 26387.459,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 237,
      "hpMult": 26915.208,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 238,
      "hpMult": 27453.512,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 239,
      "hpMult": 28002.582,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 240,
      "hpMult": 28562.634,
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
      ]
    },
    {
      "wave": 241,
      "hpMult": 29133.887,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 242,
      "hpMult": 29716.565,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 243,
      "hpMult": 30310.896,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 244,
      "hpMult": 30917.114,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 245,
      "hpMult": 31535.456,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 246,
      "hpMult": 32166.165,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 247,
      "hpMult": 32809.488,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 248,
      "hpMult": 33465.678,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 249,
      "hpMult": 34134.992,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 250,
      "hpMult": 34817.692,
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
      ]
    },
    {
      "wave": 251,
      "hpMult": 35514.046,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 252,
      "hpMult": 36224.327,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 253,
      "hpMult": 36948.814,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 254,
      "hpMult": 37687.79,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 255,
      "hpMult": 38441.546,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 256,
      "hpMult": 39210.377,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 257,
      "hpMult": 39994.585,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 258,
      "hpMult": 40794.477,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 259,
      "hpMult": 41610.367,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 260,
      "hpMult": 42442.574,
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
      ]
    },
    {
      "wave": 261,
      "hpMult": 43291.425,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 262,
      "hpMult": 44157.254,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 263,
      "hpMult": 45040.399,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 264,
      "hpMult": 45941.207,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 265,
      "hpMult": 46860.031,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 266,
      "hpMult": 47797.232,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 267,
      "hpMult": 48753.177,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 268,
      "hpMult": 49728.241,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 269,
      "hpMult": 50722.806,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 270,
      "hpMult": 51737.262,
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
      ]
    },
    {
      "wave": 271,
      "hpMult": 52772.007,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 272,
      "hpMult": 53827.447,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 273,
      "hpMult": 54903.996,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 274,
      "hpMult": 56002.076,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 275,
      "hpMult": 57122.118,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 276,
      "hpMult": 58264.56,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 277,
      "hpMult": 59429.851,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 278,
      "hpMult": 60618.448,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 279,
      "hpMult": 61830.817,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 280,
      "hpMult": 63067.433,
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
      ]
    },
    {
      "wave": 281,
      "hpMult": 64328.782,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 282,
      "hpMult": 65615.358,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 283,
      "hpMult": 66927.665,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 284,
      "hpMult": 68266.218,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 285,
      "hpMult": 69631.542,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 286,
      "hpMult": 71024.173,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 287,
      "hpMult": 72444.656,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 288,
      "hpMult": 73893.549,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 289,
      "hpMult": 75371.42,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 290,
      "hpMult": 76878.848,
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
      ]
    },
    {
      "wave": 291,
      "hpMult": 78416.425,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 292,
      "hpMult": 79984.754,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 293,
      "hpMult": 81584.449,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 294,
      "hpMult": 83216.138,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 295,
      "hpMult": 84880.461,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 296,
      "hpMult": 86578.07,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 297,
      "hpMult": 88309.631,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 298,
      "hpMult": 90075.824,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 299,
      "hpMult": 91877.34,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 300,
      "hpMult": 93714.887,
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
      ]
    },
    {
      "wave": 301,
      "hpMult": 95589.185,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 302,
      "hpMult": 97500.969,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 303,
      "hpMult": 99450.988,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 304,
      "hpMult": 101440.008,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 305,
      "hpMult": 103468.808,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 306,
      "hpMult": 105538.184,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 307,
      "hpMult": 107648.948,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 308,
      "hpMult": 109801.927,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 309,
      "hpMult": 111997.966,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 310,
      "hpMult": 114237.925,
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
      ]
    },
    {
      "wave": 311,
      "hpMult": 116522.683,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 312,
      "hpMult": 118853.137,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 313,
      "hpMult": 121230.2,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 314,
      "hpMult": 123654.804,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 315,
      "hpMult": 126127.9,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 316,
      "hpMult": 128650.458,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 317,
      "hpMult": 131223.467,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 318,
      "hpMult": 133847.936,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 319,
      "hpMult": 136524.895,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 320,
      "hpMult": 139255.393,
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
      ]
    },
    {
      "wave": 321,
      "hpMult": 142040.501,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 322,
      "hpMult": 144881.311,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 323,
      "hpMult": 147778.937,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 324,
      "hpMult": 150734.516,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 325,
      "hpMult": 153749.206,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 326,
      "hpMult": 156824.19,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 327,
      "hpMult": 159960.674,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 328,
      "hpMult": 163159.887,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 329,
      "hpMult": 166423.085,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 330,
      "hpMult": 169751.547,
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
      ]
    },
    {
      "wave": 331,
      "hpMult": 173146.578,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 332,
      "hpMult": 176609.51,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 333,
      "hpMult": 180141.7,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 334,
      "hpMult": 183744.534,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 335,
      "hpMult": 187419.425,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 336,
      "hpMult": 191167.813,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 337,
      "hpMult": 194991.169,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 338,
      "hpMult": 198890.992,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 339,
      "hpMult": 202868.812,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 340,
      "hpMult": 206926.188,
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
      ]
    },
    {
      "wave": 341,
      "hpMult": 211064.712,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 342,
      "hpMult": 215286.006,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 343,
      "hpMult": 219591.726,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 344,
      "hpMult": 223983.561,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 345,
      "hpMult": 228463.232,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 346,
      "hpMult": 233032.497,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 347,
      "hpMult": 237693.147,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 348,
      "hpMult": 242447.01,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 349,
      "hpMult": 247295.95,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 350,
      "hpMult": 252241.869,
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
      ]
    },
    {
      "wave": 351,
      "hpMult": 257286.706,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 352,
      "hpMult": 262432.44,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 353,
      "hpMult": 267681.089,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 354,
      "hpMult": 273034.711,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 355,
      "hpMult": 278495.405,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 356,
      "hpMult": 284065.313,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 357,
      "hpMult": 289746.619,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 358,
      "hpMult": 295541.551,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 359,
      "hpMult": 301452.382,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 360,
      "hpMult": 307481.43,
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
      ]
    },
    {
      "wave": 361,
      "hpMult": 313631.059,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 362,
      "hpMult": 319903.68,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 363,
      "hpMult": 326301.754,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 364,
      "hpMult": 332827.789,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 365,
      "hpMult": 339484.345,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 366,
      "hpMult": 346274.032,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 367,
      "hpMult": 353199.513,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 368,
      "hpMult": 360263.503,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 369,
      "hpMult": 367468.773,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 370,
      "hpMult": 374818.148,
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
      ]
    },
    {
      "wave": 371,
      "hpMult": 382314.511,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 372,
      "hpMult": 389960.801,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 373,
      "hpMult": 397760.017,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 374,
      "hpMult": 405715.217,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 375,
      "hpMult": 413829.521,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 376,
      "hpMult": 422106.111,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 377,
      "hpMult": 430548.233,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 378,
      "hpMult": 439159.198,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 379,
      "hpMult": 447942.382,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 380,
      "hpMult": 456901.23,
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
      ]
    },
    {
      "wave": 381,
      "hpMult": 466039.255,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 382,
      "hpMult": 475360.04,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 383,
      "hpMult": 484867.241,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 384,
      "hpMult": 494564.586,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 385,
      "hpMult": 504455.878,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 386,
      "hpMult": 514544.996,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 387,
      "hpMult": 524835.896,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 388,
      "hpMult": 535332.614,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 389,
      "hpMult": 546039.266,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 390,
      "hpMult": 556960.051,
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
      ]
    },
    {
      "wave": 391,
      "hpMult": 568099.252,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 392,
      "hpMult": 579461.237,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 393,
      "hpMult": 591050.462,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 394,
      "hpMult": 602871.471,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 395,
      "hpMult": 614928.9,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 396,
      "hpMult": 627227.478,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 397,
      "hpMult": 639772.028,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 398,
      "hpMult": 652567.469,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 399,
      "hpMult": 665618.818,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 400,
      "hpMult": 678931.194,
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
      ]
    },
    {
      "wave": 401,
      "hpMult": 692509.818,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 402,
      "hpMult": 706360.014,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 403,
      "hpMult": 720487.214,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 404,
      "hpMult": 734896.958,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 405,
      "hpMult": 749594.897,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 406,
      "hpMult": 764586.795,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 407,
      "hpMult": 779878.531,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 408,
      "hpMult": 795476.102,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 409,
      "hpMult": 811385.624,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 410,
      "hpMult": 827613.336,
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
      ]
    },
    {
      "wave": 411,
      "hpMult": 844165.603,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 412,
      "hpMult": 861048.915,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 413,
      "hpMult": 878269.893,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 414,
      "hpMult": 895835.291,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 415,
      "hpMult": 913751.997,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 416,
      "hpMult": 932027.037,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 417,
      "hpMult": 950667.578,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 418,
      "hpMult": 969680.93,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 419,
      "hpMult": 989074.549,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 420,
      "hpMult": 1008856.04,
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
      ]
    },
    {
      "wave": 421,
      "hpMult": 1029033.161,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 422,
      "hpMult": 1049613.824,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 423,
      "hpMult": 1070606.1,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 424,
      "hpMult": 1092018.222,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 425,
      "hpMult": 1113858.586,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 426,
      "hpMult": 1136135.758,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 427,
      "hpMult": 1158858.473,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 428,
      "hpMult": 1182035.642,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 429,
      "hpMult": 1205676.355,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 430,
      "hpMult": 1229789.882,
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
      ]
    },
    {
      "wave": 431,
      "hpMult": 1254385.68,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 432,
      "hpMult": 1279473.394,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 433,
      "hpMult": 1305062.862,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 434,
      "hpMult": 1331164.119,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 435,
      "hpMult": 1357787.401,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 436,
      "hpMult": 1384943.149,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 437,
      "hpMult": 1412642.012,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 438,
      "hpMult": 1440894.852,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 439,
      "hpMult": 1469712.749,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 440,
      "hpMult": 1499107.004,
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
      ]
    },
    {
      "wave": 441,
      "hpMult": 1529089.144,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 442,
      "hpMult": 1559670.927,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 443,
      "hpMult": 1590864.346,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 444,
      "hpMult": 1622681.633,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 445,
      "hpMult": 1655135.266,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 446,
      "hpMult": 1688237.971,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 447,
      "hpMult": 1722002.73,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 448,
      "hpMult": 1756442.785,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 449,
      "hpMult": 1791571.641,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 450,
      "hpMult": 1827403.074,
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
      ]
    },
    {
      "wave": 451,
      "hpMult": 1863951.135,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 452,
      "hpMult": 1901230.158,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 453,
      "hpMult": 1939254.761,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 454,
      "hpMult": 1978039.856,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 455,
      "hpMult": 2017600.653,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 456,
      "hpMult": 2057952.666,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 457,
      "hpMult": 2099111.719,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 458,
      "hpMult": 2141093.953,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 459,
      "hpMult": 2183915.832,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 460,
      "hpMult": 2227594.149,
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
      ]
    },
    {
      "wave": 461,
      "hpMult": 2272146.032,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 462,
      "hpMult": 2317588.953,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 463,
      "hpMult": 2363940.732,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 464,
      "hpMult": 2411219.547,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 465,
      "hpMult": 2459443.938,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 466,
      "hpMult": 2508632.817,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 467,
      "hpMult": 2558805.473,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 468,
      "hpMult": 2609981.582,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 469,
      "hpMult": 2662181.214,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 470,
      "hpMult": 2715424.838,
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
      ]
    },
    {
      "wave": 471,
      "hpMult": 2769733.335,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 472,
      "hpMult": 2825128.002,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 473,
      "hpMult": 2881630.562,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 474,
      "hpMult": 2939263.173,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 475,
      "hpMult": 2998048.436,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 476,
      "hpMult": 3058009.405,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 477,
      "hpMult": 3119169.593,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 478,
      "hpMult": 3181552.985,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 479,
      "hpMult": 3245184.045,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 480,
      "hpMult": 3310087.726,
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
      ]
    },
    {
      "wave": 481,
      "hpMult": 3376289.481,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 482,
      "hpMult": 3443815.271,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 483,
      "hpMult": 3512691.576,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 484,
      "hpMult": 3582945.408,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 485,
      "hpMult": 3654604.316,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 486,
      "hpMult": 3727696.402,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 487,
      "hpMult": 3802250.33,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 488,
      "hpMult": 3878295.337,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 489,
      "hpMult": 3955861.244,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 490,
      "hpMult": 4034978.469,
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
      ]
    },
    {
      "wave": 491,
      "hpMult": 4115678.038,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 492,
      "hpMult": 4197991.599,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 493,
      "hpMult": 4281951.431,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 494,
      "hpMult": 4367590.46,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 495,
      "hpMult": 4454942.269,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 496,
      "hpMult": 4544041.114,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 497,
      "hpMult": 4634921.936,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 498,
      "hpMult": 4727620.375,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 499,
      "hpMult": 4822172.782,
      "speedMult": 1.6,
      "rewardMult": 2.65,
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
      "wave": 500,
      "hpMult": 4918616.238,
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
      95,
      105,
      115,
      125,
      135,
      145,
      155,
      165,
      175,
      185,
      195,
      205,
      215,
      225,
      235,
      245,
      255,
      265,
      275,
      285,
      295,
      305,
      315,
      325,
      335,
      345,
      355,
      365,
      375,
      385,
      395,
      405,
      415,
      425,
      435,
      445,
      455,
      465,
      475,
      485,
      495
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
  "infinite": true,
  "tuning": {
    "hpRatePost500": 1.014,
    "speedCap": 1.6,
    "coinMultPost500": 0.5,
    "bossBonusCoinsMult": 1,
    "midBossBonusMult": 1,
    "costEveryWaves": 30,
    "costPctPerStep": 0.25,
    "costMaxMult": 4,
    "milestoneEvery": 100,
    "scoreWaveWeight": 100,
    "shopBaseCost": 150,
    "shopCostMult": 1.5,
    "shopDmgPerLevel": 0.02,
    "shopDmgCap": 1.4,
    "shopSpeedPerLevel": 0.015,
    "shopSpeedCap": 0.85
  },
  "traits": {
    "tags": {
      "spark_sprite": "fire",
      "sun_cleric": "fire",
      "frost_wisp": "ice",
      "thunder_mage": "lightning",
      "shadow_blade": "lightning"
    },
    "units": {
      "spark_sprite": {
        "splash": {
          "enabled": true,
          "radius": 40,
          "damageRatio": 0.25
        }
      },
      "frost_wisp": {
        "slow": {
          "enabled": true,
          "rate": 0.15,
          "durationSec": 2
        }
      },
      "thunder_mage": {
        "chain": {
          "enabled": true,
          "chance": 0.2,
          "targets": 1,
          "damageRatio": 0.5
        }
      },
      "shadow_blade": {
        "crit": {
          "enabled": true,
          "chance": 0.15,
          "mult": 1.5
        }
      }
    },
    "enabled": {
      "splash": true,
      "slow": true,
      "chain": true,
      "crit": true,
      "combo-steam": true,
      "combo-overload": true
    },
    "combos": {
      "combo-steam": {
        "enabled": true,
        "requireTags": [
          "fire",
          "ice"
        ],
        "minCount": 1,
        "attackerTag": "fire",
        "damageMult": 1.3
      },
      "combo-overload": {
        "enabled": true,
        "requireTags": [
          "fire",
          "lightning"
        ],
        "minCount": 1,
        "targetTag": "lightning",
        "addChance": 0.15,
        "defaultTargets": 1,
        "defaultDamageRatio": 0.5
      }
    }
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
