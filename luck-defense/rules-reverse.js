// 자동 생성 파일 — 직접 수정하지 말고 node 규칙-갈래길-만들기.js 를 실행하세요.
(function (root) {
  'use strict';
  root.LUCK_DEFENSE_RULES_REVERSE = {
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
      "hpMult": 5.961,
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
      "hpMult": 5.695,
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
      "hpMult": 6.638,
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
      "hpMult": 7.653,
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
      "hpMult": 8.842,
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
      "hpMult": 10.126,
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
      "hpMult": 11.684,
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
      "hpMult": 13.498,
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
      "hpMult": 15.579,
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
      "hpMult": 17.921,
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
      "hpMult": 20.645,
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
      "hpMult": 22.36,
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
      "hpMult": 25.464,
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
      "hpMult": 29.047,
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
      "hpMult": 33.128,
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
      "hpMult": 37.622,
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
      "hpMult": 42.284,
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
      "hpMult": 47.396,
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
      "hpMult": 52.937,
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
      "hpMult": 59.153,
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
      "hpMult": 76.895,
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
      "hpMult": 81.816,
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
      "hpMult": 87.052,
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
      "hpMult": 92.623,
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
      "hpMult": 98.551,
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
      "hpMult": 104.858,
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
      "hpMult": 111.569,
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
      "hpMult": 118.709,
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
      "hpMult": 126.306,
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
      "hpMult": 134.39,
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
      "hpMult": 142.991,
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
      "hpMult": 152.142,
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
      "hpMult": 161.879,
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
      "hpMult": 172.239,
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
      "hpMult": 183.262,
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
      "hpMult": 194.991,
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
      "hpMult": 207.47,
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
      "hpMult": 220.748,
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
      "hpMult": 234.876,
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
      "hpMult": 249.908,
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
      "hpMult": 265.902,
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
      "hpMult": 282.92,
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
      "hpMult": 301.027,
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
      "hpMult": 320.293,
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
      "hpMult": 340.792,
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
      "hpMult": 362.603,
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
      "hpMult": 385.81,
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
      "hpMult": 410.502,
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
      "hpMult": 436.774,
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
      "hpMult": 464.728,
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
      "hpMult": 494.471,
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
      "hpMult": 526.117,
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
      "hpMult": 559.788,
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
      "hpMult": 595.614,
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
      "hpMult": 633.733,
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
      "hpMult": 674.292,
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
      "hpMult": 717.447,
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
      "hpMult": 763.364,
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
      "hpMult": 812.219,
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
      "hpMult": 864.201,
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
      "hpMult": 919.51,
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
      "hpMult": 947.095,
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
      "hpMult": 975.508,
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
      "hpMult": 1004.773,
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
      "hpMult": 1034.916,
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
      "hpMult": 1065.963,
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
      "hpMult": 1097.942,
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
      "hpMult": 1130.88,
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
      "hpMult": 1164.806,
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
      "hpMult": 1199.75,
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
      "hpMult": 1235.743,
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
      "hpMult": 1272.815,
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
      "hpMult": 1310.999,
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
      "hpMult": 1350.329,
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
      "hpMult": 1390.839,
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
      "hpMult": 1432.564,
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
      "hpMult": 1475.541,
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
      "hpMult": 1519.807,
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
      "hpMult": 1565.401,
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
      "hpMult": 1612.363,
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
      "hpMult": 1660.734,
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
      "hpMult": 1710.556,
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
      "hpMult": 1761.873,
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
      "hpMult": 1814.729,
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
      "hpMult": 1869.171,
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
      "hpMult": 1925.246,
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
      "hpMult": 1983.003,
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
      "hpMult": 2042.493,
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
      "hpMult": 2103.768,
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
      "hpMult": 2166.881,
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
      "hpMult": 2231.887,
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
      "hpMult": 2276.525,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2322.055,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2368.496,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2415.866,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2464.183,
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
      "hpMult": 2513.467,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2563.736,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2615.011,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2667.311,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2720.657,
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
      "hpMult": 2775.07,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2830.571,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2887.182,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2944.926,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3003.825,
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
      "hpMult": 3063.901,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3125.179,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3187.683,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3251.437,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3316.466,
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
      "hpMult": 3382.795,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3450.451,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3519.46,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3589.849,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3661.646,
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
      "hpMult": 3734.879,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3809.577,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3885.769,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3963.484,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4042.754,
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
      "hpMult": 4123.609,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4206.081,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4290.203,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4376.007,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4463.527,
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
      "hpMult": 4552.798,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4643.854,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4736.731,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4831.466,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4928.095,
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
      "hpMult": 5026.657,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5127.19,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5229.734,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5334.329,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5441.016,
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
      "hpMult": 5549.836,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5660.833,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5774.05,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5889.531,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6007.322,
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
      "hpMult": 6127.468,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6250.017,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6375.017,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6502.517,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6632.567,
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
      "hpMult": 6765.218,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6900.522,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7038.532,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7179.303,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7322.889,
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
      "hpMult": 7469.347,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7618.734,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7771.109,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7926.531,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 8085.062,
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
      "hpMult": 8246.763,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 8411.698,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 8579.932,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 8751.531,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 8926.562,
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
      "hpMult": 9105.093,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 9287.195,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 9472.939,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 9662.398,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 9855.646,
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
      "hpMult": 10052.759,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 10253.814,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 10458.89,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 10668.068,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 10881.429,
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
      "hpMult": 11099.058,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 11321.039,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 11547.46,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 11778.409,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 12013.977,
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
      "hpMult": 12254.257,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 12499.342,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 12749.329,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 13004.316,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 13264.402,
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
      "hpMult": 13529.69,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 13800.284,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 14076.29,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 14357.816,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 14644.972,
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
      "hpMult": 14937.871,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 15236.628,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 15541.361,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 15852.188,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 16169.232,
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
      "hpMult": 16492.617,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 16822.469,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 17158.918,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 17502.096,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 17852.138,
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
      "hpMult": 18209.181,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 18573.365,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 18944.832,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 19323.729,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 19710.204,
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
      "hpMult": 20104.408,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 20506.496,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 20916.626,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 21334.959,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 21761.658,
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
      "hpMult": 22196.891,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 22640.829,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 23093.646,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 23555.519,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 24026.629,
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
      "hpMult": 24507.162,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 24997.305,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 25497.251,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 26007.196,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 26527.34,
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
      "hpMult": 27057.887,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 27599.045,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 28151.026,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 28714.047,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 29288.328,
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
      "hpMult": 29874.095,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 30471.577,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 31081.009,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 31702.629,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 32336.682,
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
      "hpMult": 32983.416,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 33643.084,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 34315.946,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 35002.265,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 35702.31,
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
      "hpMult": 36416.356,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 37144.683,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 37887.577,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 38645.329,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 39418.236,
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
      "hpMult": 40206.601,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 41010.733,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 41830.948,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 42667.567,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 43520.918,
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
      "hpMult": 44391.336,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 45279.163,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 46184.746,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 47108.441,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 48050.61,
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
      "hpMult": 49011.622,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 49991.854,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 50991.691,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 52011.525,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 53051.755,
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
      "hpMult": 54112.79,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 55195.046,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 56298.947,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 57424.926,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 58573.425,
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
      "hpMult": 59744.894,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 60939.792,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 62158.588,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 63401.76,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 64669.795,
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
      "hpMult": 65963.191,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 67282.455,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 68628.104,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 70000.666,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 71400.679,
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
      "hpMult": 72828.693,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 74285.267,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 75770.972,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 77286.391,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 78832.119,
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
      "hpMult": 80408.761,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 82016.936,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 83657.275,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 85330.42,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 87037.028,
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
      "hpMult": 88777.769,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 90553.324,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 92364.39,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 94211.678,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 96095.912,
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
      "hpMult": 98017.83,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 99978.187,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 101977.751,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 104017.306,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 106097.652,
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
      "hpMult": 108219.605,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 110383.997,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 112591.677,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 114843.511,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 117140.381,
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
      "hpMult": 119483.189,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 121872.853,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 124310.31,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 126796.516,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 129332.446,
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
      "hpMult": 131919.095,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 134557.477,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 137248.627,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 139993.6,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 142793.472,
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
      "hpMult": 145649.341,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 148562.328,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 151533.575,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 154564.247,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 157655.532,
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
      "hpMult": 160808.643,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 164024.816,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 167305.312,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 170651.418,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 174064.446,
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
      "hpMult": 177545.735,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 181096.65,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 184718.583,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 188412.955,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 192181.214,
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
      "hpMult": 196024.838,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 199945.335,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 203944.242,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 208023.127,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 212183.59,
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
      "hpMult": 216427.262,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 220755.807,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 225170.923,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 229674.341,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 234267.828,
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
      "hpMult": 238953.185,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 243732.249,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 248606.894,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 253579.032,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 258650.613,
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
      "hpMult": 263823.625,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 269100.098,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 274482.1,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 279971.742,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 285571.177,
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
      "hpMult": 291282.601,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 297108.253,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 303050.418,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 309111.426,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 315293.655,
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
      "hpMult": 321599.528,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 328031.519,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 334592.149,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 341283.992,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 348109.672,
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
      "hpMult": 355071.865,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 362173.302,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 369416.768,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 376805.103,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 384341.205,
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
      "hpMult": 392028.029,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 399868.59,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 407865.962,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 416023.281,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 424343.747,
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
      "hpMult": 432830.622,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 441487.234,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 450316.979,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 459323.319,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 468509.785,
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
      "hpMult": 477879.981,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 487437.581,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 497186.333,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 507130.06,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 517272.661,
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
      "hpMult": 527618.114,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 538170.476,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 548933.886,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 559912.564,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 571110.815,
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
      "hpMult": 582533.031,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 594183.692,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 606067.366,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 618188.713,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 630552.487,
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
      "hpMult": 643163.537,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 656026.808,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 669147.344,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 682530.291,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 696180.897,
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
      "hpMult": 710104.515,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 724306.605,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 738792.737,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 753568.592,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 768639.964,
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
      "hpMult": 784012.763,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 799693.018,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 815686.878,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 832000.616,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 848640.628,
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
      "hpMult": 865613.441,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 882925.71,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 900584.224,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 918595.908,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 936967.826,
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
      "hpMult": 955707.183,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 974821.327,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 994317.754,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1014204.109,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1034488.191,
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
      "hpMult": 1055177.955,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1076281.514,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1097807.144,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1119763.287,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1142158.553,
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
      "hpMult": 1165001.724,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1188301.758,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1212067.793,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1236309.149,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1261035.332,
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
      "hpMult": 1286256.039,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1311981.16,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1338220.783,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1364985.199,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1392284.903,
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
      "hpMult": 1420130.601,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1448533.213,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1477503.877,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1507053.955,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1537195.034,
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
      "hpMult": 1567938.935,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1599297.714,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1631283.668,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1663909.341,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1697187.528,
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
      "hpMult": 1731131.279,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1765753.905,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1801068.983,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1837090.363,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1873832.17,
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
      "hpMult": 1911308.813,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1949534.989,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1988525.689,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2028296.203,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2068862.127,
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
      "hpMult": 2110239.37,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2152444.157,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2195493.04,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2239402.901,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2284190.959,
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
      "hpMult": 2329874.778,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2376472.274,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2424001.719,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2472481.753,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2521931.388,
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
      "hpMult": 2572370.016,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2623817.416,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2676293.764,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2729819.639,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2784416.032,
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
      "hpMult": 2840104.353,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2896906.44,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2954844.569,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3013941.46,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3074220.289,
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
      "hpMult": 3135704.695,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3198418.789,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3262387.165,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3327634.908,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3394187.606,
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
      "hpMult": 3462071.358,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3531312.785,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3601939.041,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3673977.822,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3747457.378,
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
      "hpMult": 3822406.526,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3898854.657,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3976831.75,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4056368.385,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4137495.753,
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
      "hpMult": 4220245.668,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4304650.581,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4390743.593,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4478558.465,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4568129.634,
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
      "hpMult": 4659492.227,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4752682.072,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4847735.713,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4944690.427,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5043584.236,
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
      "hpMult": 5144455.921,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5247345.039,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5352291.94,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5459337.779,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5568524.535,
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
      "hpMult": 5679895.026,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5793492.927,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5909362.786,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6027550.042,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6148101.043,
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
  "modeId": "reverse",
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
        6,
        14
      ],
      [
        6,
        13
      ],
      [
        8,
        13
      ],
      [
        8,
        10
      ],
      [
        5,
        10
      ],
      [
        5,
        7
      ],
      [
        8,
        7
      ],
      [
        8,
        4
      ],
      [
        5,
        4
      ],
      [
        5,
        1
      ],
      [
        8,
        1
      ]
    ]
  ]
};
}(typeof self !== 'undefined' ? self : this));
