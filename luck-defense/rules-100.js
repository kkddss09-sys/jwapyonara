// rules-100.json 내용 그대로 (file:// 실행용)
window.LUCK_DEFENSE_RULES_100 = {
  "_note": "시험 전 예시값 — 이 파일의 모든 수치는 시험 전 예시이며 균형 시험 및 플레이 시험 후 조정될 수 있습니다.",
  "rulesVersion": 2,
  "defaultSeed": 20261217,
  "tickMs": 50,
  "totalWaves": 100,
  "startCoins": 150,
  "startHp": 20,
  "maxHp": 20,
  "maxSlots": 12,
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
    "drawRarePerLuck": 0.015,
    "drawLegendPerLuck": 0.005,
    "drawMythicPerLuck": 0.0005,
    "upgradeSuccessPerLuck": 0.03,
    "events": {
      "drawLegend": 1,
      "drawMythic": 1,
      "pityTriggered": -1,
      "upgradeSuccess": 1,
      "upgradeDrop": -1,
      "allinWin": 1,
      "allinLose": -1
    }
  },
  "grid": {
    "cols": 9,
    "rows": 11,
    "tileSize": 36,
    "width": 324,
    "height": 396
  },
  "pathWaypoints": [
    [
      0,
      2
    ],
    [
      7,
      2
    ],
    [
      7,
      5
    ],
    [
      1,
      5
    ],
    [
      1,
      8
    ],
    [
      8,
      8
    ]
  ],
  "slots": [
    [
      2,
      1
    ],
    [
      5,
      1
    ],
    [
      1,
      3
    ],
    [
      3,
      3
    ],
    [
      5,
      3
    ],
    [
      6,
      3
    ],
    [
      2,
      4
    ],
    [
      4,
      4
    ],
    [
      3,
      6
    ],
    [
      5,
      6
    ],
    [
      3,
      7
    ],
    [
      5,
      9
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
      "hpMult": 57.946,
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
      "hpMult": 61.133,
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
      "hpMult": 64.495,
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
      "hpMult": 68.042,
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
      "hpMult": 71.784,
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
      "hpMult": 75.732,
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
      "hpMult": 79.897,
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
      "hpMult": 84.291,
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
      "hpMult": 88.927,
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
      "hpMult": 93.818,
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
      "hpMult": 98.978,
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
      "hpMult": 104.422,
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
      "hpMult": 110.165,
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
      "hpMult": 116.224,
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
      "hpMult": 122.616,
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
      "hpMult": 129.36,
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
      "hpMult": 136.475,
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
      "hpMult": 143.981,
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
      "hpMult": 151.9,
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
      "hpMult": 160.255,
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
      "hpMult": 169.069,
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
      "hpMult": 178.368,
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
      "hpMult": 188.178,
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
      "hpMult": 198.528,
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
      "hpMult": 209.447,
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
      "hpMult": 220.967,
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
      "hpMult": 233.12,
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
      "hpMult": 245.942,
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
      "hpMult": 259.469,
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
      "hpMult": 273.74,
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
      "hpMult": 288.796,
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
      "hpMult": 304.68,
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
      "hpMult": 321.437,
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
      "hpMult": 339.116,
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
      "hpMult": 357.767,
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
      "hpMult": 377.444,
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
      "hpMult": 398.203,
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
      "hpMult": 420.104,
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
      "hpMult": 443.21,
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
      "hpMult": 467.587,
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
      "hpMult": 474.601,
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
      "hpMult": 481.72,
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
      "hpMult": 488.946,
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
      "hpMult": 496.28,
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
      "hpMult": 503.724,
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
      "hpMult": 511.28,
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
      "hpMult": 518.949,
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
      "hpMult": 526.733,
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
      "hpMult": 534.634,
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
      "hpMult": 542.654,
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
      "hpMult": 550.794,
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
      "hpMult": 559.056,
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
      "hpMult": 567.442,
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
      "hpMult": 575.954,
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
      "hpMult": 584.593,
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
      "hpMult": 593.362,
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
      "hpMult": 602.262,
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
      "hpMult": 611.296,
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
      "hpMult": 620.465,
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
      "hpMult": 629.772,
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
      "hpMult": 639.219,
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
      "hpMult": 648.807,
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
      "hpMult": 658.539,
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
      "hpMult": 668.417,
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
      "hpMult": 678.443,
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
      "hpMult": 688.62,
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
      "hpMult": 698.949,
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
      "hpMult": 709.433,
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
      "hpMult": 720.074,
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
      "hpMult": 730.875,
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
  }
};
