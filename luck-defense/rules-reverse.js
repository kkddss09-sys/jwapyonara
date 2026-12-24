// 자동 생성 파일 — 직접 수정하지 말고 node 규칙-갈래길-만들기.js 를 실행하세요.
(function (root) {
  'use strict';
  root.LUCK_DEFENSE_RULES_REVERSE = {
  "_note": "시험 전 예시값 — 이 파일의 모든 수치는 시험 전 예시이며 균형 시험 및 플레이 시험 후 조정될 수 있습니다.",
  "rulesVersion": 7,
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
      "hpMult": 6.087,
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
      "hpMult": 5.93,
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
      "hpMult": 7.041,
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
      "hpMult": 8.262,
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
      "hpMult": 9.707,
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
      "hpMult": 11.294,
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
      "hpMult": 13.23,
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
      "hpMult": 15.506,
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
      "hpMult": 18.144,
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
      "hpMult": 21.147,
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
      "hpMult": 24.669,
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
      "hpMult": 27.04,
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
      "hpMult": 31.15,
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
      "hpMult": 35.927,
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
      "hpMult": 41.41,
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
      "hpMult": 47.507,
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
      "hpMult": 53.919,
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
      "hpMult": 61.01,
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
      "hpMult": 68.763,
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
      "hpMult": 77.511,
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
      "hpMult": 101.611,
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
      "hpMult": 108.114,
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
      "hpMult": 115.033,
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
      "hpMult": 122.395,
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
      "hpMult": 130.228,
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
      "hpMult": 138.563,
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
      "hpMult": 147.431,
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
      "hpMult": 156.867,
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
      "hpMult": 166.906,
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
      "hpMult": 177.588,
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
      "hpMult": 188.954,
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
      "hpMult": 201.047,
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
      "hpMult": 213.914,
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
      "hpMult": 227.604,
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
      "hpMult": 242.171,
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
      "hpMult": 257.67,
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
      "hpMult": 274.161,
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
      "hpMult": 291.707,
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
      "hpMult": 310.376,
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
      "hpMult": 330.24,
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
      "hpMult": 351.375,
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
      "hpMult": 373.863,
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
      "hpMult": 397.79,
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
      "hpMult": 423.249,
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
      "hpMult": 450.337,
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
      "hpMult": 479.159,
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
      "hpMult": 509.825,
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
      "hpMult": 542.454,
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
      "hpMult": 577.171,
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
      "hpMult": 614.11,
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
      "hpMult": 653.413,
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
      "hpMult": 695.231,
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
      "hpMult": 739.726,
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
      "hpMult": 787.068,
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
      "hpMult": 837.44,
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
      "hpMult": 891.036,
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
      "hpMult": 948.062,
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
      "hpMult": 1008.738,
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
      "hpMult": 1073.297,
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
      "hpMult": 1141.988,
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
      "hpMult": 1215.075,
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
      "hpMult": 1251.527,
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
      "hpMult": 1289.073,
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
      "hpMult": 1327.745,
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
      "hpMult": 1367.577,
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
      "hpMult": 1408.604,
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
      "hpMult": 1450.862,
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
      "hpMult": 1494.388,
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
      "hpMult": 1539.22,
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
      "hpMult": 1585.397,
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
      "hpMult": 1632.959,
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
      "hpMult": 1681.948,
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
      "hpMult": 1732.406,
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
      "hpMult": 1784.378,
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
      "hpMult": 1837.909,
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
      "hpMult": 1893.046,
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
      "hpMult": 1949.837,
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
      "hpMult": 2008.332,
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
      "hpMult": 2068.582,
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
      "hpMult": 2130.639,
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
      "hpMult": 2194.558,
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
      "hpMult": 2260.395,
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
      "hpMult": 2328.207,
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
      "hpMult": 2398.053,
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
      "hpMult": 2469.995,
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
      "hpMult": 2544.095,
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
      "hpMult": 2620.418,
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
      "hpMult": 2699.031,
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
      "hpMult": 2780.002,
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
      "hpMult": 2863.402,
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
      "hpMult": 2949.304,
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
      "hpMult": 3008.29,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3068.456,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3129.825,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3192.421,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3256.269,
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
      "hpMult": 3321.394,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3387.822,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3455.578,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3524.69,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3595.184,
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
      "hpMult": 3667.088,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3740.43,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3815.239,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3891.544,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3969.375,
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
      "hpMult": 4048.763,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4129.738,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4212.333,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4296.58,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4382.512,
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
      "hpMult": 4470.162,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4559.565,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4650.756,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4743.771,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4838.646,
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
      "hpMult": 4935.419,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5034.127,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5134.81,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5237.506,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5342.256,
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
      "hpMult": 5449.101,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5558.083,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5669.245,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5782.63,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5898.283,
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
      "hpMult": 6016.249,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6136.574,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6259.305,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6384.491,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6512.181,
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
      "hpMult": 6642.425,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6775.274,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6910.779,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7048.995,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7189.975,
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
      "hpMult": 7333.775,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7480.45,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7630.059,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7782.66,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7938.313,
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
      "hpMult": 8097.079,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 8259.021,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 8424.201,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 8592.685,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 8764.539,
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
      "hpMult": 8939.83,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 9118.627,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 9301,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 9487.02,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 9676.76,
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
      "hpMult": 9870.295,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 10067.701,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 10269.055,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 10474.436,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 10683.925,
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
      "hpMult": 10897.603,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 11115.555,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 11337.866,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 11564.623,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 11795.915,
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
      "hpMult": 12031.833,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 12272.47,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 12517.919,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 12768.277,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 13023.643,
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
      "hpMult": 13284.116,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 13549.798,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 13820.794,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 14097.21,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 14379.154,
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
      "hpMult": 14666.737,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 14960.072,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 15259.273,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 15564.458,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 15875.747,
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
      "hpMult": 16193.262,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 16517.127,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 16847.47,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 17184.419,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 17528.107,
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
      "hpMult": 17878.669,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 18236.242,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 18600.967,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 18972.986,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 19352.446,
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
      "hpMult": 19739.495,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 20134.285,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 20536.971,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 20947.71,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 21366.664,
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
      "hpMult": 21793.997,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 22229.877,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 22674.475,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 23127.964,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 23590.523,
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
      "hpMult": 24062.333,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 24543.58,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 25034.452,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 25535.141,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 26045.844,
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
      "hpMult": 26566.761,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 27098.096,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 27640.058,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 28192.859,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 28756.716,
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
      "hpMult": 29331.85,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 29918.487,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 30516.857,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 31127.194,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 31749.738,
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
      "hpMult": 32384.733,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 33032.428,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 33693.077,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 34366.939,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 35054.278,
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
      "hpMult": 35755.364,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 36470.471,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 37199.88,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 37943.878,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 38702.756,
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
      "hpMult": 39476.811,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 40266.347,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 41071.674,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 41893.107,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 42730.969,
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
      "hpMult": 43585.588,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 44457.3,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 45346.446,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 46253.375,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 47178.442,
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
      "hpMult": 48122.011,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 49084.451,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 50066.14,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 51067.463,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 52088.812,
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
      "hpMult": 53130.588,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 54193.2,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 55277.064,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 56382.605,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 57510.257,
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
      "hpMult": 58660.462,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 59833.671,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 61030.344,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 62250.951,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 63495.97,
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
      "hpMult": 64765.889,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 66061.207,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 67382.431,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 68730.08,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 70104.682,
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
      "hpMult": 71506.776,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 72936.912,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 74395.65,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 75883.563,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 77401.234,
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
      "hpMult": 78949.259,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 80528.244,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 82138.809,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 83781.585,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 85457.217,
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
      "hpMult": 87166.361,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 88909.688,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 90687.882,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 92501.64,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 94351.673,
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
      "hpMult": 96238.706,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 98163.48,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 100126.75,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 102129.285,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 104171.871,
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
      "hpMult": 106255.308,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 108380.414,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 110548.022,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 112758.982,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 115014.162,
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
      "hpMult": 117314.445,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 119660.734,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 122053.949,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 124495.028,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 126984.929,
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
      "hpMult": 129524.628,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 132115.121,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 134757.423,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 137452.571,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 140201.622,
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
      "hpMult": 143005.654,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 145865.767,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 148783.082,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 151758.744,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 154793.919,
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
      "hpMult": 157889.797,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 161047.593,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 164268.545,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 167553.916,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 170904.994,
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
      "hpMult": 174323.094,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 177809.556,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 181365.747,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 184993.062,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 188692.923,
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
      "hpMult": 192466.781,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 196316.117,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 200242.439,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 204247.288,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 208332.234,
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
      "hpMult": 212498.879,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 216748.857,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 221083.834,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 225505.511,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 230015.621,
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
      "hpMult": 234615.933,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 239308.252,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 244094.417,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 248976.305,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 253955.831,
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
      "hpMult": 259034.948,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 264215.647,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 269499.96,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 274889.959,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 280387.758,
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
      "hpMult": 285995.513,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 291715.423,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 297549.731,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 303500.726,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 309570.741,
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
      "hpMult": 315762.156,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 322077.399,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 328518.947,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 335089.326,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 341791.113,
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
      "hpMult": 348626.935,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 355599.474,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 362711.463,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 369965.692,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 377365.006,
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
      "hpMult": 384912.306,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 392610.552,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 400462.763,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 408472.018,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 416641.458,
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
      "hpMult": 424974.287,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 433473.773,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 442143.248,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 450986.113,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 460005.835,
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
      "hpMult": 469205.952,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 478590.071,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 488161.872,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 497925.109,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 507883.611,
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
      "hpMult": 518041.283,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 528402.109,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 538970.151,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 549749.554,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 560744.545,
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
      "hpMult": 571959.436,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 583398.625,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 595066.598,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 606967.93,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 619107.289,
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
      "hpMult": 631489.435,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 644119.224,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 657001.608,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 670141.64,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 683544.473,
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
      "hpMult": 697215.362,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 711159.669,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 725382.862,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 739890.519,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 754688.329,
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
      "hpMult": 769782.096,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 785177.738,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 800881.293,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 816898.919,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 833236.897,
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
      "hpMult": 849901.635,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 866899.668,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 884237.661,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 901922.414,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 919960.862,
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
      "hpMult": 938360.079,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 957127.281,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 976269.827,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 995795.224,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1015711.128,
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
      "hpMult": 1036025.351,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1056745.858,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1077880.775,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1099438.39,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1121427.158,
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
      "hpMult": 1143855.701,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1166732.815,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1190067.471,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1213868.82,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1238146.196,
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
      "hpMult": 1262909.12,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1288167.302,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1313930.648,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1340209.261,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1367013.446,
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
      "hpMult": 1394353.715,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1422240.789,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1450685.605,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1479699.317,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1509293.303,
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
      "hpMult": 1539479.169,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1570268.752,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1601674.127,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1633707.61,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1666381.762,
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
      "hpMult": 1699709.397,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1733703.585,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1768377.657,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1803745.21,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1839820.114,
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
      "hpMult": 1876616.516,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1914148.846,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1952431.823,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 1991480.459,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2031310.068,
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
      "hpMult": 2071936.269,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2113374.994,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2155642.494,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2198755.344,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2242730.451,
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
      "hpMult": 2287585.06,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2333336.761,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2380003.496,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2427603.566,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2476155.637,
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
      "hpMult": 2525678.75,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2576192.325,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2627716.172,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2680270.495,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2733875.905,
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
      "hpMult": 2788553.423,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2844324.491,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2901210.981,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 2959235.201,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3018419.905,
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
      "hpMult": 3078788.303,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3140364.069,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3203171.35,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3267234.777,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3332579.473,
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
      "hpMult": 3399231.062,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3467215.683,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3536559.997,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3607291.197,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3679437.021,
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
      "hpMult": 3753025.761,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3828086.276,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3904648.002,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 3982740.962,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4062395.781,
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
      "hpMult": 4143643.697,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4226516.571,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4311046.902,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4397267.84,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4485213.197,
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
      "hpMult": 4574917.461,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4666415.81,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4759744.126,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4854939.009,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 4952037.789,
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
      "hpMult": 5051078.545,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5152100.116,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5255142.118,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5360244.96,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5467449.859,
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
      "hpMult": 5576798.856,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5688334.833,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5802101.53,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 5918143.561,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6036506.432,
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
      "hpMult": 6157236.561,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6280381.292,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6405988.918,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6534108.696,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6664790.87,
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
      "hpMult": 6798086.687,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 6934048.421,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7072729.389,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7214183.977,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7358467.657,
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
      "hpMult": 7505637.01,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7655749.75,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7808864.745,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 7965042.04,
      "speedMult": 1.6,
      "rewardMult": 2.65,
      "groups": [
        {
          "type": "normal",
          "count": 12
        },
        {
          "type": "fast",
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
      "hpMult": 8124342.881,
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
